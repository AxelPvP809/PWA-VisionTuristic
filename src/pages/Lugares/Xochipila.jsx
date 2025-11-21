import "./Xochipila.css";

export default function Xochipila() {
  return (
    <div className="cruz-container">
      {/* HERO CON IMAGEN Y TÍTULO */}
      <section className="cruz-hero">
        <img
          src="/src/img/Xochipila.jpg"
          alt="Mirador La Cruz Celestial"
          className="cruz-hero-img"
        />
        <h1 className="cruz-hero-title">Centro Ceremonial La Xochipila</h1>
      </section>

      {/* TEXTO PRINCIPAL */}
      <section className="cruz-texto">
        <p>
          Se dice que, hace siglos, en el corazón de lo que hoy es Xicotepec de
          Juárez, Puebla, surgió una piedra colosal de más de 13 toneladas,
          rodeada de neblina, vegetación espesa y el susurro eterno de los
          arroyos. Los antiguos sabios la consideraron un lugar sagrado, una
          señal del cielo, y la llamaron Xochipila, que para algunos significa
          “Flor de niña” o “Princesa de las flores”, y para otros, “Flor que
          brota del agua”.Era un sitio donde el espíritu de la naturaleza se
          manifestaba con fuerza, y donde la energía fluía entre tres grandes
          piedras que, según la tradición, coinciden con las imágenes del
          antiguo Códice Xólotl: tres rocas frente a una cueva, guardianas de
          secretos.
        </p>
        <br />
        <p>
          Sobre esta roca monumental —que tiene una grieta natural como chimenea
          para proteger las ofrendas— se construyó un centro ceremonial
          orientado al sol naciente. En su cúspide, una cruz de piedra corona el
          lugar, como señal del encuentro entre lo ancestral y lo nuevo. Los
          guardianes de la Xochipila aseguran que este sitio está dividido en
          tres niveles: el inframundo en su base, reservado al silencio; el
          mundo terrenal, donde se presentan las ofrendas; y el supramundo o
          cielo, al que se llega por escaleras labradas en piedra.
        </p>
      </section>

      {/* SECCIÓN PARA LLEGAR + MAPA */}
      <section className="cruz-info">
        <div className="cruz-llegar">
          <h2>¿Cómo puedo llegar?</h2>
        </div>

        <div className="cruz-mapa">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.5795632513987!2d-97.96073701448012!3d20.276264332694733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d085896e1cec11%3A0x1d7806aaadab5d02!2sXochipila!5e0!3m2!1ses-419!2smx!4v1763688995012!5m2!1ses-419!2smx"
            allowFullScreen=""
            width="500"
            height="450"
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* FORMULARIO 2x2 */}
      <section className="cruz-form">
        <form className="form-grid">
          <input type="text" placeholder="Nombre" />
          <input type="email" placeholder="Correo" />
          <input type="text" placeholder="Asunto" />
          <textarea placeholder="Mensaje"></textarea>
        </form>
      </section>
    </div>
  );
}
