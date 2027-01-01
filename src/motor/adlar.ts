/*
 * Skulpt yalnızca ASCII adları tanıyor, oysa Python'da "sayı" geçerli bir ad.
 * Çalıştırmadan önce Türkçe harfleri kodlar, hata mesajlarında geri çeviririz.
 */
const kodla = (s: string) =>
  s.replace(/[^\x00-\x7f]/g, (h) => (/\p{L}/u.test(h) ? '_u' + h.charCodeAt(0).toString(16).padStart(4, '0') : h));

export const adlariCoz = (s: string) =>
  s.replace(/_u([0-9a-f]{4})/g, (_, onalti: string) => String.fromCharCode(parseInt(onalti, 16)));

/** Yazılara ve yorumlara dokunmaz; f-string içindeki {ad} kısımlarını da kodlar */
export const adlariKodla = (satir: string) =>
  satir.replace(/#.*|\bf("[^"]*"|'[^']*')|"[^"]*"|'[^']*'|[^\x00-\x7f]/g, (m, fYazi?: string) => {
    if (fYazi) return m.replace(/\{[^}]*\}/g, kodla);
    return /^["'#]/.test(m) ? m : kodla(m);
  });
