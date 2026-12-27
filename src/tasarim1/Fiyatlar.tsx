import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { DUKKAN, HIZMETLER } from "@/data/dukkan"
import { waBaglantisi } from "@/lib/randevu"

/** Dükkânın iki işlemi ve fiyatı; kaydırınca satır satır belirir. */
export function Fiyatlar() {
  return (
    <section aria-labelledby="fiyat-baslik" className="px-5 pt-16 md:px-12 md:pt-28">
      <h2 id="fiyat-baslik" className="font-dev text-6xl leading-[0.9] font-black md:text-8xl">Saç ve sakal.</h2>
      <ul className="mt-8 md:mt-12">
        {HIZMETLER.map((h, i) => (
          <motion.li
            key={h.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="flex items-center justify-between gap-4 border-b border-cizgi py-5"
          >
            <span className="text-lg font-semibold md:text-2xl">{h.ad}</span>
            <span className="font-dev text-5xl leading-none font-black whitespace-nowrap tabular-nums md:text-7xl">{h.fiyat} ₺</span>
          </motion.li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-celik">
        Başka bir işlem mi?{" "}
        <a className="font-semibold text-is underline underline-offset-4" href={waBaglantisi(`Merhaba ${DUKKAN.ad}, bir işlem için fiyat sormak istiyorum.`)} target="_blank" rel="noopener noreferrer">
          WhatsApp’tan sor
        </a>
      </p>
      <Button asChild className="mt-6 h-14 w-full text-base font-bold hover:bg-is/85 md:w-auto md:px-10">
        <a href="./randevu.html">Randevu al</a>
      </Button>
    </section>
  )
}
