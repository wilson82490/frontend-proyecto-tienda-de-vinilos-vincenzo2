import { fireEvent, render, screen } from "@testing-library/react";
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
  it("muestra los campos de pago y el resumen del pedido", () => {
    renderCartPage();

    expect(screen.getByLabelText("Dirección de envío")).toBeRequired();
    expect(screen.getByLabelText("Número de tarjeta")).toBeRequired();
    expect(screen.getByLabelText("Fecha de caducidad")).toBeRequired();
    expect(screen.getByLabelText("Código de seguridad")).toBeRequired();
    expect(
      screen.getByRole("heading", { name: "Disco de prueba" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Finalizar compra" })).toBeInTheDocument();
  });

  it("avisa que el pago no se procesa y conserva el carrito", () => {
    renderCartPage();

    fireEvent.submit(screen.getByRole("form", { name: "Formulario de pago" }));

    expect(screen.getByRole("status")).toHaveTextContent(
      "El pago todavía no se ha procesado",
    );
    expect(clearCart).not.toHaveBeenCalled();
  });
});
