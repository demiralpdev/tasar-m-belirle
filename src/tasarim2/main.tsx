import { createRoot } from "react-dom/client"
import { MotionConfig } from "motion/react"
import { Makas } from "@/components/Makas"
import { YumusakKaydirma } from "@/components/YumusakKaydirma"
import { DUKKAN, GALERI, TEMSILI_FOTOGRAF } from "@/data/dukkan"
import { useRandevu } from "@/lib/useRandevu"
import { Cumle } from "./Cumle"
import { Duvar } from "./Duvar"
import { Fiyatlar } from "./Fiyatlar"
import { Kapanis } from "./Kapanis"
import { Neredeyiz } from "./Neredeyiz"
import { Vitrin } from "./Vitrin"
import "./tasarim2.css"

// Asılış düzeni: aynı boyda kartlar değil, duvara elle asılmış baskılar.
const BASKILAR = [
  { ...GALERI[3], yer: "aspect-4/5 w-[74%] md:w-[38%]" },
  { ...GALERI[1], yer: "aspect-square w-[52%] self-end md:w-[24%] md:self-center" },
  { ...GALERI[4], yer: "aspect-3/2 w-[88%] md:w-[30%] md:self-end" },
]

function Uygulama() {
  const r = useRandevu()
  return (
    <>
      <Duvar dakika={r.saat ?? 11 * 60} />
      <div className="isik-alani" aria-hidden="true">
        <Vitrin className="vitrin-acilis" yazi="ONE TRUE" alt="BERBER" />
      </div>
      <div className="overflow-x-clip px-5 md:px-12">
        <div className="flex min-h-svh flex-col pb-8 md:pb-12">
          <header className="flex h-17 items-center justify-between md:h-24">
            <a href="#" aria-label={`${DUKKAN.ad} Berber, sayfa başı`} className="flex items-center gap-3 text-xl font-semibold">
              <Makas className="h-10" /> <span lang="en">{DUKKAN.ad}</span>
            </a>
            <nav aria-label="Kısayollar" className="flex gap-5">
              <a className="bag py-3" href="#neredeyiz">Neredeyiz</a>
              <a className="bag py-3" href={`tel:${DUKKAN.telefon}`}>Ara</a>
            </nav>
          </header>
          <main className="mt-auto pt-[27svh] landscape:max-w-[45%] landscape:pt-6">
            <h1 className="sr-only">{DUKKAN.ad} Berber, {DUKKAN.mahalle}, {DUKKAN.ilce}</h1>
            <Cumle r={r} />
          </main>
        </div>

        <section aria-label="Fotoğraflar" className="py-24 md:py-40">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            {BASKILAR.map((f) => (
              <figure key={f.src} className={`baski ${f.yer}`}>
                <img src={f.src} alt={f.alt} loading="lazy" />
              </figure>
            ))}
          </div>
          {TEMSILI_FOTOGRAF && <p className="mt-8 text-sm">Fotoğraflar temsilîdir.</p>}
        </section>

        <Fiyatlar r={r} />
        <Neredeyiz />
      </div>
      <Kapanis />
    </>
  )
}

// Yazı tipi dosyanın içinde; hazır olunca çizilir ki cümle açılışta zıplamasın.
document.fonts
  .load("600 1em 'Newsreader Variable'", "ağ")
  .catch(() => {})
  .then(() =>
    createRoot(document.getElementById("root")!).render(
      <MotionConfig reducedMotion="user">
        <YumusakKaydirma />
        <Uygulama />
      </MotionConfig>,
    ),
  )
