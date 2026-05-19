import Image from "next/image"

export default function Hero() {
  return (
    <section
      id="sobre-mi"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#020817] pt-20 font-sans"
    >
      {/* Grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Glows */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(99,102,241,0.22),transparent_70%)]" />
      <div className="pointer-events-none absolute right-[-80px] top-1/3 h-[400px] w-[400px] rounded-full bg-[radial-gradient(ellipse,rgba(34,211,238,0.10),transparent_70%)]" />
      <div className="pointer-events-none absolute bottom-[-60px] left-1/4 h-[300px] w-[500px] rounded-full bg-[radial-gradient(ellipse,rgba(139,92,246,0.10),transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:px-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.9fr)] items-center">
          <div>
            {/* Badge */}
            <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-slate-400 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
              Disponible para proyectos
            </span>

            {/* Name */}
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-slate-600">
              Jordán Seriche
            </p>

            {/* Heading */}
            <h1 className="max-w-4xl text-[clamp(42px,7vw,72px)] font-black leading-none tracking-[-0.03em] text-slate-50">
              <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                Fullstack
              </span>
              <br />
              Developer
            </h1>
            <h2 className="mt-2 max-w-4xl text-[clamp(24px,4vw,44px)] font-medium leading-tight tracking-[-0.02em] text-slate-700">
              &amp; UI/UX Designer
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-[560px] text-base leading-[1.75] text-slate-500 md:text-[17px]">
              Ingeniero en Informática con experiencia en{" "}
              <span className="text-slate-400">Laravel, Angular, React, Next.js</span> y
              bases de datos. Diseño y desarrollo interfaces modernas, desde el wireframe
              hasta el deploy.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-br from-indigo-500 to-violet-600 px-6 py-[11px] text-sm font-medium text-white"
              >
                Ver proyectos
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-[10px] border border-white/10 bg-white/[0.04] px-6 py-[11px] text-sm font-medium text-slate-400"
              >
                Contacto
              </a>
            </div>

            {/* Contact chips */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:jordanserdev@gmail.com"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-[6px] text-xs text-slate-500"
              >
                jordanserdev@gmail.com
              </a>
              <a
                href="tel:+56994983645"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-[6px] text-xs text-slate-500"
              >
                +56 9 94983645
              </a>
            </div>

            {/* Tech pills */}
            <div className="mt-10 flex flex-wrap gap-2">
              {[
                { label: "Laravel", cls: "border-violet-500/25 bg-violet-500/10 text-violet-400" },
                { label: "JavaScript", cls: "border-yellow-500/20 bg-yellow-500/8  text-yellow-600" },
                { label: "React", cls: "border-sky-400/20    bg-sky-400/8      text-sky-400" },
                { label: "Next.js", cls: "border-sky-400/20    bg-sky-400/8      text-sky-400" },
                { label: "Angular", cls: "border-red-400/20    bg-red-400/8      text-red-400" },
                { label: "Python", cls: "border-emerald-400/20 bg-emerald-400/8 text-emerald-400" },
                { label: "Django", cls: "border-emerald-400/20 bg-emerald-400/8 text-emerald-400" },
                { label: "PostgreSQL", cls: "border-slate-400/18  bg-slate-400/8    text-slate-500" },
                { label: "Supabase", cls: "border-slate-400/18  bg-slate-400/8    text-slate-500" },
              ].map(({ label, cls }) => (
                <span
                  key={label}
                  className={`rounded-md border px-3 py-1 text-[11px] font-medium tracking-wide ${cls}`}
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Bottom accent line */}
            <div className="mt-12 h-[2px] w-10 bg-gradient-to-r from-indigo-500 to-transparent" />
          </div>

          <div className="mx-auto w-full max-w-[320px] rounded-[32px] border border-white/10 bg-slate-950/70 p-1 shadow-2xl shadow-slate-950/35 backdrop-blur-xl">
            <Image
              src="/me.jpg"
              alt="Foto de Jordán Seriche"
              width={520}
              height={520}
              className="h-auto w-full rounded-[28px] object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}