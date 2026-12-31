package tv.sine;

import android.app.Activity;
import android.media.AudioManager;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.content.*;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;
import org.json.*;
import org.videolan.libvlc.LibVLC;
import org.videolan.libvlc.Media;
import org.videolan.libvlc.MediaPlayer;
import org.videolan.libvlc.interfaces.IMedia;
import java.io.*;
import java.util.concurrent.Executors;

public final class Main extends Activity {
    private WebView web;
    private SurfaceView screen;
    private Debrid rd;
    private LibVLC engine;
    private volatile MediaPlayer player;
    private final Handler clock=new Handler(Looper.getMainLooper());
    private final java.util.concurrent.ExecutorService files=Executors.newSingleThreadExecutor();
    private boolean fullscreen;
    private String mode="normal";
    private float density;
    private final java.util.concurrent.ExecutorService matcher=Executors.newSingleThreadExecutor();
    private String matchSource;
    private boolean videoOutput;
    private long seekTarget;
    private final Runnable seekTask=()->{
        MediaPlayer p=player;
        if(p==null)return;
        if(!p.isSeekable()){js("S.noSeek("+this.serial+")");return;}
        long target=seekTarget;
        this.playback.execute(()->{
            if(player==p)p.setTime(target,false);
        });
    };
    private int serial;

    private final java.util.concurrent.ExecutorService playback=Executors.newSingleThreadExecutor();
    private AudioManager audio;
    private AudioFocusRequest focus;
    private boolean focused, resumeOnGain, ducked, external, stopped;
    private int volume=100;
    private final BroadcastReceiver noisy=new BroadcastReceiver(){
        @Override public void onReceive(Context c,Intent i){
            if(AudioManager.ACTION_AUDIO_BECOMING_NOISY.equals(i.getAction())){
                resumeOnGain=false;
                if(player!=null&&player.isPlaying())player.pause();
            }
        }
    };

    private void setupAudio(){
        audio=getSystemService(AudioManager.class);
        volume=getPreferences(0).getInt("volume",100);
        AudioAttributes attrs=new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA)
            .setContentType(AudioAttributes.CONTENT_TYPE_MOVIE).build();
        focus=new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
            .setAudioAttributes(attrs).setWillPauseWhenDucked(true)
            .setOnAudioFocusChangeListener(this::focusChanged,clock).build();
        IntentFilter filter=new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY);
        if(Build.VERSION.SDK_INT>=33)registerReceiver(noisy,filter,Context.RECEIVER_NOT_EXPORTED);
        else registerReceiver(noisy,filter);
    }

    private boolean focusAudio(){
        if(!focused)focused=audio.requestAudioFocus(focus)==AudioManager.AUDIOFOCUS_REQUEST_GRANTED;
        return focused;
    }

    private void focusChanged(int change){
        if(player==null)return;
        if(change==AudioManager.AUDIOFOCUS_GAIN){
            focused=true;ducked=false;applyVolume();
            if(resumeOnGain&&!stopped)player.play();
            resumeOnGain=false;
        }else if(change==AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK){
            ducked=true;applyVolume();
        }else{
            focused=false;
            resumeOnGain=change==AudioManager.AUDIOFOCUS_LOSS_TRANSIENT&&(player.isPlaying()||resumeOnGain);
            if(player.isPlaying())player.pause();
        }
    }

    private void applyVolume(){
        if(player!=null)player.setVolume(ducked?volume/5:volume);
    }

    private void picture(){
        if(player==null||!player.isPlaying()||external||isInPictureInPictureMode())return;
        if(!getPackageManager().hasSystemFeature(android.content.pm.PackageManager.FEATURE_PICTURE_IN_PICTURE))return;
        try{
            enterPictureInPictureMode(new android.app.PictureInPictureParams.Builder()
                .setAspectRatio(new android.util.Rational(16,9)).build());
        }catch(IllegalStateException ignored){}
    }
    @Override public void onUserLeaveHint(){super.onUserLeaveHint();picture();}
    @Override public void onPictureInPictureModeChanged(boolean inPip,android.content.res.Configuration config){
        super.onPictureInPictureModeChanged(inPip,config);
        web.setVisibility(inPip?View.INVISIBLE:View.VISIBLE);
        if(inPip)screen.setLayoutParams(new FrameLayout.LayoutParams(-1,-1));
        else{bars();js("S.resize && S.resize()");}
    }

    private long delayMicros;
    private final Runnable syncDelay=()->{
        MediaPlayer current=player;
        long value=delayMicros;
        if(current!=null)playback.execute(()->{
            if(current==player)current.setSpuDelay(value);
        });
    };

    private void js(String code){
        runOnUiThread(()->{if(web!=null)web.evaluateJavascript(code,null);});
    }

    @Override protected void onCreate(Bundle state){
        super.onCreate(state);
        setupAudio();
        if(tv())setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE);
        density=getResources().getDisplayMetrics().density;
        FrameLayout frame=new FrameLayout(this);
        screen=new SurfaceView(this);
        frame.addView(screen,1,1);
        web=new WebView(this);
        frame.addView(web,-1,-1);
        setContentView(frame);
        web.setBackgroundColor(Color.TRANSPARENT);
        web.setVerticalScrollBarEnabled(false);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
        });
        rd=new Debrid(this,this::js);
        web.addJavascriptInterface(rd,"RD");
        web.addJavascriptInterface(new Bridge(),"Android");
        WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE)!=0);
        web.loadUrl("file:///android_asset/sine/index.html");
        screen.addOnLayoutChangeListener((v,l,t,r,b,ol,ot,or,ob)->layout());
    }

    private void layout(){
        if(player==null||screen.getWidth()<2)return;
        int w=screen.getWidth(),h=screen.getHeight();
        player.getVLCVout().setWindowSize(w,h);
        player.setAspectRatio("stretch16x9".equals(mode)?"16:9":null);
        IMedia.VideoTrack track=player.getCurrentVideoTrack();
        float scale=0;
        if("original".equals(mode))scale=1;
        if("zoom".equals(mode)&&track!=null&&track.width>0&&track.height>0)
            scale=Math.max((float)w/track.width,(float)h/track.height);
        player.setScale(scale);
    }

    private int session;
    private android.media.audiofx.Visualizer meter;
    private final byte[] spectrum=new byte[512];
    private final Runnable measure=new Runnable(){
        public void run(){
            if(meter==null||player==null)return;
            try{
                if(player.isPlaying()&&meter.getFft(spectrum)==0){
                    int hz=meter.getSamplingRate()/1000;
                    double voice=0,other=0;
                    for(int i=1;i<256;i++){
                        int f=i*hz/512;
                        int a=spectrum[2*i],b=spectrum[2*i+1];
                        if(f>=170&&f<=3800)voice+=a*a+b*b;
                        else other+=a*a+b*b;
                    }
                    int level=(int)(100*Math.log1p(voice/(1+Math.sqrt(other))));
                    js("S.level("+serial+","+level+","+android.os.SystemClock.elapsedRealtime()+")");
                }
                clock.postDelayed(this,100);
            }catch(RuntimeException e){stopMeter();}
        }
    };
    private void stopMeter(){
        clock.removeCallbacks(measure);
        if(meter!=null){meter.release();meter=null;}
    }
    private void meter(boolean on,boolean ask){
        stopMeter();
        if(!on||player==null)return;
        String permission=android.Manifest.permission.RECORD_AUDIO;
        if(checkSelfPermission(permission)!=android.content.pm.PackageManager.PERMISSION_GRANTED){
            if(ask)requestPermissions(new String[]{permission},71);
            else js("S.meterFailed()");
            return;
        }
        try{
            // Never use session 0 (the global output mix).
            if(session<=0)throw new IllegalStateException();
            meter=new android.media.audiofx.Visualizer(session);
            if(meter.getEnabled())meter.setEnabled(false);
            if(meter.setCaptureSize(512)!=0||meter.setScalingMode(android.media.audiofx.Visualizer.SCALING_MODE_AS_PLAYED)!=0||
                meter.setEnabled(true)!=0)throw new IllegalStateException();
            clock.post(measure);
        }catch(RuntimeException e){stopMeter();js("S.meterFailed()");}
    }
    @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] results){
        super.onRequestPermissionsResult(code,permissions,results);
        if(code==71)meter(true,false);
    }

    private void stopVideo(){
        stopMeter();
        matchSource=null;
        clock.removeCallbacks(tick);
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if(player==null)return;
        clock.removeCallbacks(seekTask);
        MediaPlayer old=player;
        player=null;
        old.setEventListener(null);
        clock.removeCallbacks(syncDelay);
        audio.abandonAudioFocusRequest(focus);
        focused=resumeOnGain=ducked=false;
        delayMicros=0;
        old.getVLCVout().detachViews();
        java.util.List<File> stale=new java.util.ArrayList<>(subtitles);
        subtitles.clear();
        playback.execute(()->{
            old.stop();
            old.release();
            for(File f:stale)f.delete();
        });
    }

    private void play(String url,long position,int id,boolean software){
        stopVideo();
        serial=id;
        Uri uri=Uri.parse(url);
        boolean local=(getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE)!=0
            && url.equals("http://127.0.0.1:18771/video.mp4");
        if(!local&&!"https".equals(uri.getScheme())){js("S.end("+id+",true)");return;}
        if(!focusAudio()){js("S.end("+id+",true,'Ses başka bir uygulamada kullanılıyor')");return;}
        if(engine==null){
            java.util.ArrayList<String> opts=new java.util.ArrayList<>();
            try{session=audio.generateAudioSessionId();}catch(RuntimeException ignored){}
            if(session>0)opts.add("--audiotrack-session-id="+session);
            opts.add("--stats");
            opts.add("--freetype-color=15976192");
            opts.add("--freetype-outline-thickness=3");
            opts.add("--freetype-outline-color=0");
            engine=new LibVLC(this,opts);
        }
        MediaPlayer p=new MediaPlayer(engine);
        if(!local&&uri.getHost()!=null&&uri.getHost().endsWith(".real-debrid.com"))matchSource=url;
        videoOutput=false;
        player=p;

        mode="normal";
        p.getVLCVout().setVideoView(screen);
        p.getVLCVout().attachViews();
        p.setEventListener(e->{
            if(player!=p)return;
            switch(e.type){
                case MediaPlayer.Event.Vout:
                    videoOutput=e.getVoutCount()>0;
                    break;
                case MediaPlayer.Event.Playing:
                    if(stopped||!focused){p.pause();break;}
                    applyVolume();

                    layout();
                    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                    clock.removeCallbacks(tick);
                    clock.post(tick);
                    break;
                case MediaPlayer.Event.Paused:
                    getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                    break;
                case MediaPlayer.Event.EndReached:
                case MediaPlayer.Event.EncounteredError:
                    boolean error=e.type==MediaPlayer.Event.EncounteredError;
                    clock.post(()->{if(player==p){stopVideo();js("S.end("+id+","+error+")");}});
                    break;
            }
        });
        Media media=new Media(engine,uri);
        media.setHWDecoderEnabled(!software,false);
        media.addOption(":network-caching=2000");
        media.addOption(":http-reconnect");
        if(position>0)media.addOption(":start-time="+(position/1000.0));
        p.setMedia(media);
        media.release();
        layout();
        applyVolume();
        p.play();
    }

    private void matchAfterStart(MediaPlayer p,int id){
        String source=matchSource;
        matchSource=null;
        if(source==null)return;
        matcher.execute(()->{
            if(player!=p)return;
            String match="";
            try{match=MovieMatch.identify(source);}catch(Exception ignored){}
            if(player==p)js("S.movieMatch("+id+",'"+match+"')");
        });
    }

    private JSONArray tracks(MediaPlayer.TrackDescription[] values,int kind)throws JSONException{
        JSONArray a=new JSONArray();
        IMedia media=player.getMedia();
        try{
            if(values!=null)for(MediaPlayer.TrackDescription t:values)if(t.id>=0){
                JSONObject info=new JSONObject().put("index",t.id).put("name",t.name);
                if(media!=null)for(int i=0;i<media.getTrackCount();i++){
                    IMedia.Track tr=media.getTrack(i);
                    if(tr!=null&&tr.type==kind&&tr.id==t.id){
                        info.put("language",tr.language).put("codec",tr.codec);
                        break;
                    }
                }
                a.put(info);
            }
        }finally{if(media!=null)media.release();}
        return a;
    }

    private int frames(MediaPlayer p){
        IMedia media=p.getMedia();
        if(media==null)return -1;
        try{
            IMedia.Stats stats=media.getStats();
            return stats==null?-1:stats.displayedPictures;
        }finally{media.release();}
    }

    private final Runnable tick=new Runnable(){
        public void run(){
            MediaPlayer p=player;
            if(p==null)return;
            try{
                IMedia.VideoTrack t=p.getCurrentVideoTrack();
                JSONObject data=new JSONObject().put("c",Math.max(0,p.getTime())/1000.0)
                    .put("d",Math.max(0,p.getLength())/1000.0).put("on",p.isPlaying())
                    .put("gc",delayMicros/1000000.0).put("volume",volume).put("rate",p.getRate()).put("height",t==null?0:t.height)
                    .put("fps",t!=null&&t.frameRateDen>0?(double)t.frameRateNum/t.frameRateDen:0)
                    .put("subtitles",tracks(p.getSpuTracks(),IMedia.Track.Type.Text))
                    .put("audiostreams",tracks(p.getAudioTracks(),IMedia.Track.Type.Audio))
                    .put("subtitleenabled",p.getSpuTrack()>=0)
                    .put("currentsubtitle",new JSONObject().put("index",p.getSpuTrack()))
                    .put("currentaudiostream",new JSONObject().put("index",p.getAudioTrack()));
                int count=frames(p);
                if(count>=0)data.put("frames",count);
                data.put("videoOutput",videoOutput);
                js("S.tick("+serial+","+data.toString()+")");
            }catch(JSONException ignored){}
            clock.postDelayed(this,600);
        }
    };

    private void bars(){
        getWindow().getDecorView().setSystemUiVisibility(fullscreen?View.SYSTEM_UI_FLAG_FULLSCREEN|
            View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY:View.SYSTEM_UI_FLAG_VISIBLE);
    }

    private boolean tv(){
        return getPackageManager().hasSystemFeature(android.content.pm.PackageManager.FEATURE_LEANBACK);
    }
    public final class Bridge {
        @JavascriptInterface public boolean television(){return tv();}
        @JavascriptInterface public void kutu(float x,float y,float w,float h,float ratio){
            runOnUiThread(()->{
                if(isInPictureInPictureMode())return;
                FrameLayout.LayoutParams lp=new FrameLayout.LayoutParams(Math.max(1,Math.round(w*density)),Math.max(1,Math.round(h*density)));
                lp.leftMargin=Math.round(x*density);lp.topMargin=Math.round(y*density);
                screen.setLayoutParams(lp);
            });
        }
        @JavascriptInterface public void start(String url,long position,int id){
            runOnUiThread(()->play(url,position,id,false));
        }
        @JavascriptInterface public void retryVideo(String url,long position,int id){
            runOnUiThread(()->play(url,position,id,true));
        }
        @JavascriptInterface public void subtitle(String text,int id){
            if(text==null||text.length()>4194304||!text.contains("-->"))return;
            runOnUiThread(()->{
                if(id!=serial||player==null)return;
                int version=++subVersion;
                files.execute(()->attachSubtitle(text.getBytes(java.nio.charset.StandardCharsets.UTF_8),id,version,".srt"));
            });
        }
        @JavascriptInterface public int volume(){return volume;}
        @JavascriptInterface public void control(String kind,double amount){
            runOnUiThread(()->{
                MediaPlayer p=player;
                if(p==null)return;
                switch(kind){
                    case "meter":meter(amount>0,amount==2);break;
                    case "match":if(serial==(int)amount)matchAfterStart(p,serial);break;
                    case "stop":stopVideo();break;
                    case "toggle":
                        resumeOnGain=false;
                        if(p.isPlaying())p.pause();else if(focusAudio())p.play();
                        break;
                    case "rate":if(amount>=0.5&&amount<=2)p.setRate((float)amount);break;
                    case "pip":picture();break;
                    case "seek":
                        seekTarget=Math.max(0,Math.round(amount*1000));
                        clock.removeCallbacks(seekTask);
                        clock.postDelayed(seekTask,160);
                        break;
                    case "delay":
                        delayMicros=Math.round(amount*1000000);
                        clock.removeCallbacks(syncDelay);
                        clock.postDelayed(syncDelay,180);
                        break;
                    case "sub":subVersion++;p.setSpuTrack((int)amount);break;
                    case "audio":p.setAudioTrack((int)amount);break;
                    case "volume":
                        volume=Math.max(0,Math.min(100,(int)amount));applyVolume();
                        getPreferences(0).edit().putInt("volume",volume).apply();break;
                    case "normal":case "zoom":case "stretch16x9":case "original":mode=kind;layout();break;
                    case "file":external=true;
                        startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("*/*").addCategory(Intent.CATEGORY_OPENABLE),8);
                        break;
                }
            });
        }
        @JavascriptInterface public void tam(boolean on){runOnUiThread(()->{
            fullscreen=on;
            setRequestedOrientation((on||tv())?ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE:ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
            bars();
        });}
        @JavascriptInterface public void isik(float amount){runOnUiThread(()->{
            WindowManager.LayoutParams lp=getWindow().getAttributes();lp.screenBrightness=amount;getWindow().setAttributes(lp);
        });}
        @JavascriptInterface public void klavye(){runOnUiThread(()->{
            if(web!=null)((android.view.inputmethod.InputMethodManager)getSystemService(INPUT_METHOD_SERVICE)).showSoftInput(web,0);
        });}
        @JavascriptInterface public String pano(){
            ClipData c=((ClipboardManager)getSystemService(CLIPBOARD_SERVICE)).getPrimaryClip();
            return c!=null&&c.getItemCount()>0?String.valueOf(c.getItemAt(0).getText()):"";
        }
        @JavascriptInterface public void ac(String url){
            if(!url.startsWith("https://"))return;
            runOnUiThread(()->{try{external=true;startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(url)));}catch(ActivityNotFoundException ignored){}});
        }
    }

    private int subVersion;
    private void verifySubtitle(int id,int version,java.util.Set<Integer> before,int attempt){
        MediaPlayer p=player;
        if(p==null||serial!=id||subVersion!=version)return;
        MediaPlayer.TrackDescription[] tracks=p.getSpuTracks();
        if(tracks!=null)for(MediaPlayer.TrackDescription t:tracks){
            if(t.id<0||before.contains(t.id))continue;
            if(p.getSpuTrack()==t.id){
                syncDelay.run();
                js("S.attached("+id+",true,"+t.id+")");
                return;
            }
            if(attempt%4==0)p.setSpuTrack(t.id);
            break;
        }
        if(attempt<40)clock.postDelayed(()->verifySubtitle(id,version,before,attempt+1),125);
        else js("S.attached("+id+",false)");
    }
    private final java.util.List<File> subtitles=new java.util.ArrayList<>();

    private void attachSubtitle(byte[] bytes,int id,int version,String extension){
        try{
            File f=File.createTempFile("sine-",extension,getCacheDir());
            try(OutputStream out=new FileOutputStream(f)){out.write(bytes);}
            runOnUiThread(()->{
                if(player==null||serial!=id||subVersion!=version){f.delete();return;}
                subtitles.add(f);
                java.util.Set<Integer> before=new java.util.HashSet<>();
                MediaPlayer.TrackDescription[] tracks=player.getSpuTracks();
                if(tracks!=null)for(MediaPlayer.TrackDescription t:tracks)before.add(t.id);
                if(player.addSlave(IMedia.Slave.Type.Subtitle,f.getPath(),false))
                    verifySubtitle(id,version,before,0);
                else js("S.attached("+id+",false)");
            });
        }catch(IOException e){js("S.attached("+id+",false)");}
    }

    private static byte[] readSub(InputStream stream,int max)throws IOException{
        ByteArrayOutputStream out=new ByteArrayOutputStream();
        byte[] chunk=new byte[8192];
        for(int n;(n=stream.read(chunk))!=-1;){
            if(out.size()+n>max)throw new IOException();
            out.write(chunk,0,n);
        }
        return out.toByteArray();
    }

    @Override protected void onActivityResult(int request,int result,Intent data){
        super.onActivityResult(request,result,data);
        if(request!=8||result!=RESULT_OK||data==null||data.getData()==null||player==null)return;
        int id=serial,version=++subVersion;
        files.execute(()->{
            try(BufferedInputStream in=new BufferedInputStream(getContentResolver().openInputStream(data.getData()))){
                in.mark(4);
                boolean zip=in.read()=='P'&&in.read()=='K';
                in.reset();
                if(!zip){
                    byte[] bytes=readSub(in,4194304);
                    String header=new String(bytes,0,Math.min(100,bytes.length),"UTF-8");
                    if(header.contains("WEBVTT"))attachSubtitle(bytes,id,version,".vtt");
                    else if(header.contains("[Script Info]"))attachSubtitle(bytes,id,version,".ass");
                    else attachSubtitle(bytes,id,version,".srt");
                    return;
                }
                java.util.List<String> names=new java.util.ArrayList<>();
                java.util.List<byte[]> entries=new java.util.ArrayList<>();
                try(java.util.zip.ZipInputStream z=new java.util.zip.ZipInputStream(in)){
                    int remaining=16777216,count=0;
                    for(java.util.zip.ZipEntry entry;(entry=z.getNextEntry())!=null;){
                        if(++count>150)throw new IOException();
                        byte[] bytes=readSub(z,Math.min(remaining,4194304));
                        remaining-=bytes.length;
                        String name=entry.getName();
                        if(!entry.isDirectory()&&name.matches("(?i).+\\.(srt|ass|vtt)$")){
                            names.add(new File(name).getName());
                            entries.add(bytes);
                        }
                    }
                }
                if(names.isEmpty())throw new IOException();
                runOnUiThread(()->{
                    if(player==null||serial!=id||subVersion!=version)return;
                    android.content.DialogInterface.OnClickListener pick=(d,n)->files.execute(()->
                        attachSubtitle(entries.get(n),id,version,names.get(n).substring(names.get(n).length()-4)));
                    if(names.size()==1)pick.onClick(null,0);
                    else new android.app.AlertDialog.Builder(this).setTitle("Altyazı")
                        .setItems(names.toArray(new String[0]),pick).show();
                });
            }catch(Exception e){js("S.attached("+id+",false)");}
        });
    }
    @Override public void onBackPressed(){web.evaluateJavascript("window.S && S.geri()",v->{if(!"true".equals(v))moveTaskToBack(true);});}
    @Override protected void onPause(){js("S.save && S.save()");super.onPause();}
    @Override protected void onStart(){super.onStart();stopped=false;}
    @Override protected void onStop(){
        stopped=true;resumeOnGain=false;
        if(player!=null&&player.isPlaying())player.pause();
        super.onStop();
    }
    @Override protected void onResume(){super.onResume();external=false;bars();}
    @Override protected void onDestroy(){
        unregisterReceiver(noisy);
        stopVideo();files.shutdownNow();matcher.shutdownNow();
        if(engine!=null)playback.execute(engine::release);
        playback.shutdown();
        rd.close();web.destroy();web=null;super.onDestroy();
    }
}
