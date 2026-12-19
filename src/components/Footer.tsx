import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-espresso py-10 text-cream">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-5 text-center sm:px-8 md:flex-row md:justify-between md:text-left lg:px-10">
        <div>
          <p className="font-serif text-xl font-bold">Café La Esquina</p>
          <p className="mt-1 text-sm text-cream/80">© 2026 Café La Esquina</p>
        </div>

        <nav aria-label="Enlaces del pie de página">
          <ul className="flex flex-wrap justify-center gap-x-2 gap-y-1">
            <li>
              <a
                href="#carta"
                className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium outline-hidden hover:bg-cream/10 focus-visible:ring-3 focus-visible:ring-cream"
              >
                Carta
              </a>
            </li>
            <li>
              <a
                href="#nosotros"
                className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium outline-hidden hover:bg-cream/10 focus-visible:ring-3 focus-visible:ring-cream"
              >
                Nosotros
              </a>
            </li>
            <li>
              <a
                href="#contacto"
                className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium outline-hidden hover:bg-cream/10 focus-visible:ring-3 focus-visible:ring-cream"
              >
                Contacto
              </a>
            </li>
          </ul>
        </nav>

        <p className="flex min-h-11 items-center justify-center gap-2 text-sm text-cream/85">
          Hecho con cariño en Madrid
          <Heart aria-hidden="true" className="size-4 text-accent" fill="currentColor" />
        </p>
      </div>
    </footer>
  );
}
