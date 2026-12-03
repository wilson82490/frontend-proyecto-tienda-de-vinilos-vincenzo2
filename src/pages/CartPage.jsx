import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";

function OrderSummary({ items, totalPrice }) {
  return (
    <aside className="checkout-summary" aria-labelledby="checkout-summary-title">
      <h3 id="checkout-summary-title">Resumen de la simulación</h3>
      <ul className="checkout-items">
        {items.map((item) => (
          <li key={item._id}>
            <span>
              {item.title} <small>× {item.quantity}</small>
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className="cart-total">
        <p>Total: {formatPrice(totalPrice)}</p>
      </div>
    </aside>
  );
}

function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, totalPrice } = useCart();
  const [confirmation, setConfirmation] = useState(null);
  const [checkoutError, setCheckoutError] = useState("");

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (["name", "email", "postalCode", "address"].some((field) => !formData.get(field).trim())) {
      setCheckoutError("Completa todos los campos con datos de ejemplo.");
      return;
    }

    setCheckoutError("");
    setConfirmation({
      items: items.map((item) => ({ ...item })),
      totalPrice,
    });
  };

  if (confirmation) {
    return (
      <main>
        <section className="catalog-section">
          <div className="container checkout-confirmation">
            <div className="checkout-confirmation-heading" role="status">
              <span className="checkout-confirmation-icon" aria-hidden="true">✓</span>
              <span className="contact-eyebrow">Demostración completada</span>
              <h1>Simulación finalizada</h1>
              <p>No se ha realizado ningún pago, pedido ni envío. Tu carrito se conserva.</p>
            </div>
            <OrderSummary items={confirmation.items} totalPrice={confirmation.totalPrice} />
            <div className="cart-footer-actions">
              <button type="button" className="button checkout-return" onClick={() => setConfirmation(null)}>
                Volver al carrito
              </button>
              <Link className="button" to="/vinilos">Explorar vinilos</Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main>
        <section className="catalog-section">
          <div className="container">
            <div className="section-header">
              <h2>Carrito</h2>
              <p>Tu selección de vinilos</p>
            </div>
            <p className="empty-message">Tu carrito está vacío.</p>
            <Link className="button" to="/vinilos">
              Ver vinilos
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="catalog-section">
        <div className="container">
          <div className="section-header">
            <h2>Carrito</h2>
            <p>{items.length} {items.length === 1 ? "artículo" : "artículos"}</p>
          </div>

          <p className="checkout-demo-notice">
            <strong>Compra de demostración.</strong> Usa datos de ejemplo: no se realizará ningún pago, pedido ni envío.
          </p>

          <ul className="cart-list">
            {items.map((item) => (
              <li key={item._id} className="cart-item">
                <img src={item.image} alt={item.title} />

                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <p className="cart-item-price">{formatPrice(item.price)}</p>

                  <div className="cart-item-actions">
                    <div className="cart-quantity">
                      <button
                        type="button"
                        aria-label={`Reducir cantidad de ${item.title}`}
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Aumentar cantidad de ${item.title}`}
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="cart-remove-button"
                      onClick={() => removeItem(item._id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>

                <p className="cart-item-subtotal">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="checkout-layout">
            <form
              className="checkout-form-panel"
              aria-label="Simulación de compra"
              onSubmit={handleCheckoutSubmit}
              autoComplete="off"
            >
              <div>
                <h3>Datos de envío de ejemplo</h3>
                <p className="checkout-note">No introduzcas datos personales reales. Estos campos no se envían ni se guardan.</p>
              </div>

              <div className="checkout-fields">
                <div className="form-group checkout-field--full">
                  <label htmlFor="checkout-name">Nombre y apellidos</label>
                  <input
                    id="checkout-name"
                    name="name"
                    type="text"
                    placeholder="Nombre de ejemplo"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="checkout-email">Correo electrónico</label>
                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    placeholder="ejemplo@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="checkout-postal-code">Código postal</label>
                  <input
                    id="checkout-postal-code"
                    name="postalCode"
                    type="text"
                    placeholder="08000"
                    required
                  />
                </div>

                <div className="form-group checkout-field--full">
                  <label htmlFor="checkout-address">Dirección de envío</label>
                  <input
                    id="checkout-address"
                    name="address"
                    type="text"
                    placeholder="Calle de ejemplo, 1"
                    required
                  />
                </div>
              </div>

              <fieldset className="checkout-payment">
                <legend>Forma de pago</legend>
                <p className="checkout-payment-option">Pago simulado</p>
                <p className="checkout-note">
                  No se necesitan datos de tarjeta y no se efectuará ningún cargo.
                </p>
              </fieldset>

              {checkoutError && <p className="auth-error" role="alert">{checkoutError}</p>}
              <button className="button checkout-submit" type="submit">
                Simular compra
              </button>
            </form>

            <OrderSummary items={items} totalPrice={totalPrice} />
          </div>

          <div className="cart-footer-actions">
            <button type="button" className="button cart-clear-button" onClick={clearCart}>
              Vaciar carrito
            </button>
            <Link className="button" to="/vinilos">
              Seguir comprando
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default CartPage;
