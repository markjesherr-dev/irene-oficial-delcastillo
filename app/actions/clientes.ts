"use server"

import { db } from "@/lib/db"

export async function getClientes() {
  const clientes = await db.clientes.findMany({
    orderBy: { fecha_registro: 'desc' }
  });

  const formatPE = (date: Date | null | undefined) => {
    if (!date) return "";
    const formatter = new Intl.DateTimeFormat('es-PE', {
      timeZone: 'UTC',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    return formatter.format(date);
  };

  return clientes.map(c => ({
    telefono: c.telefono,
    nombreCompleto: c.nombre_completo || "Sin nombre",
    fechaRegistro: formatPE(c.fecha_registro),
    estadoChat: c.estado_chat || "bot"
  }));
}

export async function updateClienteEstadoChat(telefono: string, estadoChat: string) {
  await db.clientes.update({
    where: { telefono },
    data: { estado_chat: estadoChat }
  });
}

export async function updateCliente(telefono: string, data: { nombreCompleto: string }) {
  await db.clientes.update({
    where: { telefono },
    data: { nombre_completo: data.nombreCompleto }
  });
}

export async function deleteCliente(telefono: string) {
  await db.clientes.delete({
    where: { telefono }
  });
}
