import { useState } from 'react';
import { sesler } from '../motor/ses';
import type { Ders } from '../tipler';
import { KodKutusu, KodSatirlari } from './Kod';

interface Ozellikler {
  ders: Ders;
  /** Doğru şık her derste aynı yerde durmasın diye seçenekleri kaydırır */
  kaydirma: number;
  ses: boolean;
  onTamamla: () => void;
  onSonraki: () => void;
}

/** İlk n adımdan sonra kutularda ve ekranda ne olduğunu hesaplar */
function durumHesapla(ders: Ders, n: number) {
  const kutular = new Map<string, string>();
  const ekran: string[] = [];
  for (const adim of ders.adimlar.slice(0, n)) {
    for (const [ad, deger] of Object.entries(adim.kutular ?? {})) {
      if (deger === null) kutular.delete(ad);
      else kutular.set(ad, deger);
    }
    if (adim.ekran !== undefined) ekran.push(adim.ekran);
  }
  return { kutular, ekran };
}

export function DersEkrani({ ders, kaydirma, ses, onTamamla, onSonraki }: Ozellikler) {
  const [n, setN] = useState(0);
  const adim = n ? ders.adimlar[n - 1] : null;
  const son = n === ders.adimlar.length;
  const { kutular, ekran } = durumHesapla(ders, n);

  return (
    <>
      <div className="sayfa">
        <section className="baslik">
          <h2>{ders.baslik}</h2>
          <p>{ders.metin}</p>
        </section>
        <main className="ikili ders">
          <div>
            <div className="ders-kodu">
              <KodSatirlari kod={ders.kod} vurgu={adim && { satir: adim.satir, tur: 'calisan' }} />
            </div>
            <p className="anlatim" role="status">
              {adim?.anlatim ?? 'Kodu bir oku. Sence ekranda ne yazacak? Sonra adım adım izle.'}
            </p>
            <div className="sira">
              <button onClick={() => setN(n - 1)} disabled={!n}>Geri</button>
              <button className="ileri" onClick={() => setN(son ? 0 : n + 1)}>
                {!n ? 'Başlat' : son ? 'Baştan izle' : 'Sonraki adım'}
              </button>
              {n > 0 && <span className="sayac">{n} / {ders.adimlar.length}</span>}
            </div>
          </div>
          <div>
            <h3>Kutular</h3>
            <div className="kutular">
              {kutular.size === 0 && <p>Şimdilik kutu yok.</p>}
              {[...kutular].map(([ad, deger]) => (
                <div key={ad}>
                  <b>{ad}</b>
                  <span className={adim?.kutular?.[ad] ? 'yeni' : undefined}>{deger}</span>
                </div>
              ))}
            </div>
            <h3>Ekran</h3>
            <pre className="ekran">{ekran.join('\n') || ' '}</pre>
          </div>
        </main>
      </div>
      <Soru soru={ders.soru} kaydirma={kaydirma} ses={ses} onDogru={onTamamla} onSonraki={onSonraki} />
    </>
  );
}

interface SoruOzellikleri {
  soru: Ders['soru'];
  kaydirma: number;
  ses: boolean;
  onDogru: () => void;
  onSonraki: () => void;
}

function Soru({ soru, kaydirma, ses, onDogru, onSonraki }: SoruOzellikleri) {
  const [denenen, setDenenen] = useState<number[]>([]);
  const bildi = denenen.includes(soru.dogru);
  const adet = soru.secenekler.length;
  const sira = soru.secenekler.map((_, i) => (i + kaydirma) % adet);

  const sec = (i: number) => {
    if (bildi || denenen.includes(i)) return;
    setDenenen([...denenen, i]);
    if (ses) sesler[i === soru.dogru ? 'dogru' : 'yanlis']();
    if (i === soru.dogru) onDogru();
  };

  return (
    <section className="mavi-bant">
      <div className="sayfa ikili">
        <div>
          <h3>Sıra sende</h3>
          <KodKutusu kod={soru.kod} />
        </div>
        <div>
          <h3>{soru.metin}</h3>
          <div className="sira">
            {sira.map((i) => (
              <button
                key={i}
                className={denenen.includes(i) ? (i === soru.dogru ? 'dogru' : 'yanlis') : undefined}
                disabled={i !== soru.dogru && (bildi || denenen.includes(i))}
                onClick={() => sec(i)}
              >
                {soru.secenekler[i]}
              </button>
            ))}
          </div>
          <p className="yanit" role="status">
            {bildi ? `Doğru! ${soru.neden}` : denenen.length ? 'Olmadı. Kodu satır satır oku ve bir daha dene.' : ''}
          </p>
          <button className="goreve-gec" onClick={onSonraki}>Göreve geç</button>
        </div>
      </div>
    </section>
  );
}
