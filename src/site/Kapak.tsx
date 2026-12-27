import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CALISMA, DUKKAN, KAPAK_FOTO } from "@/data/dukkan"
import { isik } from "@/lib/isik"
import { acikMi, saatYaz } from "@/lib/randevu"

gsap.registerPlugin(useGSAP)

const HAREKETLI = "(prefers-reduced-motion: no-preference)"

/** Kelime, bulunduğu yerin enini tam dolduracak biçimde dizilir. */
function Ad({ yazi }: { yazi: string }) {
  return (
    <svg viewBox="0 0 1000 350" className="ad-kelime">
      <text x="0" y="344" textLength="1000" lengthAdjust="spacingAndGlyphs">{yazi}</text>
    </svg>
  )
}

function useSimdi() {
  const [simdi, setSimdi] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setSimdi(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])
  return simdi
}

/** Pencereden içeri düşen ışık: iki sütun, üç sıra cam. */
function Camlar() {
  return (
    <svg viewBox="0 0 200 300" preserveAspectRatio="none">
      {[0, 1].flatMap((x) => [0, 1, 2].map((y) => <rect key={`${x}-${y}`} x={x * 106} y={y * 104} width="94" height="92" />))}
    </svg>
  )
}

export function Kapak() {
  const simdi = useSimdi()
  const acik = acikMi(simdi)
  const { vakit, yon, egim, gx, gy } = isik(simdi)
  const bolum = useRef<HTMLElement>(null)

  // Kartlar da aynı güneşe göre gölge düşürür.
  useEffect(() => {
    const kok = document.documentElement.style
    kok.setProperty("--gx", `${gx}px`)
    kok.setProperty("--gy", `${gy}px`)
  }, [gx, gy])

  // Açılışta bir kez, hiçbir şey yer değiştirmeden: ışık içeri dolar, isim ve el belirir.
  useGSAP(
    () => {
      gsap.matchMedia().add(HAREKETLI, () => {
        gsap
          .timeline({ defaults: { duration: 0.9, ease: "power2.out", clearProps: "opacity" } })
          .from(".gun-isigi", { opacity: 0, duration: 1.8 }, 0)
          .from(".ad-ust", { opacity: 0 }, 0.1)
          .from(".sahne-el", { opacity: 0 }, 0.3)
          .from(".ad-alt, .ad-kol", { opacity: 0 }, 0.5)
      })
    },
    { scope: bolum },
  )

  /** Parmağın ya da imlecin gezdiği yere doğru pencere ışığı kayar. */
  function isikGezdir(e: PointerEvent<HTMLElement>) {
    const oran = e.clientX / e.currentTarget.clientWidth - 0.5
    e.currentTarget.style.setProperty("--ix", `${Math.round(oran * 110)}px`)
  }

  const fotograf = { maskImage: `url(${KAPAK_FOTO})`, WebkitMaskImage: `url(${KAPAK_FOTO})` }

  return (
    <section
      ref={bolum}
      id="acilis"
      onPointerMove={isikGezdir}
      onPointerDown={isikGezdir}
      className={`duvar duvar-${vakit} px-4 pt-19 pb-12 md:px-10 md:pt-24 md:pb-20`}
      style={{ "--yon": yon, "--egim": `${egim}deg` } as CSSProperties}
    >
      <div aria-hidden="true" className="duvar-doku" />
      <div aria-hidden="true" className="gun-isigi pencere">
        <Camlar />
      </div>
      <div aria-hidden="true" className={`dal ${yon < 0 ? "dal-sol" : "dal-sag"}`} />
      <h1 className="sr-only">{DUKKAN.ad}</h1>

      <div className="relative mx-auto grid max-w-5xl gap-x-14 md:grid-cols-[minmax(0,1fr)_24rem] md:items-end">
        {/* İsim duvara asılı harfler; el ve kol BERBER'in önünden geçip sayfanın içine iner.
            Kolun üstüne denk gelen harf parçaları açık renge döner, böylece ikisi de okunur. */}
        <div aria-hidden="true" className="sahne md:order-2">
          <div className="ad-ust">
            <Ad yazi="İLBEYLİ" />
          </div>
          <div className="sahne-el">
            <div className="el-govde">
              <img src={KAPAK_FOTO} alt="" width={1100} height={2523} fetchPriority="high" className="el-foto" />
              <span className="el-kenar" style={fotograf} />
            </div>
          </div>
          <div className="sahne-alt">
            <div className="ad-alt">
              <Ad yazi="BERBER" />
            </div>
            <div className="ad-kol" style={fotograf}>
              <Ad yazi="BERBER" />
            </div>
          </div>
        </div>
        <div className="relative z-[6] mt-3 md:order-1 md:mt-0 md:pb-6">
          <p className="hidden font-baslik text-7xl leading-[0.95] font-extrabold md:block">Saç ve sakal, mahallende.</p>
          <p className="hidden text-lg text-soluk md:mt-4 md:block">{DUKKAN.mahalle}, {DUKKAN.ilce}</p>
          <div className="hidden gap-2 md:mt-7 md:mb-7 md:flex">
            <Button asChild className="h-12 px-6 text-[0.95rem] font-semibold"><a href="#randevu">Randevu al</a></Button>
            <Button asChild variant="outline" className="h-12 bg-yuzey px-5 text-[0.95rem] font-semibold">
              <a href={`tel:${DUKKAN.telefon}`}><Phone aria-hidden="true" /> Ara</a>
            </Button>
          </div>
          {/* İki etiket iki yanda durur; aradan kol geçer. */}
          <div className="flex items-start justify-between gap-3 text-[0.8rem] leading-snug md:justify-start">
            <p className="flex items-center gap-2 rounded-2xl bg-yuzey py-1.5 pr-3 pl-2.5 font-semibold shadow-sm">
              <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${acik ? "nabiz bg-vurgu" : "bg-soluk/50"}`} />
              <span>
                {acik ? "Şu an açık" : "Şu an kapalı"}
                <span className="block font-medium text-soluk">{acik ? `${saatYaz(CALISMA.kapanis)}’e kadar` : `${saatYaz(CALISMA.acilis)}’de açılır`}</span>
              </span>
            </p>
            <p className="w-28 rounded-2xl bg-yuzey px-3 py-1.5 text-right font-medium text-soluk shadow-sm md:hidden">{DUKKAN.mahalle}</p>
          </div>
        </div>
      </div>
      {/* Aynı ışık elin üstüne de düşer. */}
      <div aria-hidden="true" className="gun-isigi pencere huzme">
        <Camlar />
      </div>
    </section>
  )
}
