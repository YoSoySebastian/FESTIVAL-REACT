import Cabecera from './Cabecera';
import ConciertoCard from './ConciertoCard';
import './App.css';

export default function App() {
  // Objeto JavaScript con los datos ficticios del concierto
  const concierto = {
    artista: 'Artista',
    genero: 'Genero',
    horario: 'Horario',
  };

  const manejarPrueba = () => {
    console.log(`Clic registrado en el concierto de ${concierto.artista}`);
    alert(`Has pulsado en el concierto de ${concierto.artista}`);
  };

  return (
    <div className="contenedor">
      <Cabecera />
      <main>
        <ConciertoCard
          artista={concierto.artista}
          genero={concierto.genero}
          horario={concierto.horario}
          onProbar={manejarPrueba}
        />
      </main>
    </div>
  );
}