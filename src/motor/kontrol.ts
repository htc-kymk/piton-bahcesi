import type { Dunya, Gorev } from '../tipler';
import { kare, koordinat } from './dunya';
import { iskelet, sade } from './metin';

export interface Sonuc {
  basarili: boolean;
  mesaj: string;
}

/** Kod hatasız bittikten sonra görevin tamamlanıp tamamlanmadığına karar verir */
export function degerlendir(gorev: Gorev, d: Dunya, cikti: string[], kod: string): Sonuc {
  const olmadi = (mesaj: string): Sonuc => ({ basarili: false, mesaj });
  if (gorev.serbest) return olmadi('Kodun bitti. Beğendiysen değiştirip bir daha dene!');

  if (d.kaplumbaga) {
    const [kx, ky] = koordinat(d.kaplumbaga);
    if (Math.abs(kx - d.x) + Math.abs(ky - d.y) !== 1)
      return olmadi('Kaplumbağa seni duyamadı. Tam yanındaki kareye git.');
    if (gorev.merhabaDe && !cikti.some((s) => sade(s).includes('merhaba')))
      return olmadi('Kaplumbağa “Merhaba” demeni bekliyor.');
  }
  if (d.elmalar.size) return olmadi(`Hâlâ ${d.elmalar.size} elma duruyor. Hepsini yemelisin.`);
  if (d.yuva && d.yuva !== kare(d.x, d.y))
    return olmadi('Yuvaya varamadın. Kaç adım kaldığını say ve kodunu düzelt.');

  if (gorev.cevap) {
    const beklenen = [gorev.cevap(d)].flat().map(String);
    const soylenen = cikti.slice(-beklenen.length).map((s) => s.trim());
    if (sade(beklenen.join('\n')) !== sade(soylenen.join('\n'))) {
      if (!soylenen.length) return olmadi('Cevabı print ile söylemelisin.');
      if (beklenen.length > 1)
        return olmadi(
          `En son ${beklenen.length} satırda şunlar yazmalıydı: ${beklenen.join(', ')}. Sen şunları yazdın: ${soylenen.join(', ')}`,
        );
      return olmadi(`Son söylediğin “${soylenen[0]}”, ama doğru cevap ${beklenen[0]} olmalıydı. Kodunu kontrol et.`);
    }
  }

  const sadeKod = kod.split('\n').map(iskelet);
  if (gorev.sart && !gorev.sart.desen.test(sadeKod.join('\n'))) return olmadi(gorev.sart.ogut);
  const satirSayisi = sadeKod.filter((s) => s.trim()).length;
  if (gorev.enFazlaSatir && satirSayisi > gorev.enFazlaSatir)
    return olmadi(`Çalışıyor! Ama ${satirSayisi} satır yazdın. ${gorev.enFazlaSatir} satırda yapabilir misin?`);

  return { basarili: true, mesaj: 'Başardın! Kodun tam istediğin gibi çalıştı.' };
}
