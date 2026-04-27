const experience = [
  {
    role: "Fullstack Developer",
    company: "Empresa / Freelance",
    period: "2023 — Presente",
    description: "Desarrollo de aplicaciones web fullstack con React, Next.js y Node.js.",
  },
  {
    role: "UI/UX Designer",
    company: "Empresa anterior",
    period: "2021 — 2023",
    description: "Diseño de interfaces y sistemas de diseño para productos digitales.",
  },
]

export default function Experience() {
  return (
    <section id="experiencia" className="bg-slate-950 py-24">
      <div className="mx-auto max-w-4xl px-6">
        <p className="mb-8 text-xs uppercase tracking-[0.3em] text-slate-400">
          Experiencia
        </p>

        <div className="space-y-8">
          {experience.map((e) => (
            <div key={e.role} className="flex gap-5">
              <div className="flex flex-col items-center">
                <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
                <div className="mt-2 h-full w-px bg-white/10" />
              </div>

              <div className="pb-4">
                <p className="text-base font-semibold text-white">{e.role}</p>
                <p className="mt-0.5 text-sm text-slate-400">{e.company}</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.2em] text-slate-500">
                  {e.period}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
                  {e.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}