import {describe, it, expect} from 'vitest';
import {render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";
import Navbar from '../components/Navbar';
import { AuthContext } from "../context/AuthContext.jsx";
import { CartProvider } from "../context/CartProvider.jsx";

const renderNavbar = (authValue, initialEntries = ["/"]) => {
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <AuthContext.Provider value={authValue}>
        <CartProvider>
          <Navbar />
        </CartProvider>
      </AuthContext.Provider>
    </MemoryRouter>,
  );
};

describe("Navbar", () => {
    it ("espero que muestre el registro y el login", () => {
        renderNavbar({ user: null, logout: () => {} });

        expect(screen.getByRole('link', { name: /login/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /registro/i })).toBeInTheDocument();
   
    });

   it("espero que muestre el logout cuando tenga un usuario", () => {
        const user = { name: "Test", email: "test@test.com", admin: false };

        renderNavbar({ user, logout: () => {} });

  expect(screen.getByText("Logout")).toBeInTheDocument();
  expect(screen.queryByText("Admin")).not.toBeInTheDocument();
});

it("espero que muestre el admin cuando el usuario sea admin", () => {
  const user = { name: "Admin", email: "admin@test.com", admin: true };

  renderNavbar({ user, logout: () => {} });

  expect(screen.getByText("Logout")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /admin/i })).toBeInTheDocument();
});

it("espero que muestre el enlace al carrito", () => {
  renderNavbar({ user: null, logout: () => {} });

  expect(screen.getByRole("link", { name: /carrito/i })).toHaveAttribute("href", "/carrito");
});

it("marca el enlace de la página actual", () => {
  renderNavbar({ user: null, logout: () => {} }, ["/carrito"]);

  expect(screen.getByRole("link", { name: /carrito/i })).toHaveAttribute("aria-current", "page");
  expect(screen.getByRole("link", { name: /inicio/i })).not.toHaveAttribute("aria-current");
});

it("marca el enlace de login en su ruta", () => {
  renderNavbar({ user: null, logout: () => {} }, ["/auth/login"]);

  expect(screen.getByRole("link", { name: /login/i })).toHaveAttribute("aria-current", "page");
});
})