# Sine

Android 11 ve üzeri ARM64 telefonlar için bağımsız film ve dizi oynatıcısı. 1.0.14 sürümünden itibaren Kodi kurulumu, servisleri ve eklentileri kullanılmaz. Uygulamanın kendi libVLC oynatıcısı vardır.

## Kullanım

Profil bölümünden Real-Debrid hesabını bağla. Anahtar Android Keystore ile şifrelenir. Güvenli saklama başarısız olursa sadece açık oturumda kullanılabilir. Özel anahtarını paylaşma.

Film veya dizi seçilince tarama otomatik başlar. Sezon ve bölüm sırası küçükten büyüğe, kaynak sırası çözünürlük ve dosya boyutuna göre büyükten küçüğedir. Kişi simgesi kaynağın bildirdiği paylaşan sayısını gösterir. Torrent seçimi Real-Debrid hesabına kayıt ekleyebilir. Geri dönmek bu kaydı silmez. Yalnızca erişim hakkın olan içeriği kullan.

Katalog ve bölüm bilgileri Cinemeta üzerinden, isteğe bağlı film bilgileri TMDB üzerinden gelir. Sağlayıcılar başlık kimliğini ve varsa bölüm bilgisini alır. Özel manifest adreslerini yalnızca güvendiğin servislerden ekle. Doğrudan oynatma adresleri Sine geçmişinde tutulmaz.

Görüntü, ses ve gömülü altyazı ayarları oynatıcıdadır. Oynatma başladığında OpenSubtitles v3 Stremio servisine IMDb kodu ve varsa sezon, bölüm numarası iletilir. Türkçe altyazılar dosya adı, sürüm ve varsa kare hızına göre cihazda sıralanır. Otomatik indirme başarısız olursa gömülü Türkçe parça aranır. Altyazı bul menüsünden diğer eşleşmeleri deneyebilir, TürkçeAltyazı veya SubDL sitesini açıp dosya indirebilirsin. Dosya seç ile SRT, ASS, VTT veya bu dosyaları içeren ZIP arşivi açılır.

Orijinal ses için kanal etiketi ve TMDB dil bilgisi kullanılır. Dil eksikse yalnızca IMDb koduyla Wikidata sorgulanır. Orijinal dil belirsizse dosyanın varsayılan kanalı korunur. Ses menüsünden mevcut ses kanallarını değiştirebilirsin. Real-Debrid HTTP 451 döndürürse kaynak o oturumda listeden çıkarılır.

## Derleme ve test

Android SDK 35, JDK 17, Python 3, Node.js ve bir Android imza anahtarı kullan. ANDROID_HOME, IMZA_DOSYA ve IMZA_SIFRE değişkenlerini tanımla. Üretim paketi için `bash arac/derle.sh Sine.apk`, x86_64 emülatör için `DENEME=1 bash arac/derle.sh sine-test.apk` çalıştır. GITHUB_RUN_NUMBER Android sürümünü belirler. Testleri `node --test deneme/*.test.js` ile çalıştır.

## Lisanslar

Sine GPL-2.0-or-later. [VideoLAN libVLC 3.6.5](https://code.videolan.org/videolan/libvlcjni) dinamik bağlıdır. [LGPL 2.1](https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html). [VLC kaynakları](https://code.videolan.org/videolan/vlc). Yazı tipleri SIL OFL. Bu ürün TMDB API'sini kullanır ancak TMDB tarafından onaylanmamış veya sertifikalandırılmamıştır.
