import { SignJWT, jwtVerify } from "jose"

const SESSION_COOKIE = "cat_memo_session"

function getSecret() {
  const secret = process.env.AUTH_SECRET
  if (!secret) throw new Error("AUTH_SECRET is not set")
  return new TextEncoder().encode(secret)
}

export type SessionPayload = {
  sub: string
  email: string
}

export async function createSessionToken(payload: SessionPayload) {
  return await new SignJWT({ email: payload.email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret())
}

export async function verifySessionToken(token: string) {
  const { payload } = await jwtVerify(token, getSecret())
  const sub = payload.sub
  const email = payload.email
  if (typeof sub !== "string" || typeof email !== "string") return null
  return { userId: sub, email }
}

export function sessionCookieName() {
  return SESSION_COOKIE
}

