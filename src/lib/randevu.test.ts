import { describe, expect, it } from "vitest"
import { HIZMETLER } from "@/data/dukkan"
import { acikMi, ayBasligi, dilimler, gunler, istanbulAn, saatGecti, saatYaz, saatler, secimiCoz, waBaglantisi, randevuMesaji } from "./randevu"

// 25 Aralık 2026 Cuma, İstanbul 10:10 (UTC+3)
const CUMA_SABAH = new Date("2026-12-25T07:10:00Z")

describe("saatler", () => {
  it("08:00'den 22:00'ye yarım saat aralıkla 29 saat verir", () => {
    const s = saatler()
    expect(s).toHaveLength(29)
    expect(saatYaz(s[0])).toBe("08:00")
    expect(saatYaz(s.at(-1)!)).toBe("22:00")
  })
})

describe("istanbulAn", () => {
  it("cihaz saat diliminden bağımsız İstanbul gününü ve dakikasını verir", () => {
    expect(istanbulAn(new Date("2026-12-31T22:30:00Z"))).toEqual({ iso: "2027-01-01", dakika: 90 })
  })
})

describe("saatGecti", () => {
  const an = istanbulAn(CUMA_SABAH)
  it("bugün için 30 dakikadan yakın saatler kapalıdır", () => {
    expect(saatGecti(an.iso, 10 * 60 + 30, an)).toBe(true)
    expect(saatGecti(an.iso, 11 * 60, an)).toBe(false)
  })
  it("başka günde hiçbir saat geçmiş sayılmaz", () => {
    expect(saatGecti("2026-12-26", 8 * 60, an)).toBe(false)
  })
})

describe("gunler", () => {
  it("Bugün, Yarın ve sonrasını Türkçe adlandırır", () => {
    const g = gunler(CUMA_SABAH)
    expect(g).toHaveLength(7)
    expect(g[0]).toEqual({ iso: "2026-12-25", kisa: "Bugün", no: 25, uzun: "25 Aralık Cuma" })
    expect(g[1].kisa).toBe("Yarın")
    expect(g[2]).toEqual({ iso: "2026-12-27", kisa: "Paz", no: 27, uzun: "27 Aralık Pazar" })
  })
  it("bugün saat kalmadıysa listeye yarından başlar", () => {
    const g = gunler(new Date("2026-12-25T18:45:00Z")) // İstanbul 21:45
    expect(g[0]).toMatchObject({ iso: "2026-12-26", kisa: "Yarın" })
    expect(g).toHaveLength(7)
  })
})

describe("ayBasligi", () => {
  it("takvim tek aydaysa ayı ve yılı yazar", () => {
    expect(ayBasligi(gunler(new Date("2026-12-10T07:10:00Z")))).toBe("Aralık 2026")
  })
  it("takvim yıl değiştiriyorsa iki yılı da yazar", () => {
    expect(ayBasligi(gunler(new Date("2026-12-27T07:10:00Z")))).toBe("Aralık 2026 – Ocak 2027")
  })
  it("aynı yıl içinde iki aya yayılıyorsa yılı bir kez yazar", () => {
    expect(ayBasligi(gunler(new Date("2027-03-29T07:10:00Z")))).toBe("Mart – Nisan 2027")
  })
})

describe("acikMi", () => {
  it("08:00 ile 23:00 arasında açık, dışında kapalıdır (İstanbul saati)", () => {
    expect(acikMi(new Date("2026-12-25T04:59:00Z"))).toBe(false) // 07:59
    expect(acikMi(new Date("2026-12-25T05:00:00Z"))).toBe(true) // 08:00
    expect(acikMi(new Date("2026-12-25T19:59:00Z"))).toBe(true) // 22:59
    expect(acikMi(new Date("2026-12-25T20:00:00Z"))).toBe(false) // 23:00
  })
})

describe("WhatsApp", () => {
  const mesaj = randevuMesaji({ ad: "  Ali Şahin ", hizmet: HIZMETLER[1], gun: "26 Aralık Cumartesi", saat: 14 * 60 + 30 })
  it("mesajda ad, hizmet, fiyat, gün ve saat bulunur", () => {
    expect(mesaj).toBe(
      "Merhaba İlbeyli Berber, randevu almak istiyorum.\nAd: Ali Şahin\nHizmet: Saç + sakal + yıkama (750 TL)\nGün: 26 Aralık Cumartesi\nSaat: 14:30",
    )
  })
  it("numara ve Türkçe karakterler doğru kodlanır", () => {
    const u = new URL(waBaglantisi(mesaj))
    expect(u.origin + u.pathname).toBe("https://wa.me/905415653734")
    expect(u.searchParams.get("text")).toBe(mesaj)
  })
})

describe("secimiCoz", () => {
  const SON_SAAT = 22 * 60
  it("geçerli seçim korunur", () => {
    const s = secimiCoz(new Date("2026-12-25T18:20:00Z"), "2026-12-25", SON_SAAT) // İstanbul 21:20
    expect(s).toMatchObject({ saat: SON_SAAT, dustu: false, gun: { iso: "2026-12-25" } })
  })
  it("seçili günde saat kalmayınca seçim sessizce yarına taşınmaz", () => {
    const s = secimiCoz(new Date("2026-12-25T18:31:00Z"), "2026-12-25", SON_SAAT) // 21:31
    expect(s).toMatchObject({ saat: null, dustu: true, gun: { iso: "2026-12-26" } })
  })
  it("aynı günde süresi geçen saat düşer", () => {
    const s = secimiCoz(new Date("2026-12-25T08:30:00Z"), "2026-12-25", 10 * 60 + 30) // 11:30
    expect(s).toMatchObject({ saat: null, dustu: true, gun: { iso: "2026-12-25" } })
  })
  it("saat seçilmemişken uyarı yok", () => {
    expect(secimiCoz(CUMA_SABAH, "", null)).toMatchObject({ saat: null, dustu: false, gun: { iso: "2026-12-25" } })
  })
})

describe("dilimler", () => {
  const an = istanbulAn(CUMA_SABAH)
  it("boş bir günün bütün saatlerini üç dilime böler", () => {
    const d = dilimler("2026-12-26", an)
    expect(d.map((x) => [x.ad, x.saatler.length])).toEqual([["Sabah", 8], ["Öğleden sonra", 12], ["Akşam", 9]])
    expect(d.flatMap((x) => x.saatler)).toEqual(saatler())
  })
  it("bugünün geçmiş saatlerini listelemez", () => {
    expect(dilimler(an.iso, an)[0].saatler.map(saatYaz)).toEqual(["11:00", "11:30"])
  })
})
