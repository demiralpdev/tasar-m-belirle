import { useState } from "react"
import { MessageCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Harita } from "@/components/Harita"
import { Makas } from "@/components/Makas"
import { CALISMA, DUKKAN, DUKKAN_FOTO, GALERI, TEMSILI_FOTOGRAF } from "@/data/dukkan"
import { saatYaz, waBaglantisi } from "@/lib/randevu"

export function Dukkan() {
  return (
    <section aria-labelledby="dukkan-baslik" className="px-4 py-6 md:px-10">
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 md:items-center md:gap-12">
        <img src={DUKKAN_FOTO} alt="Tuğla duvarlı berber dükkânında üç koltuk" loading="lazy" className="foto aspect-4/3 w-full rounded-t-[9rem] rounded-b-3xl object-cover" />
        <div>
          <h2 id="dukkan-baslik" className="text-4xl md:text-5xl">Sabah 8’den akşam 11’e kadar.</h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-soluk">Yunus Emre Mahallesi’ndeyiz. Randevunu buradan seç, WhatsApp’tan gönder.</p>
          {TEMSILI_FOTOGRAF && <p className="mt-3 text-xs text-soluk">Fotoğraf temsilîdir.</p>}
        </div>
      </div>
    </section>
  )
}

/** Telefonda parmakla kayan sıra, geniş ekranda üstüne gelince açılan şeritler. */
export function Galeri() {
  const [acik, setAcik] = useState(0)
  return (
    <section aria-labelledby="galeri-baslik" className="py-14 md:py-20">
      <h2 id="galeri-baslik" className="px-4 text-4xl md:px-10 md:text-5xl">Makas, tarak, ustura.</h2>
      <ul data-lenis-prevent-horizontal className="kaydirma-gizli mt-6 flex snap-x snap-mandatory scroll-px-4 gap-2.5 overflow-x-auto px-4 md:h-96 md:overflow-visible md:px-10">
        {GALERI.map((f, i) => (
          <li
            key={f.src}
            onMouseEnter={() => setAcik(i)}
            className={`relative aspect-3/4 w-[46vw] max-w-56 flex-none snap-start overflow-hidden rounded-t-full rounded-b-2xl md:rounded-t-[8rem] md:aspect-auto md:w-auto md:max-w-none md:basis-0 md:transition-[flex-grow] md:duration-500 md:ease-out motion-reduce:transition-none ${acik === i ? "md:grow-[4]" : "md:grow"}`}
          >
            <img src={f.src} alt={f.alt} loading="lazy" className="foto absolute inset-0 size-full object-cover" />
          </li>
        ))}
      </ul>
      {TEMSILI_FOTOGRAF && <p className="mt-3 px-4 text-xs text-soluk md:px-10">Fotoğraflar temsilîdir.</p>}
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

export function Altlik() {
  return (
    <footer className="border-t border-cizgi px-4 pt-10 pb-28 text-center md:px-10 md:pb-10">
      <p className="font-baslik text-5xl font-black">Sıhhatler olsun.</p>
      <p className="mt-4 flex items-center justify-center gap-2 text-sm text-soluk">
        <Makas className="h-6 text-murekkep" />
        <span>{DUKKAN.ad}, {DUKKAN.ilce}</span>
      </p>
    </footer>
  )
}
