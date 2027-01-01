import { useCallback, useEffect, useState } from 'react';
import { duraklar } from '../dersler';

const ANAHTAR = 'piton-bahcesi';

export interface Ilerleme {
  durak: string;
  biten: Record<string, boolean>;
  kodlar: Record<string, string>;
  ses: boolean;
  hizli: boolean;
}

const BOS: Ilerleme = { durak: duraklar[0].id, biten: {}, kodlar: {}, ses: true, hizli: false };

function oku(): Ilerleme {
  try {
    const kayit = JSON.parse(localStorage.getItem(ANAHTAR) ?? 'null');
    if (kayit?.biten && kayit?.kodlar) return { ...BOS, ...kayit };
  } catch {
    // Kayıt bozuksa ya da tarayıcı izin vermiyorsa baştan başla
  }
  return BOS;
}

type Yama = Partial<Ilerleme> | ((i: Ilerleme) => Partial<Ilerleme>);

/** Çocuğun ilerlemesi. Yalnızca bu tarayıcıda saklanır, hiçbir yere gönderilmez. */
export function useIlerleme() {
  const [ilerleme, setIlerleme] = useState(oku);

  useEffect(() => {
    try {
      localStorage.setItem(ANAHTAR, JSON.stringify(ilerleme));
    } catch {
      // Saklanamazsa oyun yine de çalışsın
    }
  }, [ilerleme]);

  const degistir = useCallback(
    (yama: Yama) => setIlerleme((i) => ({ ...i, ...(typeof yama === 'function' ? yama(i) : yama) })),
    [],
  );
  return { ilerleme, degistir };
}
