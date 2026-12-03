import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Header from "../components/Header";
import { AuthContext } from "../context/AuthContext.jsx";
import { CartProvider } from "../context/CartProvider.jsx";
import { getVinilos } from "../services/viniloService";

vi.mock("../services/viniloService", () => ({
  getVinilos: vi.fn().mockResolvedValue({ vinilos: [] }),
}));

describe("Header", () => {
  it("sitúa Contacto después del buscador y marca la página activa", async () => {
    render(
      <MemoryRouter initialEntries={["/contacto"]}>
        <AuthContext.Provider value={{ user: null, logout: () => {} }}>
          <CartProvider>
            <Header />
          </CartProvider>
        </AuthContext.Provider>
      </MemoryRouter>,
    );

    const search = screen.getByRole("searchbox", { name: /buscar vinilos/i });
    const contact = screen.getByRole("link", { name: "Contacto" });
    expect(search.compareDocumentPosition(contact) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(contact).toHaveAttribute("href", "/contacto");
    expect(contact).toHaveAttribute("aria-current", "page");
    await waitFor(() => expect(getVinilos).toHaveBeenCalled());
  });
});
