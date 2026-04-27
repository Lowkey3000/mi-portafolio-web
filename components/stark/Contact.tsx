export default function Contact() {
  return (
    <section id="contacto" className="bg-slate-950 py-24">
      <div className="mx-auto max-w-4xl px-6">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-slate-400">
          Contacto
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
          ¿Trabajamos juntos?
        </h2>
        <p className="mt-4 max-w-xl text-slate-400">
          Estoy disponible para proyectos freelance y oportunidades de trabajo.
          Escríbeme y conversemos sobre tu idea.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="mailto:jordansedev@email.com"
            className="btn-primary"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/jordan-seriche-64a236404/"
            target="_blank"
            rel="noreferrer noopener"
            className="btn-secondary"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Lowkey3000"
            target="_blank"
            rel="noreferrer noopener"
            className="btn-secondary"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}