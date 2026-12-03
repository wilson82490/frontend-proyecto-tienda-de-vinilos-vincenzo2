import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";

function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, totalPrice } = useCart();
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
    setCheckoutMessage(
      "El pago todavía no se ha procesado. Conecta una pasarela segura para finalizar la compra.",
    );
  };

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
              aria-label="Formulario de pago"
              onSubmit={handleCheckoutSubmit}
            >
              <h3>Datos de envío</h3>

              <div className="checkout-fields">
                <div className="form-group checkout-field--full">
                  <label htmlFor="checkout-name">Nombre y apellidos</label>
                  <input
                    id="checkout-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="checkout-email">Correo electrónico</label>
                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="checkout-postal-code">Código postal</label>
                  <input
                    id="checkout-postal-code"
                    name="postalCode"
                    type="text"
                    autoComplete="postal-code"
                    required
                  />
                </div>

                <div className="form-group checkout-field--full">
                  <label htmlFor="checkout-address">Dirección de envío</label>
                  <input
                    id="checkout-address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    required
                  />
                </div>
              </div>

              <fieldset className="checkout-payment">
                <legend>Forma de pago</legend>
                <label className="checkout-payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    defaultChecked
                  />
                  Tarjeta de crédito o débito
                </label>

                <div className="checkout-fields">
                  <div className="form-group checkout-field--full">
                    <label htmlFor="checkout-cardholder">Titular de la tarjeta</label>
                    <input
                      id="checkout-cardholder"
                      name="cardholder"
                      type="text"
                      autoComplete="cc-name"
                      required
                    />
                  </div>

                  <div className="form-group checkout-field--full">
                    <label htmlFor="checkout-card-number">Número de tarjeta</label>
                    <input
                      id="checkout-card-number"
                      name="cardNumber"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      placeholder="1234 5678 9012 3456"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkout-card-expiry">Fecha de caducidad</label>
                    <input
                      id="checkout-card-expiry"
                      name="cardExpiry"
                      type="month"
                      autoComplete="cc-exp"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkout-card-cvc">Código de seguridad</label>
                    <input
                      id="checkout-card-cvc"
                      name="cardCvc"
                      type="password"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      maxLength={4}
                      required
                    />
                  </div>
                </div>

                <p className="checkout-note">
                  Formulario de demostración: no introduzcas datos reales. La
                  información de pago no se envía ni se almacena.
                </p>
              </fieldset>

              <button className="button checkout-submit" type="submit">
                Finalizar compra
              </button>
              {checkoutMessage && (
                <p className="checkout-message" role="status">
                  {checkoutMessage}
                </p>
              )}
            </form>

            <aside className="checkout-summary" aria-labelledby="checkout-summary-title">
              <h3 id="checkout-summary-title">Resumen del pedido</h3>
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
