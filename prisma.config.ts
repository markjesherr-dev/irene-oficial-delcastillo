import { defineConfig } from "prisma/config";

export default defineConfig({
  earlyAccess: true,
  schema: "prisma/schema.prisma",
  migrate: {
    async url() {
      return "postgresql://admin_bot:PasswordSeguro123!@34.202.52.221:5432/bot_database";
    },
  },
});
