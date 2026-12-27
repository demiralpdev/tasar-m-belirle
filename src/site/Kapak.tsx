import { useEffect, useState } from "react"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CALISMA, DUKKAN, KAPAK_FOTO } from "@/data/dukkan"
import { acikMi, saatYaz } from "@/lib/randevu"
import dal from "./dal.webp"

/** Dükkânın saatine göre şu an açık mı. */
function Durum() {
  const [acik, setAcik] = useState(() => acikMi(new Date()))
  useEffect(() => {
    const t = setInterval(() => setAcik(acikMi(new Date())), 60_000)
    return () => clearInterval(t)
  }, [])
  return (
    <p className="flex items-center gap-2 text-sm font-medium">
      <span aria-hidden="true" className={`size-2 rounded-full ${acik ? "bg-yosun" : "bg-soluk/50"}`} />
      {acik ? `Şu an açık, ${saatYaz(CALISMA.kapanis)}’e kadar` : `Şu an kapalı, ${saatYaz(CALISMA.acilis)}’de açılır`}
    </p>
  )
}

export function Kapak() {
  return (
    <section id="acilis" className="px-4 pt-18 md:px-10 md:pt-22">
      <div className="relative isolate mx-auto h-[min(20rem,42svh)] max-w-5xl min-h-64 overflow-hidden rounded-3xl bg-gomme md:h-[min(34rem,70svh)]">
        <img src={dal} alt="" aria-hidden="true" className="dal pointer-events-none absolute -top-6 -right-8 w-4/5 max-w-120" />
        {/* Bileğin kesik ucu panelin altından taşar, görünmez. */}
        <img
          src={KAPAK_FOTO}
          alt=""
          width={1100}
          height={2523}
          fetchPriority="high"
          className="el-gelis foto absolute top-4 right-[5%] h-full w-auto max-w-none md:right-[12%]"
        />
        <div className="absolute inset-y-0 left-0 flex w-3/5 flex-col justify-end p-5 md:justify-center md:p-14">
          <h1 className="text-[clamp(2.25rem,11vw,3rem)] leading-[0.98] md:text-7xl">
            İlbeyli <span className="block">Berber</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-soluk md:text-lg">
            Saç ve sakal. Yunus Emre Mahallesi, Sultangazi.
          </p>
          <div className="mt-6 hidden gap-2 md:flex">
            <Button asChild className="h-12 px-6 text-[0.95rem] font-semibold"><a href="#randevu">Randevu al</a></Button>
            <Button asChild variant="outline" className="h-12 bg-yuzey px-5 text-[0.95rem] font-semibold">
              <a href={`tel:${DUKKAN.telefon}`}><Phone aria-hidden="true" /> Ara</a>
            </Button>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-4 flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1">
        <Durum />
        <p className="text-sm text-soluk">{saatYaz(CALISMA.acilis)} – {saatYaz(CALISMA.kapanis)}</p>
      </div>
    </section>
  )
}
