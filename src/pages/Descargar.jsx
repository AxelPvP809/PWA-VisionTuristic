import React from "react";
import "./Descargar.css";
export default function Descargar() {
  return (
    <section className="descargar-section">
      <h2 className="titulo-seccion">Descargar</h2>

      {/* ===== CONTENEDOR 1 ===== */}
      <div className="contenedor contenedor-1">
        <div className="columna-img">
          <img
            src="/src/img/VSTouristicMS1.jpg"
            alt="Vision Touristic"
            className="img-169"
          />
        </div>

        <div className="columna-texto">
          <h3>¿Sabes quienes son Vision Touristic?</h3>
        </div>
      </div>

      {/* ===== CONTENEDOR 2 ===== */}
      <div className="contenedor contenedor-2">
        <div className="columna-texto">
          <p>
            Este proyecto nace ante la idea de un turismo inclusivo, ante la
            necesidad de que las personas con algún tipo de discapacidad motriz
            pueda disfrutar del turismo mediante una manera diferente, que pueda
            sentir que se encuentra en el lugar sin la necesidad de estar allí,
            todo esto puede ser posible mediante la Realidad Virtual y la
            Realidad Aumentada.
          </p>
        </div>

        <div className="columna-texto">
          <p>
            Hemos trabajado durante dos años en este proyecto, pasado por
            diferentes fases para un trabajo y aplicación de la más alta
            calidad, permitiendo que visitar de forma virtual uno de los lugares
            más emblemáticos de Xicotepec de Juárez, el Mirador de la Cruz
            Celestial, prueba esta nueva forma de interacción.
          </p>
        </div>
      </div>

      {/* ===== CONTENEDOR 3 ===== */}
      <div className="contenedor contenedor-3">
        <img
          src="/src/img/VRCruzXico.jpg"
          alt="Descargar APK"
          className="img-full"
        />

        <a
          href="https://drive.google.com/file/d/15n5023c9I5u6aPXWn4AcF8laqW5gciW1/view?usp=drive_link"
          className="btn-descargar"
          target="_blank"
          rel="noopener noreferrer"
        >
          Descargar APK
        </a>
      </div>
    </section>
  );
}
