import "./CruzCelestial.css";

export default function CruzCelestial() {
  return (
    <div className="cruz-container">

      {/* HERO CON IMAGEN Y TÍTULO */}
      <section className="cruz-hero">
        <img
          src="/src/img/MiradorLaCruz.jpg"
          alt="Mirador La Cruz Celestial"
          className="cruz-hero-img"
        />
        <h1 className="cruz-hero-title">Mirador La Cruz Celestial</h1>
      </section>

      {/* TEXTO PRINCIPAL */}
      <section className="cruz-texto">
        <p>
          La Cruz Celestial de Xicotepec, inaugurada en 2018 en lo alto del cerro
          Cojolico, fue construida como un símbolo de fe, unidad y esperanza para
          el pueblo. Con sus 30 metros de altura y estructura de acero y cristal
          azul, se eleva como una figura imponente visible desde distintos puntos
          del municipio. Se erigió con el propósito de fortalecer la identidad
          religiosa y cultural de Xicotepec, así como para ofrecer un nuevo
          atractivo turístico que conectara lo espiritual con la naturaleza.
          Desde su mirador de cristal, los visitantes disfrutan de una vista
          panorámica de 360° de la Sierra Norte poblana. El camino de acceso, de
          1,400 metros y 750 escalones —conocido como “la muralla china mexicana”—
          simboliza el esfuerzo colectivo y la fe en el ascenso. Su diseño
          moderno y luminoso representa el encuentro entre tradición, devoción y
          el deseo de mirar siempre hacia lo más alto.
        </p>
        <br />
        <p>
          Desde la cima del cerro Cojolico, la vista que ofrece la Cruz Celestial
          es simplemente impresionante. Al situarse frente a su mirador de
          cristal, suspendido sobre el paisaje, se aprecia un espectáculo visual
          único: un horizonte de 360 grados que revela la belleza natural de
          Xicotepec, con sus montañas cubiertas de neblina, los coloridos tejados
          del pueblo y los verdes valles de la Sierra Norte. Es un lugar donde el
          viento sopla con fuerza y el silencio se mezcla con el susurro de la
          naturaleza, creando una experiencia que invita a la contemplación, la
          reflexión y la conexión profunda con el entorno. Admirar el amanecer o
          el atardecer desde allí es, sin duda, un momento inolvidable.
        </p>
      </section>

      {/* SECCIÓN PARA LLEGAR + MAPA */}
      <section className="cruz-info">
        <div className="cruz-llegar">
          <h2>¿Cómo puedo llegar?</h2>
        </div>

        <div className="cruz-mapa">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1871.135081315418!2d-97.95234866117308!3d20.28908164529538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d0850c3a636d97%3A0x71e6bddeb91f196d!2sMajestuosa%20Cruz%20Celestial!5e0!3m2!1ses-419!2smx!4v1763687766516!5m2!1ses-419!2smx"
            allowFullScreen=""
            width="500" height="450"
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
