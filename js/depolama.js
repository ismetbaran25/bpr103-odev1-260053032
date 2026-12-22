// localStorage okuma ve yazma islemleri.
// localStorage yalnizca metin saklar: yazarken JSON.stringify, okurken JSON.parse kullaniyoruz.

const ANAHTAR_TEMA = "steelSeries.tema";
const ANAHTAR_SEPET = "steelSeries.sepet";
const ANAHTAR_FILTRE = "steelSeries.filtre";
const ANAHTAR_TALEPLER = "steelSeries.talepler";

// Kayit yoksa ya da bozuksa varsayilan degeri dondurur; boylece ilk acilista site hata vermez.
function jsonOku(anahtar, varsayilan) {
  const metin = localStorage.getItem(anahtar);
  if (metin === null) {
    return varsayilan;
  }
  try {
    return JSON.parse(metin);
  } catch (hata) {
    console.warn(`"${anahtar}" kaydı okunamadı, varsayılan değer kullanılıyor.`, hata.message);
    return varsayilan;
  }
}

function jsonYaz(anahtar, deger) {
  localStorage.setItem(anahtar, JSON.stringify(deger));
}

// Tema: "acik" ya da "koyu" metni
export function temaOku() {
  return localStorage.getItem(ANAHTAR_TEMA) || "acik";
}

export function temaYaz(tema) {
  localStorage.setItem(ANAHTAR_TEMA, tema);
}

// Sepet: [{ id, adet }, ...]
export function sepetOku() {
  const sepet = jsonOku(ANAHTAR_SEPET, []);
  return Array.isArray(sepet) ? sepet : [];
}

export function sepetYaz(sepet) {
  jsonYaz(ANAHTAR_SEPET, sepet);
}

// Filtre: { kategori, vejetaryen }
export function filtreOku() {
  const varsayilan = { kategori: "tumu", vejetaryen: false };
  const filtre = jsonOku(ANAHTAR_FILTRE, varsayilan);
  return { ...varsayilan, ...filtre };
}

export function filtreYaz(filtre) {
  jsonYaz(ANAHTAR_FILTRE, filtre);
}

// Masa talepleri: [{ id, adSoyad, eposta, tarih, kisiSayisi, not }, ...]
export function talepleriOku() {
  const talepler = jsonOku(ANAHTAR_TALEPLER, []);
  return Array.isArray(talepler) ? talepler : [];
}

export function talepleriYaz(talepler) {
  jsonYaz(ANAHTAR_TALEPLER, talepler);
}
