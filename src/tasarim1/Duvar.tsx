import { useEffect, useState, type CSSProperties } from "react"
import { isik } from "@/lib/isik"

/** Kapağın arkasındaki sıvalı duvar: İstanbul güneşine göre yatan pencere ışığı ve sallanan dal gölgesi. */
export function Duvar() {
  const [simdi, setSimdi] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setSimdi(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])
  const { vakit, yon, egim } = isik(simdi)

  return (
    <div aria-hidden="true" className={`duvar duvar-${vakit}`} style={{ "--egim": `${egim}deg` } as CSSProperties}>
      <div className="duvar-doku" />
      <div className="pencere">
        <svg viewBox="0 0 200 300" preserveAspectRatio="none">
          {[0, 1].flatMap((x) => [0, 1, 2].map((y) => <rect key={`${x}-${y}`} x={x * 106} y={y * 104} width="94" height="92" />))}
        </svg>
      </div>
      <div className={`dal ${yon < 0 ? "dal-sol" : "dal-sag"}`} />
    </div>
  )
}
