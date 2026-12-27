# İlbeyli Berber

Tek sayfalık berber sitesi, açık ve koyu temalı. Randevu, hazır mesajla WhatsApp'a gider; sunucu ve veritabanı yoktur.

## Açmak

- `dist/index.html`: site (`npm run build` üretir)
- Canlı: https://demiralpdev.github.io/tasar-m-belirle/ (`gh-pages` dalı, `dist/` içeriği)

Çift tıklayınca açılır. Yanındaki `dist/fotograflar/` klasörü aynı yerde durmalı.
`dist/tasarim-1.html` ve `dist/tasarim-2.html` eski adresleri ana sayfaya yönlendirir.

## Değiştirmek

- **Ad, fiyat, hizmet, saat, telefon:** `src/data/dukkan.ts` (ad ve telefon `index.html` başlığında da geçer).
- **Fotoğraf:** kendi fotoğrafınızı aynı adla `public/fotograflar/` içine koyun, kendiliğinden siyah beyaz görünür.
  `kapak.webp` farklıdır: arka planı silinmiş (saydam), aşağıdan yükselen dikey bir görsel olmalı.
- Kendi fotoğraflarınız gelince `src/data/dukkan.ts` içinde `TEMSILI_FOTOGRAF = false` yapın; "temsilî" notları kalkar.
- **Renkler:** `src/site/site.css` başındaki açık ve koyu tema değişkenleri.

```bash
npm install      # yalnız ilk sefer
npm run dev      # canlı önizleme
npm test         # randevu hesapları
npm run build    # dist/ klasörünü yeniden üretir
```

## Yapı

- `src/site/`: görünüş.
- `src/lib/`: randevu mantığı ve tema.
- `src/components/Harita.tsx`: yalnız Yunus Emre Mahallesi; veri OpenStreetMap'ten, kaynak yazısı kalmalı (ODbL).

## Fotoğraf lisansı

Unsplash Lisansı; kaynaklar `public/fotograflar/KAYNAKLAR.md` içinde.
