"""Açılmış Kodi paketini Sine'ye çevirir: ad, kimlik, simge, ek ekran."""
import os
import re
import shutil
import sys

K, KOK = sys.argv[1], os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
YENI = 'tv.sine.deneme' if os.environ.get('SINE_TEST_APK') else 'tv.sine.app'


def oku(p):
    return open(p, encoding='utf-8').read()


def yaz(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8').write(s)


def degis(s, a, b):
    s, n = re.subn(a, b, s)
    assert n, 'beklenen yer bulunamadı: ' + a
    return s


# GitHub sürüm etiketiyle Android paket sürümünü eşleştir.
if os.environ.get('GITHUB_RUN_NUMBER') and not os.environ.get('SINE_TEST_APK'):
    run = int(os.environ['GITHUB_RUN_NUMBER'])
    meta = K + '/apktool.yml'
    config = degis(oku(meta), r'(?m)^  versionCode: .+$', f'  versionCode: {2103000 + run}')
    yaz(meta, degis(config, r'(?m)^  versionName: .+$', f'  versionName: 1.0.{run}'))


p = K + '/AndroidManifest.xml'
s = oku(p)
# Sınıf adları Kodi'nin kalır, yalnızca uygulamanın kimliği değişir; yanındaki Kodi'ye dokunmaz.
s = re.sub(r'android:name="\.', 'android:name="org.xbmc.kodi.', s)
s = degis(s, r'package="org\.xbmc\.kodi"', 'package="%s"' % YENI)
s = degis(s, r'android:authorities="org\.xbmc\.kodi', 'android:authorities="' + YENI)
s = re.sub(r'<uses-permission android:name="android\.permission\.(BLUETOOTH|RECEIVE_BOOT_COMPLETED|RECORD_AUDIO)"\s*/>', '', s)
s = re.sub(r'<category android:name="android\.intent\.category\.LEANBACK_LAUNCHER"\s*/>', '', s)
if 'usesCleartextTraffic' not in s:
    s = degis(s, r'<application\b', '<application android:usesCleartextTraffic="true"')
s = degis(s, r'</application>', '<provider android:name="tv.sine.Baslat" android:authorities="%s.baslat" android:exported="false" android:initOrder="1000"/></application>' % YENI)
# Uygulama en baştan dik açılsın; yan ekrana yalnızca oynatıcı ve Kodi ekranı geçer (Ekran.java).
s = degis(s, r'android:screenOrientation="[^"]*"', 'android:screenOrientation="portrait"')
s = re.sub(r'(android\.hardware\.screen\.landscape"[^>]*android:required=")true', r'\1false', s)
yaz(p, s)

n = 0
for kok, _, dosyalar in os.walk(K + '/res'):
    if 'strings.xml' in dosyalar:
        q = os.path.join(kok, 'strings.xml')
        t = oku(q)
        y = re.sub(r'(<string name="app_name">)[^<]*', r'\1Sine', t)
        if os.environ.get('SINE_TEST_APK'):
            y = y.replace('>Sine<', '>Sine Test<')
        n += t != y
        yaz(q, y)
assert n, 'uygulama adı'
for boy in ('mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'):
    for k in os.listdir(K + '/res'):
        if re.match(r'mipmap-%s(-v\d+)?$' % boy, k) and os.path.exists('%s/res/%s/ic_launcher.png' % (K, k)):
            shutil.copy('%s/arac/simge/%s.png' % (KOK, boy), '%s/res/%s/ic_launcher.png' % (K, k))
os.makedirs(K + '/res/mipmap-xxxhdpi', exist_ok=True)
shutil.copy(KOK + '/arac/simge/on.png', K + '/res/mipmap-xxxhdpi/sine_on.png')
for k in os.listdir(K + '/res'):
    if k.startswith('mipmap-anydpi') and os.path.exists('%s/res/%s/ic_launcher.xml' % (K, k)):
        yaz('%s/res/%s/ic_launcher.xml' % (K, k), '<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@android:color/black"/><foreground android:drawable="@mipmap/sine_on"/></adaptive-icon>\n')

acilis = 0
for kok, _, dosyalar in os.walk(K + '/res'):
    for d in dosyalar:
        if d.startswith('applaunch_screen.'):
            os.remove(os.path.join(kok, d))
            shutil.copy(KOK + '/arac/simge/acilis.png', os.path.join(kok, 'applaunch_screen.png'))
            acilis += 1
assert acilis, 'açılış görseli'

# Video yeri dik ekranın değil, Kodi'nin yatay çiziminin ölçüsüyle hesaplansın.
bulundu = 0
for k in sorted(os.listdir(K)):
    q = '%s/%s/org/xbmc/kodi/Main.smali' % (K, k)
    if k.startswith('smali') and os.path.exists(q):
        t, m = re.subn(r'\.method public getDisplayRect\(\)Landroid/graphics/Rect;.*?\.end method',
                       '.method public getDisplayRect()Landroid/graphics/Rect;\n    .locals 1\n    invoke-static {}, Ltv/sine/Ekran;->alan()Landroid/graphics/Rect;\n    move-result-object v0\n    return-object v0\n.end method', oku(q), flags=re.S)
        bulundu += m
        yaz(q, t)
assert bulundu == 1, 'getDisplayRect'

# Kodi bazı sınıfları uygulamanın kimliğiyle arar; aynı adla, asıl sınıfa bağlanan köprüler.
kopru = 0
for k in sorted(os.listdir(K)):
    kok = '%s/%s/org/xbmc/kodi' % (K, k)
    if not k.startswith('smali') or not os.path.isdir(kok):
        continue
    for alt in ('', 'interfaces/'):
        for d in sorted(os.listdir(kok + '/' + alt)) if os.path.isdir(kok + '/' + alt) else ():
            if re.match(r'XBMC\w+\.smali$', d):
                t, ad = oku('%s/%s%s' % (kok, alt, d)), alt + d[:-6]
                if re.search(r'\.method public constructor <init>\(\)V', t) and not re.search(r'^\.class.* final ', t, re.M) and ' abstract ' not in t.split('\n')[0]:
                    yeni = 'L%s/%s;' % (YENI.replace('.', '/'), ad)
                    yaz('%s/smali/%s/%s.smali' % (K, YENI.replace('.', '/'), ad),
                        '.class public %s\n.super Lorg/xbmc/kodi/%s;\n\n.method public constructor <init>()V\n    .locals 0\n    invoke-direct {p0}, Lorg/xbmc/kodi/%s;-><init>()V\n    return-void\n.end method\n' % (yeni, ad, ad))
                    kopru += 1
assert kopru > 3, 'köprüler'
print('köprü', kopru)

A = K + '/assets'
shutil.rmtree(A + '/sine', ignore_errors=True)
shutil.copytree(KOK + '/web', A + '/sine')
shutil.copytree(KOK + '/kodi/service.sine', A + '/addons/service.sine', dirs_exist_ok=True)
p = A + '/system/addon-manifest.xml'
s = oku(p)
if 'service.sine' not in s:
    yaz(p, degis(s, r'</addons>', '  <addon>service.sine</addon>\n</addons>'))
# Menü sesleri ilk açılıştan itibaren kapalı.
q = A + '/system/settings/settings.xml'
yaz(q, degis(oku(q), r'(<setting id="audiooutput\.guisoundmode"[^>]*>(?:(?!</setting>)[\s\S])*?<default>)\d+(</default>)', r'\g<1>0\2'))
# Telefondaki asıl Kodi ile aynı kapıyı paylaşmasın (Hat.java ile aynı sayı).
q = A + '/system/advancedsettings.xml'
assert not os.path.exists(q), 'advancedsettings zaten var'
port = 47392 if os.environ.get('SINE_TEST_APK') else 47391
yaz(q, f'<advancedsettings version="1.0"><jsonrpc><tcpport>{port}</tcpport></jsonrpc></advancedsettings>\n')
# Kodi'nin sarma çubuğu yalnızca Kodi'nin kendi ekranı açıkken görünsün; Sine'de kendi çubuğu var.
q = A + '/addons/skin.estuary/xml/DialogSeekBar.xml'
yaz(q, oku(q).replace('<window>', '<window>\n\t<visible>!String.IsEmpty(Window(home).Property(sine.kodi))</visible>', 1))
if os.environ.get('DENEME'):  # yalnızca sanal telefondaki otomatik deneme paketi
    shutil.copytree(KOK + '/deneme/plugin.video.deneme', A + '/addons/plugin.video.deneme', dirs_exist_ok=True)
    yaz(p, oku(p).replace('</addons>', '  <addon>plugin.video.deneme</addon>\n</addons>'))
print('yama tamam')
