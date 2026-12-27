import { useRef, type ReactNode } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ADAM, DAL1, DAL2, DAL3 } from "./golgeler"

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** Dükkân camından duvara düşen ışık: cam yazısı, sokaktaki çınar ve koltuktaki adam gölge olur. */
export function Vitrin({ className, yazi, alt }: { className: string; yazi: ReactNode; alt?: string }) {
  const kok = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const salla = (h: string, aci: number, sure: number) =>
          gsap.fromTo(h, { rotation: -aci }, { rotation: aci, duration: sure, ease: "sine.inOut", yoyo: true, repeat: -1 })
        const ruzgar = [salla(".g-dal1", 1.6, 4.3), salla(".g-dal2", 2.4, 3.4), salla(".g-dal3", 1.3, 5.6)]
        const hepsi = [...ruzgar, salla(".g-adam", 0.5, 5)]
        // Ekranda değilken boşuna çalışmasın.
        ScrollTrigger.create({ trigger: kok.current, onToggle: (s) => hepsi.forEach((t) => t.paused(!s.isActive)) })
        // Parmak ya da fare hızla geçince rüzgâr artar.
        let son = 0
        const es = (e: PointerEvent) => {
          if (Math.abs(e.movementX) < 14 || e.timeStamp - son < 200) return
          son = e.timeStamp
          gsap.to(ruzgar, { keyframes: [{ timeScale: 3.6, duration: 0.3 }, { timeScale: 1, duration: 2.6, ease: "power2.out" }], overwrite: true })
        }
        addEventListener("pointermove", es, { passive: true })
        return () => removeEventListener("pointermove", es)
      })
    },
    { scope: kok },
  )

  return (
    <div ref={kok} className={`vitrin ${className}`} aria-hidden="true">
      <div className="golgeler">
        <div className="golge g-dal3" style={DAL3} />
        <div className="golge g-dal1" style={DAL1} />
        <div className="golge g-dal2" style={DAL2} />
        <div className="cam-yazi">
          {yazi}
          {alt && <small>{alt}</small>}
          {alt && <i className="cita" />}
        </div>
        <div className="golge g-adam" style={ADAM} />
      </div>
    </div>
  )
}
