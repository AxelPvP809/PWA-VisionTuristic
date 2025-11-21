import React from "react";
import { Link } from "react-router-dom";

const events = [
  { id: 1, title: "Festival de la Luna", date: "2025-12-10" },
  { id: 2, title: "Mercado Nocturno", date: "2026-01-05" },
];

export default function Eventos() {
  return (
    <section>
      <h2>Eventos</h2>
      <p>Todos los eventos:</p>
      <ul>
        {events.map(e => (
          <li key={e.id}>
            <strong>{e.title}</strong> — <small>{e.date}</small>
          </li>
        ))}
      </ul>

      <p>
        <Link to="/eventos/proximos">Ver eventos próximos</Link>
      </p>
    </section>
  );
}
