import { createRoot } from "react-dom/client"
import { MotionConfig } from "motion/react"
import { ArrowLeft, Phone } from "lucide-react"
import { Makas } from "@/components/Makas"
import { CALISMA, DUKKAN } from "@/data/dukkan"
import { saatYaz } from "@/lib/randevu"
import { Randevu } from "./Randevu"
import "./tasarim1.css"

/** Ayrı randevu sayfası: üstte anasayfaya dönüş, altında form, en altta telefon. */
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between gap-3 bg-krem px-4 shadow-[0_1px_10px_rgb(48_36_22/0.14)] md:px-12">
      <a href="./index.html" className="-ml-1 flex h-12 items-center gap-2 px-1 font-semibold">
        <ArrowLeft aria-hidden="true" className="size-5" /> Anasayfa
      </a>
      <a href="./index.html" aria-label={`${DUKKAN.ad}, anasayfa`} className="flex h-12 items-center gap-2">
        <Makas className="h-9" />
        <span className="font-dev text-xl font-black">İLBEYLİ BERBER</span>
      </a>
    </header>
    <main>
      <Randevu />
    </main>
    <footer className="bg-tas px-5 py-10 md:px-12">
      <a href={`tel:${DUKKAN.telefon}`} className="flex items-center gap-2 py-1 font-dev text-3xl font-black tabular-nums max-md:text-2xl">
        <Phone aria-hidden="true" className="size-6" /> {DUKKAN.telefonYazi}
      </a>
      <p className="mt-2 text-sm">
        {DUKKAN.mahalle}, {DUKKAN.ilce}. {saatYaz(CALISMA.acilis)} – {saatYaz(CALISMA.kapanis)}
      </p>
    </footer>
  </MotionConfig>,
)
