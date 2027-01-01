import { memo } from 'react';
import { parcala } from '../motor/metin';

export type Vurgu = { satir: number; tur: 'calisan' | 'hatali' } | null;

const Satir = memo(({ metin, sinif }: { metin: string; sinif?: string }) => (
  <div className={sinif}>
    {metin ? parcala(metin).map((p, i) => (p.tur ? <span key={i} className={`k-${p.tur}`}>{p.metin}</span> : p.metin)) : ' '}
  </div>
));

/** Renklendirilmiş kod satırları */
export function KodSatirlari({ kod, vurgu }: { kod: string; vurgu?: Vurgu }) {
  return kod.split('\n').map((s, i) => <Satir key={i} metin={s} sinif={vurgu?.satir === i + 1 ? vurgu.tur : undefined} />);
}

export const KodKutusu = ({ kod }: { kod: string }) => (
  <pre className="kod-kutusu">
    <KodSatirlari kod={kod} />
  </pre>
);
