import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Carta", href: "#carta" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Horario", href: "#horario" },
  { label: "Contacto", href: "#contacto" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#inicio"
          onClick={() => setIsOpen(false)}
          className="inline-flex min-h-11 items-center rounded-lg font-serif text-xl font-bold tracking-tight text-foreground outline-hidden transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring sm:text-2xl"
        >
          Café La Esquina
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-foreground outline-hidden transition-colors hover:bg-secondary hover:text-primary focus-visible:ring-3 focus-visible:ring-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          aria-controls="menu-movil"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-card text-foreground outline-hidden transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring md:hidden"
        >
          {isOpen ? (
            <X aria-hidden="true" className="size-6" />
          ) : (
            <Menu aria-hidden="true" className="size-6" />
          )}
        </button>
      </div>

      {isOpen && (
        <nav
          id="menu-movil"
          aria-label="Navegación móvil"
          className="border-t border-border bg-background px-5 py-3 shadow-warm md:hidden"
        >
          <ul className="mx-auto flex w-full max-w-6xl flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-12 items-center rounded-xl px-4 text-base font-semibold text-foreground outline-hidden transition-colors hover:bg-secondary hover:text-primary focus-visible:ring-3 focus-visible:ring-ring"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
