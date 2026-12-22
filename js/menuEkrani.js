// Menu sayfasinda kartlari, filtre butonlarini, ozet satirini ve sepeti sayfaya cizer.
import { sepetToplami } from "./sepet.js";

function urunKartiOlustur(urun) {
  const kart = document.createElement("article");
  kart.classList.add("urun-karti");

  if (urun.yeni) {
    const yeniEtiketi = document.createElement("span");
    yeniEtiketi.classList.add("etiket-yeni");
    yeniEtiketi.textContent = "Yeni";
    kart.append(yeniEtiketi);
  }

  const gorsel = document.createElement("img");
  gorsel.classList.add("urun-gorsel");
  gorsel.src = urun.gorsel;
  gorsel.alt = urun.ad;
  gorsel.width = 400;
  gorsel.height = 300;
  gorsel.loading = "lazy";

  const govde = document.createElement("div");
  govde.classList.add("urun-govde");

  const baslik = document.createElement("h3");
  baslik.textContent = urun.ad;

  const aciklama = document.createElement("p");
  aciklama.classList.add("urun-aciklama");
  aciklama.textContent = urun.aciklama;

  const altSatir = document.createElement("div");
  altSatir.classList.add("urun-alt-satir");

  const fiyat = document.createElement("p");
  fiyat.classList.add("urun-fiyat");
  fiyat.textContent = `${urun.fiyat} TL`;
  altSatir.append(fiyat);

  if (urun.vejetaryen) {
    const vejetaryenEtiketi = document.createElement("span");
    vejetaryenEtiketi.classList.add("etiket-vejetaryen");
    vejetaryenEtiketi.textContent = "Vejetaryen";
    altSatir.append(vejetaryenEtiketi);
  }

  const buton = document.createElement("button");
  buton.type = "button";
  buton.classList.add("buton", "sepete-ekle");
  buton.dataset.id = urun.id;
  buton.textContent = "Sepete ekle";

  govde.append(baslik, aciklama, altSatir, buton);
  kart.append(gorsel, govde);
  return kart;
}

export function kartlariCiz(kapsayici, urunler) {
  kapsayici.textContent = "";

  if (urunler.length === 0) {
    const bosMesaj = document.createElement("p");
    bosMesaj.classList.add("bos-mesaj");
    bosMesaj.textContent = "Aradığınız özelliklerde ürün bulunamadı.";
    kapsayici.append(bosMesaj);
    return;
  }

  for (const urun of urunler) {
    kapsayici.append(urunKartiOlustur(urun));
  }
}

export function filtreButonlariniCiz(kapsayici, kategoriAdlari, seciliKategori) {
  kapsayici.textContent = "";
  const secenekler = [["tumu", "Tümü"], ...Object.entries(kategoriAdlari)];

  for (const [deger, yazi] of secenekler) {
    const buton = document.createElement("button");
    buton.type = "button";
    buton.classList.add("filtre-butonu");
    buton.dataset.kategori = deger;
    buton.textContent = yazi;
    if (deger === seciliKategori) {
      buton.classList.add("secili");
    }
    kapsayici.append(buton);
  }
}

// "7 urun gosteriliyor · En uygun: Turk kahvesi (60 TL)"
export function ozetiYaz(ozetAlani, urunler) {
  if (urunler.length === 0) {
    ozetAlani.textContent = "0 ürün gösteriliyor";
    return;
  }

  // En dusuk fiyatli urunu bir donguyle buluyoruz
  let enUygun = urunler[0];
  for (const urun of urunler) {
    if (urun.fiyat < enUygun.fiyat) {
      enUygun = urun;
    }
  }
  ozetAlani.textContent = `${urunler.length} ürün gösteriliyor · En uygun: ${enUygun.ad} (${enUygun.fiyat} TL)`;
}

function sepetButonuOlustur(yazi, islem, id, etiket) {
  const buton = document.createElement("button");
  buton.type = "button";
  buton.classList.add("sepet-butonu");
  buton.dataset.islem = islem;
  buton.dataset.id = id;
  buton.textContent = yazi;
  buton.setAttribute("aria-label", etiket);
  return buton;
}

export function sepetiCiz(liste, toplamAlani, sepet, menu) {
  liste.textContent = "";

  if (sepet.length === 0) {
    const bos = document.createElement("li");
    bos.classList.add("sepet-bos");
    bos.textContent = "Sepetiniz boş.";
    liste.append(bos);
  }

  for (const satir of sepet) {
    const urun = menu.find((u) => u.id === satir.id);
    if (!urun) {
      continue;
    }

    const li = document.createElement("li");
    li.classList.add("sepet-satiri");

    const ad = document.createElement("span");
    ad.classList.add("sepet-urun-adi");
    ad.textContent = urun.ad;

    const adetKutusu = document.createElement("div");
    adetKutusu.classList.add("adet-kontrol");
    const adet = document.createElement("span");
    adet.classList.add("sepet-adet");
    adet.textContent = satir.adet;
    adetKutusu.append(
      sepetButonuOlustur("−", "azalt", urun.id, `${urun.ad} adedini azalt`),
      adet,
      sepetButonuOlustur("+", "artir", urun.id, `${urun.ad} adedini artır`)
    );

    const satirToplami = document.createElement("span");
    satirToplami.classList.add("satir-toplami");
    satirToplami.textContent = `${urun.fiyat * satir.adet} TL`;

    const cikar = sepetButonuOlustur("Çıkar", "cikar", urun.id, `${urun.ad} ürününü sepetten çıkar`);
    cikar.classList.add("cikar-butonu");

    li.append(ad, adetKutusu, satirToplami, cikar);
    liste.append(li);
  }

  const toplam = sepetToplami(sepet, menu);
  toplamAlani.textContent = `Toplam: ${toplam.adet} ürün · ${toplam.tutar} TL`;
}
