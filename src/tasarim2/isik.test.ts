import { describe, expect, it } from "vitest"
import { isikAt } from "./isik"

const parlaklik = (rgb: string) => {
  const [r, g, b] = rgb.match(/\d+/g)!.map((v) => {
    const c = Number(v) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const karsitlik = (a: string, b: string) => {
  const [x, y] = [parlaklik(a), parlaklik(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

describe("isikAt", () => {
  it("her randevu saatinde yazı duvarda okunur (4.5:1)", () => {
    for (let dk = 8 * 60; dk <= 23 * 60; dk += 30) {
      const i = isikAt(dk)
      expect(karsitlik(i.yazi, i.golge), `${dk / 60}`).toBeGreaterThanOrEqual(4.5)
    }
  })
  it("cam yazısı ve fiyatlar ışığın üstünde her saatte okunur (4.5:1)", () => {
    for (let dk = 8 * 60; dk <= 23 * 60; dk += 30) {
      const i = isikAt(dk)
      expect(karsitlik(i.siluet, i.isik), `${dk / 60}`).toBeGreaterThanOrEqual(4.5)
    }
  })
  it("gölgeler gündüz duvardan belirgin koyudur", () => {
    for (let dk = 8 * 60; dk <= 18 * 60; dk += 30) {
      const i = isikAt(dk)
      expect(karsitlik(i.siluet, i.golge), `${dk / 60}`).toBeGreaterThanOrEqual(5)
    }
  })
  it("gündüz ışığı gün boyunca bir yandan öbür yana döner", () => {
    expect(isikAt(8 * 60).egim).toBeLessThan(isikAt(13 * 60).egim)
    expect(isikAt(13 * 60).egim).toBeLessThan(isikAt(18 * 60).egim)
  })
  it("akşam duvar koyu, öğlen açıktır", () => {
    expect(isikAt(21 * 60).gece).toBe(true)
    expect(isikAt(12 * 60).gece).toBe(false)
  })
})
