import Navbar from "./Navbar";
import { Link, NavLink } from "react-router-dom";
import SearchBox from "./SearchBox";
import { useState, useEffect } from "react";
import { getVinilos } from "../services/viniloService";

function Header() {
  const [vinilos, setVinilos] = useState([]);

  useEffect(() => {
    const loadVinilos = async () => {
      try {
        const { vinilos } = await getVinilos({ limit: 100 });
        setVinilos(vinilos);
      } catch {
        setVinilos([]);
      }
    };
    loadVinilos();
  }, []);

  return (
    <header className="site-header">
      <div className="header-content container">
        <Link className="brand" to="/" aria-label="Mezcal Records - Inicio">
          <img src="/record.svg" alt="" className="logo" />
          <span>Mezcal <strong>Records</strong></span>
        </Link>
        <Navbar />
        <SearchBox vinilos={vinilos} />
        <NavLink className="header-contact" to="/contacto">Contacto</NavLink>
      </div>
    </header>
  );
}

export default Header;
