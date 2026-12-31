"""Sanal telefonda Sine'yi açar, film oynatır, ekran görüntüleri alır."""
import json
import os
import subprocess
import time
import urllib.request

import websocket

C = os.path.abspath('sonuc')
os.makedirs(C, exist_ok=True)
P = 'tv.sine.app'
V = '/sdcard/Android/data/%s/files' % P
n, ws = 0, None


def sh(k):
    return subprocess.run(k, shell=True, capture_output=True, text=True).stdout.strip()


def yazi(*a):
    print(*a, flush=True)
    open(C + '/sonuc.txt', 'a').write(' '.join(map(str, a)) + '\n')


def ekran(ad):
    global n
    n += 1
    subprocess.run('adb exec-out screencap -p > %s/%02d_%s.png' % (C, n, ad), shell=True)


def js(k, bekle=0):
    ws.send(json.dumps({'id': 1, 'method': 'Runtime.evaluate', 'params': {'expression': k, 'returnByValue': True, 'awaitPromise': True}}))
    while True:
        r = json.loads(ws.recv())
        if r.get('id') == 1:
            time.sleep(bekle)
            return r['result'].get('result', {}).get('value', r['result'])


def rpc(m, p='{}'):
    return js("new Promise(r=>{const i='t'+Math.random(),o=S.al;S.al=t=>{const j=JSON.parse(t);if(j.id===i){S.al=o;r(j.result||j.error)}else o(t)};Android.gonder(JSON.stringify({jsonrpc:'2.0',id:i,method:'%s',params:%s}))})" % (m, p))


def basla():
    global ws
    # Asıl Kodi arkada açıkken de çalışmalı
    sh('adb install -r -g kodi-x86.apk')
    sh('adb shell appops set org.xbmc.kodi MANAGE_EXTERNAL_STORAGE allow')
    sh('adb shell am start -n org.xbmc.kodi/.Splash')
    for _ in range(40):
        time.sleep(3)
        if ':2382 ' in sh('adb shell cat /proc/net/tcp /proc/net/tcp6'):
            break
    time.sleep(5)
    ekran('eski_kodi')
    yazi('eski Kodi kapıda', ':2382 ' in sh('adb shell cat /proc/net/tcp /proc/net/tcp6'))
    sh('adb shell input keyevent 3')
    time.sleep(3)
    yazi('kurulum', sh('adb install -r -g sine-test.apk'))
    sh('adb root')
    time.sleep(3)
    sh('adb wait-for-device')
    sh('adb shell appops set %s MANAGE_EXTERNAL_STORAGE allow' % P)
    sh('adb shell mkdir -p %s/.kodi/addons /sdcard/Movies' % V)
    sh('adb shell touch %s/deneme' % V)
    sh('adb push film.mp4 /sdcard/Movies/film.mp4')
    kim = sh('adb shell stat -c %%u /data/data/%s' % P)
    sh('adb shell chown -R %s:ext_data_rw /data/media/0/Android/data/%s/files' % (kim, P))
    sh('adb logcat -c')
    sh('adb shell settings put secure show_ime_with_hard_keyboard 1')
    sh('adb shell am start -n %s/org.xbmc.kodi.Splash' % P)
    for i in range(5):
        time.sleep(.6)
        ekran('acilis%d' % i)
    son = None
    for _ in range(60):
        time.sleep(3)
        pid = sh('adb shell pidof ' + P)
        if not pid:
            continue
        sh('adb forward tcp:9333 localabstract:webview_devtools_remote_%s' % pid.split()[0])
        try:
            u = json.load(urllib.request.urlopen('http://127.0.0.1:9333/json', timeout=3))[0]['webSocketDebuggerUrl']
            ws = websocket.create_connection(u, timeout=60, suppress_origin=True)
            break
        except Exception as e:
            son = e
    if not ws:
        raise RuntimeError('arayüz açılmadı: %r' % son)
    for _ in range(40):
        d = js('S.durum()', 3)
        if isinstance(d, dict) and d.get('hat'):
            break
    yazi('eski Kodi hâlâ açık', bool(sh('adb shell pidof org.xbmc.kodi')), 'açılış perdesi kalktı', js("!document.querySelector('#ilk')"))
    yazi('durum', d)
    time.sleep(8)
    ekran('ana')


def KL():
    return 'mInputShown=true' in sh('adb shell dumpsys input_method')


SEC = "document.querySelector(%r).click()"
ORTA = "[...document.querySelectorAll('.o .ls')].find(e=>e.innerText.includes(%r)).click()"
SIFIR = "while(S.durum().ust&&S.geri());"


def kaynak():
    js(SIFIR + SEC % '[data-v=kes]', 3)
    js(SEC % '#ki [data-kl]', 4)


def gez():
    yazi('sürüm', rpc('Application.GetProperties', "{properties:['version']}"))
    yazi('menü sesi', rpc('Settings.GetSettingValue', "{setting:'audiooutput.guisoundmode'}"))
    yazi('manifest yönü', sh('adb shell dumpsys package tv.sine.app | grep -c landscape'))
    yazi('yardımcı', rpc('Addons.GetAddonDetails', "{addonid:'service.sine',properties:['enabled']}"))
    yazi('eklenti', rpc('Addons.GetAddons', "{type:'xbmc.addon.video',enabled:true}"))
    js(SEC % '[data-v=kes]', 5)
    ekran('kesfet')
    js(SEC % '#ki [data-kl]', 5)
    ekran('klasor')
    js(ORTA % 'Doğrudan', 1)
    ekran('kart')
    js(SEC % '.o:last-child [data-oy]', 9)
    js("document.querySelector('#pl').classList.remove('ui')", 1)
    ekran('dik')
    yazi('oynuyor', js('S.durum()'))
    js(SEC % '#bu', 4)
    js("document.querySelector('#pl').classList.add('ui')", 1)
    ekran('yan')
    yazi('yan ölçü', js('[innerWidth,innerHeight]'))
    js('S.geri()', 3)
    ekran('dik_yeniden')
    js('S.geri()', 2)
    ekran('mini')
    yazi('mini', js('S.durum()'))
    js("document.querySelectorAll('#mini button')[1].click()", 3)
    kaynak()
    js(ORTA % 'soran', 1)
    js(SEC % '.o:last-child [data-oy]', 6)
    ekran('secim')
    yazi('pencere', js("document.querySelector('#dg').innerText"))
    js("document.querySelectorAll('#dg .ls')[1].click()", 7)
    ekran('secim_sonrasi')
    yazi('seçimden sonra', js('S.durum()'))
    js(SEC % '#px', 3)
    kaynak()
    js("[...document.querySelectorAll('.o .ls')].find(e=>/^Ara/.test(e.innerText)).click()", 4)
    ekran('klavye')
    yazi('eklenti arama klavyesi', KL())
    yazi('klavye', js("document.querySelector('#dg').innerText"))
    js("(i=>{i.value='gece';document.querySelector('#dg form').requestSubmit()})(document.querySelector('#dg input'))", 5)
    ekran('arama_sonucu')
    yazi('sonuç', js("document.querySelector('.o:last-child').innerText"))
    js(SIFIR + SEC % '#tara', 3)
    ekran('sine_arama')
    yazi('sine arama klavyesi', KL())
    js(SIFIR + SEC % '[data-v=pro]', 1)
    js(SEC % '[data-z=kodi]', 6)
    ekran('kodi')
    js("Android.gonder(JSON.stringify({jsonrpc:'2.0',id:'v',method:'JSONRPC.NotifyAll',params:{sender:'sine',message:'sine',data:{b:['ActivateWindow(Videos,plugin://plugin.video.deneme/?ara,return)']}}}))", 6)
    ekran('kodi_yazi')
    yazi('kodi ekranı klavyesi', KL())
    sh('adb shell input text deniz')
    sh('adb shell input keyevent 66')
    time.sleep(4)
    ekran('kodi_sonuc')
    js('S.kodiBitti()', 4)
    ekran('donus')
    open('basarili', 'w').write('1')


try:
    basla()
    gez()
except Exception as e:
    yazi('HATA', repr(e))
    ekran('hata')
open(C + '/logcat.txt', 'w').write(sh("adb logcat -d | grep -i -E 'sine|kodi|xbmc|AndroidRuntime|DEBUG' | tail -700"))
open(C + '/kodi.log', 'w').write(sh('adb shell "tail -500 %s/.kodi/temp/kodi.log"' % V))
