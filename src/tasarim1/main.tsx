import { createRoot } from "react-dom/client"
import { MotionConfig } from "motion/react"
import { YumusakKaydirma } from "@/components/YumusakKaydirma"
import { Altlik, Dukkan, Galeri, Konum } from "./Bolumler"
import { Kapak } from "./Kapak"
import { Randevu } from "./Randevu"
import { UstBar } from "./UstBar"
import "./tasarim1.css"

createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <YumusakKaydirma />
    <UstBar />
    <main>
      <Kapak />
      <Randevu />
      <Dukkan />
      <Galeri />
      <Konum />
    </main>
    <Altlik />
  </MotionConfig>,
)
