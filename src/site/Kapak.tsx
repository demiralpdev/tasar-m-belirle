import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CALISMA, DUKKAN } from "@/data/dukkan"
import { isik } from "@/lib/isik"
import { acikMi, saatYaz } from "@/lib/randevu"
import { Kelime } from "./Kelime"
import { MakasliEl } from "./MakasliEl"

gsap.registerPlugin(useGSAP)

const HAREKETLI = "(prefers-reduced-motion: no-preference)"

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

  const { contextSafe } = useGSAP({ scope: bolum })

  /** Makas iki kez kapanır, kesilen teller dökülür. */
  const kes = contextSafe(() => {
    if (!matchMedia(HAREKETLI).matches) return
    const kapan = { duration: 0.1, ease: "power3.in" }
    const acil = { duration: 0.22, ease: "back.out(2.4)", rotation: 0 }
    const t = gsap.timeline()
    for (let i = 0; i < 2; i++) {
      t.to(".kesik-sol", { ...kapan, rotation: 21, overwrite: "auto" }).to(".kesik-sag", { ...kapan, rotation: -16, overwrite: "auto" }, "<")
      t.to(".kesik-sol", acil).to(".kesik-sag", acil, "<")
    }
    t.fromTo(
      ".sac",
      { x: 0, y: 0, rotation: 0, opacity: 1 },
      {
        x: () => gsap.utils.random(-90, 90),
        y: () => gsap.utils.random(170, 380),
        rotation: () => gsap.utils.random(-260, 260),
        opacity: 0,
        duration: () => gsap.utils.random(1.1, 1.9),
        ease: "power1.in",
        stagger: 0.025,
        immediateRender: false,
      },
      0.08,
    )
  })

  // Açılışta bir kez: ışık süzülür, harfler tek tek oturur, el sayfanın içinden yükselir ve makas çalışır.
  useGSAP(
    () => {
      gsap.matchMedia().add(HAREKETLI, () => {
        gsap
          .timeline({ defaults: { duration: 0.7, ease: "back.out(1.6)" } })
          .from(".gun-isigi", { opacity: 0, xPercent: -30 * yon, duration: 1.8, ease: "power2.out" }, 0)
          .from(".harf", { yPercent: 55, rotation: 9, opacity: 0, stagger: 0.045, duration: 0.6 }, 0.1)
          .from(".el-sahne", { yPercent: 55, duration: 1.15, ease: "power3.out" }, 0.35)
          .add(() => kes(), 1.55)
      })
    },
    { scope: bolum },
  )

  // Ekrandayken makas ara ara kendiliğinden çalışır.
  useEffect(() => {
    let gorunur = true
    const g = new IntersectionObserver(([e]) => (gorunur = e.isIntersecting))
    g.observe(bolum.current!)
    const t = setInterval(() => gorunur && !document.hidden && kes(), 6500)
    return () => {
      g.disconnect()
      clearInterval(t)
    }
  }, [])

  /** Parmağın ya da imlecin gezdiği yere doğru pencere ışığı kayar. */
  function isikGezdir(e: PointerEvent<HTMLElement>) {
    const oran = e.clientX / e.currentTarget.clientWidth - 0.5
    e.currentTarget.style.setProperty("--ix", `${Math.round(oran * 110)}px`)
  }

  return (
    <section
      ref={bolum}
      id="acilis"
      onPointerMove={isikGezdir}
      onPointerDown={isikGezdir}
      className={`duvar duvar-${vakit} px-4 pt-22 md:px-10 md:pt-24`}
      style={{ "--yon": yon, "--egim": `${egim}deg` } as CSSProperties}
    >
      <div aria-hidden="true" className="duvar-doku" />
      <div aria-hidden="true" className="gun-isigi pencere">
        <Camlar />
      </div>
      <div aria-hidden="true" className={`dal ${yon < 0 ? "dal-sol" : "dal-sag"}`} />
      <h1 className="sr-only">{DUKKAN.ad}</h1>

      <div className="kapak-izgara">
        <div aria-hidden="true" className="kapak-ad">
          <Kelime yazi="İLBEYLİ" />
          <Kelime yazi="BERBER" />
        </div>
        <div className="kapak-bilgi">
          <p className="hidden font-baslik text-5xl leading-[0.95] font-extrabold md:block">Saç ve sakal, mahallende.</p>
          <div className="hidden gap-2 md:mt-6 md:mb-6 md:flex">
            <Button asChild className="h-12 px-6 text-[0.95rem] font-semibold"><a href="#randevu">Randevu al</a></Button>
            <Button asChild variant="outline" className="h-12 bg-yuzey px-5 text-[0.95rem] font-semibold">
              <a href={`tel:${DUKKAN.telefon}`}><Phone aria-hidden="true" /> Ara</a>
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 text-[0.8rem] md:justify-start md:gap-x-4 md:text-sm">
            <p className="flex items-center gap-2 rounded-full bg-yuzey py-1.5 pr-3.5 pl-3 font-semibold shadow-sm">
              <span aria-hidden="true" className={`size-2 rounded-full ${acik ? "nabiz bg-vurgu" : "bg-soluk/50"}`} />
              {acik ? `Şu an açık, ${saatYaz(CALISMA.kapanis)}’e kadar` : `Şu an kapalı, ${saatYaz(CALISMA.acilis)}’de açılır`}
            </p>
            <p className="font-medium text-soluk">{DUKKAN.mahalle}</p>
          </div>
        </div>
        <MakasliEl kes={kes} />
      </div>
    </section>
  )
}
