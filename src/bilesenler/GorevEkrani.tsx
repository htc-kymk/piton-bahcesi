import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { MotorDurumu } from '../App';
import { dunyaKur } from '../motor/dunya';
import { degerlendir } from '../motor/kontrol';
import { calistir } from '../motor/python';
import { sesler } from '../motor/ses';
import type { Durak, Gorev, Konu } from '../tipler';
import { Bahce, type BahceKolu } from './Bahce';
import { Editor, type EditorKolu } from './Editor';
import { KodKutusu, type Vurgu } from './Kod';

interface Ozellikler {
  gorev: Gorev;
  komutGosterimi: Konu['komutGosterimi'];
  motor: MotorDurumu;
  kayitliKod?: string;
  sonGorevMi: boolean;
  sonraki?: Durak;
  ses: boolean;
  hizli: boolean;
  onKod: (kod: string) => void;
  onTamamla: () => void;
  onSonraki: () => void;
}

interface Mesaj {
  tur: 'bilgi' | 'hata' | 'basari';
  metin: string;
  ingilizce?: string;
}

const KOMUT_ACIKLAMALARI = [
  ['ilerle()', 'bir kare gider, ilerle(3) üç kare gider'],
  ['sola_don()', 'sola döner'],
  ['saga_don()', 'sağa döner'],
  ['ye()', 'üstünde durduğu elmayı yer'],
  ['elma_var()', 'burada elma var mı?'],
  ['onu_acik()', 'önündeki kare boş mu?'],
  ['sag_acik()', 'sağındaki kare boş mu? sol_acik() de var'],
  ['yuvada()', 'yuvaya geldi mi?'],
  ['oku()', 'üstünde durduğu taşı okur'],
  ['boya("mavi")', 'geçtiği yeri boyar'],
  ['print("...")', 'konuşur'],
];

const bilgi = (metin: string): Mesaj => ({ tur: 'bilgi', metin });
const ILK_MESAJ = bilgi('Kodunu yaz, sonra Çalıştır düğmesine bas.');

const sonrakiYazisi = (d: Durak) =>
  d.tur === 'ders' ? `Sonraki ders: ${d.ders.baslik}` : d.gorev.serbest ? 'Serbest bahçeye git' : 'Sonraki görev';

export function GorevEkrani(p: Ozellikler) {
  const { gorev } = p;
  const [kod, setKod] = useState(p.kayitliKod ?? gorev.baslangicKodu);
  // no: her çalıştırmada artar, bahçeyi baştan kurdurur
  const [tur, setTur] = useState(() => ({ no: 0, dunya: dunyaKur(gorev) }));
  const [mesaj, setMesaj] = useState<Mesaj>(ILK_MESAJ);
  const [vurgu, setVurgu] = useState<Vurgu>(null);
  const [cikti, setCikti] = useState<string[]>([]);
  const [yardim, setYardim] = useState(0);
  const [calisan, setCalisan] = useState<AbortController | null>(null);
  const bahce = useRef<BahceKolu>(null);
  const editor = useRef<EditorKolu>(null);

  const ayar = useRef({ hizli: p.hizli, ses: p.ses });
  useEffect(() => {
    ayar.current = { hizli: p.hizli, ses: p.ses };
  }, [p.hizli, p.ses]);

  // Başka göreve geçilince oynatma dursun
  useEffect(() => () => calisan?.abort(), [calisan]);

  const kodDegisti = (yeni: string) => {
    setKod(yeni);
    setVurgu(null);
    p.onKod(yeni);
  };

  const bahceyiYenile = () => {
    const dunya = dunyaKur(gorev);
    setTur((t) => ({ no: t.no + 1, dunya }));
    setCikti([]);
    setVurgu(null);
    return dunya;
  };

  const durdur = () => {
    calisan?.abort();
    setCalisan(null);
    bahceyiYenile();
  };

  const calistirTiklandi = async () => {
    if (p.motor !== 'hazir') return;
    if (calisan) {
      durdur();
      setMesaj(bilgi('Durdurdun. Kodunu değiştirip yeniden çalıştırabilirsin.'));
      return;
    }
    if (!kod.trim()) {
      setMesaj(bilgi('Önce bir komut yaz.'));
      return;
    }

    const kumanda = new AbortController();
    const iptal = kumanda.signal;
    let dunya!: ReturnType<typeof dunyaKur>;
    flushSync(() => {
      dunya = bahceyiYenile();
      setCalisan(kumanda);
      setMesaj(bilgi('Piton kodunu okuyor…'));
    });

    const sonuc = await calistir(kod, dunya);
    if (iptal.aborted) return;
    await bahce.current?.oynat(sonuc.hareketler, {
      iptal,
      ayar: () => ayar.current,
      onSatir: (satir) => setVurgu((v) => (v?.satir === satir ? v : { satir, tur: 'calisan' })),
      onYaz: (metin) => setCikti((c) => [...c, metin]),
    });
    if (iptal.aborted) return;
    setCalisan(null);

    if (sonuc.hata) {
      const { satir, mesaj: metin, ingilizce } = sonuc.hata;
      setVurgu(satir ? { satir, tur: 'hatali' } : null);
      setMesaj({ tur: 'hata', metin: satir ? `${satir}. satır: ${metin}` : metin, ingilizce });
      if (ayar.current.ses) sesler.yanlis();
      return;
    }
    setVurgu(null);
    const karar = degerlendir(gorev, dunya, sonuc.cikti, kod);
    if (!karar.basarili) {
      setMesaj(bilgi(karar.mesaj));
      return;
    }
    if (ayar.current.ses) sesler.basari();
    p.onTamamla();
    setMesaj({
      tur: 'basari',
      metin: p.sonGorevMi ? 'Bütün görevleri bitirdin! Artık Python kodu yazabiliyorsun.' : karar.mesaj,
    });
  };

  const bastanBasla = () => {
    durdur();
    kodDegisti(gorev.baslangicKodu);
    setMesaj(ILK_MESAJ);
    setYardim(0);
  };

  const gorunenMesaj: Mesaj =
    p.motor === 'hata'
      ? { tur: 'hata', metin: 'Python yüklenemedi. Sayfayı yenileyip yeniden dene.' }
      : p.motor === 'yukleniyor'
        ? bilgi('Python hazırlanıyor…')
        : mesaj;

  return (
    <>
      <div className="sayfa">
        <section className="baslik">
          <h2>{gorev.baslik}</h2>
          <p>{gorev.aciklama}</p>
        </section>
        <main className="ikili oyun">
          <div>
            <Bahce key={tur.no} ref={bahce} dunya={tur.dunya} />
            <div className={`mesaj ${gorunenMesaj.tur}`} role="status">
              <span>{gorunenMesaj.metin}</span>
              {gorunenMesaj.ingilizce && <small>{gorunenMesaj.ingilizce}</small>}
              {gorunenMesaj.tur === 'basari' && p.sonraki && (
                <button onClick={p.onSonraki}>{sonrakiYazisi(p.sonraki)}</button>
              )}
            </div>
            {cikti.length > 0 && <pre className="cikti">{cikti.join('\n')}</pre>}
          </div>
          <div>
            <Editor ref={editor} kod={kod} vurgu={vurgu} onDegis={kodDegisti} onCalistir={calistirTiklandi} />
            {p.komutGosterimi === 'liste' && gorev.komutlar.length > 0 && (
              <div className="komut-listesi">
                <p>Bunları kendin yazarak kullan:</p>
                {gorev.komutlar.map((k) => <code key={k}>{k}</code>)}
              </div>
            )}
            <div className="sira komut-dugmeleri">
              {p.komutGosterimi === 'dugme' &&
                gorev.komutlar.map((k) => (
                  <button key={k} onClick={() => editor.current?.komutEkle(k)}>{k}</button>
                ))}
              <button onClick={() => editor.current?.iceri()}>→ içeri</button>
              <button onClick={() => editor.current?.disari()}>← dışarı</button>
            </div>
            <div className="sira">
              <button className="calistir" onClick={calistirTiklandi} disabled={p.motor !== 'hazir'}>
                {calisan ? 'Durdur' : 'Çalıştır'}
              </button>
              <button onClick={() => setYardim((y) => y + 1)} disabled={yardim >= 2}>
                {yardim ? 'Çözümü göster' : 'İpucu'}
              </button>
              <button onClick={bastanBasla}>Baştan başla</button>
            </div>
            {yardim === 1 && <p className="yardim">{gorev.ipucu}</p>}
            {yardim === 2 && (
              <div className="yardim">
                Bir çözüm böyle. Kendin yazarak dene:
                <KodKutusu kod={gorev.cozum} />
              </div>
            )}
          </div>
        </main>
      </div>
      <section className="mavi-bant">
        <div className="sayfa ikili">
          <div>
            <h3>{gorev.bilgi.baslik}</h3>
            <p>{gorev.bilgi.metin}</p>
            <KodKutusu kod={gorev.bilgi.kod} />
          </div>
          <div>
            <h3>Pitonun komutları</h3>
            <dl>
              {KOMUT_ACIKLAMALARI.map(([komut, aciklama]) => (
                <div key={komut}>
                  <dt>{komut}</dt>
                  <dd>{aciklama}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
