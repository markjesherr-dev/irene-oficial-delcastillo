"use server"

import { db } from "@/lib/db"

export async function getAppointments(status?: string) {
  const appointments = await db.cita_agenda.findMany({
    where: status ? { estado_cita: status } : {},
    include: {
      clientes: true,
      catalogo_servicios: true,
      podologos: true,
    },
    orderBy: { fecha_hora_inicio: 'asc' }
  });

  const formatPE = (date: Date | null | undefined) => {
    if (!date) return { fecha: "", hora: "" };
    const formatterDate = new Intl.DateTimeFormat('es-PE', {
      timeZone: 'UTC',
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const formatterTime = new Intl.DateTimeFormat('es-PE', {
      timeZone: 'UTC',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    
    return { 
      fecha: formatterDate.format(date), 
      hora: formatterTime.format(date) 
    };
  };

  return appointments.map(a => {
    const inicio = formatPE(a.fecha_hora_inicio);
    const fin = formatPE(a.fecha_hora_fin);
    const registro = formatPE(a.fecha_creacion);
    
    return {
      id: a.id_cita.toString(),
      clienteNombre: a.clientes?.nombre_completo || a.nombre_paciente || "Cliente Desconocido",
      clienteTelefono: a.telefono_cliente || "Sin teléfono",
      servicio: a.catalogo_servicios?.nombre || "Servicio no especificado",
      fechaInicio: inicio.fecha,
      horaInicio: inicio.hora,
      fechaFin: fin.fecha,
      horaFin: fin.hora,
      fechaRegistro: registro.fecha,
      horaRegistro: registro.hora,
      estado: a.estado_cita || "ESPERANDO_PAGO",
      precio: a.catalogo_servicios?.precio_regular ? Number(a.catalogo_servicios.precio_regular) : 0,
      podologoNombre: a.podologos?.nombre || "Sin asignar"
    };
  });
}

export async function updateAppointmentStatus(id: string, status: string) {
  const numericId = parseInt(id);
  await db.cita_agenda.update({
    where: { id_cita: numericId },
    data: { estado_cita: status }
  });
}

export async function deleteAppointment(id: string) {
  const numericId = parseInt(id);
  await db.cita_agenda.delete({
    where: { id_cita: numericId }
  });
}
