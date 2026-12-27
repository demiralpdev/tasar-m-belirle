import adam from "./golgeler/golge-adam.webp?inline"
import dal1 from "./golgeler/golge-dal-1.webp?inline"
import dal2 from "./golgeler/golge-dal-2.webp?inline"
import dal3 from "./golgeler/golge-dal-3.webp?inline"

// Maske olarak kullanılır; dosyadan açılınca da çalışsın diye görseller HTML'in içindedir.
const maske = (u: string) => ({ maskImage: `url(${u})`, WebkitMaskImage: `url(${u})` })

export const ADAM = maske(adam)
export const DAL1 = maske(dal1)
export const DAL2 = maske(dal2)
export const DAL3 = maske(dal3)
