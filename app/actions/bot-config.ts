"use server"

import { db } from "@/lib/db"

export interface BotConfig {
  welcome_prompt: string
  business_info: string
  reservation_policy: string
}

export async function getBotConfig(): Promise<BotConfig> {
  const configs = await db.configuracion_bot.findMany();
  
  const configMap: Record<string, string> = {};
  configs.forEach(c => {
    configMap[c.clave_regla] = c.texto_valor;
  });

  return {
    welcome_prompt: configMap['welcome_prompt'] || "",
    business_info: configMap['business_info'] || "",
    reservation_policy: configMap['reservation_policy'] || ""
  };
}

export async function updateBotConfig(data: BotConfig) {
  const entries = Object.entries(data);
  
  for (const [key, value] of entries) {
    await db.configuracion_bot.upsert({
      where: { clave_regla: key },
      update: { texto_valor: value },
      create: { clave_regla: key, texto_valor: value }
    });
  }
}
