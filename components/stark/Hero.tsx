export default function Hero() {
  return (
    <section
      id="sobre-mi"
      className="relative flex min-h-screen items-center overflow-hidden bg-slate-950 pt-20 font-sans"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_35%),radial-gradient(circle_at_right,rgba(59,130,246,0.10),transparent_30%)]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:px-10">
        <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
          Disponible para proyectos
        </span>

        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-slate-400">
          Jordan Seriche
        </p>

        <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight text-white md:text-7xl">
          Fullstack Developer
        </h1>
        <h2 className="mt-3 max-w-4xl text-3xl font-medium tracking-tight text-slate-400 md:text-5xl">
          &amp; UI/UX Designer
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
          Ingeniero en Informática con experiencia en Laravel, PHP, JavaScript y bases
          de datos. Diseño y desarrollo interfaces modernas, desde el wireframe hasta
          el deploy.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#proyectos" className="btn-primary">
            Ver proyectos
          </a>
          <a href="#contacto" className="btn-secondary">
            Contacto
          </a>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <a href="mailto:jordanserdev@gmail.com" className="chip">
            jordanserdev@gmail.com
          </a>
          <a href="tel:+56994983645" className="chip">
            +56 9 94983645
          </a>
        </div>
      </div>
    </section>
  )
}