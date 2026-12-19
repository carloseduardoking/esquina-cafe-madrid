import { createFileRoute } from "@tanstack/react-router";

import { AboutSection } from "@/components/AboutSection";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero, heroImage } from "@/components/Hero";
import { LocationSection } from "@/components/LocationSection";
import { MenuSection } from "@/components/MenuSection";

const description =
  "Café La Esquina, tu cafetería de barrio en Madrid. Café, tostadas y trato cercano desde 1987 en Calle del Olmo 12.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Café La Esquina — Cafetería de barrio en Madrid" },
      { name: "description", content: description },
      { property: "og:title", content: "Café La Esquina — Cafetería de barrio en Madrid" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: CafePage,
});

function CafePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <AboutSection />
        <LocationSection />
        <section id="contacto" className="scroll-mt-20 bg-secondary/45 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-3xl px-5 sm:px-8 lg:px-10">
            <div className="mb-9 text-center">
              <p className="text-sm font-bold tracking-[0.18em] text-primary uppercase">Hablemos</p>
              <h2 className="mt-3 font-serif text-4xl font-bold text-balance text-foreground sm:text-5xl">
                Contacto
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
                ¿Tienes algo que contarnos? Escríbenos y te responderemos pronto.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
