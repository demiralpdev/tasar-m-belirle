import { createRoot } from "react-dom/client"
import { StyledEngineProvider } from "@mui/material/styles"
import { MotionConfig } from "motion/react"
import { YumusakKaydirma } from "@/components/YumusakKaydirma"
import { Altlik, Dukkan, Galeri, Konum } from "./Bolumler"
import { Kapak } from "./Kapak"
import { Randevu } from "./Randevu"
import { UstBar } from "./UstBar"
import "./site.css"

// MUI stilleri kendi katmanında kalır, Tailwind sınıfları onları ezebilir.
createRoot(document.getElementById("root")!).render(
  <StyledEngineProvider enableCssLayer>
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
    </MotionConfig>
  </StyledEngineProvider>,
)
