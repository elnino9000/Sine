package tv.sine;

import android.app.Activity;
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
    private MediaPlayer player;
    private final Handler clock=new Handler(Looper.getMainLooper());
    private final java.util.concurrent.ExecutorService files=Executors.newSingleThreadExecutor();
    private boolean fullscreen;
    private String mode="normal";
    private float density;
    private long resumeAt;
    private int serial;

    private void js(String code){
        runOnUiThread(()->{if(web!=null)web.evaluateJavascript(code,null);});
    }

    @Override protected void onCreate(Bundle state){
        super.onCreate(state);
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

    private void stopVideo(){
        clock.removeCallbacks(tick);
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if(player==null)return;
        MediaPlayer old=player;
        player=null;
        old.setEventListener(null);
        old.stop();
        old.getVLCVout().detachViews();
        old.release();
        for(File f:subtitles)f.delete();
        subtitles.clear();
    }

    private void play(String url,long position,int id){
        stopVideo();
        serial=id;
        Uri uri=Uri.parse(url);
        boolean local=(getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE)!=0
            && url.equals("file://"+getFilesDir()+"/film.mp4");
        if(!local&&!"https".equals(uri.getScheme())){js("S.end("+id+",true)");return;}
        if(local){
            try(InputStream in=getAssets().open("film.mp4");OutputStream out=openFileOutput("film.mp4",MODE_PRIVATE)){
                byte[] chunk=new byte[65536];
                for(int n;(n=in.read(chunk))!=-1;)out.write(chunk,0,n);
            }catch(IOException ex){js("S.end("+id+",true)");return;}
        }
        if(engine==null)engine=new LibVLC(this);
        MediaPlayer p=new MediaPlayer(engine);
        player=p;
        resumeAt=position;
        mode="normal";
        p.getVLCVout().setVideoView(screen);
        p.getVLCVout().attachViews();
        p.setEventListener(e->{
            if(player!=p)return;
            switch(e.type){
                case MediaPlayer.Event.Playing:
                    if(resumeAt>0){p.setTime(resumeAt);resumeAt=0;}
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
        media.setHWDecoderEnabled(true,false);
        media.addOption(":network-caching=1500");
        p.setMedia(media);
        media.release();
        layout();
        p.play();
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

    private final Runnable tick=new Runnable(){
        public void run(){
            MediaPlayer p=player;
            if(p==null)return;
            try{
                IMedia.VideoTrack t=p.getCurrentVideoTrack();
                JSONObject data=new JSONObject().put("c",Math.max(0,p.getTime())/1000.0)
                    .put("d",Math.max(0,p.getLength())/1000.0).put("on",p.isPlaying())
                    .put("gc",p.getSpuDelay()/1000000.0).put("height",t==null?0:t.height)
                    .put("fps",t!=null&&t.frameRateDen>0?(double)t.frameRateNum/t.frameRateDen:0)
                    .put("subtitles",tracks(p.getSpuTracks(),IMedia.Track.Type.Text))
                    .put("audiostreams",tracks(p.getAudioTracks(),IMedia.Track.Type.Audio))
                    .put("subtitleenabled",p.getSpuTrack()>=0)
                    .put("currentsubtitle",new JSONObject().put("index",p.getSpuTrack()))
                    .put("currentaudiostream",new JSONObject().put("index",p.getAudioTrack()));
                js("S.tick("+serial+","+data.toString()+")");
            }catch(JSONException ignored){}
            clock.postDelayed(this,600);
        }
    };

    private void bars(){
        getWindow().getDecorView().setSystemUiVisibility(fullscreen?View.SYSTEM_UI_FLAG_FULLSCREEN|
            View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY:View.SYSTEM_UI_FLAG_VISIBLE);
    }

    public final class Bridge {
        @JavascriptInterface public void kutu(float x,float y,float w,float h,float ratio){
            runOnUiThread(()->{
                FrameLayout.LayoutParams lp=new FrameLayout.LayoutParams(Math.max(1,Math.round(w*density)),Math.max(1,Math.round(h*density)));
                lp.leftMargin=Math.round(x*density);lp.topMargin=Math.round(y*density);
                screen.setLayoutParams(lp);
            });
        }
        @JavascriptInterface public void start(String url,long position,int id){
            runOnUiThread(()->play(url,position,id));
        }
        @JavascriptInterface public void subtitle(String text,int id){
            if(text==null||text.length()>4194304||!text.contains("-->"))return;
            runOnUiThread(()->{
                if(id!=serial||player==null)return;
                int version=++subVersion;
                files.execute(()->attachSubtitle(text.getBytes(java.nio.charset.StandardCharsets.UTF_8),id,version,".srt"));
            });
        }
        @JavascriptInterface public void control(String kind,double amount){
            runOnUiThread(()->{
                MediaPlayer p=player;
                if(p==null)return;
                switch(kind){
                    case "stop":stopVideo();break;
                    case "toggle":if(p.isPlaying())p.pause();else p.play();break;
                    case "seek":p.setTime((long)(amount*1000));break;
                    case "delay":p.setSpuDelay((long)(amount*1000000));break;
                    case "sub":subVersion++;p.setSpuTrack((int)amount);break;
                    case "audio":p.setAudioTrack((int)amount);break;
                    case "volume":p.setVolume((int)amount);break;
                    case "normal":case "zoom":case "stretch16x9":case "original":mode=kind;layout();break;
                    case "file":
                        startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("*/*").addCategory(Intent.CATEGORY_OPENABLE),8);
                        break;
                }
            });
        }
        @JavascriptInterface public void tam(boolean on){runOnUiThread(()->{
            fullscreen=on;
            setRequestedOrientation(on?ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE:ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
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
            runOnUiThread(()->{try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(url)));}catch(ActivityNotFoundException ignored){}});
        }
    }

    private int subVersion;
    private final java.util.List<File> subtitles=new java.util.ArrayList<>();

    private void attachSubtitle(byte[] bytes,int id,int version,String extension){
        try{
            File f=File.createTempFile("sine-",extension,getCacheDir());
            try(OutputStream out=new FileOutputStream(f)){out.write(bytes);}
            runOnUiThread(()->{
                if(player==null||serial!=id||subVersion!=version){f.delete();return;}
                subtitles.add(f);
                boolean added=player.addSlave(IMedia.Slave.Type.Subtitle,f.getPath(),true);
                js("S.attached("+id+","+added+")");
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
    @Override protected void onPause(){if(player!=null&&player.isPlaying())player.pause();super.onPause();}
    @Override protected void onResume(){super.onResume();bars();}
    @Override protected void onDestroy(){
        stopVideo();files.shutdownNow();if(engine!=null)engine.release();
        rd.close();web.destroy();web=null;super.onDestroy();
    }
}
