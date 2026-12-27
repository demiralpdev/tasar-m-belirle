import { Harita } from "@/components/Harita"
import { CALISMA, DUKKAN } from "@/data/dukkan"
import { saatYaz, waBaglantisi } from "@/lib/randevu"

export function Neredeyiz() {
  return (
    <section id="neredeyiz" aria-labelledby="yer" className="pb-24 md:pb-36">
      <div className="grid gap-10 *:min-w-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
        <div>
          <h2 id="yer" className="cumle">Yunus Emre Mahallesi’ndeyiz.</h2>
          <p className="mt-4 text-xl">
            {DUKKAN.ilce}
            <span className="block">{saatYaz(CALISMA.acilis)} – {saatYaz(CALISMA.kapanis)}</span>
          </p>
        </div>
        <Harita giris="yan" />
      </div>
      <div className="mt-14 md:mt-20">
        <a className="numara" href={`tel:${DUKKAN.telefon}`}>{DUKKAN.telefonYazi}</a>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
          <a className="dugme" href={waBaglantisi(`Merhaba ${DUKKAN.ad},`)} target="_blank" rel="noopener noreferrer">WhatsApp’tan yaz</a>
          <a className="bag py-3 text-xl" href={`tel:${DUKKAN.telefon}`}>Ara</a>
        </div>
      </div>
    </section>
  )
}
