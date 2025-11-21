import React from "react";

export default function Descargar() {
  return (
    <section>
      <h2>Descargar</h2>
      <p>Enlace para descargar la app o recursos.</p>

      {/* Ejemplo de botón de descarga de archivo en public/ */}
      <a href="/mi-app.apk" download className="btn">Descargar APK</a>
    </section>
  );
}
