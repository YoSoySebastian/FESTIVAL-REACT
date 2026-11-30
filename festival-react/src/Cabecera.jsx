export default function Cabecera({ totalDisponibles, totalAgenda, totalMinutos }) {
  return (
    <header style={{ marginBottom: "1.5rem", borderBottom: "1px solid #ccc", paddingBottom: "1rem" }}>
      <h1>Festival React · Cartel y Agenda</h1> 
      <p>
        Conciertos mostrados: <strong>{totalDisponibles}</strong> | En tu agenda:{" "}
        <strong>{totalAgenda}</strong> ({totalMinutos} min)
      </p>
    </header>
  );
}