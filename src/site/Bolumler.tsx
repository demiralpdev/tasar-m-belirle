import { useState } from "react"
import { MessageCircle, Phone } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Harita } from "@/components/Harita"
import { Makas } from "@/components/Makas"
import { CALISMA, DUKKAN, DUKKAN_FOTO, GALERI, TEMSILI_FOTOGRAF } from "@/data/dukkan"
import { saatYaz, waBaglantisi } from "@/lib/randevu"
import { Kelime } from "./Kelime"

export function Dukkan() {
  return (
    <section aria-labelledby="dukkan-baslik" className="pt-6 md:pt-10">
      <div className="relative overflow-hidden">
        <motion.img src={DUKKAN_FOTO} alt="Tuğla duvarlı berber dükkânında üç koltuk" loading="lazy" className="foto h-64 w-full object-cover md:h-112" initial={{ scale: 1.18 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.8, ease: [0.2, 0.7, 0.2, 1] }} />
        <motion.div aria-hidden="true" className="tarama" initial={{ x: "-120%" }} whileInView={{ x: "320%" }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 1.6, delay: 0.3, ease: "easeInOut" }} />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent" />
        <h2 id="dukkan-baslik" className="absolute inset-x-0 bottom-0 px-4 pb-4 text-[2.75rem] leading-[0.92] text-[#f2eee5] md:px-10 md:pb-8 md:text-7xl">
          Sabah 8’den<br />akşam 11’e kadar.
        </h2>
      </div>
      {TEMSILI_FOTOGRAF && <p className="mt-2 px-4 text-xs text-soluk md:px-10">Fotoğraf temsilîdir.</p>}
    </section>
  )
}

/* Her baskının masadaki eğimi ve büyürken hangi köşeden açılacağı. */
const DURUS = [
  { egim: -5, koken: "top left" },
  { egim: 3, koken: "top center" },
  { egim: -2, koken: "top right" },
  { egim: 4, koken: "bottom left" },
  { egim: -4, koken: "bottom center" },
  { egim: 5, koken: "bottom right" },
]

/** Masaya saçılmış baskılar; dokununca büyür. */
export function Galeri() {
  const [secili, setSecili] = useState<number | null>(null)
  return (
    <section aria-labelledby="galeri-baslik" className="px-4 py-10 md:px-10 md:py-16">
      <h2 id="galeri-baslik" className="text-center text-4xl md:text-5xl">Makas, tarak, ustura.</h2>
      <ul className="mx-auto mt-6 grid max-w-3xl grid-cols-3 gap-x-2.5 gap-y-3 md:gap-6">
        {GALERI.slice(0, DURUS.length).map((f, i) => {
          const { egim, koken } = DURUS[i]
          const buyuk = secili === i
          return (
            <motion.li
              key={f.src}
              className={`relative ${buyuk ? "z-20" : ""}`}
              initial={{ opacity: 0, y: -46, rotate: -egim * 3, scale: 1.15 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: "spring", duration: 0.7, bounce: 0.25, delay: (i % 3) * 0.12 }}
            >
              <button
                type="button"
                onClick={() => setSecili(buyuk ? null : i)}
                aria-pressed={buyuk}
                aria-label={`${f.alt}: ${buyuk ? "küçült" : "büyüt"}`}
                style={{ transform: buyuk ? "scale(2.4)" : `rotate(${egim}deg)`, transformOrigin: koken }}
                className="baski block w-full cursor-pointer"
              >
                <img src={f.src} alt={f.alt} loading="lazy" className="foto aspect-4/5 w-full object-cover" />
              </button>
            </motion.li>
          )
        })}
      </ul>
      {TEMSILI_FOTOGRAF && <p className="mt-5 text-center text-xs text-soluk">Fotoğraflar temsilîdir.</p>}
    </section>
  )
}

export function Konum() {
  return (
    <section id="iletisim" aria-labelledby="iletisim-baslik" className="px-4 pt-4 pb-16 md:px-10 md:pb-24">
      <div className="mx-auto grid max-w-5xl gap-8 *:min-w-0 md:grid-cols-2 md:items-center md:gap-12">
        <div>
          <h2 id="iletisim-baslik" className="text-4xl md:text-5xl">Mahallendeyiz.</h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-soluk">
            {DUKKAN.mahalle}, {DUKKAN.ilce}
            <span className="block">{saatYaz(CALISMA.acilis)} – {saatYaz(CALISMA.kapanis)}</span>
          </p>
          <a href={`tel:${DUKKAN.telefon}`} className="mt-4 inline-block py-1 font-baslik text-4xl font-extrabold whitespace-nowrap tabular-nums">
            {DUKKAN.telefonYazi}
          </a>
          <div className="mt-4 flex gap-2">
            <Button asChild className="h-12 min-w-0 flex-1 px-4 text-[0.95rem] font-semibold sm:flex-none">
              <a href={waBaglantisi(`Merhaba ${DUKKAN.ad},`)} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" /> WhatsApp’tan yaz</a>
            </Button>
            <Button asChild variant="outline" className="h-12 bg-yuzey px-5 text-[0.95rem] font-semibold">
              <a href={`tel:${DUKKAN.telefon}`}><Phone aria-hidden="true" /> Ara</a>
            </Button>
          </div>
        </div>
        <Harita />
      </div>
    </section>
  )
}

/** Sayfa, ismin kenardan kenara dizilmiş hâliyle kapanır. */
export function Altlik() {
  return (
    <footer className="son border-t border-cizgi px-3 pt-8 pb-28 text-center md:px-10 md:pb-10">
      <p className="font-baslik text-4xl font-black">Sıhhatler olsun.</p>
      <motion.div aria-hidden="true" className="iz mx-auto mt-6 max-w-3xl pt-3" initial="gizli" whileInView="acik" viewport={{ once: true, amount: 0.6 }} transition={{ staggerChildren: 0.07 }}>
        <Kelime yazi="İLBEYLİ" />
      </motion.div>
      <p className="mt-5 flex items-center justify-center gap-2 text-sm text-soluk">
        <Makas className="h-6 text-murekkep" />
        <span>{DUKKAN.ad}, {DUKKAN.ilce}</span>
      </p>
    </footer>
  )
}
