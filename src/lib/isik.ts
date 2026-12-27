import { gunes } from "./gunes"
import { istanbulAn } from "./randevu"

export type Vakit = "gunduz" | "ufuk" | "gece"

/**
 * Sayfadaki tek ışık kaynağı İstanbul güneşidir: sabah soldan, öğleden sonra sağdan vurur;
 * güneş alçaldıkça ışık yatar ve gölgeler uzar.
 * yon: -1 ışık solda, 1 sağda. egim: pencere ışığının yatıklığı (derece). gx/gy: gölge kayması (px).
 */
export function isik(simdi: Date) {
  const an = istanbulAn(simdi)
  const { dogus, batis } = gunes(an.iso)
  const oran = (an.dakika - dogus) / (batis - dogus)
  const gunduz = oran >= 0 && oran <= 1
  const yon = gunduz && oran >= 0.5 ? 1 : -1
  const alcak = gunduz ? Math.abs(oran - 0.5) * 2 : 0.5
  const vakit: Vakit = !gunduz ? "gece" : alcak > 0.7 ? "ufuk" : "gunduz"
  return {
    vakit,
    yon,
    egim: -yon * Math.round(16 + alcak * 16),
    gx: -yon * Math.round(9 + alcak * 13),
    gy: Math.round(12 + alcak * 10),
  }
}
