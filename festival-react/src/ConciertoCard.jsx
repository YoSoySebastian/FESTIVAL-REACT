import { hora, duracion } from "./utils/agenda";

export default function ConciertoCard({ concierto, enAgenda, onAgregar, onQuitar }) {
  return (
    <article
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "1rem",
        marginBottom: "0.75rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <h3 style={{ margin: "0 0 0.25rem 0" }}>
          #{concierto.id} · {concierto.artista}
        </h3>
        <p style={{ margin: 0, fontSize: "0.9rem" }}>
          Género: <strong>{concierto.genero}</strong> · Escenario: {concierto.escenario}
        </p>
        <p style={{ margin: "0.25rem 0 0 0", fontSize: "0.9rem" }}>
          Horario: {hora(concierto.inicio)} - {hora(concierto.fin)} ({duracion(concierto)} min)
        </p>
      </div>

      <div>
        {enAgenda ? (
          <button onClick={() => onQuitar(concierto.id)}>Quitar de agenda</button>
        ) : (
          <button onClick={() => onAgregar(concierto)}>Añadir a agenda</button>
        )}
      </div>
    </article>
  );
}