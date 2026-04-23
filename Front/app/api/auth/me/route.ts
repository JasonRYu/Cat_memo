import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { prisma } from "@/lib/prisma"
import { sessionCookieName, verifySessionToken } from "@/lib/auth"

export async function GET() {
  const token = (await cookies()).get(sessionCookieName())?.value
  if (!token) return NextResponse.json({ user: null }, { status: 200 })

  const session = await verifySessionToken(token).catch(() => null)
  if (!session) return NextResponse.json({ user: null }, { status: 200 })

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, email: true, createdAt: true },
  })

  return NextResponse.json({ user }, { status: 200 })
}

