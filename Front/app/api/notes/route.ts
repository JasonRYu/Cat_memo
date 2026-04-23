import { NextResponse } from "next/server"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/auth-server"

const CreateSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().max(5000).optional().default(""),
  color: z.enum(["peach", "pink", "mint", "lavender", "cream"]),
  isPinned: z.boolean().optional().default(false),
})

export async function GET() {
  const session = await getSessionUser()
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })

  const notes = await prisma.note.findMany({
    where: { userId: session.userId },
    orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    select: {
      id: true,
      title: true,
      content: true,
      color: true,
      isPinned: true,
      createdAt: true,
      updatedAt: true,
    },
  })

  return NextResponse.json({ notes }, { status: 200 })
}

export async function POST(req: Request) {
  const session = await getSessionUser()
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })

  const json = await req.json().catch(() => null)
  const parsed = CreateSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid body" }, { status: 400 })
  }

  const note = await prisma.note.create({
    data: {
      userId: session.userId,
      ...parsed.data,
    },
    select: {
      id: true,
      title: true,
      content: true,
      color: true,
      isPinned: true,
      createdAt: true,
      updatedAt: true,
    },
  })

  return NextResponse.json({ note }, { status: 201 })
}

