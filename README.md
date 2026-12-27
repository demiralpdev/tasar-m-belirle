# İlbeyli Berber

Tek sayfalık berber sitesi. Randevu, hazır mesajla WhatsApp'a gider; sunucu ve veritabanı yoktur.

## Açmak

- `dist/index.html` (anasayfa) ve `dist/randevu.html` (randevu): çift tıklayınca açılır. Yanındaki `dist/fotograflar/` klasörü aynı yerde durmalı.
- Canlı: https://demiralpdev.github.io/tasar-m-belirle/ (`gh-pages` dalı, `dist/` içeriği)

## Değiştirmek

- **Fiyat, hizmet, saat, telefon:** `src/data/dukkan.ts`. Yeni hizmet için listeye bir satır ekleyin.
- **Fotoğraf:** kendi fotoğrafınızı aynı adla `public/fotograflar/` içine koyun, kendiliğinden siyah beyaz görünür.
  `kapak.webp` farklıdır: arka planı silinmiş (saydam), aşağıdan yükselen dikey bir görsel olmalı.
- Kendi fotoğraflarınız gelince `src/data/dukkan.ts` içinde `TEMSILI_FOTOGRAF = false` yapın; "temsilî" notları kalkar.

```bash
npm install      # yalnız ilk sefer
npm run dev      # canlı önizleme
npm test         # randevu hesapları
npm run build    # dist/ klasörünü yeniden üretir
```

## Yapı

- `src/tasarim1/`: görünüş.
- `src/lib/`: randevu mantığı.
- `src/components/Harita.tsx`: yalnız Yunus Emre Mahallesi; veri OpenStreetMap'ten, kaynak yazısı kalmalı (ODbL).

## Fotoğraf lisansı

Unsplash Lisansı; kaynaklar `public/fotograflar/KAYNAKLAR.md` içinde.
