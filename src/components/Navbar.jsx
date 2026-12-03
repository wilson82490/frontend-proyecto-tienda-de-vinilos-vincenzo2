import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import CartIcon from "./CartIcon";

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    navigate("/");
    logout();
  };

  return (
    <nav className="header-item">
      <NavLink className="nav-home" to="/" end>Inicio</NavLink>
      <NavLink to="/vinilos">Vinilos</NavLink>
      <CartIcon />

      {user && user.admin && <NavLink to="/admin">Admin</NavLink>}
      {user && (
        <button type="button" onClick={handleLogout} aria-label="Cerrar sesión">
          Logout
        </button>
      )}

      {!user && <NavLink to="/auth/register">Registro</NavLink>}
      {!user && <NavLink to="/auth/login">Login</NavLink>}
    </nav>
  );
}

export default Navbar;
