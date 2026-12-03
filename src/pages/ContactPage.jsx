import { useState } from "react";

const contactEmail = "contacto@mezacalrecords.com";
const address = "Carrer de Cristóbal de Moura, 100, 08019 Barcelona";
const encodedAddress = encodeURIComponent(address);

function ContactPage() {
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const subject = formData.get("subject").trim();
    const message = formData.get("message").trim();

    if (!name || !email || !subject || !message) {
      setError("Completa todos los campos antes de continuar.");
      return;
    }

    setError("");
    const body = `Nombre: ${name}\nCorreo: ${email}\n\n${message}`;
    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailto, "_self");
  };

  return (
    <main>
      <section className="contact-section">
        <div className="container">
          <div className="section-header contact-header">
            <span className="hero-label">Mezcal Records</span>
            <h1>Contacto</h1>
            <p>Estamos aquí para ayudarte. Escríbenos o consulta nuestra ubicación.</p>
          </div>

          <div className="contact-layout">
            <section className="contact-panel" aria-labelledby="contact-location-title">
              <span className="contact-eyebrow">Encuéntranos</span>
              <h2 id="contact-location-title">Nuestra ubicación</h2>
              <p>Visítanos en Barcelona.</p>
              <address className="contact-address">
                Carrer de Cristóbal de Moura, 100<br />
                08019 Barcelona
              </address>

              <div className="contact-map">
                <iframe
                  title="Mapa de Carrer de Cristóbal de Moura, 100, Barcelona"
                  src={`https://maps.google.com/maps?q=${encodedAddress}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <a
                className="contact-map-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver en Google Maps <span aria-hidden="true">↗</span>
              </a>
              <p className="contact-note">El mapa lo proporciona Google Maps.</p>
            </section>

            <section className="contact-panel" aria-labelledby="contact-form-title">
              <span className="contact-eyebrow">Hablemos</span>
              <h2 id="contact-form-title">Envíanos un mensaje</h2>
              <p>Completa el formulario y se abrirá tu aplicación de correo.</p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="contact-name">Nombre</label>
                  <input id="contact-name" name="name" autoComplete="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Correo electrónico</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-subject">Asunto</label>
                  <input id="contact-subject" name="subject" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-message">Mensaje</label>
                  <textarea id="contact-message" name="message" rows="5" required />
                </div>
                {error && <p className="auth-error" role="alert">{error}</p>}
                <button className="button contact-submit" type="submit">
                  Abrir correo
                </button>
                <p className="contact-note">
                  Revisa y envía el mensaje desde tu aplicación de correo. Si no
                  tienes una configurada, escríbenos a{" "}
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
                </p>
              </form>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
