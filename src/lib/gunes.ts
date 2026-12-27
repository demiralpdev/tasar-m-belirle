// Gün doğumu ve batımı, NOAA'nın yaklaşık güneş formülü. Takvim yaprağı ve kapaktaki ışık kullanır.
const ENLEM = 41.106 // Sultangazi
const BOYLAM = 28.867
const UTC_FARKI = 180 // Türkiye yıl boyu UTC+3

const rad = (d: number) => (d * Math.PI) / 180

/** O günün doğuş ve batış saatleri, İstanbul saatiyle gün içi dakika olarak. */
export function gunes(iso: string): { dogus: number; batis: number } {
  const gunNo = (Date.parse(`${iso}T12:00:00Z`) - Date.parse(`${iso.slice(0, 4)}-01-01T12:00:00Z`)) / 86_400_000
  const g = (2 * Math.PI * gunNo) / 365
  const denklem = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g))
  const egim = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g)
  const aci = (Math.acos(Math.cos(rad(90.833)) / (Math.cos(rad(ENLEM)) * Math.cos(egim)) - Math.tan(rad(ENLEM)) * Math.tan(egim)) * 180) / Math.PI
  const ogle = 720 - 4 * BOYLAM - denklem + UTC_FARKI
  return { dogus: Math.round(ogle - 4 * aci), batis: Math.round(ogle + 4 * aci) }
}
