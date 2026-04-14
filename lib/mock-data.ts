// Mock data for the spa admin dashboard

export interface Service {
  id: string
  nombre: string
  precioRegular: number
  precioOferta: number | null
  duracion: number
  descripcion: string
}

export interface Product {
  id: string
  nombre: string
  precioRegular: number
  precioOferta: number | null
  descripcion: string
}

export interface Appointment {
  id: string
  clienteNombre: string
  clienteTelefono: string
  servicio: string
  fecha: string
  hora: string
  estado: "ESPERANDO_PAGO" | "CONFIRMADA" | "COMPLETADA" | "CANCELADA"
}

export interface Activity {
  id: string
  tipo: "cita" | "cliente" | "pago"
  descripcion: string
  fecha: string
  hora: string
}

export interface BotConfig {
  politicaReserva: string
  datosNegocio: string
  promptBienvenida: string
}

export const mockServices: Service[] = [
  {
    id: "SRV001",
    nombre: "Limpieza Facial Profunda",
    precioRegular: 850,
    precioOferta: 680,
    duracion: 60,
    descripcion: "Limpieza facial completa con extracción, vapor y mascarilla hidratante."
  },
  {
    id: "SRV002",
    nombre: "Masaje Relajante de Cuerpo Completo",
    precioRegular: 1200,
    precioOferta: null,
    duracion: 90,
    descripcion: "Masaje sueco con aceites esenciales para aliviar tensión muscular."
  },
  {
    id: "SRV003",
    nombre: "Manicure Spa Premium",
    precioRegular: 450,
    precioOferta: 360,
    duracion: 45,
    descripcion: "Manicure completo con exfoliación, hidratación y esmaltado semipermanente."
  },
  {
    id: "SRV004",
    nombre: "Pedicure Spa Deluxe",
    precioRegular: 550,
    precioOferta: null,
    duracion: 60,
    descripcion: "Pedicure con baño de parafina, exfoliación y esmaltado."
  },
  {
    id: "SRV005",
    nombre: "Tratamiento Anti-edad",
    precioRegular: 1800,
    precioOferta: 1440,
    duracion: 75,
    descripcion: "Tratamiento facial con ácido hialurónico y vitamina C."
  },
  {
    id: "SRV006",
    nombre: "Depilación Láser Zona Bikini",
    precioRegular: 950,
    precioOferta: null,
    duracion: 30,
    descripcion: "Depilación láser de alta precisión para zona bikini."
  },
  {
    id: "SRV007",
    nombre: "Microblading de Cejas",
    precioRegular: 3500,
    precioOferta: 2800,
    duracion: 120,
    descripcion: "Técnica de maquillaje semipermanente para cejas naturales."
  },
]

export const mockProducts: Product[] = [
  {
    id: "PRD001",
    nombre: "Sérum Vitamina C 30ml",
    precioRegular: 890,
    precioOferta: 712,
    descripcion: "Sérum antioxidante con vitamina C pura al 15% para luminosidad."
  },
  {
    id: "PRD002",
    nombre: "Crema Hidratante Nocturna",
    precioRegular: 650,
    precioOferta: null,
    descripcion: "Crema reparadora con retinol y péptidos para la noche."
  },
  {
    id: "PRD003",
    nombre: "Protector Solar SPF 50",
    precioRegular: 420,
    precioOferta: 336,
    descripcion: "Protección solar de amplio espectro, textura ligera."
  },
  {
    id: "PRD004",
    nombre: "Aceite de Argán 100% Puro",
    precioRegular: 580,
    precioOferta: null,
    descripcion: "Aceite natural para cabello y piel, hidratación intensa."
  },
  {
    id: "PRD005",
    nombre: "Kit de Cuidado Facial Básico",
    precioRegular: 1500,
    precioOferta: 1200,
    descripcion: "Incluye limpiador, tónico, sérum y crema hidratante."
  },
]

export const mockAppointments: Appointment[] = [
  {
    id: "CIT001",
    clienteNombre: "María García López",
    clienteTelefono: "+52 55 1234 5678",
    servicio: "Limpieza Facial Profunda",
    fecha: "2026-04-07",
    hora: "10:00",
    estado: "ESPERANDO_PAGO"
  },
  {
    id: "CIT002",
    clienteNombre: "Ana Martínez Ruiz",
    clienteTelefono: "+52 55 8765 4321",
    servicio: "Masaje Relajante de Cuerpo Completo",
    fecha: "2026-04-07",
    hora: "12:00",
    estado: "ESPERANDO_PAGO"
  },
  {
    id: "CIT003",
    clienteNombre: "Laura Hernández Soto",
    clienteTelefono: "+52 55 2468 1357",
    servicio: "Microblading de Cejas",
    fecha: "2026-04-07",
    hora: "15:00",
    estado: "ESPERANDO_PAGO"
  },
  {
    id: "CIT004",
    clienteNombre: "Sofía Rodríguez Vega",
    clienteTelefono: "+52 55 9876 5432",
    servicio: "Manicure Spa Premium",
    fecha: "2026-04-08",
    hora: "09:30",
    estado: "ESPERANDO_PAGO"
  },
  {
    id: "CIT005",
    clienteNombre: "Carmen Flores Díaz",
    clienteTelefono: "+52 55 1357 2468",
    servicio: "Tratamiento Anti-edad",
    fecha: "2026-04-08",
    hora: "11:00",
    estado: "ESPERANDO_PAGO"
  },
]

export const mockConfirmedAppointments: Appointment[] = [
  {
    id: "CIT100",
    clienteNombre: "Patricia Núñez Hernández",
    clienteTelefono: "+52 55 4567 8901",
    servicio: "Masaje Relajante de Cuerpo Completo",
    fecha: "2026-04-06",
    hora: "10:00",
    estado: "CONFIRMADA"
  },
  {
    id: "CIT101",
    clienteNombre: "Elena Vargas Moreno",
    clienteTelefono: "+52 55 7890 1234",
    servicio: "Pedicure Spa Deluxe",
    fecha: "2026-04-06",
    hora: "11:30",
    estado: "COMPLETADA"
  },
  {
    id: "CIT102",
    clienteNombre: "Rosa Mendoza Castro",
    clienteTelefono: "+52 55 3456 7890",
    servicio: "Limpieza Facial Profunda",
    fecha: "2026-04-05",
    hora: "14:00",
    estado: "COMPLETADA"
  },
  {
    id: "CIT103",
    clienteNombre: "Daniela Torres Ruiz",
    clienteTelefono: "+52 55 6789 0123",
    servicio: "Tratamiento Anti-edad",
    fecha: "2026-04-05",
    hora: "16:30",
    estado: "COMPLETADA"
  },
  {
    id: "CIT104",
    clienteNombre: "Gabriela Sánchez López",
    clienteTelefono: "+52 55 2345 6789",
    servicio: "Microblading de Cejas",
    fecha: "2026-04-04",
    hora: "09:00",
    estado: "COMPLETADA"
  },
  {
    id: "CIT105",
    clienteNombre: "Lucía Ramírez Vega",
    clienteTelefono: "+52 55 8901 2345",
    servicio: "Manicure Spa Premium",
    fecha: "2026-04-04",
    hora: "12:00",
    estado: "COMPLETADA"
  },
  {
    id: "CIT106",
    clienteNombre: "Fernanda Díaz Ortega",
    clienteTelefono: "+52 55 5678 9012",
    servicio: "Depilación Láser Zona Bikini",
    fecha: "2026-04-03",
    hora: "15:00",
    estado: "COMPLETADA"
  },
  {
    id: "CIT107",
    clienteNombre: "Valeria Jiménez Cruz",
    clienteTelefono: "+52 55 0123 4567",
    servicio: "Masaje Relajante de Cuerpo Completo",
    fecha: "2026-04-03",
    hora: "17:30",
    estado: "COMPLETADA"
  },
]

export const mockActivities: Activity[] = [
  {
    id: "ACT001",
    tipo: "cita",
    descripcion: "Nueva cita agendada: María García - Limpieza Facial",
    fecha: "2026-04-06",
    hora: "14:32"
  },
  {
    id: "ACT002",
    tipo: "pago",
    descripcion: "Pago confirmado: Patricia Núñez - $1,200 MXN",
    fecha: "2026-04-06",
    hora: "13:15"
  },
  {
    id: "ACT003",
    tipo: "cliente",
    descripcion: "Nuevo cliente registrado: Ana Martínez Ruiz",
    fecha: "2026-04-06",
    hora: "12:45"
  },
  {
    id: "ACT004",
    tipo: "cita",
    descripcion: "Cita completada: Elena Vargas - Pedicure Spa",
    fecha: "2026-04-06",
    hora: "11:30"
  },
  {
    id: "ACT005",
    tipo: "pago",
    descripcion: "Pago confirmado: Rosa Mendoza - $850 MXN",
    fecha: "2026-04-06",
    hora: "10:20"
  },
]

export const mockBotConfig: BotConfig = {
  politicaReserva: `Para confirmar tu cita, es necesario realizar un anticipo del 30% del costo total del servicio. 

El anticipo puede realizarse mediante:
- Transferencia bancaria
- Depósito en OXXO
- Pago con tarjeta (link de pago)

Cancelaciones: Se permite cancelar hasta 24 horas antes de la cita con reembolso completo del anticipo. Cancelaciones tardías no son reembolsables.

Reagendamiento: Puedes reagendar tu cita hasta 12 horas antes sin costo adicional.`,
  
  datosNegocio: `Sthetik del Castillo - Spa & Beauty Center

Dirección: Av. Reforma 234, Col. Centro, CDMX
Teléfono: +52 55 1234 5678
WhatsApp: +52 55 8765 4321
Email: contacto@sthetikdelcastillo.com

Horario de Atención:
- Lunes a Viernes: 9:00 AM - 8:00 PM
- Sábados: 9:00 AM - 6:00 PM
- Domingos: 10:00 AM - 4:00 PM

Estacionamiento gratuito disponible para clientes.`,
  
  promptBienvenida: `¡Hola! Soy Valeria, tu asistente virtual de Sthetik del Castillo. 

Estoy aquí para ayudarte con:
- Agendar citas para nuestros servicios de belleza y bienestar
- Información sobre precios y promociones
- Consultas sobre disponibilidad
- Información de nuestros productos

¿En qué puedo ayudarte hoy?`
}
