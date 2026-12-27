import { useEffect, useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CALISMA, DUKKAN, HIZMETLER, KAPAK_FOTO } from "@/data/dukkan"
import { saatYaz } from "@/lib/randevu"
import { Duvar } from "./Duvar"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const harfler = (s: string) => [...s].map((h, i) => <span key={i} className="harf inline-block">{h}</span>)

export function Kapak() {
  const kok = useRef<HTMLElement>(null)
  const kol = useRef<HTMLImageElement>(null)
  // Harflerin açık renk kopyası yalnız kol ve makasın üstünde görünür: maske, kol her kare neredeyse oraya taşınır.
  useEffect(() => {
    const kopyalar = kok.current!.querySelectorAll<HTMLElement>(".kapak-kopya")
    const hizala = () => {
      const a = kol.current!.getBoundingClientRect()
      if (a.bottom < 0) return
      for (const kopya of kopyalar) {
        const k = kopya.getBoundingClientRect()
        const yeni = `${a.width}px ${a.height}px|${a.left - k.left}px ${a.top - k.top}px`
        if (yeni === kopya.dataset.maske) continue
        kopya.dataset.maske = yeni
        const [boy, yer] = yeni.split("|")
        kopya.style.maskSize = boy
        kopya.style.maskPosition = yer
      }
    }
    gsap.ticker.add(hizala)
    return () => gsap.ticker.remove(hizala)
  }, [])

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // Tek açılış hareketi: kol aşağıdan kalkar, harfler arkasından yükselir.
        gsap.from(".harf", { yPercent: 70, autoAlpha: 0, duration: 0.9, stagger: 0.06, ease: "power4.out" })
        gsap.from(".kapak-kol-ic", { yPercent: 22, duration: 1.1, ease: "power4.out" })
        gsap.from(".kapak-kopya", { autoAlpha: 0, duration: 0.4, delay: 1.25 })
        // Kaydırınca katmanlar farklı hızda ayrılır.
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: kok.current, start: "top top", end: "bottom top", scrub: true } })
          .to(".kapak-bir", { yPercent: -38 }, 0)
          .to(".kapak-iki", { yPercent: -18 }, 0)
          .to(".kapak-kol", { yPercent: 7 }, 0)
      })
    },
    { scope: kok },
  )

  const maske = { maskImage: `url(${KAPAK_FOTO})`, WebkitMaskImage: `url(${KAPAK_FOTO})` }
  const acikKopya = (soz: string) => (
    <span className="kapak-kopya" style={maske}>
      {[...soz].map((h, i) => <span key={i} className="inline-block">{h}</span>)}
    </span>
  )

  return (
    <section id="acilis" ref={kok}>
      <h1 className="sr-only">
        {DUKKAN.ad}, {DUKKAN.ilce}
      </h1>
      <div className="kapak" aria-hidden="true">
        <Duvar />
        <div className="kapak-sahne">
          <span className="kapak-bir">
            {harfler("İLBEYLİ")}
            {acikKopya("İLBEYLİ")}
          </span>
          <div className="kapak-kol">
            <div className="kapak-kol-ic">
              <img ref={kol} src={KAPAK_FOTO} alt="" width={1100} height={2523} fetchPriority="high" />
              <span className="kol-hacim" style={maske} />
            </div>
          </div>
          <span className="kapak-iki">
            {harfler("BERBER")}
            {acikKopya("BERBER")}
          </span>
        </div>
      </div>
      <div className="relative z-10 hidden h-28 items-center justify-between gap-8 border-t border-is bg-krem px-12 md:flex">
        <p className="font-dev text-3xl leading-none font-bold">
          {HIZMETLER[0].ad} {HIZMETLER[0].fiyat} ₺
        </p>
        <p className="text-center leading-snug font-semibold max-lg:hidden">
          {DUKKAN.mahalle}, {DUKKAN.ilce}
          <span className="block font-normal text-celik">
            {saatYaz(CALISMA.acilis)} – {saatYaz(CALISMA.kapanis)}
          </span>
        </p>
        <div className="flex gap-3">
          <Button asChild variant="outline" className="h-14 border-2 border-is px-6 text-base font-bold">
            <a href={`tel:${DUKKAN.telefon}`}><Phone aria-hidden="true" /> Ara</a>
          </Button>
          <Button asChild className="h-14 px-8 text-base font-bold hover:bg-is/85">
            <a href="./randevu.html">Randevu al</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
