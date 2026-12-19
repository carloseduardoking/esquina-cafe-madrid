import { Clock3, MapPin, Phone } from "lucide-react";

const openingHours = [
  { days: "Lunes a viernes", hours: "7:30–20:00" },
  { days: "Sábados", hours: "8:30–21:00" },
  { days: "Domingos", hours: "9:00–15:00" },
];

export function LocationSection() {
  return (
    <section id="horario" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.18em] text-primary uppercase">Ven a vernos</p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-balance text-foreground sm:text-5xl">
            Horario y ubicación
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-warm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-secondary text-olive">
                <Clock3 aria-hidden="true" className="size-5" />
              </span>
              <h3 className="font-serif text-2xl font-bold">Nuestro horario</h3>
            </div>
            <dl className="mt-6 divide-y divide-border">
              {openingHours.map((item) => (
                <div key={item.days} className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-muted-foreground">{item.days}</dt>
                  <dd className="shrink-0 font-bold text-foreground">{item.hours}</dd>
                </div>
              ))}
            </dl>

            <address className="mt-6 space-y-3 border-t border-border pt-6 not-italic">
              <div className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <p className="leading-relaxed text-muted-foreground">
                  Calle del Olmo 12, 28012 Madrid
                </p>
              </div>
              <a
                href="tel:+34910123456"
                className="flex min-h-11 items-center gap-3 rounded-lg font-semibold text-primary outline-hidden transition-colors hover:text-espresso focus-visible:ring-3 focus-visible:ring-ring"
              >
                <Phone aria-hidden="true" className="size-5 shrink-0" />
                910 123 456
              </a>
            </address>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border bg-muted shadow-warm">
            <iframe
              title="Mapa de Café La Esquina en Calle del Olmo 12, Madrid"
              src="https://www.google.com/maps?q=Calle%20del%20Olmo%2012%2C%2028012%20Madrid&output=embed"
              width="800"
              height="500"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[320px] w-full border-0 sm:h-[420px] lg:h-full lg:min-h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
