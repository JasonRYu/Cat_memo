import { cookies } from "next/headers"
import { sessionCookieName, verifySessionToken } from "@/lib/auth"

export async function getSessionUser() {
  const token = (await cookies()).get(sessionCookieName())?.value
  if (!token) return null
  return await verifySessionToken(token).catch(() => null)
}

