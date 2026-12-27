import { CALISMA, DUKKAN, type Hizmet } from "@/data/dukkan"

const DILIM = "Europe/Istanbul"
const ONCEDEN_DK = 30

export type An = { iso: string; dakika: number }
export type Gun = { iso: string; kisa: string; no: number; uzun: string }

export function saatler(): number[] {
  const adet = (CALISMA.sonRandevu - CALISMA.acilis) / CALISMA.aralik + 1
  return Array.from({ length: adet }, (_, i) => CALISMA.acilis + i * CALISMA.aralik)
}

export function saatYaz(dakika: number): string {
  const s = Math.floor(dakika / 60)
  return `${String(s).padStart(2, "0")}:${String(dakika % 60).padStart(2, "0")}`
}

// Ziyaretçinin cihazı hangi saat diliminde olursa olsun dükkânın saati esas alınır.
export function istanbulAn(simdi: Date): An {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: DILIM, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(simdi).map((x) => [x.type, x.value]),
  )
  return { iso: `${p.year}-${p.month}-${p.day}`, dakika: Number(p.hour) * 60 + Number(p.minute) }
}

export function saatGecti(iso: string, saat: number, an: An): boolean {
  return iso === an.iso && saat < an.dakika + ONCEDEN_DK
}

/** Seçilebilir saatler, günün üç dilimine ayrılmış. Geçmiş saatler listelenmez. */
export function dilimler(iso: string, an: An) {
  const acik = saatler().filter((s) => !saatGecti(iso, s, an))
  const ogle = 12 * 60
  const aksam = 18 * 60
  return [
    { id: "sabah", ad: "Sabah", saatler: acik.filter((s) => s < ogle) },
    { id: "ogleden-sonra", ad: "Öğleden sonra", saatler: acik.filter((s) => s >= ogle && s < aksam) },
    { id: "aksam", ad: "Akşam", saatler: acik.filter((s) => s >= aksam) },
  ]
}

const bicim = (iso: string, secenek: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("tr-TR", { ...secenek, timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`))

export function gunler(simdi: Date, adet = 7): Gun[] {
  const an = istanbulAn(simdi)
  const bugunDolu = saatler().every((s) => saatGecti(an.iso, s, an))
  return Array.from({ length: adet }, (_, i) => {
    const fark = i + (bugunDolu ? 1 : 0)
    const d = new Date(`${an.iso}T12:00:00Z`)
    d.setUTCDate(d.getUTCDate() + fark)
    const iso = d.toISOString().slice(0, 10)
    const kisa = fark === 0 ? "Bugün" : fark === 1 ? "Yarın" : bicim(iso, { weekday: "short" })
    return { iso, kisa, no: d.getUTCDate(), uzun: `${bicim(iso, { day: "numeric", month: "long" })} ${bicim(iso, { weekday: "long" })}` }
  })
}

export function acikMi(simdi: Date): boolean {
  const { dakika } = istanbulAn(simdi)
  return dakika >= CALISMA.acilis && dakika < CALISMA.kapanis
}

/** Takvimin başlığı: gösterilen günlerin ayı ya da ayları. */
export function ayBasligi(liste: Gun[]): string {
  const ay = (g: Gun) => bicim(g.iso, { month: "long" })
  const yil = (g: Gun) => g.iso.slice(0, 4)
  const ilk = liste[0]
  const son = liste[liste.length - 1]
  if (yil(ilk) !== yil(son)) return `${ay(ilk)} ${yil(ilk)} – ${ay(son)} ${yil(son)}`
  return ay(ilk) === ay(son) ? `${ay(ilk)} ${yil(ilk)}` : `${ay(ilk)} – ${ay(son)} ${yil(son)}`
}

// Seçilen gün ya da saat artık geçerli değilse saati düşürür; sessizce başka güne taşımaz.
export function secimiCoz(simdi: Date, gunSecimi: string, saatSecimi: number | null) {
  const an = istanbulAn(simdi)
  const gunListesi = gunler(simdi)
  const secili = gunListesi.find((g) => g.iso === gunSecimi)
  const gun = secili ?? gunListesi[0]
  const dustu = saatSecimi !== null && (!secili || saatGecti(secili.iso, saatSecimi, an))
  return { an, gunListesi, gun, saat: dustu ? null : saatSecimi, dustu }
}

export function randevuMesaji(r: { ad: string; hizmet: Hizmet; gun: string; saat: number }): string {
  return [
    `Merhaba ${DUKKAN.ad}, randevu almak istiyorum.`,
    `Ad: ${r.ad.trim()}`,
    `Hizmet: ${r.hizmet.ad} (${r.hizmet.fiyat} TL)`,
    `Gün: ${r.gun}`,
    `Saat: ${saatYaz(r.saat)}`,
  ].join("\n")
}

export function waBaglantisi(mesaj: string): string {
  return `https://wa.me/${DUKKAN.telefon.replace("+", "")}?text=${encodeURIComponent(mesaj)}`
}
