import { useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from 'react';
import { SATIR, SUTUN } from '../motor/dunya';
import { sesler } from '../motor/ses';
import type { Dunya, Hareket, Kare } from '../tipler';
import { Cali, Elma, Kaplumbaga, PitonBasi, Tas, Yuva } from './Cizimler';

export interface OynatmaAyari {
  iptal: AbortSignal;
  /** Oynatırken değişebildiği için her harekette yeniden okunur */
  ayar: () => { hizli: boolean; ses: boolean };
  onSatir: (satir: number) => void;
  onYaz: (metin: string) => void;
}

export interface BahceKolu {
  oynat(hareketler: Hareket[], ayar: OynatmaAyari): Promise<void>;
}

type Nokta = [number, number];
const orta = (x: number, y: number): Nokta => [x * 100 + 50, y * 100 + 50];

const ILK_BOY = 80;
const EN_UZUN_BOY = 520;
const ELMA_BOYU = 55;

const bekle = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** 0'dan 1'e giden bir canlandırma; sekme gizliyse ya da hareket istenmiyorsa doğrudan sona atlar */
function canlandir(ms: number, iptal: AbortSignal, ciz: (oran: number) => void): Promise<void> {
  if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ciz(1);
    return bekle(ms);
  }
  return new Promise((bitti) => {
    const basla = performance.now();
    const kare = (t: number) => {
      if (iptal.aborted) return bitti();
      const oran = Math.min(1, Math.max(0, (t - basla) / ms));
      ciz(oran);
      if (oran < 1) requestAnimationFrame(kare);
      else bitti();
    };
    requestAnimationFrame(kare);
  });
}

/**
 * Oyun tahtası. Her çalıştırmada yeni bir `key` ile baştan kurulur. Piton saniyede
 * 60 kez çizildiği için React durumundan değil, doğrudan SVG üzerinden güncellenir.
 */
export function Bahce({ ref, dunya }: { ref: Ref<BahceKolu>; dunya: Dunya }) {
  const [yenen, setYenen] = useState<Kare[]>([]);
  const [cizgiler, setCizgiler] = useState<{ d: string; renk: string }[]>([]);
  const [soz, setSoz] = useState<{ metin: string; x: number; y: number } | null>(null);
  const govde = useRef<SVGGElement>(null);
  const bas = useRef<SVGGElement>(null);

  const [bx, by] = orta(dunya.baslangic.x, dunya.baslangic.y);
  const piton = useRef({ iz: [[bx - ILK_BOY, by], [bx, by]] as Nokta[], boy: ILK_BOY, aci: 0 });

  const pitonuCiz = () => {
    const { iz, boy, aci } = piton.current;
    const noktalar: Nokta[] = [iz[iz.length - 1]];
    let kalan = boy;
    for (let i = iz.length - 1; i > 0 && kalan > 0; i--) {
      const [a, b] = [iz[i], iz[i - 1]];
      const uzunluk = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (!uzunluk) continue;
      const oran = Math.min(1, kalan / uzunluk);
      noktalar.push([a[0] + (b[0] - a[0]) * oran, a[1] + (b[1] - a[1]) * oran]);
      kalan -= uzunluk;
    }
    const yol = 'M' + noktalar.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
    for (const p of govde.current!.children) p.setAttribute('d', yol);
    bas.current!.setAttribute('transform', `translate(${noktalar[0]}) rotate(${aci})`);
  };
  useLayoutEffect(pitonuCiz, []);

  useImperativeHandle(ref, () => ({
    async oynat(hareketler, { iptal, ayar, onSatir, onYaz }) {
      const p = piton.current;
      for (const h of hareketler) {
        if (iptal.aborted) return;
        const { hizli, ses } = ayar();
        const ms = hizli ? 110 : 300;
        onSatir(h.satir);
        if (h.tur !== 'yaz') setSoz(null);

        if (h.tur === 'ilerle') {
          const onceki = p.iz[p.iz.length - 1];
          const hedef = orta(h.x, h.y);
          p.iz.push([...onceki]);
          const uc = p.iz[p.iz.length - 1];
          await canlandir(ms, iptal, (o) => {
            uc[0] = onceki[0] + (hedef[0] - onceki[0]) * o;
            uc[1] = onceki[1] + (hedef[1] - onceki[1]) * o;
            pitonuCiz();
          });
          const { renk } = h;
          if (renk) setCizgiler((c) => [...c, { d: `M${onceki}L${hedef}`, renk }]);
        } else if (h.tur === 'don') {
          const ilk = p.aci;
          await canlandir(ms * 0.7, iptal, (o) => {
            p.aci = ilk + h.aci * o;
            pitonuCiz();
          });
        } else if (h.tur === 'ye') {
          setYenen((y) => [...y, h.kare]);
          if (ses) sesler.ye();
          const ilk = p.boy;
          const ek = ilk < EN_UZUN_BOY ? ELMA_BOYU : 0;
          await canlandir(ms * 0.8, iptal, (o) => {
            p.boy = ilk + ek * o;
            pitonuCiz();
          });
        } else if (h.tur === 'carp') {
          if (ses) sesler.carp();
          const uc = p.iz[p.iz.length - 1];
          const [x, y] = uc;
          const r = (p.aci * Math.PI) / 180;
          await canlandir(260, iptal, (o) => {
            const ileri = Math.sin(o * Math.PI) * 22;
            uc[0] = x + Math.cos(r) * ileri;
            uc[1] = y + Math.sin(r) * ileri;
            pitonuCiz();
          });
        } else {
          onYaz(h.metin);
          const [x, y] = p.iz[p.iz.length - 1];
          setSoz({ metin: h.metin, x, y });
          await bekle(hizli ? 350 : 900);
        }
      }
    },
  }));

  const altta = soz !== null && soz.y < 130;
  return (
    <div className="bahce">
      <svg viewBox={`0 0 ${SUTUN * 100} ${SATIR * 100}`} role="img" aria-label="Oyun bahçesi">
        {Array.from({ length: SATIR * SUTUN }, (_, i) => {
          const x = i % SUTUN;
          const y = Math.floor(i / SUTUN);
          return <rect key={i} x={x * 100} y={y * 100} width="101" height="101" fill={`var(--cim-${((x + y) % 2) + 1})`} />;
        })}
        <g fill="none" strokeWidth="34" strokeLinecap="round">
          {cizgiler.map((c, i) => (
            <path key={i} d={c.d} stroke={c.renk} />
          ))}
        </g>
        {[...dunya.taslar].map(([k, deger]) => <Tas key={k} kare={k} deger={deger} />)}
        {dunya.yuva && <Yuva kare={dunya.yuva} />}
        {[...dunya.duvarlar].filter((k) => k !== dunya.kaplumbaga).map((k) => <Cali key={k} kare={k} />)}
        {dunya.kaplumbaga && <Kaplumbaga kare={dunya.kaplumbaga} />}
        {dunya.ilkElmalar.filter((k) => !yenen.includes(k)).map((k) => <Elma key={k} kare={k} />)}
        <g ref={govde} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path stroke="#0003" strokeWidth="42" transform="translate(4,9)" />
          <path stroke="#1f4f86" strokeWidth="44" />
          <path stroke="#3b82c9" strokeWidth="32" />
          <path stroke="#ffd43b" strokeWidth="16" strokeDasharray="1 30" />
        </g>
        <g ref={bas}>
          <PitonBasi />
        </g>
      </svg>
      {soz?.metin && (
        <div
          className={altta ? 'soz altta' : 'soz'}
          style={{ left: `${Math.min(76, Math.max(24, soz.x / 8))}%`, top: `${(soz.y + (altta ? 45 : -42)) / 5}%` }}
        >
          {soz.metin}
        </div>
      )}
    </div>
  );
}
