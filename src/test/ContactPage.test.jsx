import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import ContactPage from "../pages/ContactPage";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("ContactPage", () => {
  it("muestra la dirección y el mapa de la tienda", () => {
    render(<ContactPage />);

    expect(screen.getByText(/Carrer de Cristóbal de Moura, 100/)).toBeInTheDocument();
    const map = screen.getByTitle("Mapa de Carrer de Cristóbal de Moura, 100, Barcelona");
    const url = new URL(map.getAttribute("src"));
    expect(url.searchParams.get("q")).toBe(
      "Carrer de Cristóbal de Moura, 100, 08019 Barcelona",
    );
  });

  it("prepara el mensaje en la aplicación de correo sin enviarlo", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<ContactPage />);

    fireEvent.change(screen.getByLabelText("Nombre"), { target: { value: "Ana Pérez" } });
    fireEvent.change(screen.getByLabelText("Correo electrónico"), { target: { value: "ana@example.com" } });
    fireEvent.change(screen.getByLabelText("Asunto"), { target: { value: "Vinilos & precios" } });
    fireEvent.change(screen.getByLabelText("Mensaje"), { target: { value: "Hola, ¿tenéis jazz?" } });
    fireEvent.click(screen.getByRole("button", { name: "Abrir correo" }));

    expect(open).toHaveBeenCalledOnce();
    const [href, target] = open.mock.calls[0];
    const mailto = new URL(href);
    expect(mailto.pathname).toBe("contacto@mezacalrecords.com");
    expect(mailto.searchParams.get("subject")).toBe("Vinilos & precios");
    expect(mailto.searchParams.get("body")).toBe(
      "Nombre: Ana Pérez\nCorreo: ana@example.com\n\nHola, ¿tenéis jazz?",
    );
    expect(target).toBe("_self");
  });

  it("no abre el correo si un campo solo contiene espacios", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<ContactPage />);

    fireEvent.change(screen.getByLabelText("Nombre"), { target: { value: "   " } });
    fireEvent.change(screen.getByLabelText("Correo electrónico"), { target: { value: "ana@example.com" } });
    fireEvent.change(screen.getByLabelText("Asunto"), { target: { value: "Consulta" } });
    fireEvent.change(screen.getByLabelText("Mensaje"), { target: { value: "Hola" } });
    fireEvent.click(screen.getByRole("button", { name: "Abrir correo" }));

    expect(open).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("Completa todos los campos");
  });
});
