require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');

async function test() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });
  try {
    const servicios = await prisma.catalogo_servicios.findMany();
    console.log("Servicios:", servicios.length);
    const productos = await prisma.catalogo_productos.findMany();
    console.log("Productos:", productos.length);
    const podologos = await prisma.podologos.findMany();
    console.log("Podologos:", podologos.length);
    const horarios = await prisma.horarios_podologos.findMany();
    console.log("Horarios:", horarios.length);
    const clientes = await prisma.clientes.findMany();
    console.log("Clientes:", clientes.length);
    const citas = await prisma.cita_agenda.findMany({ include: { clientes: true, catalogo_servicios: true, podologos: true } });
    console.log("Citas:", citas.length);
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await prisma.$disconnect();
  }
}
test();
