import { useEffect, useImperativeHandle, useRef, type KeyboardEvent, type Ref } from 'react';
import { KodSatirlari, type Vurgu } from './Kod';

export interface EditorKolu {
  /** İmlecin olduğu yere, gerekirse yeni satıra ekler */
  komutEkle(komut: string): void;
  iceri(): void;
  disari(): void;
}

interface Ozellikler {
  ref: Ref<EditorKolu>;
  kod: string;
  vurgu: Vurgu;
  onDegis: (kod: string) => void;
  onCalistir: () => void;
}

/** Telefon klavyelerinin koyduğu süslü tırnakları ve sekmeleri düzeltir */
const duzelt = (s: string) => s.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'").replace(/\t/g, '    ');

export function Editor({ ref, kod, vurgu, onDegis, onCalistir }: Ozellikler) {
  const alan = useRef<HTMLTextAreaElement>(null);
  const kutu = useRef<HTMLDivElement>(null);
  const satirlar = useRef<HTMLPreElement>(null);

  const bildir = () => {
    const a = alan.current!;
    const yeni = duzelt(a.value);
    if (yeni !== a.value) {
      const imlec = a.selectionStart + yeni.length - a.value.length;
      a.value = yeni;
      a.setSelectionRange(imlec, imlec);
    }
    onDegis(yeni);
  };
  const ekle = (metin: string) => {
    const a = alan.current!;
    a.setRangeText(metin, a.selectionStart, a.selectionEnd, 'end');
    bildir();
  };
  const imlecOncesi = () => {
    const a = alan.current!;
    return a.value.slice(0, a.selectionStart).split('\n').pop()!;
  };
  const yeniSatir = () => {
    const satir = imlecOncesi();
    ekle('\n' + satir.match(/^ */)![0] + (/:\s*$/.test(satir) ? '    ' : ''));
  };
  const girintiSil = () => {
    const a = alan.current!;
    if (a.selectionStart !== a.selectionEnd || !/^( {4})+$/.test(imlecOncesi())) return false;
    a.setRangeText('', a.selectionStart - 4, a.selectionStart, 'end');
    bildir();
    return true;
  };
  const odakla = () => {
    // Dokunmatik ekranda klavye kendiliğinden açılmasın
    if (matchMedia('(hover: hover)').matches) alan.current?.focus();
  };

  useImperativeHandle(ref, () => ({
    komutEkle(komut) {
      const a = alan.current!;
      if (imlecOncesi().trim()) {
        const satirSonu = a.value.indexOf('\n', a.selectionStart);
        const yer = satirSonu < 0 ? a.value.length : satirSonu;
        a.setSelectionRange(yer, yer);
        yeniSatir();
      }
      ekle(komut);
      odakla();
    },
    iceri() {
      ekle('    ');
      odakla();
    },
    disari() {
      girintiSil();
      odakla();
    },
  }));

  useEffect(() => {
    const a = alan.current!;
    a.setSelectionRange(a.value.length, a.value.length);
  }, []);

  // Çalışan satır görünür kalsın
  useEffect(() => {
    const k = kutu.current!;
    const satir = vurgu && (satirlar.current!.children[vurgu.satir - 1] as HTMLElement | undefined);
    if (!satir) return;
    if (satir.offsetTop < k.scrollTop) k.scrollTop = satir.offsetTop - 10;
    else if (satir.offsetTop + 40 > k.scrollTop + k.clientHeight) k.scrollTop = satir.offsetTop + 50 - k.clientHeight;
  }, [vurgu]);

  const tus = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) onCalistir();
    else if (e.key === 'Enter') yeniSatir();
    else if (e.key === 'Tab' && !e.shiftKey) ekle('    ');
    else if (e.key !== 'Backspace' || !girintiSil()) return;
    e.preventDefault();
  };

  return (
    <div className="editor" ref={kutu}>
      <div className="editor-ic">
        <pre ref={satirlar} aria-hidden="true">
          <KodSatirlari kod={kod} vurgu={vurgu} />
        </pre>
        <textarea
          ref={alan}
          id="kod"
          aria-label="Python kodun"
          value={kod}
          onChange={bildir}
          onKeyDown={tus}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          wrap="off"
        />
      </div>
    </div>
  );
}
