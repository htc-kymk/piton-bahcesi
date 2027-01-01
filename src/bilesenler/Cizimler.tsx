import type { ReactNode } from 'react';
import { koordinat } from '../motor/dunya';
import type { Kare } from '../tipler';

const Yer = ({ kare, children }: { kare: Kare; children: ReactNode }) => {
  const [x, y] = koordinat(kare);
  return <g transform={`translate(${x * 100},${y * 100})`}>{children}</g>;
};

const Cicek = ({ x, y }: { x: number; y: number }) => (
  <>
    <circle cx={x} cy={y} r="6.5" fill="#fff" />
    <circle cx={x} cy={y} r="2.8" fill="#ffd43b" />
  </>
);

export function Cali({ kare }: { kare: Kare }) {
  const [x, y] = koordinat(kare);
  return (
    <Yer kare={kare}>
      <ellipse cx="52" cy="82" rx="42" ry="11" fill="#0003" />
      <path d="M12 72Q2 48 24 40Q26 14 52 18Q78 12 80 40Q100 50 88 74Q50 90 12 72Z" fill="var(--cali)" />
      <path d="M20 54Q22 42 34 42Q36 24 54 27Q68 25 70 38Q50 34 46 50Q30 46 20 54Z" fill="var(--cali-isik)" />
      {(x * 3 + y * 5) % 4 === 0 && (
        <>
          <Cicek x={64} y={58} />
          <Cicek x={36} y={64} />
        </>
      )}
    </Yer>
  );
}

export const Elma = ({ kare }: { kare: Kare }) => (
  <Yer kare={kare}>
    <ellipse cx="50" cy="78" rx="22" ry="6" fill="#0003" />
    <path d="M50 38C36 26 22 36 24 54C26 72 38 80 50 75C62 80 74 72 76 54C78 36 64 26 50 38Z" fill="#e5283b" />
    <path d="M50 75C62 80 74 72 76 54C77 44 73 37 67 34C70 54 62 68 44 76Z" fill="#b3152a" />
    <path d="M33 46Q35 39 42 39" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M50 40Q50 28 56 22" stroke="#5c3a1c" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M54 30Q66 16 76 24Q68 36 54 30Z" fill="#2f8a45" />
  </Yer>
);

export const Yuva = ({ kare }: { kare: Kare }) => (
  <Yer kare={kare}>
    <path d="M6 82Q8 18 50 16Q92 18 94 82Q50 96 6 82Z" fill="#a8703c" />
    <path d="M60 17Q92 24 94 82Q80 88 66 90Q84 52 60 17Z" fill="#83532a" />
    <path d="M24 84Q24 40 50 40Q76 40 76 84Q50 91 24 84Z" fill="#3b2413" />
    <path d="M50 16V-6" stroke="#5c3a1c" strokeWidth="5" />
    <path d="M50 -8L78 1L50 11Z" fill="#e5283b" />
  </Yer>
);

export const Kaplumbaga = ({ kare }: { kare: Kare }) => (
  <Yer kare={kare}>
    <ellipse cx="54" cy="82" rx="38" ry="8" fill="#0003" />
    <circle cx="18" cy="50" r="15" fill="#f0c987" />
    <circle cx="13" cy="46" r="3.5" fill="#14263a" />
    <path d="M9 55Q14 60 20 57" stroke="#14263a" strokeWidth="3" fill="none" strokeLinecap="round" />
    <rect x="32" y="68" width="14" height="16" rx="6" fill="#f0c987" />
    <rect x="68" y="68" width="14" height="16" rx="6" fill="#f0c987" />
    <path d="M26 72Q28 30 58 30Q90 32 92 72Z" fill="#ff8c2e" />
    <path d="M58 30Q90 32 92 72H76Q80 46 58 30Z" fill="#d96a12" />
    <path d="M46 46L60 42L70 52L62 64L46 62Z" fill="#ffc46b" />
  </Yer>
);

export const Tas = ({ kare, deger }: { kare: Kare; deger: string | number }) => (
  <Yer kare={kare}>
    <path d="M10 56Q8 14 50 12Q92 14 90 56Q92 90 50 90Q8 90 10 56Z" fill="#6f7d8c" />
    <path d="M10 50Q8 14 50 12Q92 14 90 50Q92 82 50 82Q8 82 10 50Z" fill="#dfe6ec" />
    <text x="50" y="64" textAnchor="middle" fontFamily="'Baloo 2', sans-serif" fontWeight="800" fontSize="46" fill="#14263a">
      {deger}
    </text>
  </Yer>
);

export const PitonBasi = () => (
  <>
    <path d="M36 0H56M56 0L64 -7M56 0L64 7" stroke="#e5283b" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M-26 -24Q4 -38 30 -20Q46 0 30 20Q4 38 -26 24Q-34 0 -26 -24Z" fill="#1f4f86" />
    <path d="M-22 -20Q4 -32 27 -16Q40 0 27 14Q4 26 -22 18Q-28 0 -22 -20Z" fill="#3b82c9" />
    {[-1, 1].map((yan) => (
      <g key={yan}>
        <circle cx="10" cy={17 * yan} r="10" fill="#fff" />
        <circle cx="14" cy={16 * yan} r="5" fill="#14263a" />
      </g>
    ))}
  </>
);
