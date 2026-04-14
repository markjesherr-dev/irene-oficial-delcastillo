"use server"

import { db } from "@/lib/db"

// Fetch all products
export async function getProducts() {
  const products = await db.catalogo_productos.findMany({
    orderBy: { id_producto: 'asc' }
  });
  
  return products.map(p => ({
    id: p.id_producto.toString(),
    nombre: p.nombre,
    precioRegular: Number(p.precio_regular),
    precioOferta: p.precio_oferta ? Number(p.precio_oferta) : null,
    descripcion: p.descripcion || ""
  }));
}

// Create a new product
export async function createProduct(data: { nombre: string, precioRegular: number, precioOferta: number | null, descripcion: string }) {
  await db.catalogo_productos.create({
    data: {
      nombre: data.nombre,
      precio_regular: data.precioRegular,
      precio_oferta: data.precioOferta,
      descripcion: data.descripcion
    }
  });
}

// Update an existing product
export async function updateProduct(id: string, data: { nombre: string, precioRegular: number, precioOferta: number | null, descripcion: string }) {
  const numericId = parseInt(id.replace(/\D/g, '')) || Number(id);
  
  await db.catalogo_productos.update({
    where: { id_producto: numericId },
    data: {
      nombre: data.nombre,
      precio_regular: data.precioRegular,
      precio_oferta: data.precioOferta,
      descripcion: data.descripcion
    }
  });
}

// Delete a product
export async function deleteProduct(id: string) {
  const numericId = parseInt(id.replace(/\D/g, '')) || Number(id);
  
  await db.catalogo_productos.delete({
    where: { id_producto: numericId }
  });
}
