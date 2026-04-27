"use server"

export async function notificarN8nConfirmacion(id_cita: number) {
  const n8nWebhookUrl = 'https://n8n-03.markjesherr.com/webhook/c23a0fc9-1b3d-4536-a45b-1c691a2b95d3';

  try {
    // EL CAMBIO CLAVE: Agregamos "await" para que Next.js no mate el proceso
    await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id_cita: id_cita
      })
    });

    console.log("Ping enviado a n8n con éxito para la cita:", id_cita);
    return { success: true };

  } catch (error) {
    console.error("Error al notificar a n8n:", error);
    return { success: false };
  }
}