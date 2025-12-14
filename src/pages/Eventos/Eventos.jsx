import React from "react";
import { Link } from "react-router-dom";
import "./Eventos.css";

export default function Eventos() {
  return (
    <div className="eventos-wrapper">
      {/* COLUMNA 1 */}
      <div className="eventos-col eventos-col-1">
        <h2>Los mejores eventos para disfrutar contigo</h2>
      </div>

      {/* COLUMNA 2 */}
      <div className="eventos-col eventos-col-2">
        <div className="evento-card">
          <div className="evento-top">Próximamente</div>
          <div className="evento-bottom">
            Disfruta el concierto de “El Trono de México”
          </div>
        </div>

        <div className="evento-card">
          <div className="evento-top2">Actualmente</div>
          <div className="evento-bottom2">
            Disfruta la Feria Ganadera en el Rancho la Joya
          </div>
        </div>
      </div>

      {/* COLUMNA 3 */}
      <div className="eventos-col eventos-col-3">

        {/* CARD A */}
        <Link to="/eventos/proximos" className="evento-link">
          <div className="event-box2">
            <div className="evento-fecha">Noviembre 28</div>
            <p className="evento-titulo">
              Concierto del 13 aniversario de Xicotepec con el Trono de México
            </p>
            <div className="evento-lugar">Recinto Ferial de Xicotepec</div>
          </div>
        </Link>

        {/* CARD B */}
        <Link to="/eventos/proximos" className="evento-link">
          <div className="event-box2">
            <p className="evento-fecha">Diciembre 22</p>
            <p className="evento-titulo">
              Expocisión de arte por parte de alumnos de casa de la cultura
            </p>
            <p className="evento-lugar">Casa de la cultura</p>
          </div>
        </Link>

      </div>
    </div>
  );
}
