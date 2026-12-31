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

/** Auth stays in Android. Never accept an arbitrary request URL from the WebView. */
final class Debrid {
    private static final String KEY = "sine.real-debrid";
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

    void close() { worker.shutdownNow(); }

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

    private JSONObject api(String token, String path, String form) throws Exception {
        HttpURLConnection c = (HttpURLConnection)new URL("https://api.real-debrid.com/rest/1.0/" + path).openConnection();
        try {
            c.setInstanceFollowRedirects(false);
            c.setUseCaches(false);
            c.setConnectTimeout(8000);
            c.setReadTimeout(15000);
            c.setRequestProperty("Authorization","Bearer " + token);
            if (form != null) {
                c.setDoOutput(true);
                c.setRequestProperty("Content-Type","application/x-www-form-urlencoded");
                try (OutputStream out = c.getOutputStream()) { out.write(form.getBytes("UTF-8")); }
            }
            int code = c.getResponseCode();
            if (code == 204) return new JSONObject();
            if (code < 200 || code >= 300) return error("Real-Debrid HTTP " + code +
                    (code == 401 ? " · Anahtarını yenile." : code == 429 ? " · Biraz sonra tekrar dene." : ""));
            try (InputStream in = c.getInputStream()) {
                ByteArrayOutputStream buf = new ByteArrayOutputStream();
                byte[] chunk = new byte[8192];
                for (int n; (n = in.read(chunk)) != -1;) {
                    if (buf.size()+n > 4194304) throw new IOException();
                    buf.write(chunk,0,n);
                }
                return new JSONObject(buf.toString("UTF-8"));
            }
        } finally { c.disconnect(); }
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

    @JavascriptInterface public boolean connected() { return prefs.contains("data"); }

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
                    String token = input.getText().toString().trim();
                    input.setText("");
                    worker.execute(() -> {
                        try {
                            if (!token.matches("[a-zA-Z0-9._~-]{10,512}")) {
                                reply(id,error("Anahtarı kontrol et.")); return;
                            }
                            JSONObject user = api(token,"user",null);
                            if (user.has("error")) { reply(id,user); return; }
                            String type = user.getString("type");
                            save(token);
                            reply(id,new JSONObject().put("type",type));
                        } catch (Exception e) { reply(id,error("Hesap doğrulanamadı veya anahtar kaydedilemedi.")); }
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
                    if (!prefs.edit().clear().commit()) throw new IOException();
                    reply(id,new JSONObject()); return;
                }
                if (!connected()) { reply(id,error("Önce Real-Debrid hesabını bağla.")); return; }
                String token = read();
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
            } catch (Exception e) { reply(id,error("Real-Debrid’e ulaşılamadı. Bağlantını ve hesabını kontrol et.")); }
        });
    }
}
