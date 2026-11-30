import { useState } from "react";
import { conciertos } from "./data/conciertos";
import {
  hora,
  motivoRechazo,
  minutosTotales,
  registrarResumenAgenda,
} from "./utils/agenda";
import Cabecera from "./Cabecera";
import ConciertoCard from "./ConciertoCard";
import "./App.css";

export default function App() {
  const [busqueda, setBusqueda] = useState("");
  const [genero, setGenero] = useState("todos");
  const [agenda, setAgenda] = useState([]);
  const [mensaje, setMensaje] = useState("");

  const filtrados = conciertos.filter((c) => {
    const coincideArtista = c.artista
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase());
    const coincideGenero = genero === "todos" || c.genero === genero;
    return coincideArtista && coincideGenero;
  });

  const conciertosOrdenados = [...filtrados].sort((a, b) => a.inicio - b.inicio);

  const totalMostrados = conciertosOrdenados.length;
  const totalMinutos = minutosTotales(agenda);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMensaje(`Búsqueda aplicada: "${busqueda || "todos"}" en genero "${genero}".`);
  };

  const handleAgregar = (concierto) => {
    const error = motivoRechazo(agenda, concierto);

    if (error !== null) {
      setMensaje(`Rechazado: ${error}`);
      return;
    }

    const nuevaAgenda = [...agenda, concierto];
    setAgenda(nuevaAgenda);
    setMensaje(`Añadido "${concierto.artista}" a tu agenda.`);
    registrarResumenAgenda(nuevaAgenda);
  };

  const handleQuitar = (id) => {
    const nuevaAgenda = agenda.filter((c) => c.id !== id);
    setAgenda(nuevaAgenda);
    setMensaje(`Concierto #${id} eliminado de tu agenda.`);
    registrarResumenAgenda(nuevaAgenda);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "1.5rem" }}>
      <Cabecera
        totalDisponibles={totalMostrados}
        totalAgenda={agenda.length}
        totalMinutos={totalMinutos}
      />

      {}
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem", flexWrap: "wrap" }}
      >
        <input
          type="text"
          placeholder="Buscar por artista (ej. BRUMA)..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select value={genero} onChange={(e) => setGenero(e.target.value)}>
          <option value="todos">Todos los generos</option>
          <option value="indie">Indie</option>
          <option value="rock">Rock</option>
          <option value="electronica">Electronica</option>
          <option value="pop">Pop</option>
        </select>

        <button type="submit">Aplicar filtro</button>
      </form>

      {mensaje && (
        <p style={{ padding: "0.75rem", background: "#f0f4ff", borderRadius: "6px" }}>
          {mensaje}
        </p>
      )}

      <section>
        <h2>Cartel ({totalMostrados})</h2>
        {conciertosOrdenados.length === 0 ? (
          <p>No hay conciertos que coincidan con los filtros.</p>
        ) : (
          conciertosOrdenados.map((concierto) => (
            <ConciertoCard
              key={concierto.id}
              concierto={concierto}
              enAgenda={agenda.some((item) => item.id === concierto.id)}
              onAgregar={handleAgregar}
              onQuitar={handleQuitar}
            />
          ))
        )}
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Mi Agenda ({agenda.length} · {totalMinutos} min)</h2>
        {agenda.length === 0 ? (
          <p>Aun no has añadido conciertos.</p>
        ) : (
          <ul>
            {[...agenda]
              .sort((a, b) => a.inicio - b.inicio)
              .map((c) => (
                <li key={c.id} style={{ marginBottom: "0.5rem" }}>
                  <strong>{c.artista}</strong> ({hora(c.inicio)} - {hora(c.fin)}){" "}
                  <button onClick={() => handleQuitar(c.id)}>Quitar</button>
                </li>
              ))}
          </ul>
        )}
      </section>
    </div>
  );
}