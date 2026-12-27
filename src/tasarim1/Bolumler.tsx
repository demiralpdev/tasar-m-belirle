import { useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { MessageCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Harita } from "@/components/Harita"
import { Makas } from "@/components/Makas"
import { CALISMA, DUKKAN, DUKKAN_FOTO, GALERI, TEMSILI_FOTOGRAF } from "@/data/dukkan"
import { saatYaz, waBaglantisi } from "@/lib/randevu"

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** Çerçeveli başlayan dükkân fotoğrafı, kaydırdıkça ekranı doldurur. */
export function Dukkan() {
  const kok = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: kok.current, start: "top 85%", end: "top top", scrub: true } })
          .fromTo(".cerceve", { clipPath: "inset(14% 12% 14% 12%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0)
          .fromTo(".cerceve img", { scale: 1.25 }, { scale: 1 }, 0)
      })
    },
    { scope: kok },
  )
  return (
    <section ref={kok} aria-label="Dükkân" className="pt-16 md:pt-28">
      <div className="cerceve relative h-[86svh] overflow-hidden bg-is">
        <img src={DUKKAN_FOTO} alt="Tuğla duvarlı berber dükkânında üç koltuk" loading="lazy" className="foto size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 to-black/0 to-60%" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-8 text-white md:px-12 md:pb-12">
          <p className="font-dev text-6xl leading-[0.9] font-black md:text-9xl">
            Sabah 8’den
            <br />
            akşam 11’e kadar.
          </p>
          {TEMSILI_FOTOGRAF && <p className="mt-4 text-xs text-white/80">Fotoğraf temsilîdir.</p>}
        </div>
      </div>
    </section>
  )
}

/** Telefonda parmakla kayan sıra, geniş ekranda üstüne gelince açılan şeritler. */
export function Galeri() {
  const [acik, setAcik] = useState(0)
  return (
    <section aria-labelledby="galeri-baslik" className="py-16 md:py-28">
      <h2 id="galeri-baslik" className="px-5 font-dev text-6xl leading-[0.9] font-black md:px-12 md:text-8xl">
        Makas, tarak, ustura.
      </h2>
      <ul data-lenis-prevent-horizontal className="kaydirma-gizli mt-8 flex snap-x snap-mandatory scroll-px-5 gap-2 overflow-x-auto px-5 md:mt-12 md:h-[70svh] md:min-h-105 md:overflow-visible md:px-12">
        {GALERI.map((f, i) => (
          <li
            key={f.src}
            onMouseEnter={() => setAcik(i)}
            className={`relative aspect-3/4 w-[78vw] max-w-90 flex-none snap-start overflow-hidden rounded-lg md:aspect-auto md:w-auto md:max-w-none md:basis-0 md:transition-[flex-grow] md:duration-500 md:ease-out motion-reduce:transition-none ${acik === i ? "md:grow-[5]" : "md:grow"}`}
          >
            <img src={f.src} alt={f.alt} loading="lazy" className="foto absolute inset-0 size-full object-cover" />
          </li>
        ))}
      </ul>
      {TEMSILI_FOTOGRAF && <p className="mt-4 px-5 text-xs text-celik md:px-12">Fotoğraflar temsilîdir.</p>}
    </section>
  )
}

export function Konum() {
  return (
    <section id="iletisim" aria-labelledby="iletisim-baslik" className="grid gap-10 px-5 pb-20 md:px-12 md:pb-28 lg:grid-cols-2 lg:items-center lg:gap-16 *:min-w-0">
      <div>
        <h2 id="iletisim-baslik" className="font-dev text-[min(3.75rem,14.6vw)] leading-[0.9] font-black md:text-8xl">Mahallendeyiz.</h2>
        <p className="mt-5 text-lg">
          {DUKKAN.mahalle}, {DUKKAN.ilce}
          <span className="block text-celik">{saatYaz(CALISMA.acilis)} – {saatYaz(CALISMA.kapanis)}</span>
        </p>
        <a href={`tel:${DUKKAN.telefon}`} className="mt-8 block font-dev text-[min(11.2vw,4.6rem)] leading-none font-black whitespace-nowrap tabular-nums hover:text-turuncu">
          {DUKKAN.telefonYazi}
        </a>
        <div className="mt-6 flex gap-2">
          <Button asChild className="h-14 min-w-0 flex-1 px-4 text-base font-bold hover:bg-is hover:text-white sm:flex-none">
            <a href={waBaglantisi(`Merhaba ${DUKKAN.ad},`)} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" /> WhatsApp’tan yaz</a>
          </Button>
          <Button asChild variant="outline" className="h-14 border-2 border-is px-5 text-base font-bold">
            <a href={`tel:${DUKKAN.telefon}`}><Phone aria-hidden="true" /> Ara</a>
          </Button>
        </div>
      </div>
      <Harita className="max-lg:-mx-5 max-lg:[&>p]:px-5" />
    </section>
  )
}

export function Altlik() {
  return (
    <footer className="overflow-hidden bg-is px-5 pt-16 pb-28 text-white md:px-12 md:pt-24 md:pb-12">
      <p className="font-dev text-[21vw] leading-[0.85] font-black md:text-[14.5vw]">
        Sıhhatler <span className="max-md:block">olsun.</span>
      </p>
      <p className="mt-10 flex items-center gap-3 text-sm text-white/70">
        <Makas className="h-9 text-white" />
        <span><span lang="en">{DUKKAN.ad}</span> Berber, {DUKKAN.ilce}</span>
      </p>
    </footer>
  )
}
