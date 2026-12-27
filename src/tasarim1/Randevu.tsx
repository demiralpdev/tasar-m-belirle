import { useId, useRef, useState, type FormEvent, type ReactNode } from "react"
import { motion } from "motion/react"
import { RadioGroup } from "radix-ui"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Makas } from "@/components/Makas"
import { DUKKAN, HIZMETLER } from "@/data/dukkan"
import { saatYaz, waBaglantisi } from "@/lib/randevu"
import { useRandevu, type Randevu as R } from "@/lib/useRandevu"

/** Seçili kutunun zemini; seçim değişince eskisinden yenisine kayar. */
function Zemin({ grup }: { grup: string }) {
  return (
    <RadioGroup.Indicator asChild>
      <motion.span
        layoutId={grup}
        className="absolute -inset-0.5 -z-10 rounded-lg bg-is max-md:-inset-px max-md:rounded-xl"
        transition={{ type: "spring", stiffness: 520, damping: 40 }}
      />
    </RadioGroup.Indicator>
  )
}

const kutu =
  "relative isolate rounded-lg border-2 border-cizgi bg-krem transition-colors hover:border-is data-[state=checked]:border-is data-[state=checked]:text-krem max-md:rounded-xl max-md:border max-md:shadow-[0_1px_2px_rgb(48_36_22/0.08)]"

function Bolum({ baslik, children }: { baslik: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-lg font-bold max-md:mb-2 max-md:text-base">{baslik}</legend>
      {children}
    </fieldset>
  )
}

function Uyari({ id, children }: { id?: string; children: string }) {
  return <p id={id} role="alert" className="my-3 font-semibold text-red-700 empty:hidden">{children}</p>
}

function SaatSec({ r }: { r: R }) {
  const grup = useId()
  const [secilen, setSecilen] = useState("")
  const acik = r.dilimListesi.filter((d) => d.saatler.length)
  const dilim = acik.find((d) => d.id === secilen) ?? acik[0]
  return (
    <Tabs value={dilim.id} onValueChange={setSecilen}>
      <TabsList className="h-13! w-full gap-1 bg-krem p-1 max-md:h-11! max-md:rounded-xl">
        {r.dilimListesi.map((d) => (
          <TabsTrigger
            key={d.id}
            value={d.id}
            disabled={!d.saatler.length}
            className="h-full text-[0.95rem] font-semibold max-md:rounded-lg max-md:text-sm max-[22rem]:text-[0.8rem] data-active:bg-sis data-active:shadow-none!"
          >
            {d.ad}
          </TabsTrigger>
        ))}
      </TabsList>
      <RadioGroup.Root aria-label="Randevu saati" value={r.saat === null ? "" : String(r.saat)} onValueChange={(v) => r.saatSec(Number(v))}>
        {acik.map((d) => (
          <TabsContent key={d.id} value={d.id} tabIndex={-1} className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {d.saatler.map((s) => (
              <RadioGroup.Item key={s} value={String(s)} className={`${kutu} h-13 text-base font-semibold tabular-nums max-md:h-11 max-md:text-[0.95rem]`}>
                <Zemin grup={grup} />
                {saatYaz(s)}
              </RadioGroup.Item>
            ))}
          </TabsContent>
        ))}
      </RadioGroup.Root>
    </Tabs>
  )
}

function Satir({ ad, deger }: { ad: string; deger: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-cizgi py-2.5 max-md:py-2">
      <dt className="text-sm text-celik">{ad}</dt>
      <motion.dd key={deger} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="min-w-0 text-right font-semibold break-words">
        {deger || "—"}
      </motion.dd>
    </div>
  )
}

export function Randevu() {
  const r = useRandevu()
  const hizmetGrup = useId()
  const gunGrup = useId()
  const saatRef = useRef<HTMLDivElement>(null)
  const adRef = useRef<HTMLInputElement>(null)

  function gonder(e: FormEvent) {
    e.preventDefault()
    const eksik = r.gonder()
    const hedef = eksik === "saat" ? saatRef.current?.querySelector<HTMLElement>("[role=radio]") : eksik === "ad" ? adRef.current : null
    hedef?.focus({ preventScroll: true })
    ;(eksik === "saat" ? saatRef.current : hedef)?.scrollIntoView({ block: "center" })
  }

  return (
    <section id="randevu" aria-labelledby="randevu-baslik" className="bg-sis px-5 pt-8 pb-16 max-md:px-4 max-md:pt-5 max-md:pb-10 md:px-12 md:pt-16 md:pb-28">
      <h1 id="randevu-baslik" className="font-dev text-6xl leading-[0.9] font-black max-md:text-4xl md:text-8xl">Sıranı ayır.</h1>
      <form onSubmit={gonder} noValidate className="mt-10 grid gap-10 max-md:mt-5 max-md:gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16 xl:grid-cols-[minmax(0,44rem)_24rem] xl:justify-between">
        <div className="grid min-w-0 gap-10 max-md:gap-6">
          <Bolum baslik="Ne yapılacak?">
            <RadioGroup.Root aria-label="İşlem" value={r.hizmet.id} onValueChange={r.hizmetSec} className="grid gap-2">
              {HIZMETLER.map((h) => (
                <RadioGroup.Item key={h.id} value={h.id} className={`${kutu} flex items-center justify-between gap-4 px-5 py-4 text-left max-md:min-h-14 max-md:px-4 max-md:py-2.5`}>
                  <Zemin grup={hizmetGrup} />
                  <span className="text-lg font-semibold max-md:text-[0.95rem]">{h.ad}</span>
                  <span className="font-dev text-5xl leading-none font-black whitespace-nowrap tabular-nums max-md:text-2xl md:text-6xl">{h.fiyat} ₺</span>
                </RadioGroup.Item>
              ))}
            </RadioGroup.Root>
            <p className="mt-3 text-sm text-celik">
              Başka bir işlem mi?{" "}
              <a className="font-semibold text-is underline underline-offset-4" href={waBaglantisi(`Merhaba ${DUKKAN.ad}, bir işlem için fiyat sormak istiyorum.`)} target="_blank" rel="noopener noreferrer">
                WhatsApp’tan sor
              </a>
            </p>
          </Bolum>

          <Bolum baslik="Hangi gün?">
            <RadioGroup.Root aria-label="Gün" orientation="horizontal" value={r.gun.iso} onValueChange={r.gunSec} className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {r.gunListesi.map((g) => (
                <RadioGroup.Item key={g.iso} value={g.iso} aria-label={`${g.kisa}, ${g.uzun}`} className={`${kutu} grid h-17 content-center justify-items-center max-md:h-14`}>
                  <Zemin grup={gunGrup} />
                  <span className="text-xs font-medium max-md:text-[0.68rem]">{g.kisa}</span>
                  <span className="font-dev text-2xl leading-tight font-extrabold max-md:text-lg">{g.no}</span>
                </RadioGroup.Item>
              ))}
            </RadioGroup.Root>
          </Bolum>

          <Bolum baslik="Saat kaçta?">
            <div ref={saatRef}>
              <Uyari>{r.saatUyarisi}</Uyari>
              <SaatSec r={r} />
            </div>
          </Bolum>

          <div>
            <Label htmlFor="ad" className="mb-3 text-lg font-bold max-md:mb-2 max-md:text-base">Adın ne?</Label>
            <Input
              ref={adRef} id="ad" name="ad" autoComplete="name" enterKeyHint="send" maxLength={60}
              value={r.ad} onChange={(e) => r.adYaz(e.target.value)} placeholder="Ad soyad"
              aria-invalid={r.adUyarisi ? true : undefined} aria-describedby="ad-uyari"
              className="h-14 border-2 border-cizgi bg-krem px-4 text-lg max-md:h-12 max-md:rounded-xl max-md:border max-md:text-base md:text-lg"
            />
            <Uyari id="ad-uyari">{r.adUyarisi}</Uyari>
          </div>
        </div>

        <motion.div
          className="self-start lg:sticky lg:top-24"
          initial={false}
          animate={r.gonderilen ? { rotate: -2, y: -6 } : { rotate: 0, y: 0 }}
          transition={{ type: "spring", stiffness: 180, damping: 12 }}
        >
          <div className="fis bg-krem px-6 pt-7 pb-9 max-md:px-4 max-md:pt-4 max-md:pb-6">
            <p className="flex items-center gap-2 font-dev text-3xl font-black max-md:text-xl">
              <Makas className="h-9 max-md:h-7" /> <span>İLBEYLİ BERBER</span>
            </p>
            <dl className="mt-4">
              <Satir ad="İşlem" deger={r.hizmet.ad} />
              <Satir ad="Gün" deger={r.gun.uzun} />
              <Satir ad="Saat" deger={r.saat === null ? "" : saatYaz(r.saat)} />
              <Satir ad="Ad" deger={r.ad.trim()} />
            </dl>
            <p className="flex items-baseline justify-between pt-4 pb-5">
              <span className="text-sm text-celik">Tutar</span>
              <motion.span key={r.hizmet.fiyat} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-dev text-5xl leading-none font-black max-md:text-3xl">
                {r.hizmet.fiyat} ₺
              </motion.span>
            </p>
            <Button type="submit" className="h-14 w-full text-base font-bold hover:bg-is/85 max-md:h-12 max-md:rounded-xl max-md:text-[0.95rem]">
              <MessageCircle aria-hidden="true" /> WhatsApp’tan gönder
            </Button>
            <p className="mt-3 text-sm text-celik" aria-live="polite">
              {r.gonderilen ? (
                <>
                  Mesajı WhatsApp’ta göndermeyi unutma.{" "}
                  <a href={r.gonderilen} target="_blank" rel="noopener noreferrer" className="font-semibold text-is underline">Açılmadıysa buraya dokun.</a>
                </>
              ) : (
                <>Randevun, {DUKKAN.ad} WhatsApp’tan onaylayınca kesinleşir.</>
              )}
            </p>
          </div>
        </motion.div>
      </form>
    </section>
  )
}
