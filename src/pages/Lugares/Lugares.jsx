import React from "react";
import "./Lugares.css";

export default function Lugares() {
  return (
    <div className="lugares">

      {/* ================= CONTENEDOR 1 ================= */}
      <section className="contenedor-1">
        
        {/* IZQUIERDA - IMAGEN (más pequeña) */}
        <div className="c1-left">
          <img 
            src="/src/img/Municipal.jpg" 
            alt="Xicotepec" 
          />
        </div>

        {/* DERECHA - TEXTOS */}
        <div className="c1-right">
          <h4>Xicotepec de Juárez</h4>
          <h2>Más emblemáticos de Xicotepec</h2>
          <h4>Lugares para visitar</h4>
        </div>

      </section>


      {/* ================= CONTENEDOR 2 ================= */}
      <section className="contenedor-2">

        {/* PRIMERA MITAD */}
        <div className="c2-box">
          <h3>La Cruz Celestial</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do 
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <a className="leer-mas" href="/lugares/cruz-celestial">Leer más…</a>
        </div>

        {/* SEGUNDA MITAD */}
        <div className="c2-box">
          <h3>Centro Ceremonial La Xochipila</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do 
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <a className="leer-mas" href="/lugares/xochipila">Leer más…</a>
        </div>

      </section>

    </div>
  );
}
