"use client"

const skills = [
  { name: "React", cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "JavaScript", cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Tailwind CSS", cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "HTML", cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "Bootstrap", cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "jQuery", cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg" },
  { name: "AJAX", cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Node.js", cat: "backend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Laravel", cat: "backend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
  { name: "MySQL", cat: "backend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "PostgreSQL", cat: "backend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "REST APIs", cat: "backend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
  { name: "Figma", cat: "design", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "UI/UX Design", cat: "design", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "Design System", cat: "design", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "Git", cat: "tools", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub", cat: "tools", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Vercel", cat: "tools", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
]

const catMeta = {
  frontend: { label: "Frontend", dot: "bg-blue-400", icon: "bg-blue-500/10", border: "border-blue-400/20" },
  backend: { label: "Backend", dot: "bg-emerald-400", icon: "bg-emerald-500/10", border: "border-emerald-400/20" },
  design: { label: "Diseño", dot: "bg-pink-400", icon: "bg-pink-500/10", border: "border-pink-400/20" },
  tools: { label: "Herramientas", dot: "bg-amber-400", icon: "bg-amber-500/10", border: "border-amber-400/20" },
} as const

type Cat = keyof typeof catMeta
const legend = Object.entries(catMeta) as [Cat, (typeof catMeta)[Cat]][]

export default function Skills() {
  return (
    <section id="habilidades" className="bg-slate-950 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/10" />
          <p className="whitespace-nowrap text-xs uppercase tracking-[0.3em] text-slate-400">
            Stack tecnológico
          </p>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="mb-8 flex flex-wrap gap-4">
          {legend.map(([key, meta]) => (
            <div key={key} className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
              <span className="text-xs text-slate-400">{meta.label}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map((skill) => {
            const meta = catMeta[skill.cat as Cat]
            return (
              <div
                key={skill.name}
                className="group relative flex cursor-default flex-col gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30"
              >
                <span className={`absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full ${meta.dot} opacity-80`} />
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${meta.border} ${meta.icon}`}>
                  <img
                    src={skill.img}
                    alt={skill.name}
                    width={22}
                    height={22}
                    className="object-contain"
                    loading="lazy"
                  />
                </div>

                <div>
                  <p className="text-sm font-medium text-white">{skill.name}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    {meta.label}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}