import { ArrowDown, Mail } from "lucide-react";

export const heroImage =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1920&q=85";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] scroll-mt-20 items-center overflow-hidden"
    >
      <img
        src={heroImage}
        alt="Taza de café caliente sobre una mesa de madera"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-espresso/60" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-espresso/85 via-espresso/35 to-espresso/20"
      />

      <div className="mx-auto w-full max-w-6xl px-5 py-20 text-center sm:px-8 sm:py-28 lg:px-10">
        <p className="mb-6 inline-flex rounded-full border border-cream/40 bg-espresso/30 px-4 py-2 text-sm font-semibold tracking-wide text-cream">
          Desde 1987 · Madrid
        </p>
        <h1 className="mx-auto max-w-4xl font-serif text-[2.75rem] leading-[1.06] font-bold text-balance text-cream sm:text-6xl lg:text-7xl">
          El café de siempre, en tu barrio
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream sm:text-xl">
          Tostadas, café de puchero y buena conversación desde 1987.
        </p>
        <div className="mx-auto mt-9 flex w-full max-w-md flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:gap-4">
          <a
            href="#carta"
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-primary px-7 text-lg font-bold text-primary-foreground shadow-lg outline-hidden transition-colors hover:bg-espresso focus-visible:ring-3 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-espresso"
          >
            Ver la carta
            <ArrowDown aria-hidden="true" className="size-5" />
          </a>
          <a
            href="#contacto"
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border-2 border-cream/80 bg-espresso/20 px-7 text-lg font-bold text-cream outline-hidden transition-colors hover:bg-cream hover:text-espresso focus-visible:ring-3 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-espresso"
          >
            Escríbenos
            <Mail aria-hidden="true" className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
