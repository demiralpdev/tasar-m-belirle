import { useRef, useState } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react"
import { MessageCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Harita } from "@/components/Harita"
import { Makas } from "@/components/Makas"
import { CALISMA, DUKKAN, DUKKAN_FOTO, GALERI, TEMSILI_FOTOGRAF } from "@/data/dukkan"
import { saatYaz, waBaglantisi } from "@/lib/randevu"
import { Kelime } from "./Kapak"

/** Çapraz geçen iki şerit; sayfa kaydıkça ters yönlere akar. */
export function Seritler() {
  const ref = useRef<HTMLDivElement>(null)
  const azalt = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const ileri = useTransform(scrollYProgress, [0, 1], ["-22%", "0%"])
  const geri = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"])
  const sozler = ["Saç", "Sakal", "Yıkama", `${saatYaz(CALISMA.acilis)} – ${saatYaz(CALISMA.kapanis)}`, DUKKAN.mahalle]
  const serit = (x: typeof ileri, sinif: string) => (
    <div className={`serit ${sinif}`}>
      <motion.p className="flex w-max items-center" style={{ x: azalt ? "0%" : x }}>
        {[0, 1, 2].flatMap((tur) =>
          sozler.map((soz) => (
            <span key={`${tur}-${soz}`} className="flex items-center gap-4 pr-4 whitespace-nowrap">
              {soz}
              <Makas className="h-6 rotate-90" />
            </span>
          )),
        )}
      </motion.p>
    </div>
  )
  return (
    <div ref={ref} aria-hidden="true" className="seritler">
      {serit(geri, "serit-alt")}
      {serit(ileri, "serit-ust")}
    </div>
  )
}

/** Dükkân fotoğrafı kemerli bir çerçeveden başlayıp kaydırdıkça sayfanın enine açılır. */
export function Dukkan() {
  const ref = useRef<HTMLDivElement>(null)
  const azalt = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] })
  const kirp = useTransform(
    scrollYProgress,
    [0.15, 1],
    ["inset(6% 11% 0% 11% round 9rem 9rem 0rem 0rem)", "inset(0% 0% 0% 0% round 0rem 0rem 0rem 0rem)"],
  )
  return (
    <section aria-labelledby="dukkan-baslik" className="pt-8 pb-2">
      <div ref={ref} className="relative">
        <motion.div className="h-84 overflow-hidden md:h-136" style={{ clipPath: azalt ? "none" : kirp }}>
          <img src={DUKKAN_FOTO} alt="Tuğla duvarlı berber dükkânında üç koltuk" loading="lazy" className="foto size-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent" />
        </motion.div>
        <h2 id="dukkan-baslik" className="absolute inset-x-0 bottom-0 px-4 pb-4 text-[3.25rem] leading-[0.92] text-[#f2eee5] md:px-10 md:pb-8 md:text-8xl">
          Sabah 8’den<br />akşam 11’e kadar.
        </h2>
      </div>
      <p className="mt-4 px-4 text-[0.95rem] leading-relaxed text-soluk md:px-10">Yunus Emre Mahallesi’ndeyiz. Randevunu buradan seç, WhatsApp’tan gönder.</p>
      {TEMSILI_FOTOGRAF && <p className="mt-2 px-4 text-xs text-soluk md:px-10">Fotoğraf temsilîdir.</p>}
    </section>
  )
}

/* Her baskının masadaki duruşu: eğim, kayma ve geldiği yön. */
const DURUS = [
  { egim: -7, yer: "order-1 justify-self-start origin-top-left", yon: -1 },
  { egim: 6, yer: "order-2 md:order-3 justify-self-end translate-y-6 origin-top-right", yon: 1 },
  { egim: 4, yer: "order-4 justify-self-end origin-left", yon: -1 },
  { egim: -5, yer: "order-5 justify-self-start translate-y-7 origin-right", yon: 1 },
  { egim: -3, yer: "order-6 justify-self-start translate-y-2 origin-bottom-left md:origin-bottom", yon: -1 },
  { egim: 7, yer: "order-7 justify-self-end translate-y-8 origin-bottom-right", yon: 1 },
]

function Baski({ sira, ilerleme, secili, sec }: { sira: number; ilerleme: MotionValue<number>; secili: boolean; sec: () => void }) {
  const azalt = useReducedMotion()
  const { egim, yer, yon } = DURUS[sira]
  const x = useTransform(ilerleme, [0, 1], [`${yon * 70}%`, "0%"])
  const don = useTransform(ilerleme, [0, 1], [egim * 4, egim])
  const f = GALERI[sira]
  return (
    <motion.li className={`w-[88%] md:w-[82%] ${yer} ${secili ? "relative z-20" : "relative"}`} style={azalt ? { rotate: egim } : { x, rotate: don }}>
      <button
        type="button"
        onClick={sec}
        aria-pressed={secili}
        aria-label={`${f.alt}: ${secili ? "küçült" : "büyüt"}`}
        style={{ transform: secili ? `rotate(${-egim}deg) scale(1.75)` : undefined, transformOrigin: "inherit" }}
        className="baski block w-full cursor-pointer"
      >
        <img src={f.src} alt={f.alt} loading="lazy" className="foto aspect-4/5 w-full object-cover" />
      </button>
    </motion.li>
  )
}

/** Masaya saçılmış baskılar; kaydırdıkça iki yandan yerine oturur, dokununca büyür. */
export function Galeri() {
  const [secili, setSecili] = useState<number | null>(null)
  const ref = useRef<HTMLUListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 60%"] })
  return (
    <section aria-labelledby="galeri-baslik" className="overflow-x-clip px-4 py-12 md:px-10 md:py-20">
      <ul ref={ref} className="mx-auto grid max-w-5xl grid-cols-2 items-center gap-x-3 gap-y-4 md:grid-cols-4 md:gap-x-6 md:gap-y-10">
        <li className="order-3 col-span-2 py-6 text-center md:order-2">
          <h2 id="galeri-baslik" className="text-[3.5rem] leading-[0.9] md:text-8xl">Makas,<br />tarak, ustura.</h2>
        </li>
        {GALERI.slice(0, DURUS.length).map((f, i) => (
          <Baski key={f.src} sira={i} ilerleme={scrollYProgress} secili={secili === i} sec={() => setSecili(secili === i ? null : i)} />
        ))}
      </ul>
      {TEMSILI_FOTOGRAF && <p className="mt-12 text-center text-xs text-soluk">Fotoğraflar temsilîdir.</p>}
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
  const ref = useRef<HTMLElement>(null)
  const azalt = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] })
  const y = useTransform(scrollYProgress, [0, 1], ["75%", "0%"])
  return (
    <footer ref={ref} className="border-t border-cizgi px-3 pt-10 pb-28 text-center md:px-10 md:pb-10">
      <p className="font-baslik text-4xl font-black">Sıhhatler olsun.</p>
      <div aria-hidden="true" className="mt-6 overflow-hidden pt-4">
        <motion.div style={{ y: azalt ? "0%" : y }}>
          <Kelime yazi="İLBEYLİ" className="" />
        </motion.div>
      </div>
      <p className="mt-5 flex items-center justify-center gap-2 text-sm text-soluk">
        <Makas className="h-6 text-murekkep" />
        <span>{DUKKAN.ad}, {DUKKAN.ilce}</span>
      </p>
    </footer>
  )
}
