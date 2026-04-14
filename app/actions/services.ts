"use server"

import { db } from "@/lib/db"

// Fetch all services
export async function getServices() {
  const services = await db.catalogo_servicios.findMany({
    orderBy: { id_servicio: 'asc' }
  });
  
  return services.map(s => ({
    id: s.id_servicio.toString(),
    nombre: s.nombre,
    precioRegular: Number(s.precio_regular),
    precioOferta: s.precio_oferta ? Number(s.precio_oferta) : null,
    duracion: s.duracion_minutos,
    descripcion: s.descripcion || ""
  }));
}

// Create a new service
export async function createService(data: { nombre: string, precioRegular: number, precioOferta: number | null, duracion: number, descripcion: string }) {
  await db.catalogo_servicios.create({
    data: {
      nombre: data.nombre,
      precio_regular: data.precioRegular,
      precio_oferta: data.precioOferta,
      duracion_minutos: data.duracion,
      descripcion: data.descripcion
    }
  });
}

// Update an existing service
export async function updateService(id: string, data: { nombre: string, precioRegular: number, precioOferta: number | null, duracion: number, descripcion: string }) {
  const numericId = parseInt(id.replace(/\D/g, '')) || Number(id);
  
  await db.catalogo_servicios.update({
    where: { id_servicio: numericId },
    data: {
      nombre: data.nombre,
      precio_regular: data.precioRegular,
      precio_oferta: data.precioOferta,
      duracion_minutos: data.duracion,
      descripcion: data.descripcion
    }
  });
}

// Delete a service
export async function deleteService(id: string) {
  const numericId = parseInt(id.replace(/\D/g, '')) || Number(id);
  
  await db.catalogo_servicios.delete({
    where: { id_servicio: numericId }
  });
}
