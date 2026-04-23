import { defineConfig } from "prisma/config"

export default defineConfig({
  schema: "./schema.prisma",
  // Migrate / introspection 등에서 사용할 DB 연결 문자열
  datasource: {
    url: process.env.DATABASE_URL,
  },
})

