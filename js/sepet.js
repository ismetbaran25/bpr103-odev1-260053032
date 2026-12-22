// Sepet islemleri. Bu fonksiyonlar sayfaya dokunmaz (document kullanmaz)
// ve gelen diziyi degistirmez; her zaman yeni bir dizi dondurur.

export const EN_FAZLA_ADET = 10;

export function sepeteEkle(sepet, id) {
  const mevcutSatir = sepet.find((satir) => satir.id === id);

  // Urun sepette yoksa yeni satir ekleyerek yeni dizi dondur
  if (!mevcutSatir) {
    return [...sepet, { id: id, adet: 1 }];
  }

  // Sinira ulasildiysa sepeti degistirmeden dondur (uyariyi menu.js gosterir)
  if (mevcutSatir.adet >= EN_FAZLA_ADET) {
    return sepet;
  }

  // Urun varsa yalnizca o satirin adedini bir artir
  return sepet.map((satir) =>
    satir.id === id ? { ...satir, adet: satir.adet + 1 } : satir
  );
}

export function adetArtir(sepet, id) {
  const satir = sepet.find((s) => s.id === id);
  if (!satir || satir.adet >= EN_FAZLA_ADET) {
    return sepet;
  }
  return sepet.map((s) => (s.id === id ? { ...s, adet: s.adet + 1 } : s));
}

export function adetAzalt(sepet, id) {
  const satir = sepet.find((s) => s.id === id);
  if (!satir) {
    return sepet;
  }
  // Adet 1 iken azaltilirsa satir sepetten cikar
  if (satir.adet <= 1) {
    return urunuCikar(sepet, id);
  }
  return sepet.map((s) => (s.id === id ? { ...s, adet: s.adet - 1 } : s));
}

export function urunuCikar(sepet, id) {
  return sepet.filter((s) => s.id !== id);
}

// Toplam adet ve toplam tutari bir nesne olarak dondurur
export function sepetToplami(sepet, menu) {
  let adet = 0;
  let tutar = 0;
  for (const satir of sepet) {
    const urun = menu.find((u) => u.id === satir.id);
    if (urun) {
      adet += satir.adet;
      tutar += urun.fiyat * satir.adet;
    }
  }
  return { adet, tutar };
}
