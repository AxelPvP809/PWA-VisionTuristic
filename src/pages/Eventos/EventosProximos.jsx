import React from "react";
import "./EventosProximos.css";

export default function EventosProximos() {
  return (
    <div className="evento-proximo-wrapper">
      {/* CONTENEDOR 1 */}
      <section className="evento-hero">
        {/* Columna izquierda (Imagen) */}
        <div className="evento-img-box">
          <img
            src="/src/img/AniversarioXico.jpg"
            alt="Evento Xicotepec"
            className="evento-img"
          />
        </div>

        {/* Columna derecha (Texto) */}
        <div className="evento-info">
          <h2>Aniversario de Xicotepec Pueblo Mágico</h2>

          <p>
            Para festejar el 13vo aniversario de Xicotepec como Pueblo Mágico se
            ha dispuesto un concierto del grupo “El Trono de México” el día 28
            de noviembre del 2025 en el Recinto Ferial de Xicotepec. Te
            invitamos a adquirir tus boletos en la Presidencia Municipal con un
            costo de <strong>$100 MXN</strong> para entrada general.
          </p>

          <button className="btn-comentario">Agregar comentario</button>
        </div>
      </section>

      {/* CONTENEDOR 2 */}
      <section className="evento-mapa-section">
        <h2>¿Cómo llegar?</h2>

        <div className="evento-mapa-box">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.7764313345942!2d-97.96340182407751!3d20.268104781197646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d08f5fc27befdb%3A0x88c1095049d03def!2sRecinto%20Ferial!5e0!3m2!1ses-419!2smx!4v1765243014737!5m2!1ses-419!2smx"
            allowfullscreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
