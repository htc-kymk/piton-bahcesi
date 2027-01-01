# Piton Bahçesi

Çocuklara (yaklaşık 8-12 yaş) Türkçe Python öğreten tarayıcı oyunu.
Bu dosya, üst klasördeki `Desktop/CLAUDE.md` yerine geçer. O dosya "Çalışma Takibi" adlı başka bir uygulama içindir; tek dosya, React ve npm yasağı burada geçerli değildir.

## Teknik
- Vite + React + TypeScript. Sunucu, veritabanı ve üyelik yok.
- Python kodu tarayıcıda Skulpt ile çalışır. Skulpt ve yazı tipleri npm paketlerinden gelir, sayfa dış siteye istek atmaz.
- İlerleme yalnızca `localStorage` içinde durur. Çocuklardan kişisel veri toplama.

## Yapı
- `src/dersler/`: içerik. Her konu bir dosya: 1 ders, 1 soru, 3 görev. Alanlar `src/tipler.ts` içinde açıklanır.
- `src/motor/`: React'ten bağımsız oyun kuralları, Python çalıştırma, Türkçe hata mesajları.
- `src/bilesenler/`: ekranlar.
- `src/testler/`: her görevin çözümü, her dersin adımları ve hata mesajları denenir.
- `yedek/`: eski tek dosyalık sürüm. Değiştirme.

## Kurallar
- Kod adları ve metinler Türkçe. Çocuğa yazılan cümleler kısa ve sade olsun.
- Bir görevin çözümü yalnızca o ana kadar anlatılan konuları kullansın.
- Görev ve ders `id` değerlerini değiştirme: çocukların ilerlemesi bunlarla saklanır.
- Her değişiklikten sonra `npm test` ve `npm run build` çalıştır.
