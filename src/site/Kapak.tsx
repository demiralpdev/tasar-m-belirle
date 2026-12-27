import { useEffect, useRef, useState } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CALISMA, DUKKAN, KAPAK_FOTO } from "@/data/dukkan"
import { isik } from "@/lib/isik"
import { acikMi, saatYaz } from "@/lib/randevu"

/** Kelime, bulunduğu yerin enini tam dolduracak biçimde dizilir. */
export function Kelime({ yazi, className }: { yazi: string; className: string }) {
  return (
    <svg viewBox="0 0 1000 350" className={`dev-kelime ${className}`}>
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

/** Işıkta asılı duran toz; yerleri sabittir ki her açılışta aynı dursun. */
const TOZ = [[32, 18, 0], [61, 26, 3], [45, 38, 7], [68, 47, 1], [28, 52, 5], [55, 61, 9], [39, 70, 2], [72, 33, 6], [50, 22, 8], [63, 72, 4]]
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

  // Açılışta bir kez: ışık içeri dolar, isim yerine oturur, el makasla yükselir.
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { duration: 0.8, ease: "power3.out" } })
          .from(".gun-isigi", { opacity: 0, duration: 1.8, ease: "power1.inOut" }, 0)
          .from(".sahne-ust", { y: 18, opacity: 0 }, 0.1)
          .from(".sahne-el", { y: 48, opacity: 0 }, 0.25)
          .from(".sahne-alt", { y: 18, opacity: 0 }, 0.4)
      })
    },
    { scope: bolum },
  )

  const fotograf = { maskImage: `url(${KAPAK_FOTO})`, WebkitMaskImage: `url(${KAPAK_FOTO})` }

  return (
    <section
      ref={bolum}
      id="acilis"
      className={`duvar duvar-${vakit} px-4 pt-19 pb-3 md:px-10 md:pt-24 md:pb-10`}
      style={{ "--yon": yon, "--egim": `${egim}deg` } as React.CSSProperties}
    >
      <div aria-hidden="true" className="duvar-doku" />
      <div aria-hidden="true" className="gun-isigi pencere">
        <Camlar />
      </div>
      <div aria-hidden="true" className="gun-isigi lamba" />
      <div aria-hidden="true" className={`dal ${yon < 0 ? "dal-sol" : "dal-sag"}`} />
      <h1 className="sr-only">{DUKKAN.ad}</h1>
      <div className="relative mx-auto grid max-w-5xl gap-x-14 md:grid-cols-[minmax(0,1fr)_24rem] md:items-end">
        {/* İsim duvara asılı harfler gibi, el ve makas önünde; hepsi aynı ışığa göre gölge düşürür. */}
        <div aria-hidden="true" className="sahne md:order-2">
          <div className="sahne-ust kabartma">
            <Kelime yazi="İLBEYLİ" className="" />
          </div>
          <div className="sahne-el">
            <div className="el-govde">
              <div className="el-kes">
                <img src={KAPAK_FOTO} alt="" width={1100} height={2523} fetchPriority="high" className="foto" />
                <span className="el-kenar" style={fotograf} />
              </div>
            </div>
          </div>
          <div className="sahne-alt kabartma">
            <Kelime yazi="BERBER" className="" />
          </div>
        </div>
        <div className="mt-4 px-1 md:order-1 md:mt-0 md:pb-6">
          <p className="hidden font-baslik text-7xl leading-[0.95] font-extrabold md:block">Saç ve sakal, mahallende.</p>
          <p className="hidden text-lg text-soluk md:mt-4 md:block">{DUKKAN.mahalle}, {DUKKAN.ilce}</p>
          <div className="hidden gap-2 md:mt-7 md:mb-7 md:flex">
            <Button asChild className="h-12 px-6 text-[0.95rem] font-semibold"><a href="#randevu">Randevu al</a></Button>
            <Button asChild variant="outline" className="h-12 bg-yuzey px-5 text-[0.95rem] font-semibold">
              <a href={`tel:${DUKKAN.telefon}`}><Phone aria-hidden="true" /> Ara</a>
            </Button>
          </div>
          <div className="relative z-30 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
            <p className="flex items-center gap-2 font-medium">
              <span aria-hidden="true" className={`size-2 rounded-full ${acik ? "bg-vurgu" : "bg-soluk/50"}`} />
              {acik ? `Şu an açık, ${saatYaz(CALISMA.kapanis)}’e kadar` : `Şu an kapalı, ${saatYaz(CALISMA.acilis)}’de açılır`}
            </p>
            <p className="text-soluk md:hidden">{DUKKAN.mahalle}</p>
          </div>
        </div>
      </div>
      {/* Aynı ışık elin ve harflerin üstüne de düşer. */}
      <div aria-hidden="true" className="gun-isigi pencere huzme">
        <Camlar />
      </div>
      <div aria-hidden="true" className="gun-isigi toz">
        {TOZ.map(([sol, ust, gecikme]) => (
          <span key={gecikme} style={{ left: `${sol}%`, top: `${ust}%`, animationDelay: `-${gecikme * 1.7}s` }} />
        ))}
      </div>
    </section>
  )
}
