import { useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Makas } from "@/components/Makas"
import { CALISMA, DUKKAN } from "@/data/dukkan"
import { saatYaz } from "@/lib/randevu"

export function UstBar() {
  const [kapakta, setKapakta] = useState(true)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, "change", (y) => setKapakta(y < 24))

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-5 transition-colors md:px-12 ${kapakta ? "pointer-events-none" : "bg-krem"}`}>
        <a href="#" aria-label={`${DUKKAN.ad}, sayfa başı`} className="pointer-events-auto flex h-12 items-center gap-2.5">
          <Makas className="h-10" />
          <AnimatePresence initial={false}>
            {!kapakta && (
              <motion.span initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} className="font-dev text-2xl font-black">
                İLBEYLİ BERBER
              </motion.span>
            )}
          </AnimatePresence>
        </a>
        <p className="text-right text-xs leading-tight font-semibold md:hidden">
          Sultangazi
          <span className="block font-normal text-celik">{saatYaz(CALISMA.acilis)} – {saatYaz(CALISMA.kapanis)}</span>
        </p>
        <nav aria-label="Kısayollar" className="pointer-events-auto hidden items-center gap-6 md:flex">
          <a href="#iletisim" className="font-semibold underline-offset-4 hover:underline">Neredeyiz</a>
          <Button asChild className="h-11 px-5 text-base font-bold hover:bg-is/85"><a href="./randevu.html">Randevu al</a></Button>
        </nav>
      </header>
      <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-is bg-krem p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <Button asChild className="h-12 flex-1 rounded-xl px-2 text-[0.9rem] font-bold max-[22rem]:text-[0.78rem]"><a href="./randevu.html">Randevu almak için dokunun</a></Button>
        <Button asChild variant="outline" className="h-12 rounded-xl border border-is px-4 text-[0.9rem] font-bold">
          <a href={`tel:${DUKKAN.telefon}`}><Phone aria-hidden="true" /> Ara</a>
        </Button>
      </div>
    </>
  )
}
