import { describe, expect, it } from "vitest"
import { gunes } from "./gunes"
import { saatYaz } from "./randevu"

const yakin = (dakika: number, saat: string) => {
  const [s, d] = saat.split(":").map(Number)
  expect(Math.abs(dakika - (s * 60 + d)), `${saatYaz(dakika)} ≠ ${saat}`).toBeLessThanOrEqual(4)
}

describe("gunes", () => {
  it("İstanbul'da kışın geç doğar, erken batar", () => {
    const g = gunes("2026-12-27")
    yakin(g.dogus, "08:27")
    yakin(g.batis, "17:43")
  })
  it("yazın erken doğar, geç batar", () => {
    const g = gunes("2027-06-21")
    yakin(g.dogus, "05:32")
    yakin(g.batis, "20:40")
  })
})
