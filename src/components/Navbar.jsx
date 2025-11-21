import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css"; // <-- crea este archivo

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* IZQUIERDA - LOGO */}
      <div className="nav-left">
        <Link to="/" className="logo">
          <img src="/src/img/LogoXico.png" style={{ width: "72px", height: "72px" }} alt="Logo" className="nav-icon" />
        </Link>
      </div>

      {/* CENTRO - MENÚ */}
      <div className="nav-center">
        <Link to="/lugares" className="nav-item">
          <img
            src="/src/img/LugaresIcon.png"
            alt="Lugares"
            className="nav-icon"
          />
        </Link>

        <Link to="/eventos" className="nav-item">
          <img
            src="/src/img/EventosIcon.png"
            alt="Eventos"
            className="nav-icon"
          />
        </Link>

        <Link to="/descargar" className="nav-item">
          <img
            src="/src/img/HomeIcon.png"
            alt="Descargar"
            className="nav-icon"
          />
        </Link>
      </div>

      {/* DERECHA - SIGN UP */}
      <div className="nav-right">
        <Link to="/signup" className="signup-btn">
          Sign Up
        </Link>
      </div>
    </nav>
  );
}
