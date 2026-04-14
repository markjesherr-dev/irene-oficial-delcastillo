"use server"

import { db } from "@/lib/db"

export async function getDashboardStats() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [totalClientes, citasHoy, pagosPendientes] = await Promise.all([
    db.clientes.count(),
    db.cita_agenda.count({
      where: {
        fecha_hora_inicio: {
          gte: today,
          lt: tomorrow
        }
      }
    }),
    db.cita_agenda.count({
      where: {
        estado_cita: 'ESPERANDO_PAGO'
      }
    })
  ]);

  return {
    totalClientes,
    citasHoy,
    pagosPendientes
  };
}

export async function getRecentActivity() {
  const [logs, appointments, clients] = await Promise.all([
    db.log_interacciones.findMany({
      take: 5,
      orderBy: { fecha: 'desc' },
      include: { clientes: true }
    }),
    db.cita_agenda.findMany({
      take: 5,
      orderBy: { fecha_creacion: 'desc' },
      include: { clientes: true, catalogo_servicios: true }
    }),
    db.clientes.findMany({
      take: 5,
      orderBy: { fecha_registro: 'desc' }
    })
  ]);

  const formatPE = (date: Date | null | undefined) => {
    if (!date) return { fecha: "", hora: "" };
    const formatterDate = new Intl.DateTimeFormat('es-PE', {
      timeZone: 'UTC',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    const formatterTime = new Intl.DateTimeFormat('es-PE', {
      timeZone: 'UTC',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    return { fecha: formatterDate.format(date), hora: formatterTime.format(date) };
  };

  const activities = [
    ...logs.map(l => {
      const time = formatPE(l.fecha);
      return {
        id: `log-${l.id_log}`,
        tipo: "conversacion" as const,
        descripcion: `Interacción con ${l.clientes?.nombre_completo || l.telefono}: ${l.resumen_ia?.substring(0, 50)}...`,
        fecha: time.fecha,
        hora: time.hora
      };
    }),
    ...appointments.map(a => {
      const time = formatPE(a.fecha_creacion);
      return {
        id: `cita-${a.id_cita}`,
        tipo: "cita" as const,
        descripcion: `Nueva cita agendada: ${a.clientes?.nombre_completo || a.telefono_cliente} - ${a.catalogo_servicios?.nombre}`,
        fecha: time.fecha,
        hora: time.hora
      };
    }),
    ...clients.map(c => {
      const time = formatPE(c.fecha_registro);
      return {
        id: `cliente-${c.telefono}`,
        tipo: "cliente" as const,
        descripcion: `Nuevo cliente registrado: ${c.nombre_completo}`,
        fecha: time.fecha,
        hora: time.hora
      };
    })
  ];

  // Sort unified activities by date and time (simplistic sort for now)
  return activities
    .sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora))
    .slice(0, 5);
}
