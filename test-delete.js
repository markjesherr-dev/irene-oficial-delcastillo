require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');

async function test() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });
  try {
    const res = await prisma.catalogo_servicios.delete({
      where: { id_servicio: 9999 }
    });
  } catch (err) {
    console.error("Delete test error:", err.message);
  } finally {
    await prisma.$disconnect();
  }
}
test();
