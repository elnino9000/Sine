package tv.sine;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.LinkedBlockingQueue;

/** Aynı uygulamadaki Kodi ile konuşan yerel bağlantı. Koparsa kendisi yeniden kurar. */
class Hat {
    interface Dinleyici { void geldi(String json); void durum(boolean bagli); }

    /** Telefondaki asıl Kodi 9090 kullanır; karışmamak için Sine'nin kapısı ayrıdır (arac/yama.py ile aynı). */
    private final int port;
    private final Dinleyici d;
    private final LinkedBlockingQueue<String> giden = new LinkedBlockingQueue<>();
    private volatile boolean calis = true;
    private volatile Socket s;

    Hat(String packageName, Dinleyici d) {
        port = "tv.sine.deneme".equals(packageName) ? 47392 : 47391;
        this.d = d;
        Thread t = new Thread(this::oku, "sine-hat");
        t.setDaemon(true);
        t.start();
    }

    void gonder(String j) { giden.offer(j); }
    void kapat() { calis = false; try { if (s != null) s.close(); } catch (Exception e) { /* kapanıyor */ } }

    private void oku() {
        while (calis) {
            Thread yazan = null;
            try {
                Socket k = new Socket();
                s = k;
                k.setTcpNoDelay(true);
                k.connect(new InetSocketAddress("127.0.0.1", port), 1500);
                giden.clear();
                final OutputStream o = k.getOutputStream();
                yazan = new Thread(() -> {
                    try {
                        while (true) { o.write(giden.take().getBytes(StandardCharsets.UTF_8)); o.flush(); }
                    } catch (Exception e) { try { k.close(); } catch (Exception x) { /* zaten kapalı */ } }
                }, "sine-yaz");
                yazan.setDaemon(true);
                yazan.start();
                d.durum(true);
                ayir(k.getInputStream());
            } catch (Exception e) { /* Kodi daha hazır değil */ }
            if (yazan != null) { yazan.interrupt(); d.durum(false); }
            try { if (s != null) s.close(); Thread.sleep(400); } catch (Exception e) { return; }
        }
    }

    /** Akıştaki art arda JSON nesnelerini süslü parantez sayarak ayırır. */
    private void ayir(InputStream in) throws Exception {
        byte[] b = new byte[65536];
        ByteArrayOutputStream p = new ByteArrayOutputStream();
        int derin = 0, n;
        boolean yazi = false, kacis = false;
        while ((n = in.read(b)) > 0) {
            int bas = derin > 0 ? 0 : -1;
            for (int i = 0; i < n; i++) {
                int c = b[i];
                if (yazi) {
                    if (kacis) kacis = false;
                    else if (c == '\\') kacis = true;
                    else if (c == '"') yazi = false;
                    continue;
                }
                if (c == '"') { if (derin > 0) yazi = true; }
                else if (c == '{') { if (derin++ == 0) bas = i; }
                else if (c == '}' && derin > 0 && --derin == 0) {
                    p.write(b, bas, i + 1 - bas);
                    d.geldi(new String(p.toByteArray(), StandardCharsets.UTF_8));
                    p.reset();
                    bas = -1;
                }
            }
            if (derin > 0 && bas >= 0) p.write(b, bas, n - bas);
        }
    }
}
