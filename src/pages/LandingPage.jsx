import React from "react";
import "./LandingPage.css";

export default function LandingPage() {
  return (
    <div className="landing">
      {/* ================= HERO ================= */}
      <section className="hero">
        <img
          src="/src/img/CentroXicoLand.png"
          alt="Hero"
          className="hero-img"
        />
      </section>

      {/* Texto bajo la imagen */}
      <section className="hero-subtext">
        <p>Si no te gusta el clima regresa en 20</p>
        <p>minutos</p>
      </section>

      {/* ================= GALERÍA ================= */}
      <section className="gallery-section">
        <div className="gallery-track">
          <img src="/src/img/ParroquiaSanJuan.png" alt="" />
          <img src="/src/img/ParqueXico.jpg" alt="" />
          <img src="/src/img/CruzCelestial.jpg" alt="" />

          <img src="/src/img/ParroquiaSanJuan.png" alt="" />
          <img src="/src/img/ParqueXico.jpg" alt="" />
          <img src="/src/img/CruzCelestial.jpg" alt="" />
        </div>
      </section>

      {/* ================= HISTORIA ================= */}
      <section className="history-section">
        <h2>¿Conoces la historia de Xicotepec?</h2>

        <div className="history-container">
          {/* IZQUIERDA */}
          <div className="history-left">
            <p className="history-left-text-1">
              Xicotepec tiene aroma a café. Su nombre deriva del náhuatl y
              significa «Cerro de los Abejorros»
            </p>

            <img
              src="/src/img/CatedralXico.jpg"
              alt="Historia"
              className="history-small-img"
            />

            <p className="history-left-text-2">
              En 1862, cuando estaba por suceder la Batalla de Puebla, un puñado
              de serranos, al mando de Miguel Negrete, acudió a esta justa
              victoriosa en la historia de México. A su regreso a Xicotepec,
              decidieron que si el orden constitucional marcaba que debía
              ascenderse a Villa, a ésta debía anexarse el apellido del ilustre
              presidente Benito Juárez; de aquí proviene el nombre de Villa
              Juárez.
            </p>
          </div>

          {/* DERECHA */}
          <div className="history-right">
            <p>
              En sus orígenes, este municipio fue habitado por olmecas, otomíes,
              totonacos, huastecos y nahuas, etnias cuyo misticismo permanece
              hasta nuestros días. El arribo de evangelizadores en 1533 origina
              el nombre de San José de Xicotepec. En 1862, un grupo de serranos
              acudió a prestar su apoyo, al mando de Miguel Negrete, y combatir
              a los Franceses cuando estaba por empezar la Batalla de Puebla. La
              gran victoria de los republicanos complementa el nombre con el
              apellido del Presidente en turno, dando origen a Xicotepec de
              Juárez.
            </p>

            <p>
              Ubicado a unos 800 m de altura, posee una temperatura promedio en
              los 19º C, el clima es cálido húmedo o semicálido y húmedo en
              medio de la Sierra Madre Oriental entre mesetas, montañas, ríos, y
              valles.
            </p>

            <p>
              Disfruta unas acamayas con salsa macha elaborada con hormiga
              “chicala” o unos molotes de tinga con salsa. Para postre prueba la
              leche quemada, un jamoncillo, pan dulce, o pan de queso; y
              acompáñalos con un espléndido café de Xicotepec y algún licor
              artesanal elaborado con acachul, café, guanábana, o naranja.
              Tampoco olvides probar las paletas locales.
            </p>

            <p>
              Xicotepec es un importante productor de café, por lo que la
              bisutería de collares y pulseras, a base de estas semillas es uno
              de los productos artesanales más relevantes de la región. De igual
              forma trabajos en tejido de bambú, mimbre o tzitzi; o bien blusas
              y vestidos bordados.
            </p>

            <p>Parte del programa Pueblos Mágicos desde 2012</p>

            {/* Dos imágenes horizontales */}
            <div className="history-images-row">
              <img src="/src/img/Xico60s.jpg" alt="" />
              <img src="/src/img/Xico60s1.jpg" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= EVENTOS ================= */}
      <section className="events-section">
        <h2>¿Sabes qué próximos eventos tendremos?</h2>
        <p className="events-subtitle">
          ¡Tienes que visitarnos en estas fechas!
        </p>

        <div className="events-cards">
          <div className="event-card">
            <img src="/src/img/TronoMexico.jpg" alt="Evento 1" />
            <div className="event-card-footer green">
              <h4>El Trono de México en Xicotepec</h4>
              <a href="/eventos/1">Ver más</a>
            </div>
          </div>

          <div className="event-card">
            <img src="/src/img/XicoVirgen.jpg" alt="Evento 2" />
            <div className="event-card-footer green">
              <h4>Día de la Virgen de Guadalupe</h4>
              <a href="/eventos/2">Ver más</a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DESCARGA / CTA ================= */}
      <section className="cta-section">
        <div className="cta-left">
          <div className="cta-textbox">
            <h3>¿Quieres conocer Xicotepec de una forma diferente?</h3>

            <p>
              Conoce esta nueva opción de recorrer la Cruz Celestial de
              Xicotepec por medio de la Realidad Virtual y la Realidad
              Aumentada.
            </p>

            <button className="cta-button">Probar ahora</button>
          </div>
        </div>

        <div className="cta-right">
          <img src="/src/img/VRCruzXico.jpg" alt="" />
        </div>
      </section>
    </div>
  );
}
