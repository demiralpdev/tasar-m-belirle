import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DUKKAN, HIZMETLER } from "@/data/dukkan"
import { waBaglantisi } from "@/lib/randevu"
import type { Randevu } from "@/lib/useRandevu"
import { DAL1, DAL2 } from "./golgeler"

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** Her işlem duvara düşen bir pencere ışığı; dokununca seçilir ve cümleye dönülür. */
export function Fiyatlar({ r }: { r: Randevu }) {
  const kok = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // Işıklar sırayla yanar; haritadaki yanmayla aynı hareket.
        gsap.utils.toArray<HTMLElement>(".pencere").forEach((p, i) =>
          gsap.from(p, { opacity: 0, duration: 1.2, delay: i * 0.2, ease: "power1.inOut", scrollTrigger: { trigger: p, start: "top 88%", once: true } }),
        )
      })
    },
    { scope: kok },
  )
  return (
    <section ref={kok} aria-labelledby="fiyat" className="pb-28 md:pb-44">
      <h2 id="fiyat" className="cumle text-balance!">Sabah 8’den akşam 11’e kadar.</h2>
      <ul className="mt-10 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-14">
        {HIZMETLER.map((h, i) => (
          <li key={h.id} className="pencere-yer">
            <a href="#" onClick={() => r.hizmetSec(h.id)} className="pencere">
              <span className="golgeler" aria-hidden="true">
                <span className={`golge ${i ? "p-dal2" : "p-dal1"}`} style={i ? DAL2 : DAL1} />
              </span>
              <span>
                <span className="block text-[max(1.6rem,5.6cqw)] leading-tight font-semibold">{h.ad}</span>
                <span className="pencere-fiyat">{h.fiyat}<sup className="tl">₺</sup></span>
              </span>
              <span className="pencere-sec">Bunu seç</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="bag mt-8 inline-block py-3 md:mt-12" href={waBaglantisi(`Merhaba ${DUKKAN.ad}, bir işlem için fiyat sormak istiyorum.`)} target="_blank" rel="noopener noreferrer">
        Başka bir işlem için WhatsApp’tan sor
      </a>
    </section>
  )
}
