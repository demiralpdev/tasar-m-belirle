import { useEffect, useRef, useState } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CALISMA, DUKKAN, KAPAK_FOTO } from "@/data/dukkan"
import { gunes } from "@/lib/gunes"
import { acikMi, istanbulAn, saatYaz } from "@/lib/randevu"

/** Kelime, bulunduğu yerin enini tam dolduracak biçimde dizilir. */
export function Kelime({ yazi, className }: { yazi: string; className: string }) {
  return (
    <svg viewBox="0 0 1000 350" className={`dev-kelime ${className}`}>
      <text x="0" y="344" textLength="1000" lengthAdjust="spacingAndGlyphs">{yazi}</text>
    </svg>
  )
}

function useSimdi() {
  const [simdi, setSimdi] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setSimdi(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])
  return simdi
}

/** Kapaktaki ışık İstanbul saatine uyar: sabah soldan, akşam sağdan, gece ay ışığı. */
function isik(simdi: Date) {
  const an = istanbulAn(simdi)
  const { dogus, batis } = gunes(an.iso)
  const oran = (an.dakika - dogus) / (batis - dogus)
  const vakit = oran < 0 || oran > 1 ? "gece" : oran < 0.15 || oran > 0.85 ? "ufuk" : "gunduz"
  const x = vakit === "gece" ? 76 : 8 + oran * 84
  const y = vakit === "gece" ? 14 : 52 - Math.sin(oran * Math.PI) * 44
  return { vakit, x, y }
}

export function Kapak() {
  const simdi = useSimdi()
  const acik = acikMi(simdi)
  const { vakit, x, y } = isik(simdi)
  const sahne = useRef<HTMLDivElement>(null)

  // Açılışta bir kez: isim yerine oturur, el makasla yükselir.
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { duration: 0.7, ease: "power3.out" } })
          .from(".sahne-ust", { y: 18, opacity: 0 })
          .from(".sahne-el", { y: 48, opacity: 0 }, "-=0.45")
          .from(".sahne-alt", { y: 18, opacity: 0 }, "-=0.5")
      })
    },
    { scope: sahne },
  )

  return (
    <section id="acilis" className="relative px-4 pt-19 md:px-10 md:pt-24">
      <div aria-hidden="true" className={`isik isik-${vakit}`} style={{ "--x": `${x}%`, "--y": `${y}%` } as React.CSSProperties} />
      <h1 className="sr-only">{DUKKAN.ad}</h1>
      <div className="relative mx-auto grid max-w-5xl gap-x-14 md:grid-cols-[minmax(0,1fr)_24rem] md:items-end">
        {/* İsim, el ve makas doğrudan sayfanın üstünde durur; çerçeve yok. */}
        <div ref={sahne} aria-hidden="true" className="sahne md:order-2">
          <Kelime yazi="İLBEYLİ" className="sahne-ust" />
          <div className="sahne-el">
            <img src={KAPAK_FOTO} alt="" width={1100} height={2523} fetchPriority="high" className="foto" />
          </div>
          <Kelime yazi="BERBER" className="sahne-alt" />
        </div>
        <div className="mt-4 px-1 md:order-1 md:mt-0 md:pb-6">
          <p className="hidden font-baslik text-7xl leading-[0.95] font-extrabold md:block">Saç ve sakal, mahallende.</p>
          <p className="hidden text-lg text-soluk md:mt-4 md:block">{DUKKAN.mahalle}, {DUKKAN.ilce}</p>
          <div className="hidden gap-2 md:mt-7 md:mb-7 md:flex">
            <Button asChild className="h-12 px-6 text-[0.95rem] font-semibold"><a href="#randevu">Randevu al</a></Button>
            <Button asChild variant="outline" className="h-12 bg-yuzey px-5 text-[0.95rem] font-semibold">
              <a href={`tel:${DUKKAN.telefon}`}><Phone aria-hidden="true" /> Ara</a>
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
            <p className="flex items-center gap-2 font-medium">
              <span aria-hidden="true" className={`size-2 rounded-full ${acik ? "bg-yosun" : "bg-soluk/50"}`} />
              {acik ? `Şu an açık, ${saatYaz(CALISMA.kapanis)}’e kadar` : `Şu an kapalı, ${saatYaz(CALISMA.acilis)}’de açılır`}
            </p>
            <p className="text-soluk md:hidden">{DUKKAN.mahalle}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
