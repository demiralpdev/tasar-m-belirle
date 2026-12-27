import { useEffect, useState } from "react"
import { Moon, Phone, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Makas } from "@/components/Makas"
import { DUKKAN } from "@/data/dukkan"
import { useTema } from "@/lib/useTema"

export function UstBar() {
  const [formda, setFormda] = useState(false)
  const { koyu, degistir } = useTema()

  // Randevu formunda ilerlerken alttaki bar gönder düğmesini kapatmasın.
  useEffect(() => {
    const g = new IntersectionObserver(([e]) => setFormda(e.isIntersecting), { rootMargin: "-25% 0px -70% 0px" })
    g.observe(document.getElementById("randevu")!)
    return () => g.disconnect()
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between gap-4 bg-zemin/85 px-4 backdrop-blur-md md:px-10">
        <a href="#" aria-label={`${DUKKAN.ad}, sayfa başı`} className="flex h-11 items-center gap-2">
          <Makas className="h-7" />
          <span className="font-baslik text-2xl font-extrabold">{DUKKAN.ad}</span>
        </a>
        <div className="flex items-center gap-6">
          <nav aria-label="Kısayollar" className="hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#randevu" className="underline-offset-4 hover:underline">Randevu</a>
            <a href="#iletisim" className="underline-offset-4 hover:underline">Neredeyiz</a>
          </nav>
          <button
            type="button"
            onClick={degistir}
            aria-label={koyu ? "Açık temaya geç" : "Koyu temaya geç"}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-cizgi bg-yuzey transition-colors hover:bg-gomme"
          >
            {koyu ? <Sun aria-hidden="true" className="size-4.5" /> : <Moon aria-hidden="true" className="size-4.5" />}
          </button>
        </div>
      </header>
      <div
        inert={formda}
        className={`fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-cizgi bg-zemin/90 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 md:hidden ${formda ? "translate-y-full" : ""}`}
      >
        <Button asChild className="h-12 flex-1 text-[0.95rem] font-semibold"><a href="#randevu">Randevu al</a></Button>
        <Button asChild variant="outline" className="h-12 bg-yuzey px-5 text-[0.95rem] font-semibold">
          <a href={`tel:${DUKKAN.telefon}`}><Phone aria-hidden="true" /> Ara</a>
        </Button>
      </div>
    </>
  )
}
