export function hora(minutos) {
  const h = Math.floor(minutos / 60) % 24;
  const m = minutos % 60;

  const hh = h < 10 ? `0${h}` : `${h}`;
  const mm = m < 10 ? `0${m}` : `${m}`;

  return `${hh}:${mm}`;
}

export function duracion(concierto) {
  return concierto.fin - concierto.inicio;
}

export function solapan(c1, c2) {
  return c1.inicio < c2.fin && c2.inicio < c1.fin;
}

export function motivoRechazo(agenda, concierto) {
  for (let i = 0; i < agenda.length; i++) {
    const existente = agenda[i];

    if (existente.id === concierto.id) {
      return `El concierto "${concierto.artista}" ya esta en tu agenda (ID repetido).`;
    }

    if (solapan(existente, concierto)) {
      return `Solapa con "${existente.artista}" (${hora(existente.inicio)} - ${hora(existente.fin)}).`;
    }
  }

  return null;
}

export function minutosTotales(agenda) {
  let total = 0;

  for (const concierto of agenda) {
    total += duracion(concierto);
  }

  return total;
}

export function registrarResumenAgenda(agenda) {
  const total = minutosTotales(agenda);
  console.log(`[Agenda] ${agenda.length} conciertos seleccionados · Total: ${total} min.`);
}