import sys

import xbmcgui
import xbmcplugin

H, U, Q = int(sys.argv[1]), sys.argv[0], sys.argv[2]


def li(ad, oy=False):
    x = xbmcgui.ListItem(ad)
    x.setInfo('video', {'title': ad, 'plot': 'Deneme konusu', 'year': 2020})
    if oy:
        x.setProperty('IsPlayable', 'true')
    return x


if 'oyna' in Q:
    n = xbmcgui.Dialog().select('Kaynak seç', ['1080p | Birinci', '720p | İkinci', '480p | Üçüncü']) if 'sor' in Q else 0
    xbmcplugin.setResolvedUrl(H, n >= 0, xbmcgui.ListItem(path='/sdcard/Movies/film.mp4'))
elif 'ara' in Q:
    t = xbmcgui.Dialog().input('Arama')
    xbmcplugin.addDirectoryItem(H, U + '?oyna', li('Sonuç: ' + t, True), False)
    xbmcplugin.endOfDirectory(H)
else:
    xbmcplugin.addDirectoryItem(H, U + '?ara', li('Ara'), True)
    xbmcplugin.addDirectoryItem(H, U + '?oyna', li('Doğrudan film', True), False)
    xbmcplugin.addDirectoryItem(H, U + '?oyna&sor', li('Kaynak soran film', True), False)
    xbmcplugin.endOfDirectory(H)
