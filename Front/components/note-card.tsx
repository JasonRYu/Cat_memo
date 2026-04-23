"use client"

import { Pin, PinOff, Pencil, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Note } from "@/app/page"

interface NoteCardProps {
  note: Note
  onEdit: () => void
  onDelete: () => void
  onTogglePin: () => void
}

const colorClasses = {
  peach: "bg-[oklch(0.95_0.08_45)] border-[oklch(0.85_0.12_45)]",
  pink: "bg-[oklch(0.95_0.06_350)] border-[oklch(0.85_0.1_350)]",
  mint: "bg-[oklch(0.95_0.05_170)] border-[oklch(0.85_0.08_170)]",
  lavender: "bg-[oklch(0.95_0.05_280)] border-[oklch(0.85_0.08_280)]",
  cream: "bg-[oklch(0.97_0.03_90)] border-[oklch(0.9_0.05_90)]",
}

export function NoteCard({ note, onEdit, onDelete, onTogglePin }: NoteCardProps) {
  return (
    <Card
      className={`group relative overflow-hidden border-2 transition-all hover:shadow-lg hover:-translate-y-1 ${colorClasses[note.color]}`}
    >
      <div className="absolute right-2 top-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 bg-card/80 backdrop-blur-sm hover:bg-card"
          onClick={onTogglePin}
        >
          {note.isPinned ? (
            <PinOff className="h-4 w-4 text-muted-foreground" />
          ) : (
            <Pin className="h-4 w-4 text-muted-foreground" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 bg-card/80 backdrop-blur-sm hover:bg-card"
          onClick={onEdit}
        >
          <Pencil className="h-4 w-4 text-muted-foreground" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 bg-card/80 backdrop-blur-sm hover:bg-destructive/10"
          onClick={onDelete}
        >
          <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
      </div>

      {note.isPinned && (
        <div className="absolute left-2 top-2">
          <Pin className="h-4 w-4 text-primary" />
        </div>
      )}

      <CardHeader className="pb-2 pt-6">
        <CardTitle className="line-clamp-1 text-base font-semibold text-foreground">
          {note.title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="line-clamp-4 whitespace-pre-wrap text-sm text-muted-foreground">
          {note.content}
        </p>
        <p className="mt-4 text-xs text-muted-foreground/70">
          {new Date(note.createdAt).toLocaleDateString("ko-KR", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </p>
      </CardContent>

      <div className="absolute bottom-0 right-0 opacity-10">
        <svg
          width="60"
          height="60"
          viewBox="0 0 100 100"
          fill="currentColor"
          className="text-foreground"
        >
          <ellipse cx="50" cy="60" rx="40" ry="30" />
          <circle cx="30" cy="35" r="20" />
          <circle cx="70" cy="35" r="20" />
          <polygon points="20,20 30,5 40,20" />
          <polygon points="60,20 70,5 80,20" />
        </svg>
      </div>
    </Card>
  )
}
