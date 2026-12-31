# Önceki sürümlerde sağlayıcı karşılaştırması

Tek ağdan yapılan örnek HTTP sorguları. Video indirilmedi. Kayıt sayıları sağlayıcı yanıtlarından gelir. Her kayıt farklı bir oynatılabilir video anlamına gelmez.

| Sağlayıcı | Gözlem | Karar |
|---|---|---|
| [Torrentio](https://torrentio.strem.fun/manifest.json) | Üç filmde 23, 143, 75 ve iki bölümde 500, 99 infoHash. Son iki ölçüm yaklaşık 0,28 ve 0,26 saniye. | Film ve dizi için hazır |
| [YTS](https://movies-api.accel.li/api/v2/list_movies.json?query_term=tt0013442) | yts.pw üç filmde 2, 3, 2 eşleşme döndürdü. Servisin önerdiği movies-api.accel.li üzerinden aynı sorgular 0,74–0,79 saniyede HTTP 200 verdi. | Filmlerde IMDb doğrulamasıyla hazır |
| [EZTV](https://eztvx.to/api/get-torrents?imdb_id=0944947&limit=100) | Üç dizide 146, 77, 0 toplam kayıt bildirildi. Bunlar tüm sezonları kapsar. | Sezon ve bölüm süzülerek hazır |
| [MediaFusion](https://mediafusion.elfhosted.com/manifest.json) | İki sorgu 12 saniyeyi aştı. Diğer üçü boş döndü. | Varsayılan listede yok |
| [Comet](https://comet.elfhosted.com/manifest.json) | Manifest açıldı. Örnek film sorgusunda HTTP 403. | Varsayılan listede yok |
| [Jackettio](https://jackettio.elfhosted.com/manifest.json) | İki yanıtta da kurulum mesajı vardı. Torrent kimliği yoktu. | Yapılandırma gerektiriyor |
| [API Bay](https://apibay.org/q.php?q=tt0013442) | Film kayıtları geldi. Yanıtta WebView için gereken CORS izni görülmedi. | Eklenmedi |
| KnightCrawler ve Stremio Jackett | HTML veya yönlendirme döndü. | Eklenmedi |

Film örnekleri tt0058548, tt0063350, tt0013442. Bölüm örnekleri tt0944947 ve tt0795176 için sezon 1 bölüm 1. EZTV ek örneği tt0903747. Kapsam karşılaştırması için aynı gün ve farklı ağlarda tekrarlı ölçümler gerekir. CocoScrapers ile doğrudan performans karşılaştırması yapılmadı.

## Doğrulama sınırları

[Real-Debrid](https://api.real-debrid.com/) belge sayfası bu ağda HTTP 403 döndürdü. Torrent ve bağlantı çözme akışı [açık kaynak istemci](https://github.com/itsToggle/plex_debrid/blob/main/debrid/services/realdebrid.py) ile karşılaştırıldı. API anahtarı, gerçek hesap veya canlı oynatma kullanılmadı. Tarayıcıda kaydedilmiş Cinemeta, Torrentio ve YTS yanıtlarıyla Nosferatu (1922) için 75 ayrı sonuç ve simüle edilmiş oynatıcı çağrısı doğrulandı. Bu test Android cihaz testinin yerini tutmaz.

## Sine Test 2

[TorrentsDB](https://torrentsdb.com/manifest.json) örnek filmde 25, bölümde 43 torrent kimliği verdi. Film yanıtındaki 25 satırda 23 farklı torrent ve dosya bileşimi vardı. Kaydedilmiş film yanıtlarıyla Torrentio, YTS ve TorrentsDB birleşimi 80 ayrı sonuç verdi.

[MediaFusion](https://mediafusion.elfhosted.com/app/configure) ve [Comet](https://comet.elfhosted.com/configure) isteğe bağlı. İlkinde boş yanıt, ikincisinde HTTP 403 görüldü. [AIOStreams](https://aiostreams.elfhosted.com/stremio/configure) ve [Jackettio](https://jackettio.elfhosted.com/configure) özel manifest gerektiriyor. Jackettio genel sunucusu 1 Ocak 2027 için kapanış duyurdu. Bu sunucularda yapılandırılmış hesaplarla canlı oynatma doğrulanmadı.

Stremio akışlarında torrent kimliği veya özel manifest ile aynı kökenden gelen HTTPS video bağlantısı desteklenir. Harici oynatıcı, başka sunucu veya özel proxy başlıkları isteyen doğrudan bağlantılar desteklenmez. Sine doğrudan oynatma bağlantısını izleme geçmişine kaydetmez. Kodi ve uzak sunucular kendi günlüklerini tutabilir.
