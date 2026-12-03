import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div>
          <strong>Mezcal Records</strong>
          <p>Una tienda para descubrir música en vinilo.</p>
        </div>
        <nav className="footer-nav" aria-label="Enlaces del pie de página">
          <Link to="/">Inicio</Link>
          <Link to="/vinilos">Catálogo</Link>
          <Link to="/carrito">Carrito</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>
        <p className="footer-credit">Proyecto Final - Bootcamp Neoland Web Developement</p>
      </div>
    </footer>
  );
}

export default Footer;
