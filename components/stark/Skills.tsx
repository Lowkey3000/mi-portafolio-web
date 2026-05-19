"use client"

const skills = [
  { name: "React",       cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js",     cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "Angular",     cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
  { name: "JavaScript",  cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "TypeScript",  cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Tailwind CSS",cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "HTML",        cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "Bootstrap",   cat: "frontend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "Laravel",     cat: "backend",  img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
  { name: "Node.js",     cat: "backend",  img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Python",      cat: "backend",  img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Django",      cat: "backend",  img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
  { name: "Spring Boot", cat: "backend",  img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
  { name: "MySQL",       cat: "backend",  img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "PostgreSQL",  cat: "backend",  img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Supabase",    cat: "backend",  img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
  { name: "Figma",       cat: "design",   img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "CSS3",        cat: "design",   img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "Git",         cat: "tools",    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub",      cat: "tools",    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Vercel",      cat: "tools",    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
  { name: "VS Code",     cat: "tools",    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
]

const catMeta = {
  frontend: { label: "Frontend",      accent: "bg-blue-500",   dot: "bg-blue-400",    catText: "text-blue-400"   },
  backend:  { label: "Backend",       accent: "bg-emerald-500",dot: "bg-emerald-400", catText: "text-emerald-400"},
  design:   { label: "Diseño",        accent: "bg-pink-500",   dot: "bg-pink-400",    catText: "text-pink-400"   },
  tools:    { label: "Herramientas",  accent: "bg-amber-500",  dot: "bg-amber-400",   catText: "text-amber-400"  },
} as const

type Cat = keyof typeof catMeta

export default function Skills() {
  return (
    <section id="habilidades" className="bg-[#020817] py-24">
      <div className="mx-auto max-w-6xl px-6">

        {/* Eyebrow */}
        <div className="mb-4 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/[0.08]" />
          <p className="whitespace-nowrap text-[11px] uppercase tracking-[0.28em] text-slate-600">
            Stack tecnológico
          </p>
          <div className="h-px flex-1 bg-white/[0.08]" />
        </div>

        {/* Heading */}
        <h2 className="mb-2 text-4xl font-extrabold tracking-tight text-slate-50">
          Habilidades
        </h2>
        <p className="mb-10 text-[15px] text-slate-500">
          Tecnologías que uso en proyectos reales
        </p>

        {/* Legend */}
        <div className="mb-9 flex flex-wrap gap-5">
          {(Object.entries(catMeta) as [Cat, typeof catMeta[Cat]][]).map(([key, meta]) => (
            <div key={key} className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
              <span className="text-xs text-slate-500">{meta.label}</span>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {skills.map((skill) => {
            const meta = catMeta[skill.cat as Cat]
            return (
              <div
                key={skill.name}
                className="group relative flex flex-col items-center gap-3 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03] px-3 py-4 transition-all duration-200 hover:-translate-y-1 hover:border-white/[0.18] hover:bg-white/[0.06]"
              >
                {/* Top accent bar */}
                <span className={`absolute inset-x-0 top-0 h-[2px] rounded-t-2xl ${meta.accent}`} />

                {/* Logo */}
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.05]">
                  <img
                    src={skill.img}
                    alt={skill.name}
                    width={26}
                    height={26}
                    className="object-contain"
                    loading="lazy"
                  />
                </div>

                {/* Name + category */}
                <div className="text-center">
                  <p className="text-[12px] font-medium leading-tight text-slate-200">
                    {skill.name}
                  </p>
                  <p className={`mt-1 text-[10px] uppercase tracking-[0.15em] ${meta.catText}`}>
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