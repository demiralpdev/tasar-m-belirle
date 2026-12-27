import { useEffect, useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { isikAt } from "./isik"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const SON = 22.5 * 60
function uygula(dakika: number) {
  const i = isikAt(dakika)
  const s = document.documentElement.style
  s.setProperty("--isik", i.isik)
  s.setProperty("--golge", i.golge)
  s.setProperty("--siluet", i.siluet)
  s.setProperty("--yazi", i.yazi)
  s.setProperty("--egim", i.egim.toFixed(2))
  s.setProperty("--kayma", i.kayma.toFixed(2))
}

/**
 * Sayfanın arkasındaki duvar ve günün ışığı.
 * Işık seçilen randevu saatine gider; sayfa aşağı kaydıkça da gün akşama döner.
 */
export function Duvar({ dakika }: { dakika: number }) {
  const kok = useRef<HTMLDivElement>(null)
  const durum = useRef({ saat: dakika, sayfa: 0, cizilen: -1 })

  const ciz = () => {
    const d = durum.current
    // 6 dakikalık adımlar: her karede bütün duvarı yeniden boyamamak için.
    const an = Math.round((d.saat + (Math.max(SON, d.saat) - d.saat) * d.sayfa) / 6) * 6
    if (an !== d.cizilen) uygula((d.cizilen = an))
  }

  useEffect(() => {
    const azalt = matchMedia("(prefers-reduced-motion: reduce)").matches
    const t = gsap.to(durum.current, { saat: dakika, duration: azalt ? 0 : 0.7, ease: "power2.out", onUpdate: ciz, onComplete: ciz })
    return () => void t.kill()
  }, [dakika])

  useGSAP(
    () => {
      // Sayfanın sonunda gece olur.
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => { durum.current.sayfa = s.progress; ciz() } })
    },
    { scope: kok },
  )

  return (
    <div ref={kok} aria-hidden="true">
      <div className="duvar" />
      <div className="doku" />
    </div>
  )
}
