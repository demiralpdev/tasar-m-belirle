import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import ButtonBase from "@mui/material/ButtonBase"
import { Check, Droplets, MessageCircle, Scissors } from "lucide-react"
import { animate, AnimatePresence, motion } from "motion/react"
import { RadioGroup, Tabs } from "radix-ui"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DUKKAN, HIZMETLER } from "@/data/dukkan"
import { gunes } from "@/lib/gunes"
import { saatYaz, waBaglantisi, type Gun } from "@/lib/randevu"
import { useRandevu, type Randevu as R } from "@/lib/useRandevu"

const baslik = "mb-2.5 text-[0.95rem] font-semibold"
const kart = "kagit rounded-2xl bg-yuzey shadow-kart"

function Bolum({ ad, children }: { ad: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className={baslik}>{ad}</legend>
      {children}
    </fieldset>
  )
}

function Uyari({ id, children }: { id?: string; children: string }) {
  return <p id={id} role="alert" className="my-2 text-sm font-medium text-hata empty:hidden">{children}</p>
}

/** İki hizmet yan yana iki karo; seçim zemini birinden ötekine kayar. */
function HizmetSec({ r }: { r: R }) {
  return (
    <RadioGroup.Root aria-label="İşlem" value={r.hizmet.id} onValueChange={r.hizmetSec} className="grid grid-cols-2 gap-2.5">
      {HIZMETLER.map((h) => {
        const secili = r.hizmet.id === h.id
        const Simge = h.id === "yikamali" ? Droplets : Scissors
        return (
          <RadioGroup.Item key={h.id} value={h.id} asChild>
            {/* MUI ButtonBase: parmağın değdiği yerden yayılan dalga. */}
            <ButtonBase focusRipple className={`kagit min-h-32 rounded-2xl bg-yuzey text-left shadow-kart ${secili ? "z-10 text-secili-yazi" : ""}`}>
              {secili && <motion.span layoutId="hizmet-secili" aria-hidden="true" className="secim-zemini absolute inset-0 rounded-2xl bg-secili" transition={{ type: "spring", duration: 0.4, bounce: 0.15 }} />}
              <span className="relative flex size-full flex-col items-start gap-2.5 self-stretch p-3.5">
                <span className="flex w-full items-center justify-between">
                  <Simge aria-hidden="true" className={`size-6 ${secili ? "simge-oyna" : ""}`} strokeWidth={1.6} />
                  <span aria-hidden="true" className={`grid size-5 place-items-center rounded-full border ${secili ? "border-current" : "border-soluk/40"}`}>
                    {secili && <Check className="size-3.5" strokeWidth={3} />}
                  </span>
                </span>
                <span className="text-[0.9rem] leading-snug font-medium">{h.ad}</span>
                <span className="mt-auto font-baslik text-4xl leading-none font-extrabold whitespace-nowrap tabular-nums">{h.fiyat} ₺</span>
              </span>
            </ButtonBase>
          </RadioGroup.Item>
        )
      })}
    </RadioGroup.Root>
  )
}

function Yaprak({ gun, sira }: { gun: Gun; sira: number }) {
  const haftaGunu = gun.uzun.split(" ")[2]
  const { dogus, batis } = gunes(gun.iso)
  const yakin = gun.kisa === "Bugün" || gun.kisa === "Yarın" ? gun.kisa : `${sira} gün sonra`
  return (
    <div className="yaprak">
      <span className="relative block h-[7.5rem] overflow-hidden text-center font-baslik text-[7.5rem] leading-none font-black tabular-nums">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span key={gun.iso} className="block" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ type: "spring", duration: 0.5, bounce: 0.18 }}>
            {gun.no}
          </motion.span>
        </AnimatePresence>
      </span>
      <span key={gun.iso} className="yaprak-yazi min-w-0">
        <span className="block font-baslik text-4xl leading-none font-extrabold">{haftaGunu}</span>
        <span className="mt-0.5 block text-sm font-semibold text-vurgu">{yakin}</span>
        <span className="mt-2 block border-t border-cizgi pt-2 text-xs leading-relaxed text-soluk tabular-nums">
          Gün doğumu {saatYaz(dogus)}
          <span className="block">Gün batımı {saatYaz(batis)}</span>
        </span>
      </span>
    </div>
  )
}

/** Berber duvarındaki takvim: seçilen gün yaprakta yerinde değişir. */
function GunSec({ r }: { r: R }) {
  const ay = r.gun.uzun.split(" ")[1]
  // Bugün dolduysa liste yarından başlar.
  const sira = (g: Gun) => r.gunListesi.findIndex((x) => x.iso === g.iso) + (r.gunListesi[0].kisa === "Yarın" ? 1 : 0)
  return (
    <div className="takvim">
      <div className="takvim-cilt">
        <span aria-hidden="true" className="takvim-halka" />
        <p className="font-baslik text-2xl font-bold" aria-live="polite">{ay} {r.gun.iso.slice(0, 4)}</p>
        <span aria-hidden="true" className="takvim-halka" />
      </div>
      <div className="relative" aria-hidden="true">
        <Yaprak gun={r.gun} sira={sira(r.gun)} />
      </div>
      <div className="takvim-delik" aria-hidden="true" />
      <RadioGroup.Root aria-label="Gün" orientation="horizontal" value={r.gun.iso} onValueChange={r.gunSec} className="grid grid-cols-7 gap-1 px-2 pb-2">
        {r.gunListesi.map((g) => (
          <RadioGroup.Item
            key={g.iso}
            value={g.iso}
            aria-label={`${g.kisa}, ${g.uzun}`}
            className="group grid h-16 min-w-0 cursor-pointer content-center justify-items-center rounded-t-md rounded-b-xl bg-gomme transition-colors data-[state=checked]:bg-secili data-[state=checked]:text-secili-yazi"
          >
            <span className="text-[0.7rem] text-soluk group-data-[state=checked]:text-secili-yazi/80">{g.kisa}</span>
            <span className="font-baslik text-2xl leading-tight font-bold tabular-nums">{g.no}</span>
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>
    </div>
  )
}

/** Saatler gerçek saate bağlıdır: geçen saatler ve boşalan dilimler kapanır. */
function SaatSec({ r }: { r: R }) {
  const [secilen, setSecilen] = useState("")
  const acik = r.dilimListesi.filter((d) => d.saatler.length)
  const dilim = acik.find((d) => d.id === secilen) ?? acik[0]
  return (
    <Tabs.Root value={dilim.id} onValueChange={setSecilen}>
      <Tabs.List className="grid h-11 grid-cols-3 gap-1 rounded-xl bg-gomme p-1">
        {r.dilimListesi.map((d) => (
          <Tabs.Trigger
            key={d.id}
            value={d.id}
            disabled={!d.saatler.length}
            className="cursor-pointer rounded-lg text-sm font-medium whitespace-nowrap text-soluk disabled:cursor-default disabled:opacity-45 data-[state=active]:bg-yuzey data-[state=active]:text-murekkep data-[state=active]:shadow-sm max-[22rem]:text-xs"
          >
            {d.ad}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <RadioGroup.Root aria-label="Randevu saati" value={r.saat === null ? "" : String(r.saat)} onValueChange={(v) => r.saatSec(Number(v))}>
        {acik.map((d) => (
          <Tabs.Content key={d.id} value={d.id} tabIndex={-1} className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-6">
            {d.saatler.map((s, i) => (
              <RadioGroup.Item
                key={s}
                value={String(s)}
                style={{ animationDelay: `${i * 30}ms` }}
                className="saat-kutu h-11 cursor-pointer rounded-xl border border-cizgi bg-yuzey shadow-sm text-[0.95rem] font-medium tabular-nums transition-colors hover:border-soluk data-[state=checked]:border-secili data-[state=checked]:bg-secili data-[state=checked]:text-secili-yazi"
              >
                {saatYaz(s)}
              </RadioGroup.Item>
            ))}
          </Tabs.Content>
        ))}
      </RadioGroup.Root>
    </Tabs.Root>
  )
}

function Sayi({ deger }: { deger: number }) {
  const yer = useRef<HTMLSpanElement>(null)
  const onceki = useRef(deger)
  useEffect(() => {
    const bas = onceki.current
    onceki.current = deger
    if (bas === deger || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      yer.current!.textContent = String(deger)
      return
    }
    const a = animate(bas, deger, { duration: 0.6, onUpdate: (v) => (yer.current!.textContent = String(Math.round(v))) })
    return () => a.stop()
  }, [deger])
  return <span ref={yer}>{deger}</span>
}

function Satir({ ad, deger }: { ad: string; deger: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-1.5">
      <dt className="text-sm text-soluk">{ad}</dt>
      <dd className="min-w-0 text-right text-sm font-medium break-words">{deger || "—"}</dd>
    </div>
  )
}

export function Randevu() {
  const r = useRandevu()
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
    <section id="randevu" aria-labelledby="randevu-baslik" className="levha kagit relative z-10 -mt-6 rounded-t-[1.75rem] bg-zemin px-4 pt-8 pb-14 md:px-10 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 id="randevu-baslik" className="text-6xl md:text-7xl">Sıranı ayır.</h2>
        <form onSubmit={gonder} noValidate className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
          <div className="grid min-w-0 gap-7">
            <Bolum ad="Ne yapılacak?">
              <HizmetSec r={r} />
              <p className="mt-2.5 text-sm text-soluk">
                Başka bir işlem mi?{" "}
                <a className="font-medium text-murekkep underline underline-offset-4" href={waBaglantisi(`Merhaba ${DUKKAN.ad}, bir işlem için fiyat sormak istiyorum.`)} target="_blank" rel="noopener noreferrer">
                  WhatsApp’tan sor
                </a>
              </p>
            </Bolum>

            <Bolum ad="Hangi gün?">
              <GunSec r={r} />
            </Bolum>

            <Bolum ad="Saat kaçta?">
              <div ref={saatRef}>
                <Uyari>{r.saatUyarisi}</Uyari>
                <SaatSec r={r} />
              </div>
            </Bolum>

            <div>
              <Label htmlFor="ad" className={baslik}>Adın ne?</Label>
              <Input
                ref={adRef} id="ad" name="ad" autoComplete="name" enterKeyHint="send" maxLength={60}
                value={r.ad} onChange={(e) => r.adYaz(e.target.value)} placeholder="Ad soyad"
                aria-invalid={r.adUyarisi ? true : undefined} aria-describedby="ad-uyari"
                className="h-12 bg-yuzey px-4 text-base md:text-base"
              />
              <Uyari id="ad-uyari">{r.adUyarisi}</Uyari>
            </div>
          </div>

          <div className={`${kart} self-start p-5 lg:sticky lg:top-24`}>
            <p className="font-baslik text-3xl font-extrabold">Randevun</p>
            <dl className="mt-2 border-b border-cizgi pb-2">
              <Satir ad="İşlem" deger={r.hizmet.ad} />
              <Satir ad="Gün" deger={r.gun.uzun} />
              <Satir ad="Saat" deger={r.saat === null ? "" : saatYaz(r.saat)} />
              <Satir ad="Ad" deger={r.ad.trim()} />
            </dl>
            <p className="flex items-baseline justify-between py-3">
              <span className="text-sm text-soluk">Tutar</span>
              <span className="font-baslik text-4xl font-extrabold tabular-nums"><Sayi deger={r.hizmet.fiyat} /> ₺</span>
            </p>
            <Button type="submit" className={`h-12 w-full cursor-pointer text-[0.95rem] font-semibold ${r.saat !== null && r.ad.trim() ? "isilti" : ""}`}>
              <MessageCircle aria-hidden="true" /> WhatsApp’tan gönder
            </Button>
            <p className="mt-3 text-xs leading-relaxed text-soluk" aria-live="polite">
              {r.gonderilen ? (
                <>
                  Mesajı WhatsApp’ta göndermeyi unutma.{" "}
                  <a href={r.gonderilen} target="_blank" rel="noopener noreferrer" className="font-medium text-murekkep underline">Açılmadıysa buraya dokun.</a>
                </>
              ) : (
                <>Randevun, {DUKKAN.ad} WhatsApp’tan onaylayınca kesinleşir.</>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
