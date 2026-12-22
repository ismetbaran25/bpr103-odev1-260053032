# BPR 103 Ödev 1 – Sahil Kafesi Web Sitesi

- Ders Kodu: BPR 103
- Ders Adı: Web Tasarımı ve Kodlama
- Dönem: 2026-2027 Güz
- Öğretim Elemanı: Öğr. Gör. Hüseyin Umut Yüksel
- Ödev No: 1
- Ödev Adı: Sahil Kafesi Web Sitesi
- Öğrenci Adı Soyadı: İsmet Baran Kargaoğlu
- Öğrenci No: 260053032
- Program: Bilgisayar Programcılığı
- GitHub Kullanıcı Adı: ismetbaran25
- GitHub Repo Linki: https://github.com/ismetbaran25/bpr103-odev1-260053032
- Yayın Adresi: https://ismetbaran25.github.io/bpr103-odev1-260053032/

## Kafe hakkında

**Steel Series**, Alanya'da Güllerpınarı sahilinde, kumun üzerine kurulmuş küçük bir kahve dükkânıdır. Çekirdeklerini kendisi kavurur, limonatasından tatlılarına kadar her şeyi yerel ürünlerle hazırlar. Sabah yüzmesinden gün batımına kadar denize sıfır bir mola yeri olmayı hedefler.

## Ekran görüntüleri

Geniş ekran (1280px):

![Ana sayfa geniş ekran](ekran-goruntuleri/anasayfa-genis.png)

Telefon (375px):

![Ana sayfa telefon](ekran-goruntuleri/anasayfa-telefon.png)

## Özellikler

- Dört sayfa: Ana sayfa, Menü, Hakkımızda, İletişim
- Açık ve koyu tema; tercih `localStorage`'da saklanır
- Telefonda "☰ Sayfalar" butonuyla açılıp kapanan gezinme menüsü
- Gezinmede sepetteki toplam ürün adedi: `Menü (3)`
- Saate göre "Şu an açığız / kapalıyız" rozeti
- Rastgele "Günün önerisi" (aynı ürün art arda gelmez) ve veriden oluşturulan "Öne çıkanlar"
- 16 ürünlük menü: kategori filtresi, "Yalnızca vejetaryen" butonu ve büyük-küçük harf duyarsız arama birlikte çalışır
- Özet satırı: gösterilen ürün sayısı ve en uygun ürün
- Sepet: adet artırma/azaltma, çıkarma, en fazla 10 adet sınırı, toplam tutar, sepeti boşaltma
- Sepet ve seçili filtre sayfa yenilenince geri gelir
- Masa ayırtma formu: JavaScript ile toplu hata listesi, hatalı alanlarda kırmızı kenarlık, not karakter sayacı
- "Son taleplerim" listesi (en fazla 5 talep) ve talep iptali

## Kullanılan teknolojiler

- HTML5 (anlamsal etiketler)
- CSS3 (CSS değişkenleri, Flexbox, Grid, medya sorguları, önce mobil yaklaşımı)
- JavaScript (ES modülleri, DOM, `localStorage`)
- Git ve GitHub Pages
- Google Fonts

## Kaynaklar ve lisanslar

| Kaynak | Nereden | Lisans |
| --- | --- | --- |
| `img/karsilama.svg`, `img/hikaye.svg`, `img/favicon.svg` | Kendi çizimim (SVG kodu ile) | Kendi çizimim |
| `img/menu/*.svg` (16 ürün görseli) | Kendi çizimim (SVG kodu ile, emoji simgeler) | Kendi çizimim |
| `img/galeri/*.svg` (6 galeri görseli) | Kendi çizimim (SVG kodu ile) | Kendi çizimim |
| `img/ekip/*.svg` (3 ekip çizimi) | Kendi çizimim (SVG kodu ile); gerçek kişi fotoğrafı kullanılmadı | Kendi çizimim |
| Bai Jamjuree yazı tipi | Google Fonts – https://fonts.google.com/specimen/Bai+Jamjuree | SIL Open Font License |
| Inter yazı tipi | Google Fonts – https://fonts.google.com/specimen/Inter | SIL Open Font License |

Görsellerdeki emoji simgeleri, görüntüleyen cihazın sistem emoji yazı tipiyle çizilir.
