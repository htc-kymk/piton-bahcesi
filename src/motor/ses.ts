let baglam: AudioContext | undefined;

function cal(...frekanslar: number[]) {
  try {
    const ac = (baglam ??= new AudioContext());
    frekanslar.forEach((f, i) => {
      const osilator = ac.createOscillator();
      const kazanc = ac.createGain();
      const t = ac.currentTime + i * 0.11;
      osilator.type = 'triangle';
      osilator.frequency.value = f;
      kazanc.gain.setValueAtTime(0.16, t);
      kazanc.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osilator.connect(kazanc).connect(ac.destination);
      osilator.start(t);
      osilator.stop(t + 0.2);
    });
  } catch {
    // Ses çalınamazsa oyun sessiz devam eder
  }
}

export const sesler = {
  ye: () => cal(520, 780),
  carp: () => cal(160, 110),
  yanlis: () => cal(160),
  dogru: () => cal(523, 784),
  basari: () => cal(523, 659, 784, 1047),
};
