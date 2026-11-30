// ============================================================================
// RA2 · TAREA 1 - JavaScript, filtros y reglas de agenda
// ============================================================================

// CONTRASTE: var (ámbito función), let (bloque, reasignable), const (bloque, no reasignable)
// null = valor intencional de "nada" | undefined = sin valor asignado

export function registrarAccion(mensaje) {
  var nivel = 'info';           // var a propósito
  console.log(`[${nivel}] ${mensaje}`);
  // sin return → undefined
}

export function hora(minutos) {
  const horas = Math.floor(minutos / 60);
  const mins = minutos % 60;
  return `${String(horas).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export function duracion(concierto) {
  if (!concierto || typeof concierto.inicio !== 'number') return 0;
  return concierto.fin - concierto.inicio;
}

export function solapan(a, b) {
  if (!a || !b) return false;
  return (a.inicio < b.fin && b.inicio < a.fin) ? true : false;  // ternario
}

export function motivoRechazo(agenda, candidato) {
  if (!candidato || candidato.id == null) return 'candidato inválido';

  let motivo = '';
  for (const existente of agenda) {          // for...of (requisito)
    if (existente.id === candidato.id) {
      motivo = `id repetido (${candidato.id})`;
      break;
    }
    if (solapan(existente, candidato)) {
      motivo = `solapa con ${existente.artista} (id ${existente.id})`;
      break;
    }
  }
  return motivo;
}

export function minutosTotales(agenda) {
  let total = 0;
  for (const c of agenda) {                  // for...of
    total += duracion(c);
  }
  return total;
}

export function filtrar(conciertos, texto = '', genero = 'todos') {
  const textoNormalizado = (texto || '').trim().toLowerCase();

  let resultado = conciertos.filter(c => {
    const coincideArtista = !textoNormalizado || c.artista.toLowerCase().includes(textoNormalizado);
    const coincideGenero = genero === 'todos' || c.genero === genero;
    return coincideArtista && coincideGenero;
  });

  // Ordena una COPIA (no muta el original)
  resultado = resultado.slice().sort((a, b) => a.inicio - b.inicio);

  // for clásico con incremento (documentado)
  for (let i = 0; i < resultado.length; i++) {
    // i++ → incremento
  }

  return resultado;
}

export function agregar(agenda, candidato) {
  const motivo = motivoRechazo(agenda, candidato);
  if (motivo) return { agenda, mensaje: motivo };

  const nuevaAgenda = [...agenda, candidato];  // array nuevo (inmutable)
  registrarAccion(`Añadido: ${candidato.artista}`);

  return { agenda: nuevaAgenda, mensaje: `Añadido: ${candidato.artista}` };
}

export function quitar(agenda, id) {
  return agenda.filter(c => c.id !== id);      // array nuevo
}