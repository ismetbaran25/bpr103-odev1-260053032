// Butun sayfalarda ortak olan isler: konsol satiri, tema, telefon menusu, sepet adedi.
import { temaOku, temaYaz, sepetOku } from "./depolama.js";

export const KIMLIK_SATIRI = "BPR103 Ödev 1 | İsmet Baran Kargaoğlu | 260053032";

export function kimlikYazdir() {
  console.log(KIMLIK_SATIRI);
}

// Temayi body'ye uygular ve buton yazisini gunceller
function temaUygula(tema, temaButonu) {
  const koyuMu = tema === "koyu";
  document.body.classList.toggle("koyu", koyuMu);
  temaButonu.textContent = koyuMu ? "Açık tema" : "Koyu tema";
}

function temayiBaslat() {
  const temaButonu = document.querySelector(".tema-butonu");
  // Ilk acilista kayit yoksa temaOku "acik" dondurur
  temaUygula(temaOku(), temaButonu);

  temaButonu.addEventListener("click", () => {
    const yeniTema = document.body.classList.contains("koyu") ? "acik" : "koyu";
    temaYaz(yeniTema);
    temaUygula(yeniTema, temaButonu);
  });
}

function telefonMenusunuBaslat() {
  const menuButonu = document.querySelector(".menu-butonu");
  const gezinme = document.querySelector(".ana-nav");

  menuButonu.addEventListener("click", () => {
    const acikMi = gezinme.classList.toggle("acik");
    menuButonu.setAttribute("aria-expanded", String(acikMi));
  });
}

// "Menu (3)" yazisindaki sayi: sepetteki adetlerin toplami
export function sepetAdediniGuncelle() {
  const sepet = sepetOku();
  let toplamAdet = 0;
  for (const satir of sepet) {
    toplamAdet += Number(satir.adet) || 0;
  }
  const sayac = document.querySelector(".sepet-adedi");
  sayac.textContent = `(${toplamAdet})`;
}

export function ortakBaslat() {
  temayiBaslat();
  telefonMenusunuBaslat();
  sepetAdediniGuncelle();
}
