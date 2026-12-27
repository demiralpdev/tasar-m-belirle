import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ReactLenis, useLenis, type LenisRef } from "lenis/react"
import { useReducedMotion } from "motion/react"

gsap.registerPlugin(ScrollTrigger)

function Esitle() {
  useLenis(ScrollTrigger.update)
  return null
}

export function YumusakKaydirma() {
  const azalt = useReducedMotion()
  const ref = useRef<LenisRef>(null)

  useEffect(() => {
    const kare = (t: number) => ref.current?.lenis?.raf(t * 1000)
    gsap.ticker.add(kare)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(kare)
  }, [])

  if (azalt) return null
  return (
    <ReactLenis root options={{ autoRaf: false, anchors: true }} ref={ref}>
      <Esitle />
    </ReactLenis>
  )
}
