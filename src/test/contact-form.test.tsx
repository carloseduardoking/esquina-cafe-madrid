import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactForm } from "@/components/ContactForm";

describe("ContactForm", () => {
  it("requires name, email and message", async () => {
    render(<ContactForm />);

    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    expect(await screen.findByText("Escribe tu nombre.")).toBeInTheDocument();
    expect(screen.getByText("Escribe tu email.")).toBeInTheDocument();
    expect(screen.getByText("Escribe tu mensaje.")).toBeInTheDocument();
  });

  it("rejects an invalid email address", async () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText("Nombre"), { target: { value: "Lucía" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "correo-no-valido" } });
    fireEvent.change(screen.getByLabelText("Mensaje"), { target: { value: "Hola, buenos días." } });
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    expect(await screen.findByText("Escribe un email válido.")).toBeInTheDocument();
  });

  it("shows success after the simulated delay and resets for another message", async () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText("Nombre"), { target: { value: "Lucía" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "lucia@example.com" } });
    fireEvent.change(screen.getByLabelText("Mensaje"), { target: { value: "Hola, buenos días." } });
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    expect(await screen.findByRole("button", { name: "Enviando..." })).toBeDisabled();
    expect(
      await screen.findByText(
        "¡Gracias, Lucía! Hemos recibido tu mensaje y te responderemos pronto.",
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Enviar otro mensaje" }));

    expect(screen.getByLabelText("Nombre")).toHaveValue("");
    expect(screen.getByLabelText("Email")).toHaveValue("");
    expect(screen.getByLabelText("Mensaje")).toHaveValue("");
  });
});
