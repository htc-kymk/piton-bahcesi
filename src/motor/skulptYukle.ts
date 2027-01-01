import motorYolu from 'skulpt/dist/skulpt.min.js?url';
import kitaplikYolu from 'skulpt/dist/skulpt-stdlib.js?url';

const betikYukle = (yol: string) =>
  new Promise<void>((tamam, hata) => {
    const betik = document.createElement('script');
    betik.src = yol;
    betik.onload = () => tamam();
    betik.onerror = () => hata(new Error(`Yüklenemedi: ${yol}`));
    document.head.append(betik);
  });

let yukleme: Promise<void> | undefined;

/** Python motorunu bir kez yükler */
export const skulptYukle = () => (yukleme ??= betikYukle(motorYolu).then(() => betikYukle(kitaplikYolu)));
