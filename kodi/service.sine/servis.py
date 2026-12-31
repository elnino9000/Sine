"""Sine arayüzünün Kodi içindeki eli: komutları yürütür, açılan pencereleri bildirir."""
import json
import os
import shutil
import threading

import xbmc
import xbmcgui
import xbmcvfs

YER = xbmcvfs.translatePath('special://temp/sine/')
L, V = xbmc.getInfoLabel, xbmc.getCondVisibility


def rpc(m, **p):
    return json.loads(xbmc.executeJSONRPC(json.dumps({'jsonrpc': '2.0', 'id': 1, 'method': m, 'params': p})))


def bildir(ad, veri):
    rpc('JSONRPC.NotifyAll', sender='service.sine', message=ad, data=veri)


def dizin(no, yol, alan):
    """Eklenti listesini ayrı bir kolda okur; eklenti bu sırada soru sorabilir."""
    y = xbmc.executeJSONRPC(json.dumps({'jsonrpc': '2.0', 'id': 1, 'method': 'Files.GetDirectory', 'params': {'directory': yol, 'media': 'video', 'properties': alan}}))
    os.makedirs(YER, exist_ok=True)
    ad = '%dx%d.json' % (int(no), threading.get_ident())
    with open(os.path.join(YER, ad), 'w', encoding='utf-8') as f:
        f.write(y)
    bildir('dizin', {'id': no, 'yol': ad})


def tuslar():
    return [[i, L('Control.GetLabel(%d)' % i)] for i in (11, 12, 10) if V('Control.IsVisible(%d)' % i) and L('Control.GetLabel(%d)' % i)]


def pencere(d):
    """Açık pencerenin telefonda yeniden çizilebilecek özeti."""
    x = {'d': d}
    if d == 12000:
        c = 6 if V('Control.IsVisible(6)') else 3
        n = int(L('Container(%d).NumItems' % c) or 0)
        al = lambda i, a: L('Container(%d).ListItemAbsolute(%d).%s' % (c, i, a))
        x.update(baslik=L('Control.GetLabel(1)'), c=c, n=n, coklu=V('Control.IsVisible(5)') and V('Control.IsEnabled(5)'),
                 oge=[[al(i, 'Label'), al(i, 'Label2'), al(i, 'Icon'), V('Container(%d).ListItemAbsolute(%d).IsSelected' % (c, i))] for i in range(min(n, 250))])
    elif d in (10100, 12002, 10101):
        x.update(baslik=L('Control.GetLabel(1)'), yazi=L('Control.GetLabel(9)'), tus=tuslar())
        if d == 10101:
            x['yuzde'] = L('System.Progressbar') or ''
    elif d == 10103:
        x.update(baslik=L('Control.GetLabel(311)'), yazi=L('Control.GetLabel(312).index(1)') or '')
    elif d == 10109:
        x.update(baslik=L('Control.GetLabel(1)'))
    elif d == 10106:
        x['oge'] = [[L('Control.GetLabel(%d)' % i), '', '', False, i] for i in range(1000, 1040) if L('Control.GetLabel(%d)' % i)]
    elif d == 10147:
        x.update(baslik=L('Control.GetLabel(1)'), yazi=L('Control.GetLabel(5)'))
    return x


class Kulak(xbmc.Monitor):
    son = None

    def onNotification(self, kim, yontem, veri):
        if yontem != 'Other.sine':
            return
        v = json.loads(veri)
        if v.get('is') == 'durum':
            self.son = None
        if 'dizin' in v:
            threading.Thread(target=dizin, args=v['dizin'], daemon=True).start()
        for k in v.get('b', []):
            xbmc.executebuiltin(k, True)
        if 'sec' in v:
            c, i = v['sec']
            xbmc.executebuiltin('Control.SetFocus(%d,%d,absolute)' % (int(c), int(i)), True)
            xbmc.executebuiltin('Action(Select)')
        if 'tikla' in v:
            xbmc.executebuiltin('SendClick(%d)' % int(v['tikla']))


def ilk_ayar():
    """Telefonda hiç işe yaramayan menü seslerini kapatır, üst klasör satırını gizler."""
    w = xbmcgui.Window(10000)
    if w.getProperty('sine.ayar'):
        return
    w.setProperty('sine.ayar', '1')
    rpc('Settings.SetSettingValue', setting='filelists.showparentdiritems', value=False)
    rpc('Settings.SetSettingValue', setting='audiooutput.guisoundmode', value=0)


def main():
    shutil.rmtree(YER, ignore_errors=True)
    k = Kulak()
    ilk_ayar()
    bildir('hazir', {})
    while not k.waitForAbort(.2):
        try:
            x = pencere(xbmcgui.getCurrentWindowDialogId())
        except Exception as e:
            xbmc.log('Sine: %r' % e, xbmc.LOGWARNING)
            continue
        if x != k.son:
            k.son = x
            bildir('pencere', x)


main()
