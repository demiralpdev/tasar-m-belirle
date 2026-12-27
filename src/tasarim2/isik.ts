import gsap from "gsap"

// [saat, ışık, duvar, gölge (siluet), eğim°, kayma %]
const GUN: [number, string, string, string, number, number][] = [
  [8, "#fbfdff", "#c6ccd6", "#20242c", -26, -9],
  [10.5, "#ffffff", "#d0d3d9", "#1d1f24", -14, -4],
  [13, "#ffffff", "#d6d7da", "#1b1c20", -2, 0],
  [15.5, "#fffaf3", "#cfcfd2", "#1f1d20", 11, 4],
  [17.5, "#ffcda8", "#bebec2", "#251d1e", 23, 8],
  [18.5, "#ffa972", "#a9a9ae", "#231a1b", 27, 10],
  [19, "#ff9a5e", "#34353a", "#1a1719", 16, 5],
  [20.5, "#f9803c", "#26272d", "#141519", 6, 2],
  [23, "#ee7029", "#18191d", "#0f1013", 0, 0],
]

export type Isik = { isik: string; golge: string; siluet: string; yazi: string; egim: number; kayma: number; gece: boolean }

/** Günün dakikasına göre duvardaki ışık. */
export function isikAt(dakika: number): Isik {
  const s = gsap.utils.clamp(8, 23, dakika / 60)
  const i = Math.max(1, GUN.findIndex((k) => k[0] >= s))
  const a = GUN[i - 1]
  const b = GUN[i]
  const t = (s - a[0]) / (b[0] - a[0])
  const ara = (x: number, y: number) => x + (y - x) * t
  const renk = (x: string, y: string) => {
    const [p, q] = [gsap.utils.splitColor(x), gsap.utils.splitColor(y)]
    return `rgb(${p.map((v, k) => Math.round(ara(v, q[k]))).join(",")})`
  }
  const gece = s > 18.6
  return {
    isik: renk(a[1], b[1]),
    golge: renk(a[2], b[2]),
    siluet: renk(a[3], b[3]),
    yazi: gece ? "rgb(255,255,255)" : "rgb(23,24,27)",
    egim: ara(a[4], b[4]),
    kayma: ara(a[5], b[5]),
    gece,
  }
}
