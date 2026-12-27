import { useEffect, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Makas } from "@/components/Makas"
import { CALISMA, DUKKAN } from "@/data/dukkan"
import { saatYaz } from "@/lib/randevu"

export function UstBar() {
  const [kapakta, setKapakta] = useState(true)
  const [formda, setFormda] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, "change", (y) => setKapakta(y < 24))

  // Randevu formu ekrandayken alttaki bar gönder düğmesini kapatmasın.
  useEffect(() => {
    const g = new IntersectionObserver(([e]) => setFormda(e.isIntersecting), { rootMargin: "-35% 0px -35% 0px" })
    g.observe(document.getElementById("randevu")!)
    return () => g.disconnect()
  }, [])

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-5 transition-colors md:px-12 ${kapakta ? "pointer-events-none" : "bg-white"}`}>
        <a href="#" aria-label={`${DUKKAN.ad} Berber, sayfa başı`} className="pointer-events-auto flex h-12 items-center gap-2.5">
          <Makas className="h-10" />
          <AnimatePresence initial={false}>
            {!kapakta && (
              <motion.span lang="en" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} className="font-dev text-2xl font-black">
                ONE TRUE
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
          {!kapakta && (
            <Button asChild className="h-11 px-5 text-base font-bold hover:bg-is hover:text-white"><a href="#randevu">Randevu al</a></Button>
          )}
        </nav>
      </header>
      <div
        inert={formda}
        className={`fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-is bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden ${formda ? "translate-y-full" : ""}`}
      >
        <Button asChild className="h-13 flex-1 text-base font-bold"><a href="#randevu">Randevu al</a></Button>
        <Button asChild variant="outline" className="h-13 border-2 border-is px-6 text-base font-bold">
          <a href={`tel:${DUKKAN.telefon}`}><Phone aria-hidden="true" /> Ara</a>
        </Button>
      </div>
    </>
  )
}
