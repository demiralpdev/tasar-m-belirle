import { useLayoutEffect, useRef } from "react"
import { motion } from "motion/react"

const HARF = {
  gizli: { opacity: 0, y: "45%", rotate: 8 },
  acik: { opacity: 1, y: 0, rotate: 0 },
}

/** Kelime, bulunduğu yerin enini tam dolduracak boyda dizilir; harfler tek tek oynatılabilir. */
export function Kelime({ yazi }: { yazi: string }) {
  const kutu = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = kutu.current!
    const ic = el.firstElementChild as HTMLElement
    let son = 0
    const sigdir = (zorla = false) => {
      const en = el.clientWidth
      if (!zorla && en === son) return
      son = en
      el.style.fontSize = "100px"
      if (ic.offsetWidth) el.style.fontSize = `${(100 * en) / ic.offsetWidth}px`
    }
    sigdir(true)
    document.fonts?.ready.then(() => sigdir(true))
    const g = new ResizeObserver(() => sigdir())
    g.observe(el)
    return () => g.disconnect()
  }, [yazi])

  return (
    <span ref={kutu} className="dev-kelime">
      <span className="inline-flex">
        {Array.from(yazi).map((h, i) => (
          <motion.span key={i} variants={HARF} className="harf">
            {h}
          </motion.span>
        ))}
      </span>
    </span>
  )
}
