import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';

export async function GET() {
  try {
    // Intentaremos consultar los catálogos y clientes para verificar la conexión
    const clientes = await db.clientes.count();
    const productos = await db.catalogo_productos.count();
    const servicios = await db.catalogo_servicios.count();
    
    return NextResponse.json({
      success: true,
      message: "¡Conexión exitosa a la base de datos AWS! 💅",
      data: {
        total_clientes: clientes,
        total_productos: productos,
        total_servicios: servicios
      }
    });
  } catch (error: any) {
    console.error("Database connection error:", error);
    return NextResponse.json({
      success: false,
      message: "Error de conexión a la base de datos AWS.",
      error: error?.message || "Unknown error"
    }, { status: 500 });
  }
}
