"use server"

import { db } from "@/lib/db"

const DIAS_SEMANA: Record<number, string> = {
  1: "Lunes",
  2: "Martes",
  3: "Miércoles",
  4: "Jueves",
  5: "Viernes",
  6: "Sábado",
  7: "Domingo"
}

function formatTime(date: Date): string {
  const hours = date.getUTCHours().toString().padStart(2, '0');
  const minutes = date.getUTCMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

export async function getHorarios() {
  const horarios = await db.horarios_podologos.findMany({
    include: { podologos: true },
    orderBy: [{ id_podologo: 'asc' }, { dia_semana: 'asc' }, { hora_inicio: 'asc' }]
  });

  return horarios.map(h => ({
    id: h.id_horario.toString(),
    idPodologo: h.id_podologo?.toString() || "",
    podologoNombre: h.podologos?.nombre || "Sin asignar",
    diaSemana: h.dia_semana,
    diaSemanaTexto: DIAS_SEMANA[h.dia_semana] || `Día ${h.dia_semana}`,
    horaInicio: formatTime(h.hora_inicio),
    horaFin: formatTime(h.hora_fin)
  }));
}

export async function createHorario(data: { idPodologo: number; diaSemana: number; horaInicio: string; horaFin: string }) {
  const [hiH, hiM] = data.horaInicio.split(':').map(Number);
  const [hfH, hfM] = data.horaFin.split(':').map(Number);

  const horaInicio = new Date(Date.UTC(1970, 0, 1, hiH, hiM, 0));
  const horaFin = new Date(Date.UTC(1970, 0, 1, hfH, hfM, 0));

  // Validate: hora_inicio must be before hora_fin
  if (horaInicio >= horaFin) {
    throw new Error("La hora de inicio debe ser anterior a la hora de fin");
  }

  // Check for overlapping schedules on the same day for the same podologist
  const existingSchedules = await db.horarios_podologos.findMany({
    where: {
      id_podologo: data.idPodologo,
      dia_semana: data.diaSemana
    }
  });

  for (const existing of existingSchedules) {
    // Two ranges overlap if one starts before the other ends AND ends after the other starts
    if (horaInicio < existing.hora_fin && horaFin > existing.hora_inicio) {
      throw new Error(
        `El horario se superpone con un turno existente (${formatTime(existing.hora_inicio)} - ${formatTime(existing.hora_fin)})`
      );
    }
  }

  await db.horarios_podologos.create({
    data: {
      id_podologo: data.idPodologo,
      dia_semana: data.diaSemana,
      hora_inicio: horaInicio,
      hora_fin: horaFin
    }
  });
}

export async function updateHorario(id: string, data: { idPodologo: number; diaSemana: number; horaInicio: string; horaFin: string }) {
  const numericId = parseInt(id);
  const [hiH, hiM] = data.horaInicio.split(':').map(Number);
  const [hfH, hfM] = data.horaFin.split(':').map(Number);

  const horaInicio = new Date(Date.UTC(1970, 0, 1, hiH, hiM, 0));
  const horaFin = new Date(Date.UTC(1970, 0, 1, hfH, hfM, 0));

  // Validate: hora_inicio must be before hora_fin
  if (horaInicio >= horaFin) {
    throw new Error("La hora de inicio debe ser anterior a la hora de fin");
  }

  // Check for overlapping schedules on the same day (excluding current record)
  const existingSchedules = await db.horarios_podologos.findMany({
    where: {
      id_podologo: data.idPodologo,
      dia_semana: data.diaSemana,
      id_horario: { not: numericId }
    }
  });

  for (const existing of existingSchedules) {
    if (horaInicio < existing.hora_fin && horaFin > existing.hora_inicio) {
      throw new Error(
        `El horario se superpone con un turno existente (${formatTime(existing.hora_inicio)} - ${formatTime(existing.hora_fin)})`
      );
    }
  }

  await db.horarios_podologos.update({
    where: { id_horario: numericId },
    data: {
      id_podologo: data.idPodologo,
      dia_semana: data.diaSemana,
      hora_inicio: horaInicio,
      hora_fin: horaFin
    }
  });
}

export async function deleteHorario(id: string) {
  const numericId = parseInt(id);
  await db.horarios_podologos.delete({
    where: { id_horario: numericId }
  });
}

export async function getPodologosForSelect() {
  const podologos = await db.podologos.findMany({
    where: { activo: true },
    orderBy: { nombre: 'asc' }
  });
  return podologos.map(p => ({
    id: p.id_podologo.toString(),
    nombre: p.nombre
  }));
}
