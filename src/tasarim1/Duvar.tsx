import { useEffect, useState } from "react"
import { isik } from "@/lib/isik"

/** Pencereden içeri düşen ışık: iki sütun, üç sıra cam. */
function Pencere() {
  return (
    <div className="pencere">
      <svg viewBox="0 0 200 300" preserveAspectRatio="none">
        {[0, 1].flatMap((x) => [0, 1, 2].map((y) => <rect key={`${x}-${y}`} x={x * 106} y={y * 104} width="94" height="92" />))}
      </svg>
    </div>
  )
}

/**
 * Kapağın ışığı, İstanbul güneşine göre: arkada sıvalı duvar, dal gölgesi ve pencere ışığı;
 * önde aynı ışığın elin, makasın ve harflerin üstüne düşen payı.
 */
export function Duvar() {
  const [simdi, setSimdi] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setSimdi(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])
  const { vakit, yon, egim, gx, gy } = isik(simdi)

  // Gölge yönü ve ışığın geldiği taraf her yerde aynı olsun.
  useEffect(() => {
    const kok = document.documentElement.style
    kok.setProperty("--yon", String(yon))
    kok.setProperty("--egim", `${egim}deg`)
    kok.setProperty("--gx", `${gx}px`)
    kok.setProperty("--gy", `${gy}px`)
  }, [yon, egim, gx, gy])

  return (
    <>
      <div aria-hidden="true" className={`duvar duvar-${vakit}`}>
        <div className="duvar-doku" />
        <Pencere />
        <div className={`dal ${yon < 0 ? "dal-sol" : "dal-sag"}`} />
      </div>
      <div aria-hidden="true" className={`huzme duvar-${vakit}`}>
        <Pencere />
      </div>
    </>
  )
}
