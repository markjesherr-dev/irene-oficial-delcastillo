"use server"

import { db } from "@/lib/db"

export async function getPodologos() {
  const podologos = await db.podologos.findMany({
    orderBy: { id_podologo: 'asc' }
  });

  return podologos.map(p => ({
    id: p.id_podologo.toString(),
    nombre: p.nombre,
    emailCalendar: p.email_calendar,
    activo: p.activo ?? true
  }));
}

export async function createPodologo(data: { nombre: string; emailCalendar: string; activo: boolean }) {
  await db.podologos.create({
    data: {
      nombre: data.nombre,
      email_calendar: data.emailCalendar,
      activo: data.activo
    }
  });
}

export async function updatePodologo(id: string, data: { nombre: string; emailCalendar: string; activo: boolean }) {
  const numericId = parseInt(id);
  await db.podologos.update({
    where: { id_podologo: numericId },
    data: {
      nombre: data.nombre,
      email_calendar: data.emailCalendar,
      activo: data.activo
    }
  });
}

export async function deletePodologo(id: string) {
  const numericId = parseInt(id);
  await db.podologos.delete({
    where: { id_podologo: numericId }
  });
}
