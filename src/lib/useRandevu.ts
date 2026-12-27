import { useEffect, useState } from "react"
import { HIZMETLER } from "@/data/dukkan"
import { acikMi, dilimler, randevuMesaji, secimiCoz, waBaglantisi } from "@/lib/randevu"

type Alan = "saat" | "ad"

/** Randevu seçimi ve gönderimi. Görünüşten bağımsızdır. */
export function useRandevu() {
  const [simdi, setSimdi] = useState(() => new Date())
  const [hizmetId, setHizmetId] = useState(HIZMETLER[0].id)
  const [gunSecimi, setGunSecimi] = useState("")
  const [saatSecimi, setSaatSecimi] = useState<number | null>(null)
  const [ad, setAd] = useState("")
  const [hata, setHata] = useState<Alan | null>(null)
  const [gonderilen, setGonderilen] = useState("")

  // Uyuyan telefonda zamanlayıcı durabilir: sayfaya dönünce saat yenilenir.
  useEffect(() => {
    const yenile = () => setSimdi(new Date())
    const t = setInterval(yenile, 60_000)
    document.addEventListener("visibilitychange", yenile)
    return () => {
      clearInterval(t)
      document.removeEventListener("visibilitychange", yenile)
    }
  }, [])

  const { an, gunListesi, gun, saat, dustu } = secimiCoz(simdi, gunSecimi, saatSecimi)
  const hizmet = HIZMETLER.find((h) => h.id === hizmetId) ?? HIZMETLER[0]

  const degisti = () => {
    setHata(null)
    setGonderilen("")
  }

  /** WhatsApp'ı açar. Eksik varsa açmaz, eksik alanın adını döndürür. */
  function gonder(): Alan | null {
    const taze = new Date()
    const s = secimiCoz(taze, gunSecimi, saatSecimi)
    setSimdi(taze)
    const eksik = s.saat === null ? "saat" : !ad.trim() ? "ad" : null
    setHata(eksik)
    if (eksik || s.saat === null) return eksik
    const baglanti = waBaglantisi(randevuMesaji({ ad, hizmet, gun: s.gun.uzun, saat: s.saat }))
    // Tıklama anında açılır; gecikirse tarayıcı açılır pencereyi engeller.
    window.open(baglanti, "_blank", "noopener")
    setGonderilen(baglanti)
    return null
  }

  return {
    hizmet, gunListesi, gun, saat, ad, gonderilen, gonder,
    dilimListesi: dilimler(gun.iso, an),
    acik: acikMi(simdi),
    saatUyarisi: dustu ? "Seçtiğin saat artık uygun değil, yeniden seç." : hata === "saat" ? "Önce bir saat seç." : "",
    adUyarisi: hata === "ad" ? "Adını yaz." : "",
    hizmetSec: (id: string) => { setHizmetId(id); degisti() },
    gunSec: (iso: string) => { setGunSecimi(iso); degisti() },
    // Saat, seçildiği güne bağlanır.
    saatSec: (s: number) => { setGunSecimi(gun.iso); setSaatSecimi(s); degisti() },
    adYaz: (v: string) => { setAd(v); degisti() },
  }
}

export type Randevu = ReturnType<typeof useRandevu>
