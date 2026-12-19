export function AboutSection() {
  return (
    <section id="nosotros" className="scroll-mt-20 bg-secondary/45 py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div className="relative">
          <div aria-hidden="true" className="absolute -inset-3 -rotate-2 rounded-3xl bg-olive/15" />
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1100&q=80"
            alt="Interior acogedor de Café La Esquina con mesas de madera"
            width={1100}
            height={850}
            loading="lazy"
            decoding="async"
            className="relative aspect-[4/3] w-full rounded-3xl border border-border object-cover shadow-warm lg:aspect-[5/4]"
          />
        </div>

        <div>
          <p className="text-sm font-bold tracking-[0.18em] text-primary uppercase">
            Nuestra historia
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-balance text-foreground sm:text-5xl">
            Una familia, una esquina, muchas historias
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Somos una familia que lleva cuidando este rincón del barrio desde 1987. Detrás de la
            barra seguimos saludando por tu nombre y sirviendo cada café como si fuera el primero
            del día.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Cocinamos con ingredientes de proveedores cercanos y productos de temporada. El pan
            llega cada mañana, el tomate sabe a tomate y la tarta se hornea aquí, sin prisas y con
            recetas de casa.
          </p>
        </div>
      </div>
    </section>
  );
}
