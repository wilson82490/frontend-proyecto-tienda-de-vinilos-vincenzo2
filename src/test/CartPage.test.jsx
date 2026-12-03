import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import CartPage from "../pages/CartPage";
import { useCart } from "../hooks/useCart";

vi.mock("../hooks/useCart", () => ({
  useCart: vi.fn(),
}));

const clearCart = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
  useCart.mockReturnValue({
    items: [
      {
        _id: "vinyl-1",
        title: "Disco de prueba",
        image: "/test-record.png",
        price: 20,
        quantity: 2,
      },
    ],
    updateQuantity: vi.fn(),
    removeItem: vi.fn(),
    clearCart,
    totalPrice: 40,
  });
});

const renderCartPage = () =>
  render(
    <MemoryRouter>
      <CartPage />
    </MemoryRouter>,
  );

describe("CartPage checkout", () => {
  it("explica la simulación sin solicitar datos de tarjeta", () => {
    renderCartPage();

    expect(screen.getByText(/Compra de demostración/)).toBeInTheDocument();
    expect(screen.getByLabelText("Dirección de envío")).toBeRequired();
    expect(screen.queryByLabelText("Número de tarjeta")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Código de seguridad")).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Disco de prueba" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Simular compra" })).toBeInTheDocument();
  });

  it("muestra el resumen de la simulación y permite volver sin vaciar el carrito", () => {
    renderCartPage();

    fireEvent.change(screen.getByLabelText("Nombre y apellidos"), { target: { value: "Cliente de ejemplo" } });
    fireEvent.change(screen.getByLabelText("Correo electrónico"), { target: { value: "ejemplo@example.com" } });
    fireEvent.change(screen.getByLabelText("Código postal"), { target: { value: "08000" } });
    fireEvent.change(screen.getByLabelText("Dirección de envío"), { target: { value: "Calle de ejemplo, 1" } });
    fireEvent.click(screen.getByRole("button", { name: "Simular compra" }));

    expect(screen.getByRole("status")).toHaveTextContent(
      "No se ha realizado ningún pago, pedido ni envío",
    );
    const summary = screen.getByRole("complementary", { name: "Resumen de la simulación" });
    expect(within(summary).getByText(/Disco de prueba/)).toHaveTextContent("× 2");
    expect(within(summary).getByText(/Total:/)).toHaveTextContent("40,00");
    expect(clearCart).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Volver al carrito" }));
    expect(screen.getByRole("heading", { name: "Disco de prueba" })).toBeInTheDocument();
    expect(clearCart).not.toHaveBeenCalled();
  });

  it("no completa la simulación con campos que solo contienen espacios", () => {
    renderCartPage();
    fireEvent.change(screen.getByLabelText("Nombre y apellidos"), { target: { value: "   " } });
    fireEvent.change(screen.getByLabelText("Correo electrónico"), { target: { value: "ejemplo@example.com" } });
    fireEvent.change(screen.getByLabelText("Código postal"), { target: { value: "08000" } });
    fireEvent.change(screen.getByLabelText("Dirección de envío"), { target: { value: "Calle de ejemplo, 1" } });
    fireEvent.click(screen.getByRole("button", { name: "Simular compra" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Completa todos los campos");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(clearCart).not.toHaveBeenCalled();
  });
});
