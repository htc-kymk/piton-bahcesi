import { useEffect, useState } from 'react';
import { DersEkrani } from './bilesenler/DersEkrani';
import { GorevEkrani } from './bilesenler/GorevEkrani';
import { Menu } from './bilesenler/Menu';
import { duraklar, gorevSayisi, konular } from './dersler';
import { useIlerleme } from './kancalar/useIlerleme';
import { skulptYukle } from './motor/skulptYukle';

export type MotorDurumu = 'yukleniyor' | 'hazir' | 'hata';

export function App() {
  const { ilerleme, degistir } = useIlerleme();
  const [motor, setMotor] = useState<MotorDurumu>('yukleniyor');

  useEffect(() => {
    skulptYukle().then(
      () => setMotor('hazir'),
      () => setMotor('hata'),
    );
  }, []);

  const no = Math.max(0, duraklar.findIndex((d) => d.id === ilerleme.durak));
  const durak = duraklar[no];
  const sonraki = duraklar[no + 1];

  const git = (yeni: number) => {
    degistir({ durak: duraklar[yeni].id });
    window.scrollTo(0, 0);
  };
  const tamamla = () => degistir((i) => ({ biten: { ...i.biten, [durak.id]: true } }));

  return (
    <>
      <div className="sayfa">
        <Menu
          durak={durak}
          biten={ilerleme.biten}
          ses={ilerleme.ses}
          hizli={ilerleme.hizli}
          onGit={git}
          onSes={() => degistir((i) => ({ ses: !i.ses }))}
          onHiz={() => degistir((i) => ({ hizli: !i.hizli }))}
        />
      </div>
      {durak.tur === 'ders' ? (
        <DersEkrani
          key={durak.id}
          ders={durak.ders}
          kaydirma={durak.konuNo}
          ses={ilerleme.ses}
          onTamamla={tamamla}
          onSonraki={() => git(no + 1)}
        />
      ) : (
        <GorevEkrani
          key={durak.id}
          gorev={durak.gorev}
          komutGosterimi={konular[durak.konuNo]?.komutGosterimi ?? 'liste'}
          motor={motor}
          kayitliKod={ilerleme.kodlar[durak.id]}
          sonGorevMi={
            duraklar.filter((d) => d.tur === 'gorev' && d.no && (ilerleme.biten[d.id] || d.id === durak.id)).length ===
            gorevSayisi
          }
          sonraki={sonraki}
          ses={ilerleme.ses}
          hizli={ilerleme.hizli}
          onKod={(kod) => degistir((i) => ({ kodlar: { ...i.kodlar, [durak.id]: kod } }))}
          onTamamla={tamamla}
          onSonraki={() => git(no + 1)}
        />
      )}
    </>
  );
}
