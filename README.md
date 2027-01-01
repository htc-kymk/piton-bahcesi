# Piton Bahçesi

Çocuklara Türkçe Python öğreten tarayıcı oyunu: 13 konu, 13 ders, 39 görev ve bir serbest çizim bahçesi.

## Çalıştırma

Node.js 22.12 ya da üstü gerekir.

```bash
npm install
npm run dev
```

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Geliştirme sürümünü açar |
| `npm test` | Bütün görev çözümlerini, dersleri ve hata mesajlarını dener |
| `npm run build` | Yayınlanacak siteyi `dist/` klasörüne hazırlar |
| `npm run preview` | Hazırlanan siteyi bilgisayarda gösterir |

## Yeni görev eklemek

1. `src/dersler/` içinde konunun dosyasını aç.
2. `gorevler` listesine yeni görevi ekle. Harita harfleri `src/tipler.ts` içinde yazar.
3. `npm test` çalıştır. Çözüm geçmiyorsa ya da başlangıç kodu görevi kendiliğinden geçiyorsa test söyler.

Yeni konu için yeni bir dosya yaz ve `src/dersler/index.ts` içindeki listeye ekle.
