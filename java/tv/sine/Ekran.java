package tv.sine;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.Dialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.graphics.Point;
import android.graphics.Rect;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.ConsoleMessage;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.RenderProcessGoneDetail;
import android.widget.FrameLayout;
import android.widget.TextView;

import org.json.JSONObject;

/**
 * Kodi hep kendi yatay boyutunda çizer; Sine o çizimi küçültüp dik ekrandaki kutuya oturtur.
 * Kutunun dışındaki her yer bu penceredeki arayüzdür.
 */
public class Ekran {
    private static final String TAG = "Sine";
    @SuppressLint("StaticFieldLeak") private static Ekran tek;

    private final Activity a;
    private final Debrid debrid;
    private Dialog pencere, donus;
    private WebView web;
    private Hat hat;
    private int uzun, kisa;            // ekranın piksel ölçüleri
    private float yo;                  // piksel / css
    private boolean kodi, hazir;
    private float kx, ky, kw, kh, oran = 16f / 9f;
    private boolean tam;

    static void ac(Activity a) { kapat(); tek = new Ekran(a); }
    static void kapat() {
        Ekran e = tek;
        tek = null;
        if (e == null) return;
        if (e.hat != null) e.hat.kapat();
        try { if (e.soru != null) e.soru.dismiss(); if (e.donus != null) e.donus.dismiss(); if (e.pencere != null) e.pencere.dismiss(); } catch (Exception x) { /* ekran zaten gitti */ }
        e.debrid.close();
        if (e.web != null) e.web.destroy();
    }
    static void dondu() { if (tek != null) { tek.js("S.dondu&&S.dondu()"); tek.cubuklar(); } }

    /** Kodi video yerini bu ölçüye göre hesaplar (Main.getDisplayRect buraya bağlanır). */
    public static Rect alan() {
        Ekran e = tek;
        return e == null ? new Rect(0, 0, 0, 0) : new Rect(0, 0, e.uzun, e.kisa);
    }

    private Ekran(Activity a) {
        this.a = a;
        debrid = new Debrid(a, this::js);
        Point p = new Point();
        if (Build.VERSION.SDK_INT >= 30) {
            Rect r = a.getWindowManager().getMaximumWindowMetrics().getBounds();
            p.set(r.width(), r.height());
        } else a.getWindowManager().getDefaultDisplay().getRealSize(p);
        uzun = Math.max(p.x, p.y);
        kisa = Math.min(p.x, p.y);
        yo = a.getResources().getDisplayMetrics().density;
        kw = kisa; kh = kisa * 9f / 16f;
        kenar(a.getWindow());
        yerlestir();
        a.findViewById(android.R.id.content).addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> { if (r - l != or - ol) v.post(this::yerlestir); });
        kur();
    }

    private static void kenar(Window w) {
        WindowManager.LayoutParams lp = w.getAttributes();
        if (Build.VERSION.SDK_INT >= 30) lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS;
        else if (Build.VERSION.SDK_INT >= 28) lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        w.setAttributes(lp);
        if (Build.VERSION.SDK_INT >= 30) w.setDecorFitsSystemWindows(false);
    }

    private View kodiAlani() { return ((ViewGroup) a.findViewById(android.R.id.content)).getChildAt(0); }

    /** Kodi'nin yüzeyini istenen kutuya ölçekler. */
    private void yerlestir() {
        View v = kodiAlani();
        if (v == null) return;
        FrameLayout.LayoutParams lp = (FrameLayout.LayoutParams) v.getLayoutParams();
        if (lp.width != uzun || lp.height != kisa) { lp.width = uzun; lp.height = kisa; lp.gravity = Gravity.TOP | Gravity.LEFT; v.setLayoutParams(lp); }
        v.setPivotX(0); v.setPivotY(0);
        if (tam || kodi) { v.setScaleX(1); v.setScaleY(1); v.setTranslationX(0); v.setTranslationY(0); return; }
        float gen = Math.min(uzun, kisa * oran), k = kw / gen;
        v.setScaleX(k); v.setScaleY(k);
        v.setTranslationX(kx + kw / 2 - k * uzun / 2);
        v.setTranslationY(ky + kh / 2 - k * kisa / 2);
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void kur() {
        pencere = new Dialog(a, android.R.style.Theme_Translucent_NoTitleBar) {
            @Override public void onBackPressed() {
                web.evaluateJavascript("S.geri()", r -> { if (!"true".equals(r)) a.moveTaskToBack(true); });
            }
        };
        pencere.setCancelable(false);
        Window w = pencere.getWindow();
        w.setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));
        w.clearFlags(WindowManager.LayoutParams.FLAG_DIM_BEHIND);
        w.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED);
        w.setStatusBarColor(Color.TRANSPARENT);
        w.setNavigationBarColor(Color.TRANSPARENT);
        w.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        w.setWindowAnimations(0);
        kenar(w);
        // Yalnızca sanal telefondaki otomatik deneme için; bu dosya normal telefonda yoktur.
        if (new java.io.File(a.getExternalFilesDir(""), "deneme").exists()) WebView.setWebContentsDebuggingEnabled(true);
        web = new WebView(a);
        web.setBackgroundColor(Color.TRANSPARENT);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        web.setDefaultFocusHighlightEnabled(false);
        web.setOnLongClickListener(v -> true);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setTextZoom(100);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(debrid, "RD");
        web.addJavascriptInterface(new Kopru(), "Android");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, android.webkit.WebResourceRequest r) { disari(r.getUrl().toString()); return true; }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { a.runOnUiThread(() -> { if (tek == Ekran.this) ac(a); }); return true; }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onConsoleMessage(ConsoleMessage m) { android.util.Log.i(TAG, "js: " + m.message() + " @" + m.lineNumber()); return true; }
        });
        web.setOnApplyWindowInsetsListener((v, i) -> { bosluk(i); return i; });
        pencere.setContentView(web, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        w.setLayout(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT);
        web.loadUrl("file:///android_asset/sine/index.html");
        pencere.show();
        cubuklar();
        hat = new Hat(a.getPackageName(), new Hat.Dinleyici() {
            @Override public void geldi(String j) { js("S.al(" + JSONObject.quote(j) + ")"); }
            @Override public void durum(boolean b) { js("S.bagli(" + b + ")"); }
        });
    }

    private String sonBosluk = "";
    private void bosluk(WindowInsets i) {
        int u, al, so, sa, kl = 0;
        if (Build.VERSION.SDK_INT >= 30) {
            android.graphics.Insets b = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()), k = i.getInsets(WindowInsets.Type.ime());
            u = b.top; al = b.bottom; so = b.left; sa = b.right; kl = k.bottom;
        } else { u = i.getSystemWindowInsetTop(); al = i.getSystemWindowInsetBottom(); so = i.getSystemWindowInsetLeft(); sa = i.getSystemWindowInsetRight(); }
        sonBosluk = "S.bosluk(" + u / yo + "," + al / yo + "," + so / yo + "," + sa / yo + "," + kl / yo + ")";
        js(sonBosluk);
    }

    private void cubuklar() {
        boolean gizle = tam || kodi;
        for (Window w : new Window[]{a.getWindow(), pencere == null ? null : pencere.getWindow()}) {
            if (w == null) continue;
            if (Build.VERSION.SDK_INT >= 30) {
                WindowInsetsController c = w.getDecorView().getWindowInsetsController();
                if (c == null) continue;
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                if (gizle) c.hide(WindowInsets.Type.systemBars()); else c.show(WindowInsets.Type.systemBars());
            } else w.getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | (gizle ? View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY : 0));
        }
    }

    private void js(String k) { a.runOnUiThread(() -> { if (web != null && hazir) web.evaluateJavascript(k, null); }); }

    private void disari(String u) {
        try { a.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
        catch (Exception e) { js("S.toast('Bunu açacak uygulama yok')"); }
    }

    private void yon() {
        a.setRequestedOrientation(tam || kodi ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        yerlestir();
        cubuklar();
    }

    /** Kodi'nin kendi ekranı açıkken köşede duran geri dönüş tuşu. */
    private void donusTusu(boolean ac) {
        if (donus != null) { donus.dismiss(); donus = null; }
        if (!ac) return;
        donus = new Dialog(a, android.R.style.Theme_Translucent_NoTitleBar);
        TextView t = new TextView(a);
        t.setText("Sine’ye dön");
        t.setTextColor(0xFF1A1030);
        t.setTextSize(14);
        t.setTypeface(android.graphics.Typeface.DEFAULT_BOLD);
        t.setGravity(Gravity.CENTER);
        GradientDrawable g = new GradientDrawable();
        g.setColor(0xFFCFACFF);
        g.setCornerRadius(24 * yo);
        t.setBackground(g);
        t.setOnClickListener(v -> js("S.kodiBitti()"));
        donus.setContentView(t, new ViewGroup.LayoutParams((int) (118 * yo), (int) (42 * yo)));
        Window w = donus.getWindow();
        w.setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));
        w.addFlags(WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS);
        w.setLayout((int) (118 * yo), (int) (42 * yo));
        w.setGravity(Gravity.TOP | Gravity.CENTER_HORIZONTAL);
        WindowManager.LayoutParams lp = w.getAttributes();
        lp.y = (int) (8 * yo);
        w.setAttributes(lp);
        donus.show();
    }

    private android.view.inputmethod.InputMethodManager imm() { return (android.view.inputmethod.InputMethodManager) a.getSystemService(Context.INPUT_METHOD_SERVICE); }

    private android.app.AlertDialog soru;
    private void sor(String baslik, String yazi, boolean sayi, boolean gizli) {
        if (soru != null) soru.dismiss();
        android.widget.EditText e = new android.widget.EditText(a);
        e.setSingleLine(true);
        e.setText(yazi);
        e.setSelection(e.length());
        e.setInputType(sayi ? android.text.InputType.TYPE_CLASS_NUMBER : android.text.InputType.TYPE_CLASS_TEXT | (gizli ? android.text.InputType.TYPE_TEXT_VARIATION_PASSWORD : 0));
        e.setImeOptions(android.view.inputmethod.EditorInfo.IME_ACTION_DONE | android.view.inputmethod.EditorInfo.IME_FLAG_NO_EXTRACT_UI);
        FrameLayout k = new FrameLayout(a);
        int b = (int) (20 * yo);
        k.setPadding(b, b / 2, b, 0);
        k.addView(e);
        Runnable gonder = () -> { String t = e.getText().toString(); if (soru != null) soru.dismiss(); soru = null; js("S.yazildi(" + JSONObject.quote(t) + ")"); };
        soru = new android.app.AlertDialog.Builder(a, android.R.style.Theme_DeviceDefault_Dialog_Alert).setTitle(baslik).setView(k)
                .setPositiveButton("Tamam", (d, w) -> gonder.run()).setNegativeButton("Vazgeç", (d, w) -> { soru = null; js("S.yazildi(null)"); })
                .setCancelable(false).create();
        e.setOnEditorActionListener((v, i, ev) -> { gonder.run(); return true; });
        soru.getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_ALWAYS_VISIBLE | WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        soru.show();
        e.requestFocus();
        e.postDelayed(() -> imm().showSoftInput(e, 0), 120);
    }

    private class Kopru {
        @JavascriptInterface public void hazir() { a.runOnUiThread(() -> { hazir = true; js(sonBosluk.isEmpty() ? "0" : sonBosluk); }); }
        @JavascriptInterface public void gonder(String j) { hat.gonder(j); }
        @JavascriptInterface public void kutu(float x, float y, float w, float h, float o) {
            a.runOnUiThread(() -> { kx = x * yo; ky = y * yo; kw = w * yo; kh = h * yo; oran = o > .4f ? o : 16f / 9f; yerlestir(); });
        }
        @JavascriptInterface public void tam(boolean t) { a.runOnUiThread(() -> { tam = t; yon(); }); }
        @JavascriptInterface public void kodi(boolean k) {
            a.runOnUiThread(() -> { kodi = k; yon(); if (k) pencere.hide(); else { pencere.show(); cubuklar(); } donusTusu(k); });
        }
        @JavascriptInterface public void isik(float f) {
            a.runOnUiThread(() -> { WindowManager.LayoutParams lp = pencere.getWindow().getAttributes(); lp.screenBrightness = f; pencere.getWindow().setAttributes(lp); });
        }
        @JavascriptInterface public void ac(String u) { a.runOnUiThread(() -> disari(u)); }
        @JavascriptInterface public String pano() {
            try {
                ClipData c = ((ClipboardManager) a.getSystemService(Context.CLIPBOARD_SERVICE)).getPrimaryClip();
                return c == null || c.getItemCount() == 0 ? "" : String.valueOf(c.getItemAt(0).coerceToText(a));
            } catch (Exception e) { return ""; }
        }
        /** Telefonun kendi klavyesini açar. */
        @JavascriptInterface public void klavye() {
            a.runOnUiThread(() -> { web.requestFocus(); web.postDelayed(() -> imm().showSoftInput(web, 0), 60); });
        }
        /** Kodi'nin kendi ekranı açıkken Kodi klavyesinin yerine geçen yazı kutusu. */
        @JavascriptInterface public void yaziSor(String baslik, String yazi, boolean sayi, boolean gizli) { a.runOnUiThread(() -> sor(baslik, yazi, sayi, gizli)); }
        @JavascriptInterface public void yaziKapat() { a.runOnUiThread(() -> { if (soru != null) { soru.dismiss(); soru = null; } }); }
        /** Yardımcının geçici klasöre bıraktığı listeyi okur ve siler; başka dosya okumaz. */
        @JavascriptInterface public String oku(String ad) {
            if (!ad.matches("[0-9a-z]+\\.json")) return "{}";
            java.io.File f = new java.io.File(a.getExternalFilesDir(""), ".kodi/temp/sine/" + ad);
            try (java.io.FileInputStream i = new java.io.FileInputStream(f)) {
                java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream();
                byte[] b = new byte[65536];
                int n;
                while ((n = i.read(b)) > 0) o.write(b, 0, n);
                return o.toString("UTF-8");
            } catch (Exception e) { return "{}"; } finally { f.delete(); }
        }
        @JavascriptInterface public String yollar() {
            java.io.File e = a.getExternalFilesDir("");
            return "{\"home\":" + JSONObject.quote((e == null ? "" : e.getAbsolutePath()) + "/.kodi/") + ",\"xbmc\":" + JSONObject.quote(a.getCacheDir().getAbsolutePath() + "/apk/assets/") + "}";
        }
    }
}
