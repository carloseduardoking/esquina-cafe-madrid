const menuItems = [
  {
    name: "Café con leche",
    description: "Café recién hecho con leche caliente y una espuma suave.",
    price: "1,60 €",
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    alt: "Café con leche servido en una taza de cerámica",
  },
  {
    name: "Cortado",
    description: "Un espresso intenso con un toque de leche, como siempre.",
    price: "1,50 €",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    alt: "Cortado con espuma dorada en una taza pequeña",
  },
  {
    name: "Tostada con tomate y aceite",
    description: "Pan crujiente, tomate rallado y buen aceite de oliva.",
    price: "2,40 €",
    image:
      "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=800&q=80",
    alt: "Tostada con tomate fresco y aceite de oliva",
  },
  {
    name: "Tostada de jamón ibérico",
    description: "Jamón ibérico en lonchas sobre pan tostado con tomate.",
    price: "3,80 €",
    image:
      "https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&w=800&q=80",
    alt: "Tostada dorada con jamón ibérico",
  },
  {
    name: "Bocadillo de tortilla",
    description: "Tortilla jugosa hecha al momento en pan de barra crujiente.",
    price: "4,50 €",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
    alt: "Bocadillo de tortilla servido en pan crujiente",
  },
  {
    name: "Tarta de zanahoria casera",
    description: "Nuestra receta de casa, con especias y crema de queso.",
    price: "3,50 €",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    alt: "Porción de tarta de zanahoria casera con crema",
  },
];

export function MenuSection() {
  return (
    <section id="carta" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.18em] text-primary uppercase">
            Sabores de casa
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-balance text-foreground sm:text-5xl">
            Carta destacada
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Los favoritos de la barra, preparados al momento y sin complicaciones.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {menuItems.map((item) => (
            <article
              key={item.name}
              className="overflow-hidden rounded-3xl border border-border bg-card shadow-warm transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-2xl leading-tight font-bold text-foreground">
                    {item.name}
                  </h3>
                  <p className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-base font-bold text-primary">
                    {item.price}
                  </p>
                </div>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
