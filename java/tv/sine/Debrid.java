package tv.sine;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.SharedPreferences;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.widget.EditText;
import java.io.*;
import java.net.*;
import java.security.KeyStore;
import java.util.concurrent.*;
import javax.crypto.*;
import javax.crypto.spec.GCMParameterSpec;
import org.json.JSONObject;
import org.json.JSONArray;

/** Auth stays in Android. Never accept an arbitrary request URL from the WebView. */
final class Debrid {
    private static final String KEY = "sine.real-debrid";
    private volatile String sessionToken;
    private final Activity activity;
    private final SharedPreferences prefs;
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    interface Receiver { void send(String script); }
    private final Receiver receiver;

    Debrid(Activity activity, Receiver receiver) {
        this.activity = activity;
        this.receiver = receiver;
        prefs = activity.getSharedPreferences(KEY, 0);
    }

    void close() { worker.shutdownNow(); sessionToken = null; }

    private SecretKey key() throws Exception {
        KeyStore store = KeyStore.getInstance("AndroidKeyStore");
        store.load(null);
        if (store.containsAlias(KEY)) return (SecretKey) store.getKey(KEY, null);
        KeyGenerator gen = KeyGenerator.getInstance("AES", "AndroidKeyStore");
        gen.init(new KeyGenParameterSpec.Builder(KEY, KeyProperties.PURPOSE_ENCRYPT |
                KeyProperties.PURPOSE_DECRYPT).setBlockModes("GCM")
                .setEncryptionPaddings("NoPadding").build());
        return gen.generateKey();
    }

    private void save(String token) throws Exception {
        Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.ENCRYPT_MODE, key());
        if (!prefs.edit().putString("iv", Base64.encodeToString(c.getIV(), 2))
                .putString("data", Base64.encodeToString(c.doFinal(token.getBytes("UTF-8")), 2))
                .commit()) throw new IOException();
    }

    private String read() throws Exception {
        Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.DECRYPT_MODE, key(), new GCMParameterSpec(128,
                Base64.decode(prefs.getString("iv",""), 2)));
        return new String(c.doFinal(Base64.decode(prefs.getString("data",""), 2)), "UTF-8");
    }

    private boolean routeChecked;
    private final DebridRoute route = new DebridRoute();

    private JSONObject api(String token, String path, String form) throws Exception {
        // Pick a reachable host with a read-only call before the first write.
        if(form!=null&&!routeChecked){
            JSONObject user=api(token,"user",null);
            if(user.has("error"))return user.put("stage","check");
        }
        try{
            JSONObject result=route.execute(form == null, host -> request(host,token,path,form));
            if(!result.has("error"))routeChecked=true;
            return result;
        }catch(IOException e){routeChecked=false;throw e;}
    }

    private JSONObject request(String host, String token, String path, String form) throws Exception {
        HttpURLConnection c = (HttpURLConnection)new URL("https://" + host + "/rest/1.0/" + path).openConnection();
        try {
            c.setInstanceFollowRedirects(false);
            c.setUseCaches(false);
            c.setConnectTimeout(15000);
            c.setRequestProperty("Accept", "application/json");
            c.setRequestProperty("User-Agent", "Sine/1.0 (Android)");
            c.setReadTimeout(15000);
            c.setRequestProperty("Authorization","Bearer " + token);
            if (form != null) {
                c.setDoOutput(true);
                c.setRequestProperty("Content-Type","application/x-www-form-urlencoded");
                try (OutputStream out = c.getOutputStream()) { out.write(form.getBytes("UTF-8")); }
            }
            int code = c.getResponseCode();
            if(code==451)return restricted(c,path);
            if (code == 204) return new JSONObject();
            if (code < 200 || code >= 300) return error("Real-Debrid HTTP " + code +
                    (code == 401 ? " · API anahtarı kabul edilmedi." :
                     code == 403 ? " · Erişim reddedildi. Hesabını ve ağını kontrol et." :
                     code == 429 ? " · Biraz sonra tekrar dene." : ""));
            try (InputStream in = c.getInputStream()) {
                ByteArrayOutputStream buf = new ByteArrayOutputStream();
                byte[] chunk = new byte[8192];
                for (int n; (n = in.read(chunk)) != -1;) {
                    if (buf.size()+n > 4194304) throw new IOException();
                    buf.write(chunk,0,n);
                }
                if(path.equals("torrents?limit=100")){
                    JSONArray raw=new JSONArray(buf.toString("UTF-8")),items=new JSONArray();
                    for(int i=0;i<raw.length();i++){
                        JSONObject row=raw.getJSONObject(i);
                        String id=row.optString("id"),hash=row.optString("hash");
                        if(!id.matches("[a-zA-Z0-9]+")||!hash.matches("[a-fA-F0-9]{40}"))continue;
                        items.put(new JSONObject().put("id",id).put("hash",hash.toLowerCase(java.util.Locale.ROOT))
                            .put("filename",row.optString("filename","Video")).put("status",row.optString("status"))
                            .put("bytes",row.optLong("bytes")).put("progress",row.optInt("progress")));
                    }
                    return new JSONObject().put("items",items);
                }
                return new JSONObject(buf.toString("UTF-8"));
            }
        } finally { c.disconnect(); }
    }

    // Keep only recognized fields. Error bodies can contain private URLs or HTML.
    private JSONObject restricted(HttpURLConnection c,String path) throws Exception {
        JSONObject result=error("HTTP 451 · Yasal nedenlerle erişilemiyor.").put("status",451);
        if("user".equals(path))result.put("stage","check");
        try(InputStream stream=c.getErrorStream()){
            if(stream==null)return result;
            ByteArrayOutputStream buffer=new ByteArrayOutputStream();
            byte[] chunk=new byte[1024];
            for(int n;(n=stream.read(chunk))!=-1;){
                if(buffer.size()+n>8192)return result;
                buffer.write(chunk,0,n);
            }
            JSONObject body=new JSONObject(buffer.toString("UTF-8"));
            int number=body.optInt("error_code",-1);
            if(number>=0&&number<10000)result.put("serviceCode",number);
            if("infringing_file".equals(body.optString("error")))
                result.put("reason","infringing_file").put("error","Real-Debrid dosyayı telif nedeniyle reddetti (451).");
        }catch(IOException|org.json.JSONException ignored){}
        return result;
    }

    private JSONObject error(String text) {
        JSONObject obj = new JSONObject();
        try { obj.put("error", text); } catch (Exception ignored) {}
        return obj;
    }

    private void reply(int id, JSONObject obj) {
        String data = Base64.encodeToString(obj.toString().getBytes(java.nio.charset.StandardCharsets.UTF_8), 2);
        receiver.send("window.rdReply("+id+",'"+data+"')");
    }

    @JavascriptInterface public boolean connected() { return sessionToken != null || prefs.contains("data"); }

    @JavascriptInterface public boolean temporary() { return sessionToken != null; }

    private JSONObject failure(Exception e) {
        if (e instanceof UnknownHostException)
            return error("DNS · api.real-debrid.com bulunamadı. Wi-Fi yerine mobil veriyle veya tersini deneyerek tekrar bağlan.");
        if (e instanceof javax.net.ssl.SSLException)
            return error("TLS · Güvenli bağlantı kurulamadı. Telefonun tarih ve saatini kontrol et.");
        if (e instanceof SocketTimeoutException)
            return error("Zaman aşımı · Real-Debrid yanıt vermedi. Tekrar dene.");
        if (e instanceof org.json.JSONException)
            return error("Real-Debrid beklenen hesap veya veri biçimini döndürmedi. Farklı bir ağda tekrar dene.");
        if (e instanceof SocketException)
            return error("Real-Debrid bağlantısı kesildi. Hesap ekranından bağlantıyı tekrar kontrol et. (SocketException)");
        if (e instanceof IOException)
            return error("Ağ bağlantısı kesildi. Başka bir ağda tekrar dene. (" + e.getClass().getSimpleName() + ")");
        return error("İşlem tamamlanamadı. (" + e.getClass().getSimpleName() + ")");
    }

    private JSONObject account(String token, boolean store) throws Exception {
        JSONObject user = api(token,"user",null);
        if (user.has("error")) return user;
        String type = user.getString("type");
        if (type.isEmpty()) return error("Real-Debrid üyelik türü alınamadı.");
        if (store) {
            try {
                save(token);
                if (!token.equals(read())) throw new IOException();
                sessionToken = null;
            } catch (Exception storageError) {
                // The account is verified. Never write an unencrypted fallback.
                prefs.edit().clear().apply();
                sessionToken = token;
            }
        }
        return new JSONObject().put("type",type).put("temporary",temporary()).put("host",route.host());
    }

    @JavascriptInterface public void login(int id) {
        activity.runOnUiThread(() -> {
            EditText input = new EditText(activity);
            input.setInputType(129);
            input.setSingleLine();
            input.setSaveEnabled(false);
            AlertDialog dialog = new AlertDialog.Builder(activity)
                .setTitle("Real-Debrid")
                .setMessage("Kişisel API anahtarını yapıştır. Anahtar bu cihazda şifreli saklanır.")
                .setView(input)
                .setOnCancelListener(d -> reply(id,error("İptal edildi.")))
                .setNegativeButton("Vazgeç",(d,w) -> reply(id,error("İptal edildi.")))
                .setPositiveButton("Bağlan",(d,w) -> {
                    String token = input.getText().toString().trim()
                            .replaceFirst("(?i)^Bearer\\s+", "")
                            .replaceAll("[\\s\\u00a0\\u200b\\ufeff]", "");
                    input.setText("");
                    worker.execute(() -> {
                        try {
                            if (!token.matches("[a-zA-Z0-9._~-]{10,512}")) {
                                reply(id,error("Anahtarı kontrol et.")); return;
                            }
                            reply(id,account(token,true));
                        } catch (Exception e) { reply(id,failure(e)); }
                    });
                }).create();
            dialog.getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE);
            dialog.show();
        });
    }

    @JavascriptInterface public void call(int id,String op,String arg,String file) {
        worker.execute(() -> {
            try {
                if ("logout".equals(op)) {
                    sessionToken = null;
                    if (!prefs.edit().clear().commit()) {
                        reply(id,error("Kayıt cihazdan silinemedi.")); return;
                    }
                    reply(id,new JSONObject()); return;
                }
                if (!connected()) { reply(id,error("Önce Real-Debrid hesabını bağla.")); return; }
                String token = sessionToken;
                if (token == null) {
                    try { token = read(); }
                    catch (Exception e) { reply(id,error("Kayıtlı anahtar okunamadı. Anahtarı değiştir ile tekrar bağlan.")); return; }
                }
                if ("check".equals(op)) { reply(id,account(token,false)); return; }
                if("library".equals(op)){
                    reply(id,api(token,"torrents?limit=100",null));return;
                }
                JSONObject data;
                if ("add".equals(op) && arg.matches("[a-f0-9]{40}"))
                    data = api(token,"torrents/addMagnet","magnet="+URLEncoder.encode("magnet:?xt=urn:btih:"+arg,"UTF-8"));
                else if ("info".equals(op) && arg.matches("[a-zA-Z0-9]+"))
                    data = api(token,"torrents/info/"+arg,null);
                else if ("select".equals(op) && arg.matches("[a-zA-Z0-9]+") && file.matches("[0-9]+"))
                    data = api(token,"torrents/selectFiles/"+arg,"files="+file);
                else if ("open".equals(op) && arg.matches("https://real-debrid\\.com/d/[a-zA-Z0-9_-]+"))
                    data = api(token,"unrestrict/link","link="+URLEncoder.encode(arg,"UTF-8"));
                else data = error("Geçersiz Real-Debrid isteği.");
                reply(id,data);
            } catch (Exception e) { reply(id,failure(e)); }
        });
    }
}
