import { useEffect, useState } from "react"

const ZEMIN = { light: "#f4f4ee", dark: "#171916" }

function kayitli(): string | null {
  try {
    return localStorage.getItem("tema")
  } catch {
    return null
  }
}

/** Açık / koyu tema. Seçim yapılmadıysa telefonun ayarını izler. */
export function useTema() {
  const [koyu, setKoyu] = useState(() => document.documentElement.classList.contains("dark"))

  useEffect(() => {
    document.documentElement.classList.toggle("dark", koyu)
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", ZEMIN[koyu ? "dark" : "light"])
  }, [koyu])

  useEffect(() => {
    const sistem = matchMedia("(prefers-color-scheme: dark)")
    const izle = () => {
      if (!kayitli()) setKoyu(sistem.matches)
    }
    sistem.addEventListener("change", izle)
    return () => sistem.removeEventListener("change", izle)
  }, [])

  function degistir() {
    try {
      localStorage.setItem("tema", koyu ? "light" : "dark")
    } catch {
      // Gizli sekmede kayıt yapılamayabilir; tema yine değişir.
    }
    setKoyu(!koyu)
  }

  return { koyu, degistir }
}
