import Image from "next/image"

const projects = [
  {
    num: "01",
    title: "PymeUPHUB",
    subtitle: "Sistema CRM para gestión de pymes",
    type: "Web App",
    typeColor: "blue" as const,
    role: "Desarrollador Fullstack",
    roleDot: "#378ADD",
    description:
      "Plataforma CRM completa con dashboard administrativo, gestión de leads, cotizaciones, proyectos y KPIs comerciales. Sistema multi-tenant con planes diferenciados por pyme.",
    image: "/projects/pymeuphub.png",
    tags: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap", "REST API", "Chart.js"],
  },
  {
    num: "02",
    title: "Impimagen",
    subtitle: "E-commerce & punto de venta",
    type: "Web App",
    typeColor: "blue" as const,
    role: "Desarrollador Fullstack",
    roleDot: "#D85A30",
    description:
      "Sistema e-commerce para empresa de impresos y publicidad con más de 471 productos. Incluye punto de venta con carrito, categorías, descuentos y emisión de boletas/facturas.",
    image: "/projects/impimagen.png",
    tags: ["Laravel", "PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "Bootstrap"],
  },
  {
    num: "03",
    title: "FBAPP",
    subtitle: "App móvil de rescate animal",
    type: "Mobile",
    typeColor: "green" as const,
    role: "Fullstack + Mobile Dev",
    roleDot: "#1D9E75",
    description:
      "Aplicación móvil para reporte y geolocalización de animales callejeros o en peligro. Los usuarios tocan el mapa para registrar avistamientos con estado, fotos y coordenadas GPS en tiempo real.",
    image: "/projects/fbapp.png",
    isMobile: true,
    tags: ["React Native", "Expo", "Laravel API", "MySQL", "REST API", "Maps SDK", "GPS"],
  },
]

const typeBadge = {
  blue: "bg-blue-500/10 text-blue-300 border-blue-400/20",
  green: "bg-emerald-500/10 text-emerald-300 border-emerald-400/20",
}

export default function Projects() {
  return (
    <section id="proyectos" className="bg-slate-950 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/10" />
          <p className="whitespace-nowrap text-xs uppercase tracking-[0.3em] text-slate-400">
            Proyectos destacados
          </p>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid gap-6">
          {projects.map((p) => (
            <article
              key={p.num}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30"
            >
              <div
                className={`overflow-hidden bg-slate-900/80 ${
                  p.isMobile ? "flex h-auto items-center justify-center gap-6 px-8 py-8" : "h-64"
                }`}
              >
                {p.isMobile ? (
                  <>
                    <div className="w-28 shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-xl">
                      <Image
                        src={p.image}
                        alt={p.title}
                        width={112}
                        height={176}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="flex max-w-xs flex-col gap-3">
                      <p className="text-sm leading-relaxed text-slate-400">
                        App móvil con mapa interactivo y reportes geolocalizados en tiempo real.
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {["React Native", "Expo", "Laravel API"].map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] text-emerald-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Image
                    src={p.image}
                    alt={p.title}
                    width={1200}
                    height={320}
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>

              <div className="p-6 md:p-7">
                <span className="text-xs font-medium tracking-[0.25em] text-slate-500">
                  {p.num}
                </span>

                <div className="mt-2 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{p.subtitle}</p>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${typeBadge[p.typeColor]}`}
                  >
                    {p.type}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {p.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: p.roleDot }} />
                    <span className="text-xs text-slate-400">{p.role}</span>
                  </div>

                  <a
                    href="#contacto"
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-cyan-400/30 hover:bg-white/10"
                  >
                    Ver más
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}