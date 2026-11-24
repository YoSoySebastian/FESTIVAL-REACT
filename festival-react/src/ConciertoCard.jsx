/* 
  ConciertoCard: recibe los datos del concierto por props y muestra una tarjeta con un botón de prueba.
*/

export default function ConciertoCard({ artista, genero, horario, onProbar }) {
  return (
    <article className="tarjeta">
      <h2>{artista}</h2>
      <p><strong>Género:</strong> {genero}</p>
      <p><strong>Horario:</strong> {horario}</p>
      <button onClick={onProbar}>Probar evento</button>
    </article>
  );
}