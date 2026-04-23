import { NextResponse } from "next/server"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/auth-server"

const UpdateSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  content: z.string().max(5000).optional(),
  color: z.enum(["peach", "pink", "mint", "lavender", "cream"]).optional(),
  isPinned: z.boolean().optional(),
})

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const session = await getSessionUser()
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })

  const json = await req.json().catch(() => null)
  const parsed = UpdateSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid body" }, { status: 400 })
  }

  const updated = await prisma.note.updateMany({
    where: { id: params.id, userId: session.userId },
    data: parsed.data,
  })

  if (updated.count === 0) {
    return NextResponse.json({ message: "Not found" }, { status: 404 })
  }

  const note = await prisma.note.findFirst({
    where: { id: params.id, userId: session.userId },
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

  return NextResponse.json({ note }, { status: 200 })
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const session = await getSessionUser()
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })

  const deleted = await prisma.note.deleteMany({
    where: { id: params.id, userId: session.userId },
  })

  if (deleted.count === 0) {
    return NextResponse.json({ message: "Not found" }, { status: 404 })
  }

  return NextResponse.json({ ok: true }, { status: 200 })
}

