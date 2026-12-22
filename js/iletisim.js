// Iletisim sayfasinin giris dosyasi: masa ayirtma formu ve "Son taleplerim" listesi.
import { kimlikYazdir, ortakBaslat } from "./ortak.js";
import { talepleriOku, talepleriYaz } from "./depolama.js";

kimlikYazdir();
ortakBaslat();

const NOT_SINIRI = 200;
const GOSTERILECEK_TALEP = 5;

const form = document.querySelector(".rezervasyon-formu");
const hataListesi = document.querySelector(".hata-listesi");
const onayMesaji = document.querySelector(".onay-mesaji");
const talepListesi = document.querySelector(".talep-listesi");
const notSayaci = document.querySelector(".not-sayaci");

const adSoyadAlani = document.querySelector("#adSoyad");
const epostaAlani = document.querySelector("#eposta");
const tarihAlani = document.querySelector("#tarih");
const kisiAlani = document.querySelector("#kisiSayisi");
const notAlani = document.querySelector("#not");
const onayKutusu = document.querySelector("#onay");

// input type="date" ile ayni bicim: 2026-12-20
function bugununTarihi() {
  return new Date().toLocaleDateString("en-CA");
}

tarihAlani.min = bugununTarihi();

// --- Not sayaci ---
function sayaciGuncelle() {
  const uzunluk = notAlani.value.length;
  notSayaci.textContent = `${uzunluk} / ${NOT_SINIRI}`;
  notSayaci.classList.toggle("hatali", uzunluk > NOT_SINIRI);
}

notAlani.addEventListener("input", sayaciGuncelle);

// --- Dogrulama: butun kurallar tek seferde denetlenir ---
function formuDenetle(degerler) {
  const hatalar = [];

  // [alan, gecerliMi, mesaj]
  const kurallar = [
    [
      adSoyadAlani,
      degerler.adSoyad.length >= 5 && degerler.adSoyad.includes(" "),
      "Ad soyad en az 5 karakter olmalı ve ad ile soyad arasında boşluk bulunmalı.",
    ],
    [
      epostaAlani,
      degerler.eposta.includes("@") && degerler.eposta.includes("."),
      "Geçerli bir e-posta adresi yazın (@ ve . içermeli).",
    ],
    [
      tarihAlani,
      degerler.tarih !== "" && !(degerler.tarih < bugununTarihi()),
      "Bir tarih seçin; tarih bugünden önce olamaz.",
    ],
    [
      kisiAlani,
      Number.isInteger(degerler.kisiSayisi) && degerler.kisiSayisi >= 1 && degerler.kisiSayisi <= 12,
      "Kişi sayısı 1 ile 12 arasında bir tam sayı olmalı.",
    ],
    [
      notAlani,
      degerler.not.length <= NOT_SINIRI,
      `Not en fazla ${NOT_SINIRI} karakter olabilir.`,
    ],
    [
      onayKutusu,
      onayKutusu.checked,
      "Kişisel verilerin kullanımı için onay kutusunu işaretleyin.",
    ],
  ];

  for (const [alan, gecerliMi, mesaj] of kurallar) {
    // Duzelen alanlarin hatali sinifi kalkar, hatali olanlara eklenir
    alan.classList.toggle("hatali", !gecerliMi);
    if (!gecerliMi) {
      hatalar.push(mesaj);
    }
  }
  return hatalar;
}

function hatalariGoster(hatalar) {
  hataListesi.textContent = "";
  for (const hata of hatalar) {
    const li = document.createElement("li");
    li.textContent = hata;
    hataListesi.append(li);
  }
}

// --- Son taleplerim ---
function talepleriCiz() {
  const talepler = talepleriOku();
  talepListesi.textContent = "";

  if (talepler.length === 0) {
    const bos = document.createElement("li");
    bos.classList.add("talep-bos");
    bos.textContent = "Henüz bir talebiniz yok.";
    talepListesi.append(bos);
    return;
  }

  const adet = Math.min(talepler.length, GOSTERILECEK_TALEP);
  for (let i = 0; i < adet; i++) {
    const talep = talepler[i];
    const li = document.createElement("li");
    li.classList.add("talep");

    const bilgi = document.createElement("div");
    bilgi.classList.add("talep-bilgi");
    const baslik = document.createElement("p");
    baslik.classList.add("talep-baslik");
    baslik.textContent = `${talep.tarih} · ${talep.kisiSayisi} kişi · ${talep.adSoyad}`;
    bilgi.append(baslik);

    if (talep.not) {
      const not = document.createElement("p");
      not.classList.add("talep-notu");
      // Kullanicinin yazdigi metin: yalnizca textContent
      not.textContent = talep.not;
      bilgi.append(not);
    }

    const iptal = document.createElement("button");
    iptal.type = "button";
    iptal.classList.add("buton", "buton-ikincil", "iptal-butonu");
    iptal.dataset.id = talep.id;
    iptal.textContent = "İptal et";

    li.append(bilgi, iptal);
    talepListesi.append(li);
  }
}

talepListesi.addEventListener("click", (olay) => {
  const buton = olay.target.closest(".iptal-butonu");
  if (!buton) {
    return;
  }
  const id = Number(buton.dataset.id);
  const kalanlar = talepleriOku().filter((talep) => talep.id !== id);
  talepleriYaz(kalanlar);
  talepleriCiz();
});

// --- Form gonderimi ---
form.addEventListener("submit", (olay) => {
  olay.preventDefault();

  const kisiMetni = kisiAlani.value.trim();
  const degerler = {
    adSoyad: adSoyadAlani.value.trim(),
    eposta: epostaAlani.value.trim(),
    tarih: tarihAlani.value.trim(),
    kisiSayisi: kisiMetni === "" ? NaN : Number(kisiMetni),
    not: notAlani.value.trim(),
  };

  const hatalar = formuDenetle(degerler);
  hatalariGoster(hatalar);

  if (hatalar.length > 0) {
    onayMesaji.textContent = "";
    return;
  }

  onayMesaji.textContent = `Sayın ${degerler.adSoyad}, ${degerler.tarih} tarihi için ${degerler.kisiSayisi} kişilik masa talebiniz alındı.`;

  const yeniTalep = {
    id: Date.now(),
    adSoyad: degerler.adSoyad,
    eposta: degerler.eposta,
    tarih: degerler.tarih,
    kisiSayisi: degerler.kisiSayisi,
    not: degerler.not,
  };
  // En yeni talep dizinin basina eklenir
  talepleriYaz([yeniTalep, ...talepleriOku()]);
  talepleriCiz();

  form.reset();
  onayKutusu.checked = false;
  sayaciGuncelle();
});

sayaciGuncelle();
talepleriCiz();
