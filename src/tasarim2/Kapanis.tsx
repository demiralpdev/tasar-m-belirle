import { Makas } from "@/components/Makas"
import { DUKKAN } from "@/data/dukkan"
import { Vitrin } from "./Vitrin"

/** Gecenin son ışığı: camında "Sıhhatler olsun" yazan vitrin. */
export function Kapanis() {
  return (
    <footer className="overflow-x-clip px-5 pb-10 md:px-12">
      <p className="sr-only">Sıhhatler olsun.</p>
      <div className="relative h-[min(74svh,112vw)] landscape:h-[76svh]">
        <Vitrin className="vitrin-son" yazi={<>SIHHATLER<br />OLSUN</>} />
      </div>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
        <p className="flex items-center gap-3">
          <Makas className="h-10" /> <span><span lang="en">{DUKKAN.ad}</span> Berber, {DUKKAN.ilce}</span>
        </p>
        <a className="dugme" href="#">Randevu al</a>
      </div>
    </footer>
  )
}
