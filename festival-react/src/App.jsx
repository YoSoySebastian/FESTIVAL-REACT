import { useState } from 'react';
import { conciertos } from './data/conciertos';
import { filtrar, agregar, quitar, hora, minutosTotales } from './utils/agenda';
import './App.css';

function Cartel({ items, onAgregar }) {
  return (
    <section className="panel">
      <h2>Cartel ({items.length})</h2>
      {items.length === 0 ? (
        <p className="vacio">No hay conciertos con ese filtro</p>
      ) : (
        <ul className="lista">
          {items.map(c => (
            <li key={c.id} className="item">
              <div className="info">
                <strong>{c.artista}</strong>
                <span className="meta">{hora(c.inicio)} · {c.genero}</span>
              </div>
              <button type="button" onClick={() => onAgregar(c)}>
                Añadir
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function App() {
  const [texto, setTexto] = useState('');
  const [genero, setGenero] = useState('todos');
  const [consulta, setConsulta] = useState({ texto: '', genero: 'todos' });
  const [agenda, setAgenda] = useState([]);
  const [mensaje, setMensaje] = useState('');

  const generos = [...new Set(conciertos.map(c => c.genero))];
  const cartel = filtrar(conciertos, consulta.texto, consulta.genero);

  function seleccionar(concierto) {
    const resultado = agregar(agenda, concierto);
    setAgenda(resultado.agenda);
    setMensaje(resultado.mensaje);
  }

  return (
    <main className="contenedor">
      <h1>Festival React</h1>

      <form
        className="filtros"
        onSubmit={e => {
          e.preventDefault();
          setConsulta({ texto, genero });
        }}
      >
        <label>
          Artista
          <input
            value={texto}
            onChange={e => setTexto(e.target.value)}
            placeholder="Buscar artista..."
          />
        </label>

        <label>
          Género
          <select value={genero} onChange={e => setGenero(e.target.value)}>
            <option value="todos">Todos</option>
            {generos.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </label>

        <button type="submit">Consultar</button>
      </form>

      <Cartel items={cartel} onAgregar={seleccionar} />

      <section className="panel">
        <h2>Mi agenda · {minutosTotales(agenda)} min</h2>
        {mensaje && <p className="mensaje">{mensaje}</p>}
        {agenda.length === 0 ? (
          <p className="vacio">Todavía no has añadido ningún concierto</p>
        ) : (
          <ul className="lista">
            {agenda.map(c => (
              <li key={c.id} className="item">
                <div className="info">
                  <strong>{c.artista}</strong>
                  <span className="meta">{hora(c.inicio)} · {c.genero}</span>
                </div>
                <button
                  type="button"
                  className="quitar"
                  onClick={() => setAgenda(actual => quitar(actual, c.id))}
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}