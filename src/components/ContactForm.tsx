import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const contactSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(1, "Escribe tu nombre.")
    .max(100, "El nombre no puede superar los 100 caracteres."),
  email: z
    .string()
    .trim()
    .min(1, "Escribe tu email.")
    .max(255, "El email no puede superar los 255 caracteres.")
    .pipe(z.email("Escribe un email válido.")),
  mensaje: z
    .string()
    .trim()
    .min(1, "Escribe tu mensaje.")
    .max(1000, "El mensaje no puede superar los 1000 caracteres."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const inputClasses =
  "mt-2 min-h-12 w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground outline-hidden transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-3 focus:ring-ring/25";

export function ContactForm() {
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { nombre: "", email: "", mensaje: "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    await new Promise<void>((resolve) => window.setTimeout(resolve, 600));
    setSubmittedName(values.nombre);
    reset();
    toast.success("¡Gracias! Hemos recibido tu mensaje.");
  };

  if (submittedName !== null) {
    return (
      <div
        className="rounded-3xl border border-border bg-card p-8 text-center shadow-warm sm:p-12"
        role="status"
      >
        <CheckCircle2 aria-hidden="true" className="mx-auto size-14 text-olive" />
        <h3 className="mt-5 font-serif text-3xl font-bold text-foreground">Mensaje recibido</h3>
        <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
          ¡Gracias, {submittedName}! Hemos recibido tu mensaje y te responderemos pronto.
        </p>
        <button
          type="button"
          onClick={() => {
            reset();
            setSubmittedName(null);
          }}
          className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-lg font-bold text-primary-foreground outline-hidden transition-colors hover:bg-espresso focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-border bg-card p-6 shadow-warm sm:p-8"
    >
      <div>
        <label htmlFor="nombre" className="font-semibold text-foreground">
          Nombre
        </label>
        <input
          id="nombre"
          type="text"
          autoComplete="name"
          placeholder="Tu nombre"
          suppressHydrationWarning
          aria-invalid={errors.nombre ? true : undefined}
          aria-describedby={errors.nombre ? "nombre-error" : undefined}
          className={inputClasses}
          {...register("nombre")}
        />
        {errors.nombre && (
          <p id="nombre-error" role="alert" className="mt-2 text-sm font-medium text-primary">
            {errors.nombre.message}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="email" className="font-semibold text-foreground">
          Email
        </label>
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="tu@email.com"
          suppressHydrationWarning
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClasses}
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="mt-2 text-sm font-medium text-primary">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="mensaje" className="font-semibold text-foreground">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          rows={5}
          placeholder="Cuéntanos en qué podemos ayudarte"
          suppressHydrationWarning
          aria-invalid={errors.mensaje ? true : undefined}
          aria-describedby={errors.mensaje ? "mensaje-error" : undefined}
          className={`${inputClasses} min-h-36 resize-y`}
          {...register("mensaje")}
        />
        {errors.mensaje && (
          <p id="mensaje-error" role="alert" className="mt-2 text-sm font-medium text-primary">
            {errors.mensaje.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-lg font-bold text-primary-foreground outline-hidden transition-colors hover:bg-espresso focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-75"
      >
        {isSubmitting ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            Enviar mensaje
            <Send aria-hidden="true" className="size-5" />
          </>
        )}
      </button>
    </form>
  );
}
