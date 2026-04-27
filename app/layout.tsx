import type { Metadata } from "next"
import "./globals.css"
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400&display=swap" rel="stylesheet" />

export const metadata: Metadata = {
  title: "Jordan Seriche | Portafolio",
  description: "Portafolio web de ingeniería, desarrollo fullstack y UI/UX.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}