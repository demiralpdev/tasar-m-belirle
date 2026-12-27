import { describe, expect, it } from "vitest"
import { isik } from "./isik"

const istanbul = (saat: string) => new Date(`2026-12-27T${saat}:00+03:00`)

describe("isik", () => {
  it("sabah soldan vurur, gölge sağa düşer", () => {
    const s = isik(istanbul("09:30"))
    expect(s.yon).toBe(-1)
    expect(s.gx).toBeGreaterThan(0)
    expect(s.egim).toBeGreaterThan(0)
  })
  it("öğleden sonra sağdan vurur, gölge sola düşer", () => {
    const s = isik(istanbul("16:00"))
    expect(s.yon).toBe(1)
    expect(s.gx).toBeLessThan(0)
  })
  it("güneş alçaldıkça gölge uzar", () => {
    expect(isik(istanbul("17:20")).gy).toBeGreaterThan(isik(istanbul("13:00")).gy)
    expect(isik(istanbul("17:20")).vakit).toBe("ufuk")
  })
  it("gece lamba yanar", () => {
    expect(isik(istanbul("21:00")).vakit).toBe("gece")
  })
})
