import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { HARITA_LINKI } from "@/data/dukkan"
import { ANA, CADDE, HARITA_BOYUT, OTOYOL, PARK, SINIR, SOKAK } from "@/data/harita"

gsap.registerPlugin(useGSAP, DrawSVGPlugin, ScrollTrigger)

const ETIKETLER = [
  { ad: "Adem Yavuz Cd.", x: 238, y: 470, aci: 58 },
  { ad: "Yunus Emre Blv.", x: 52, y: 440, aci: -88, dis: true },
  { ad: "Şht. Murat Celep Cd.", x: 452, y: 478, aci: -58 },
  { ad: "TEM Otoyolu", x: 560, y: 846, aci: 2, dis: true },
]

/**
 * Yalnız Yunus Emre Mahallesi. Renkleri tasarımın CSS'i verir (.h-*).
 * giris: "ciz" sınırı kaydırdıkça çizer, "yan" mahalleyi bir kez ışık gibi yakar.
 */
export function Harita({ className = "", giris = "ciz" }: { className?: string; giris?: "ciz" | "yan" }) {
  const kok = useRef<HTMLAnchorElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        if (giris === "yan") {
          gsap.from(".h-mahalle", { opacity: 0, duration: 1.4, ease: "power1.inOut", scrollTrigger: { trigger: kok.current, start: "top 65%", once: true } })
          return
        }
        gsap.from(".h-sinir", {
          drawSVG: "0%",
          ease: "none",
          scrollTrigger: { trigger: kok.current, start: "top 80%", end: "center 70%", scrub: 0.6 },
        })
      })
    },
    { scope: kok },
  )
  return (
    <div className={className}>
      <a
        ref={kok}
        href={HARITA_LINKI}
        target="_blank"
        rel="noopener noreferrer"
        aria-hidden="true"
        tabIndex={-1}
        className="harita block overflow-hidden"
      >
        <svg viewBox={`0 0 ${HARITA_BOYUT.en} ${HARITA_BOYUT.boy}`} aria-hidden="true" className="block w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g className="h-dis">
            <path d={CADDE} strokeWidth="4" />
            <path d={ANA} strokeWidth="6" />
            <path d={OTOYOL} strokeWidth="13" />
          </g>
          <clipPath id="mahalle"><path d={SINIR} /></clipPath>
          <g className="h-mahalle">
            <path d={SINIR} className="h-ic" />
            <g clipPath="url(#mahalle)">
              <path d={PARK} className="h-park" />
              <g className="h-yol">
                <path d={SOKAK} strokeWidth="3.4" />
                <path d={CADDE} strokeWidth="7" />
                <path d={ANA} strokeWidth="9" />
              </g>
            </g>
            <path d={SINIR} className="h-sinir" strokeWidth="6" />
          </g>
          {ETIKETLER.map((e) => (
            <text key={e.ad} transform={`translate(${e.x} ${e.y}) rotate(${e.aci})`} textAnchor="middle" className={`h-etiket ${e.dis ? "h-etiket-dis" : ""}`}>
              {e.ad}
            </text>
          ))}
        </svg>
      </a>
      <p className="mt-3">
        <a href={HARITA_LINKI} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
          Google Haritalar’da aç
        </a>
      </p>
      <p className="mt-2 text-xs opacity-80">
        Harita verisi: ©{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">
          OpenStreetMap
        </a>{" "}
        katkıda bulunanlar
      </p>
    </div>
  )
}
