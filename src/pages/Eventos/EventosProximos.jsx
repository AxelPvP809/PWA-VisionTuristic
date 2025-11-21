import React from "react";

const upcoming = [
  { id: 1, title: "Festival de la Luna", date: "2025-12-10" }
];

export default function EventosProximos() {
  return (
    <section>
      <h2>Eventos Próximos</h2>
      <ul>
        {upcoming.map(ev => (
          <li key={ev.id}>
            <strong>{ev.title}</strong> — {ev.date}
          </li>
        ))}
      </ul>
    </section>
  );
}
