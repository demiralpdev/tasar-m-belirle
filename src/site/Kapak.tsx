import { useEffect, useState } from "react"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CALISMA, DUKKAN, KAPAK_FOTO } from "@/data/dukkan"
import { gunes } from "@/lib/gunes"
import { acikMi, istanbulAn, saatYaz } from "@/lib/randevu"
import dal from "./dal.webp"

function useSimdi() {
  const [simdi, setSimdi] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setSimdi(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])
  return simdi
}

/** Pencereden giren ışık İstanbul saatine uyar: sabah soldan, akşam sağdan, gece ay ışığı. */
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

  return (
    <section id="acilis" className="px-4 pt-18 md:px-10 md:pt-24">
      <h1 className="sr-only">{DUKKAN.ad}</h1>
      <div className="mx-auto grid max-w-5xl gap-x-14 md:grid-cols-[minmax(0,1fr)_24rem] md:items-end">
        {/* Kemerli pencere: isim elin arkasından geçer, soyadı önünde durur. */}
        <div aria-hidden="true" className={`kemer kemer-${vakit} md:order-2`} style={{ "--x": `${x}%`, "--y": `${y}%` } as React.CSSProperties}>
          <img src={dal} alt="" className="dal" style={{ rotate: `${(x - 50) / 4}deg` }} />
          <span className="kemer-ust">İlbeyli</span>
          <img src={KAPAK_FOTO} alt="" width={1100} height={2523} fetchPriority="high" className="kemer-el el-gelis foto" />
          <span className="kemer-alt">Berber</span>
        </div>
        <div className="mt-4 px-1 md:order-1 md:mt-0 md:pb-6">
          <p className="hidden font-baslik text-6xl leading-[1.02] md:block">Saç ve sakal, mahallende.</p>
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
