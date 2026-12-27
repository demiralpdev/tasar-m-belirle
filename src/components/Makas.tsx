import type { SVGProps } from "react"

const KOL = (
  <>
    <ellipse cx="14.5" cy="14" rx="8.6" ry="11.4" transform="rotate(-20 14.5 14)" fill="none" stroke="currentColor" strokeWidth="4.4" />
    <path d="M17.6 25.6 21.8 23 33.2 43.6 28.6 47Z" fill="currentColor" />
    <path d="M28 45.5 33.6 42.6C36.4 60 36 80 32.6 98 30 80 28 63 28 45.5Z" fill="currentColor" />
  </>
)

/** Logo: aşağı bakan berber makası. */
export function Makas(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 60 100" aria-hidden="true" {...props}>
      {KOL}
      <g transform="matrix(-1 0 0 1 60 0)">{KOL}</g>
      <circle cx="30" cy="47" r="2.6" fill="var(--makas-mil, var(--altin))" />
    </svg>
  )
}
