// Dükkânla ilgili her bilgi burada. Fiyat, saat ya da fotoğraf değişecekse
// yalnız bu dosyayı düzenleyin, sonra `npm run build`.

export const DUKKAN = {
  ad: "İlbeyli Berber",
  telefon: "+905415653734",
  telefonYazi: "+90 541 565 37 34",
  mahalle: "Yunus Emre Mahallesi",
  ilce: "Sultangazi, İstanbul",
  haritaSorgu: "Yunus Emre Mahallesi, Sultangazi, İstanbul",
}

export const HARITA_LINKI = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DUKKAN.haritaSorgu)}`

// Dakika cinsinden.
export const CALISMA = {
  acilis: 8 * 60,
  kapanis: 23 * 60,
  sonRandevu: 22 * 60,
  aralik: 30,
}

export type Hizmet = { id: string; ad: string; fiyat: number }

export const HIZMETLER: Hizmet[] = [
  { id: "sac-sakal", ad: "Saç + sakal", fiyat: 650 },
  { id: "yikamali", ad: "Saç + sakal + yıkama", fiyat: 750 },
]

// Kendi fotoğraflarınızı aynı adlarla public/fotograflar/ içine koymanız yeterli.
// Sitede otomatik siyah beyaz görünürler.
// Kendi fotoğraflarınızı koyunca false yapın: "temsilî" notları kalkar.
export const TEMSILI_FOTOGRAF = true
export const DUKKAN_FOTO = "./fotograflar/dukkan.jpg"

// Makas tutan kol, arka planı silinmiş (saydam webp). Değiştirirseniz yine arka plansız olmalı.
export const KAPAK_FOTO = "./fotograflar/kapak.webp"

export const GALERI = [
  { src: "./fotograflar/galeri-1.jpg", alt: "Sakalı makasla düzeltilen bir müşteri" },
  { src: "./fotograflar/galeri-2.jpg", alt: "Tarak ve makasla saç kesimi" },
  { src: "./fotograflar/galeri-3.jpg", alt: "Ustura ile sakal tıraşı" },
  { src: "./fotograflar/galeri-4.jpg", alt: "Makasla sakal şekillendirme" },
  { src: "./fotograflar/galeri-5.jpg", alt: "Fırçayla tıraş köpüğü sürülüyor" },
  { src: "./fotograflar/galeri-6.jpg", alt: "Makineyle ense tıraşı" },
]
