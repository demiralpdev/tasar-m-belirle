import { KAPAK_FOTO } from "@/data/dukkan"

/* Aynı fotoğraf dört parçaya kesilir: el, iki makas ağzı ve mil. Ağızlar milin çevresinde döner.
   Ölçüler kapak.webp'ye (1100×2523, mil 422×546) göredir; fotoğraf değişirse bunlar da değişmeli. */
const PARCA = [
  { ad: "taban", kirp: "inset(21.64% 0 0 0)" },
  { ad: "kesik-sag", kirp: "polygon(36.36% 0, 100% 0, 100% 22.04%, 38.36% 22.04%, 38.36% 13.08%)" },
  { ad: "kesik-sol", kirp: "polygon(0 0, 36.36% 0, 38.36% 13.08%, 38.36% 22.04%, 0 22.04%)" },
  { ad: "mil", kirp: "ellipse(6.36% 2.77% at 38.36% 21.64%)" },
]

/** Kesilen saç telleri: hepsi makasın ağzından dökülür. */
const TELLER = ["M2 2q9 6 8 18", "M2 12q10 -9 18 -6", "M4 2q-3 10 6 17", "M2 4q12 0 16 12", "M10 2q-10 8 -6 18"]

export function MakasliEl({ kes }: { kes: () => void }) {
  return (
    <div className="el-sahne">
      <div className="el-govde">
        {PARCA.map((p) => (
          <img key={p.ad} src={KAPAK_FOTO} alt="" width={1100} height={2523} fetchPriority="high" draggable={false} className={`el-parca ${p.ad}`} style={{ clipPath: p.kirp }} />
        ))}
      </div>
      <div aria-hidden="true" className="teller">
        {Array.from({ length: 14 }, (_, i) => (
          <svg key={i} viewBox="0 0 22 22" className="sac" style={{ left: `${(i * 37) % 36 - 18}px`, top: `${(i * 23) % 40}px` }}>
            <path d={TELLER[i % TELLER.length]} />
          </svg>
        ))}
      </div>
      <button type="button" onClick={kes} aria-label="Makası çalıştır" className="makas-dugme" />
    </div>
  )
}
