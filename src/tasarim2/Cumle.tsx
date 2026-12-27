import { useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { AnimatePresence, motion } from "motion/react"
import { RadioGroup } from "radix-ui"
import { CALISMA, DUKKAN, HIZMETLER } from "@/data/dukkan"
import { saatYaz } from "@/lib/randevu"
import type { Randevu } from "@/lib/useRandevu"

type Konu = "gun" | "saat" | "hizmet"

/** Randevu bir cümledir; altı çizili sözlere dokununca değişir. */
export function Cumle({ r }: { r: Randevu }) {
  const [acik, setAcik] = useState<Konu | null>(null)
  // Saat seçmeden göndermeye kalkınca seçici açılır; ipucu ilk değişiklikte kalkar.
  const [ipucuSaati, setIpucuSaati] = useState<number | null>(null)
  const adRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const saatler = r.dilimListesi.flatMap((d) => d.saatler)

  // Duvardaki ışık cümlenin üstünde bitsin: cümlenin yeri değiştikçe bildirilir.
  useLayoutEffect(() => {
    const bildir = () => {
      const ust = formRef.current!.getBoundingClientRect().top + scrollY
      document.documentElement.style.setProperty("--cumle-ust", `${Math.round(ust)}px`)
    }
    bildir()
    const g = new ResizeObserver(bildir)
    g.observe(formRef.current!)
    g.observe(document.documentElement)
    return () => g.disconnect()
  }, [])

  // Güneş ortadan başlasın: 14:00 ya da ondan sonraki ilk boş saat.
  const ilkSaat = saatler.find((s) => s >= 14 * 60) ?? saatler[0]

  function ac(k: Konu) {
    if (k === "saat" && r.saat === null) r.saatSec(ilkSaat)
    setAcik(acik === k ? null : k)
  }

  function gonder(e: FormEvent) {
    e.preventDefault()
    const eksik = r.gonder()
    if (eksik === "saat") {
      r.saatSec(ilkSaat)
      setIpucuSaati(ilkSaat)
      setAcik("saat")
    } else setIpucuSaati(null)
    if (eksik === "ad") adRef.current?.focus()
  }

  const Soz = ({ k, children }: { k: Konu; children: ReactNode }) => (
    <button type="button" className="soz" aria-expanded={acik === k} aria-controls="secenekler" onClick={() => ac(k)}>
      {children}
    </button>
  )
  const adim = (yon: 1 | -1) => {
    const i = saatler.indexOf(r.saat ?? saatler[0]) + yon
    if (saatler[i] !== undefined) r.saatSec(saatler[i])
  }
  const uyari = r.saatUyarisi || r.adUyarisi || (ipucuSaati !== null && r.saat === ipucuSaati ? "Saatini seç, sonra gönder." : "")

  return (
    <form ref={formRef} id="randevu" onSubmit={gonder} noValidate>
      <p className="cumle">
        {Soz({ k: "gun", children: r.gun.kisa === "Bugün" || r.gun.kisa === "Yarın" ? r.gun.kisa : r.gun.uzun })},{" "}
        {Soz({ k: "saat", children: r.saat === null ? "saat seç" : `saat ${saatYaz(r.saat)}` })},{" "}
        {Soz({ k: "hizmet", children: r.hizmet.ad.toLocaleLowerCase("tr") })} randevusu istiyorum. Adım{" "}
        <input
          ref={adRef} className="ad" aria-label="Adın" name="ad" autoComplete="name" enterKeyHint="send" maxLength={60} placeholder="adını yaz"
          value={r.ad} onChange={(e) => r.adYaz(e.target.value)} onFocus={() => setAcik(null)}
          aria-invalid={r.adUyarisi ? true : undefined} aria-describedby="uyari"
        />
      </p>

      <div id="secenekler">
        <AnimatePresence initial={false} mode="wait">
          {acik && (
            <motion.div
              key={acik}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.3, 0.1, 0.2, 1] }}
              className="overflow-hidden"
            >
              <div className="kagit mt-5 p-3 sm:p-4">
                {acik === "gun" && (
                  <RadioGroup.Root aria-label="Gün" orientation="horizontal" value={r.gun.iso} onValueChange={r.gunSec} className="grid grid-cols-7 gap-1.5">
                    {r.gunListesi.map((g) => (
                      <RadioGroup.Item key={g.iso} value={g.iso} aria-label={`${g.kisa}, ${g.uzun}`} className="secim grid h-18 content-center justify-items-center leading-tight">
                        <span className="text-sm">{g.kisa}</span>
                        <span className="text-2xl font-semibold">{g.no}</span>
                      </RadioGroup.Item>
                    ))}
                  </RadioGroup.Root>
                )}
                {acik === "hizmet" && (
                  <RadioGroup.Root aria-label="İşlem" value={r.hizmet.id} onValueChange={r.hizmetSec} className="grid gap-1.5">
                    {HIZMETLER.map((h) => (
                      <RadioGroup.Item key={h.id} value={h.id} className="secim flex min-h-15 items-center justify-between gap-3 px-4 text-left text-xl">
                        {h.ad} <span className="font-semibold whitespace-nowrap">{h.fiyat} ₺</span>
                      </RadioGroup.Item>
                    ))}
                  </RadioGroup.Root>
                )}
                {acik === "saat" && r.saat !== null && (
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <button type="button" className="secim h-14 px-4 pt-1.5 font-semibold disabled:cursor-default disabled:opacity-40" onClick={() => adim(-1)} disabled={r.saat === saatler[0]} aria-label="Yarım saat önce">− 30 dk</button>
                      <output className="text-4xl font-semibold tabular-nums" aria-live="polite">{saatYaz(r.saat)}</output>
                      <button type="button" className="secim h-14 px-4 pt-1.5 font-semibold disabled:cursor-default disabled:opacity-40" onClick={() => adim(1)} disabled={r.saat === saatler.at(-1)} aria-label="Yarım saat sonra">+ 30 dk</button>
                    </div>
                    <input
                      type="range" className="gunes mt-2" aria-label="Randevu saati" aria-valuetext={saatYaz(r.saat)}
                      min={saatler[0]} max={saatler.at(-1)} step={CALISMA.aralik} value={r.saat} onChange={(e) => r.saatSec(Number(e.target.value))}
                    />
                    <p className="flex justify-between text-sm" aria-hidden="true">
                      <span>{saatYaz(saatler[0])}</span>
                      <span>Güneşi sürükle</span>
                      <span>{saatYaz(saatler.at(-1)!)}</span>
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p id="uyari" role="alert" className="kagit mt-4 w-fit px-4 py-2 font-semibold text-red-700 empty:hidden">{uyari}</p>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="dugme">WhatsApp’tan gönder</button>
        <span className="text-2xl font-semibold tabular-nums">{r.hizmet.fiyat} ₺</span>
      </div>
      <p className="mt-3 text-base" aria-live="polite">
        {r.gonderilen ? (
          <>
            Mesajı WhatsApp’ta göndermeyi unutma.{" "}
            <a className="bag" href={r.gonderilen} target="_blank" rel="noopener noreferrer">Açılmadıysa buraya dokun.</a>
          </>
        ) : (
          <>Randevun, {DUKKAN.ad} onaylayınca kesinleşir.</>
        )}
      </p>
    </form>
  )
}
