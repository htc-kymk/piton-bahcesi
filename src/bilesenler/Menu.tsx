import { useEffect, useRef } from 'react';
import { duraklar, gorevSayisi, konular } from '../dersler';
import type { Durak } from '../tipler';

interface Ozellikler {
  durak: Durak;
  biten: Record<string, boolean>;
  ses: boolean;
  hizli: boolean;
  onGit: (durakNo: number) => void;
  onSes: () => void;
  onHiz: () => void;
}

const konuAdlari = [...konular.map((k) => k.ad), 'Serbest bahçe'];

export function Menu({ durak, biten, ses, hizli, onGit, onSes, onHiz }: Ozellikler) {
  const konuMenusu = useRef<HTMLElement>(null);
  const bitenSayisi = duraklar.filter((d) => d.tur === 'gorev' && d.no && biten[d.id]).length;
  const konuBitti = (no: number) => konular[no]?.gorevler.every((g) => biten[g.id]) ?? false;

  useEffect(() => {
    const menu = konuMenusu.current!;
    const dugme = menu.children[durak.konuNo] as HTMLElement;
    menu.scrollLeft = dugme.offsetLeft - menu.offsetLeft - menu.clientWidth / 2 + dugme.offsetWidth / 2;
  }, [durak.konuNo]);

  return (
    <>
      <header>
        <h1>Piton Bahçesi</h1>
        <p>
          {konular[durak.konuNo]?.seviye ?? 'Serbest'} bölüm. {gorevSayisi} görevden {bitenSayisi} tanesi tamam
        </p>
        <button aria-pressed={ses} onClick={onSes}>{ses ? 'Ses açık' : 'Ses kapalı'}</button>
        <button aria-pressed={hizli} onClick={onHiz}>{hizli ? 'Hız: hızlı' : 'Hız: normal'}</button>
      </header>
      <nav className="konular" aria-label="Konular" ref={konuMenusu}>
        {konuAdlari.map((ad, no) => (
          <button
            key={ad}
            className={konuBitti(no) ? 'bitti' : undefined}
            aria-current={no === durak.konuNo || undefined}
            onClick={() => onGit(duraklar.findIndex((d) => d.konuNo === no))}
          >
            {ad}
          </button>
        ))}
      </nav>
      {durak.konuNo < konular.length && (
        <nav className="konu-ici" aria-label="Bu konunun dersi ve görevleri">
          {duraklar.map((d, i) =>
            d.konuNo !== durak.konuNo ? null : (
              <button
                key={d.id}
                className={biten[d.id] ? 'bitti' : undefined}
                aria-current={d.id === durak.id ? 'step' : undefined}
                onClick={() => onGit(i)}
              >
                {d.tur === 'ders' ? 'Ders' : `Görev ${d.no}`}
              </button>
            ),
          )}
        </nav>
      )}
    </>
  );
}
