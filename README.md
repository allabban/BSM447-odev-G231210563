# BSM447-odev
# Star Wars Ansiklopedisi (BSM447 Dönem Ödevi)

## Proje Bilgileri
* **Öğrenci No:** G231210563
* **Ad Soyad:** Abdullah Allabban
* **Ders:** BSM447 – Mobil Uygulama Geliştirme
* **Atanan Konu ve Varyant:** K24 – Star Wars Ansiklopedisi (Varyant c: Yıldız Gemileri / SWAPI)
* **Atanan Ek Kural:** Ek Kural #5 – Yükleniyor ve Hata Ekranı (`ActivityIndicator` ile yükleme göstergesi, ağ/sunucu hatalarında kullanıcı dostu hata mesajı ve `"Tekrar dene"` butonu) + Karanlık / Aydınlık Tema Desteği
* **Kalıcı Veri Depolama Yöntemi:** `@react-native-async-storage/async-storage` (Favori yıldız gemileri `@bsm447_k24_saved_starships`, tema tercihi `@bsm447_k24_theme` ve son arama sorgusu `@bsm447_k24_last_search` anahtarları ile yerel cihaz hafızasında kalıcı olarak saklanmaktadır.)

---

## Uygulama Özellikleri
* **Liste Ekranı (`ListScreen`):** SWAPI (`https://swapi.dev/api/starships/`) üzerinden yıldız gemilerini çeker; `"Daha fazla"` sayfalama butonu, anlık arama, A-Z sıralama, ters çevirme, liste/ızgara görünümü geçişi ve yükleniyor/hata yönetimi sunar.
* **Detay Ekranı (`DetailScreen`):** Seçilen yıldız gemisinin model, üretici, maliyet, sınıf ve mürettebat bilgilerini gösterir; `"unknown"` değerlerini `"Bilinmiyor"` olarak biçimlendirir ve gemiyi favorilere ekleyip çıkarır.
* **Kaydedilenler Ekranı (`SavedScreen`):** `AsyncStorage` üzerinde saklanan favori gemileri listeler, sekme odaklandığında (`useFocusEffect`) otomatik güncellenir ve detay ekranına geçiş sağlar.
* **Yan Menü (Drawer) ve Tema Desteği:** Sol üst menü üzerinden ekranlar arası geçiş ve kalıcı **Aydınlık / Karanlık Mod** geçişi yapılabilir.

---

## Kurulum ve Çalıştırma
```bash
npm install
npx expo start
