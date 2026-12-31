"""Sanal telefonda Sine'yi açar, film oynatır, ekran görüntüleri alır."""
import json
import os
import subprocess
import time
import urllib.request

import websocket
from video_server import serve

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


def basla():
    global ws
    subprocess.run(['adb','install','-r','sine-test.apk'],check=True)
    subprocess.run(['adb','reverse','tcp:18771','tcp:18771'],check=True)
    sh('adb logcat -c')
    sh('adb shell am start -n tv.sine.app/tv.sine.Main')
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

    for _ in range(30):
        if js("typeof window.S?.test==='function'",1):
            break
    assert js("typeof window.S?.test==='function'"), "arayüz yüklenmedi"
    ekran('ana')
    js('S.test();true',3)
    for _ in range(35):
        state=js('S.durum()',1)
        if state.get('ready') and state.get('time',0)>1:
            break
    yazi('Oynatıcı',state)
    assert state.get('ready') and state.get('time',0)>1, "video başlamadı"
    for _ in range(12):
        tracks=js('S.testTracks()',1)
        if tracks.get('name')=='fixture.srt' and tracks.get('sub') and dict(tracks['audio']).get(tracks['selected'])=='en':
            break
    yazi('Ses ve altyazı',tracks)
    assert tracks.get('frames',0)>0 or tracks.get('output'), 'Görüntü çıkışı yok'
    assert tracks.get('sub'), 'Türkçe test altyazısı seçilmedi'
    assert dict(tracks['audio']).get(tracks['selected'])=='en', 'Orijinal ses seçilmedi'
    ekran('video')
    assert tracks.get('name')=='fixture.srt', tracks
    first=tracks['track']
    js('S.testOther()',1)
    for _ in range(8):
        tracks=js('S.testTracks()',1)
        if tracks.get('name')=='ikinci.srt' and tracks.get('track')!=first and tracks.get('sub'):
            break
    else:
        raise AssertionError(tracks)
    for target in (31, 3):
        js('S.testSeek(%d)' % target,2)
        state=js('S.durum()')
        assert state['playing'] and target<=state['time']<target+8, state
        later=js('S.durum()',1)
        assert js('S.durum().time')>later['time'], later
        yazi('Sarma',target,state)
    js("document.querySelectorAll('#alt [data-dl]')[1].click();document.querySelector('[data-m=speed]').click();document.querySelector('[data-rate=\"1.25\"]').click()",2)
    tracks=js('S.testTracks()')
    assert tracks['delay']==-0.1 and tracks['rate']==1.25, tracks
    js("document.querySelector('[data-m=ses]').click()",1)
    js("document.querySelector('[data-au]').click()",2)
    tracks=js('S.testTracks()')
    assert dict(tracks['audio']).get(tracks['selected'])=='tr', 'Elle ses seçimi korunmadı'
    js("document.querySelector('[data-m=dah]').click()",1)
    ekran('goruntu')
    js("document.querySelector('[data-mode=zoom]').click()",1)
    assert not js("document.querySelector('#sh').classList.contains('on')")
    js("document.querySelector('#bu').click()",2)
    ekran('yatay')
    assert js('S.durum().tamE')
    js('S.geri()',2)
    js("document.querySelector('#pm').click()",2)
    ekran('mini')
    assert js("document.querySelector('#mini').classList.contains('on')")
    js("document.querySelectorAll('#mini button')[1].click()",1)
    assert not js('S.durum().ready')
    open('basarili','w').write('1')

server=serve()
try:
    basla()
finally:
    server.shutdown()
    yazi(sh("adb logcat -d -s AndroidRuntime:E chromium:E VLC:E | tail -80"))
