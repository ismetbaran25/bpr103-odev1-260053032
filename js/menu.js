// Menu sayfasinin giris dosyasi: ogeleri secer, olaylari baglar.
import { kimlikYazdir, ortakBaslat, sepetAdediniGuncelle } from "./ortak.js";
import { menu, kategoriAdlari } from "./menuVerisi.js";
import { sepetOku, sepetYaz, filtreOku, filtreYaz } from "./depolama.js";
import { sepeteEkle, adetArtir, adetAzalt, urunuCikar, EN_FAZLA_ADET } from "./sepet.js";
import { kartlariCiz, filtreButonlariniCiz, ozetiYaz, sepetiCiz } from "./menuEkrani.js";

kimlikYazdir();
ortakBaslat();

// Sayfadaki ogeler
const urunListesi = document.querySelector(".urun-listesi");
const filtreAlani = document.querySelector(".kategori-filtreleri");
const vejetaryenButonu = document.querySelector(".vejetaryen-butonu");
const aramaKutusu = document.querySelector(".arama-kutusu");
const ozetAlani = document.querySelector(".ozet-satiri");
const sepetListesi = document.querySelector(".sepet-listesi");
const sepetToplamAlani = document.querySelector(".sepet-toplam");
const sepetUyarisi = document.querySelector(".sepet-uyari");
const bosaltButonu = document.querySelector(".sepeti-bosalt");

const SINIR_MESAJI = `Bir üründen en fazla ${EN_FAZLA_ADET} adet ekleyebilirsiniz.`;

// Sayfanin durumu: localStorage'dan gelir, kayit yoksa varsayilanlar kullanilir
let sepet = sepetOku();
const kayitliFiltre = filtreOku();
let seciliKategori = kategoriAdlari[kayitliFiltre.kategori] ? kayitliFiltre.kategori : "tumu";
let yalnizcaVejetaryen = kayitliFiltre.vejetaryen === true;

// Kategori, vejetaryen ve arama kosullarinin UCU birden saglanmali
function urunleriSuz() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

  return menu.filter((urun) => {
    const kategoriUyuyor = seciliKategori === "tumu" || urun.kategori === seciliKategori;
    const vejetaryenUyuyor = !yalnizcaVejetaryen || urun.vejetaryen;
    const urunMetni = `${urun.ad} ${urun.aciklama}`.toLocaleLowerCase("tr");
    const aramaUyuyor = aranan === "" || urunMetni.includes(aranan);
    return kategoriUyuyor && vejetaryenUyuyor && aramaUyuyor;
  });
}

function listeyiGuncelle() {
  const gosterilenler = urunleriSuz();
  kartlariCiz(urunListesi, gosterilenler);
  ozetiYaz(ozetAlani, gosterilenler);
}

function filtreyiKaydet() {
  filtreYaz({ kategori: seciliKategori, vejetaryen: yalnizcaVejetaryen });
}

function sepetiGuncelle(yeniSepet) {
  sepet = yeniSepet;
  sepetYaz(sepet);
  sepetiCiz(sepetListesi, sepetToplamAlani, sepet, menu);
  sepetAdediniGuncelle();
}

// Sepet fonksiyonu ayni diziyi dondurduyse sinira ulasilmistir
function sepetIslemiYap(yeniSepet, sinirKontrolu) {
  if (sinirKontrolu && yeniSepet === sepet) {
    sepetUyarisi.textContent = SINIR_MESAJI;
    return;
  }
  sepetUyarisi.textContent = "";
  sepetiGuncelle(yeniSepet);
}

// --- Olaylar ---

filtreAlani.addEventListener("click", (olay) => {
  const buton = olay.target.closest(".filtre-butonu");
  if (!buton) {
    return;
  }
  seciliKategori = buton.dataset.kategori;
  for (const b of filtreAlani.querySelectorAll(".filtre-butonu")) {
    b.classList.toggle("secili", b === buton);
  }
  filtreyiKaydet();
  listeyiGuncelle();
});

vejetaryenButonu.addEventListener("click", () => {
  yalnizcaVejetaryen = !yalnizcaVejetaryen;
  vejetaryenButonu.classList.toggle("secili", yalnizcaVejetaryen);
  vejetaryenButonu.setAttribute("aria-pressed", String(yalnizcaVejetaryen));
  filtreyiKaydet();
  listeyiGuncelle();
});

aramaKutusu.addEventListener("input", listeyiGuncelle);

urunListesi.addEventListener("click", (olay) => {
  const buton = olay.target.closest(".sepete-ekle");
  if (!buton) {
    return;
  }
  // dataset degeri metindir ("3"); === ile karsilastirmak icin sayiya ceviriyoruz
  const id = Number(buton.dataset.id);
  sepetIslemiYap(sepeteEkle(sepet, id), true);
});

sepetListesi.addEventListener("click", (olay) => {
  const buton = olay.target.closest(".sepet-butonu");
  if (!buton) {
    return;
  }
  const id = Number(buton.dataset.id);
  const islem = buton.dataset.islem;

  if (islem === "artir") {
    sepetIslemiYap(adetArtir(sepet, id), true);
  } else if (islem === "azalt") {
    sepetIslemiYap(adetAzalt(sepet, id), false);
  } else if (islem === "cikar") {
    sepetIslemiYap(urunuCikar(sepet, id), false);
  }
});

bosaltButonu.addEventListener("click", () => {
  sepetIslemiYap([], false);
});

// --- Ilk cizim ---
filtreButonlariniCiz(filtreAlani, kategoriAdlari, seciliKategori);
vejetaryenButonu.classList.toggle("secili", yalnizcaVejetaryen);
vejetaryenButonu.setAttribute("aria-pressed", String(yalnizcaVejetaryen));
listeyiGuncelle();
sepetiCiz(sepetListesi, sepetToplamAlani, sepet, menu);
