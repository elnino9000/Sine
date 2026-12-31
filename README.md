# Sine

Kodi 21.3 üzerine kurulu, telefonda dik kullanılan film ve dizi arayüzü. Alttaki motor Kodi'dir; arayüz onu yerel bağlantıyla yönetir.

- `web/` dik arayüz, `java/` Android kabuğu, `kodi/service.sine` Kodi içindeki yardımcı
- `arac/` resmî Kodi paketini alıp Sine'ye çeviren araçlar

Sine, Kodi Vakfı ile bağlantılı değildir. Kodi GPL-2.0-or-later lisanslıdır; kaynağı: https://github.com/xbmc/xbmc (21.3-Omega). Bu depodaki kod da GPL-2.0-or-later altındadır. Yazı tipleri SIL OFL lisanslıdır. Bu ürün TMDB API'sini kullanır ancak TMDB tarafından onaylanmamış veya sertifikalandırılmamıştır.

### Telefon kurulumu ve kullanım

ARM64 deneme sürümü Sine Test adıyla kurulur. SINE_TEST_APK=1 ile derlendiğinde paket tv.sine.deneme, Kodi bağlantı noktası 47392 olur. Normal sürümün ayarları taşınmaz.

1. Profil → Real-Debrid hesabı → API anahtarımı aç. Tarayıcıda hesabına giriş yap. Kişisel anahtarı kopyala ve Hesabı bağla ile açılan Android penceresine yapıştır. Paylaşma. Anahtar Android Keystore destekli AES-GCM ile saklanır. Bu cihazdan kaldır yerel anahtarı siler. Servisteki erişimi iptal etmek için Real-Debrid üzerinden anahtarı yenile.
2. Büyüteçle ara. TMDB bağlı değilken arama metni Cinemeta’ya iletilir. TMDB bağlıysa ayrıntıda Torrent tara düğmesini seç. Dizi için sezon ve bölümü gir.
3. Sağlayıcılar bölümünde film ve dizi listelerini ayrı düzenleyebilirsin. HTTPS Stremio manifest.json adresi, film için YTS veya dizi için EZTV kabul edilir. Genel adresler şifresiz saklanır. Özel manifestler için Kur ve Yapıştır düğmelerini kullan. Bunlar yalnızca açık oturumda tutulur. Gizli anahtar içeren URL kullanma. Android WebView erişimi için CORS desteği gerekir.
4. Taramayı başlat. Servislere IMDb kodu, gerektiğinde sezon ve bölüm bilgisi gider. Bir sonuç seçtiğinde torrent Real-Debrid hesabına eklenir. Yalnızca erişim hakkın olan içeriği kullan. Dosya belirsizse liste açılır. Hazır olunca Sine içindeki Kodi oynatıcısına gönderilir. Geri dönmek hesaba eklenen kaydı silmez. İki dakika civarında bekleme sonunda aynı satıra tekrar dokunarak durumu kontrol edebilirsin.

En fazla dört eşzamanlı istek ve ElfHosted için 20, diğer sağlayıcılar için sekiz saniye sınırı vardır. Stremio için ilk 500 kayıt, EZTV için en çok beş sayfa taranır. Sıralamada kaynak alan adı sayısı, bildirilen paylaşan sayısı ve çözünürlük kullanılır. Aynı dizinden beslenen sağlayıcılar olabilir. Sonuçlarda önbellek veya hız garantisi yoktur.

Testler için node --test deneme/*.test.js komutunu çalıştır. Ölçümler ve sınırlamalar KAYNAKLAR.md içindedir.
