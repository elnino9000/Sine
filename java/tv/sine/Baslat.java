package tv.sine;

import android.app.Activity;
import android.app.Application;
import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.pm.ActivityInfo;
import android.database.Cursor;
import android.net.Uri;
import android.os.Bundle;

/** Uygulama açılırken ilk çalışan parça: Kodi'nin ana ekranı oluşunca Sine ekranını üstüne koyar. */
public class Baslat extends ContentProvider implements Application.ActivityLifecycleCallbacks {
    @Override public boolean onCreate() {
        ((Application) getContext().getApplicationContext()).registerActivityLifecycleCallbacks(this);
        return true;
    }

    private static boolean ana(Activity a) { return a.getClass().getName().equals("org.xbmc.kodi.Main"); }

    @Override public void onActivityCreated(Activity a, Bundle b) {
        if (ana(a) || a.getClass().getName().equals("org.xbmc.kodi.Splash"))
            a.setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
    }
    @Override public void onActivityPostCreated(Activity a, Bundle b) { if (ana(a)) Ekran.ac(a); }
    @Override public void onActivityDestroyed(Activity a) { if (ana(a)) Ekran.kapat(); }
    @Override public void onActivityStarted(Activity a) { }
    @Override public void onActivityResumed(Activity a) { if (ana(a)) Ekran.dondu(); }
    @Override public void onActivityPaused(Activity a) { }
    @Override public void onActivityStopped(Activity a) { }
    @Override public void onActivitySaveInstanceState(Activity a, Bundle b) { }

    @Override public Cursor query(Uri u, String[] p, String s, String[] a, String o) { return null; }
    @Override public String getType(Uri u) { return null; }
    @Override public Uri insert(Uri u, ContentValues v) { return null; }
    @Override public int delete(Uri u, String s, String[] a) { return 0; }
    @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
