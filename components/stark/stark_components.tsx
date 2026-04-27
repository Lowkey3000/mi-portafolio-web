import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Arc reactor palette
        arc: {
          DEFAULT: "#00d4ff",
          dark:    "#0099cc",
        },
        gold: {
          DEFAULT: "#c8a84b",
          bright:  "#f0c040",
        },
        stark: {
          bg:      "#050d1a",   // fondo principal
          bg2:     "#091525",   // cards
          bg3:     "#0d1e30",   // superficie elevada
          border:  "#0a3a5a",   // borde sutil
          border2: "#1a6a9a",   // borde hover/activo
          text:    "#e0f0ff",   // texto primario
          text2:   "#7ab8d4",   // texto secundario
          text3:   "#3a6a8a",   // texto terciario
          red:     "#ff3333",   // alerta
          green:   "#00ff88",   // online/éxito
        },
      },
      fontFamily: {
        stark: ["Orbitron", "sans-serif"],    // headings, nombres, números
        hud:   ["Share Tech Mono", "monospace"], // labels, tags, código
        body:  ["Rajdhani", "sans-serif"],    // cuerpo de texto
      },
      borderRadius: {
        hud: "2px",   // esquinas cuadradas estilo HUD
      },
      animation: {
        "arc-spin-slow":    "spin 3s linear infinite",
        "arc-spin-reverse": "spin 2s linear infinite reverse",
        "cursor-blink":     "cursor-blink 1s infinite",
        "status-pulse":     "pulse 1.5s infinite",
      },
      keyframes: {
        "cursor-blink": {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0" },
        },
      },
      backgroundImage: {
        // Grid sutil tipo JARVIS
        "hud-grid": `
          linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)
        `,
        // Líneas de escaneo
        "scanlines": `
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 3px,
            rgba(0,0,0,0.06) 3px,
            rgba(0,0,0,0.06) 4px
          )
        `,
      },
      backgroundSize: {
        "hud-grid": "40px 40px",
      },
    },
  },
  plugins: [],
}

export default config