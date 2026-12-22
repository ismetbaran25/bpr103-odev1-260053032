// Ana sayfanin giris dosyasi
import { kimlikYazdir, ortakBaslat } from "./ortak.js";
import { menu } from "./menuVerisi.js";

kimlikYazdir();
ortakBaslat();

// --- "Acik miyiz?" rozeti ---
const ACILIS_SAATI = 8;
const KAPANIS_SAATI = 23;

function rozetiGuncelle() {
  const rozet = document.querySelector(".rozet");
  const saat = new Date().getHours();
  const acikMi = saat >= ACILIS_SAATI && saat < KAPANIS_SAATI;

  rozet.classList.remove("rozet-acik", "rozet-kapali");
  if (acikMi) {
    rozet.textContent = "Şu an açığız";
    rozet.classList.add("rozet-acik");
  } else {
    const acilisMetni = String(ACILIS_SAATI).padStart(2, "0");
    rozet.textContent = `Şu an kapalıyız · ${acilisMetni}.00'de açılıyoruz`;
    rozet.classList.add("rozet-kapali");
  }
}

// --- Gunun onerisi ---
const oneriAlani = document.querySelector(".oneri-alani");
const baskaOnerButonu = document.querySelector(".baska-oner");
let gosterilenIndeks = -1;

function rastgeleIndeksSec() {
  let yeniIndeks;
  // Yeni secilen urun ekrandakiyle asla ayni olmasin
  do {
    yeniIndeks = Math.floor(Math.random() * menu.length);
  } while (yeniIndeks === gosterilenIndeks);
  return yeniIndeks;
}

function oneriyiCiz() {
  gosterilenIndeks = rastgeleIndeksSec();
  const urun = menu[gosterilenIndeks];

  const kart = document.createElement("article");
  kart.classList.add("oneri-karti");

  const gorsel = document.createElement("img");
  gorsel.src = urun.gorsel;
  gorsel.alt = urun.ad;
  gorsel.width = 400;
  gorsel.height = 300;

  const govde = document.createElement("div");
  govde.classList.add("oneri-govde");
  const baslik = document.createElement("h3");
  baslik.textContent = urun.ad;
  const aciklama = document.createElement("p");
  aciklama.textContent = urun.aciklama;
  const fiyat = document.createElement("p");
  fiyat.classList.add("urun-fiyat");
  fiyat.textContent = `${urun.fiyat} TL`;
  govde.append(baslik, aciklama, fiyat);

  kart.append(gorsel, govde);
  oneriAlani.textContent = "";
  oneriAlani.append(kart);
}

// --- One cikanlar: yeni: true olan urunler ---
function oneCikanlariCiz() {
  const kapsayici = document.querySelector(".one-cikanlar-listesi");
  const yeniUrunler = menu.filter((urun) => urun.yeni);

  for (const urun of yeniUrunler) {
    const kart = document.createElement("article");
    kart.classList.add("mini-kart");

    const gorsel = document.createElement("img");
    gorsel.src = urun.gorsel;
    gorsel.alt = urun.ad;
    gorsel.width = 400;
    gorsel.height = 300;
    gorsel.loading = "lazy";

    const baslik = document.createElement("h3");
    baslik.textContent = urun.ad;
    const fiyat = document.createElement("p");
    fiyat.classList.add("urun-fiyat");
    fiyat.textContent = `${urun.fiyat} TL`;

    kart.append(gorsel, baslik, fiyat);
    kapsayici.append(kart);
  }
}

baskaOnerButonu.addEventListener("click", oneriyiCiz);

rozetiGuncelle();
oneriyiCiz();
oneCikanlariCiz();
