# One True Berber

Tek sayfalık berber sitesi, iki ayrı tasarım. Randevu, hazır mesajla WhatsApp'a gider; sunucu ve veritabanı yoktur.

## Açmak

- `dist/tasarim-1.html`: dergi kapağı
- `dist/tasarim-2.html`: vitrinden giren ışık

- `dist/index.html`: ikisini yan yana gösteren seçim sayfası
- Canlı: https://demiralpdev.github.io/tasar-m-belirle/ (`gh-pages` dalı, `dist/` içeriği)

Çift tıklayınca açılır. Yanındaki `dist/fotograflar/` klasörü aynı yerde durmalı.
Yayınlarken seçilen dosyanın adı `index.html` yapılır ve `fotograflar/` ile birlikte yüklenir.

## Değiştirmek

- **Fiyat, hizmet, saat, telefon:** `src/data/dukkan.ts`. Yeni hizmet için listeye bir satır ekleyin; iki tasarımda da görünür.
- **Fotoğraf:** kendi fotoğrafınızı aynı adla `public/fotograflar/` içine koyun, kendiliğinden siyah beyaz görünür.
  `kapak.webp` farklıdır: arka planı silinmiş (saydam), aşağıdan yükselen dikey bir görsel olmalı.
- Kendi fotoğraflarınız gelince `src/data/dukkan.ts` içinde `TEMSILI_FOTOGRAF = false` yapın; "temsilî" notları kalkar.

```bash
npm install      # yalnız ilk sefer
npm run dev      # canlı önizleme: /tasarim-1.html ve /tasarim-2.html
npm test         # randevu ve ışık hesapları
npm run build    # dist/ klasörünü yeniden üretir
```

## Yapı

- `src/tasarim1/`, `src/tasarim2/`: yalnız görünüş. Beğenilmeyen tasarımın klasörü silinebilir.
- `src/lib/`: iki tasarımın ortak randevu mantığı.
- `src/components/Harita.tsx`: yalnız Yunus Emre Mahallesi; veri OpenStreetMap'ten, kaynak yazısı kalmalı (ODbL).

## Fotoğraf lisansı

Unsplash Lisansı; kaynaklar `public/fotograflar/KAYNAKLAR.md` içinde.
