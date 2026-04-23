"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import type { Note } from "@/app/page"

interface AddNoteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (note: Omit<Note, "id" | "createdAt" | "updatedAt">) => void
  initialNote?: Note
  isEditing?: boolean
}

const colors: Array<{ value: Note["color"]; label: string; class: string }> = [
  { value: "peach", label: "복숭아", class: "bg-[oklch(0.9_0.1_45)]" },
  { value: "pink", label: "핑크", class: "bg-[oklch(0.9_0.1_350)]" },
  { value: "mint", label: "민트", class: "bg-[oklch(0.9_0.08_170)]" },
  { value: "lavender", label: "라벤더", class: "bg-[oklch(0.9_0.08_280)]" },
  { value: "cream", label: "크림", class: "bg-[oklch(0.95_0.05_90)]" },
]

export function AddNoteDialog({
  open,
  onOpenChange,
  onAdd,
  initialNote,
  isEditing,
}: AddNoteDialogProps) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [color, setColor] = useState<Note["color"]>("peach")
  const [isPinned, setIsPinned] = useState(false)

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title)
      setContent(initialNote.content)
      setColor(initialNote.color)
      setIsPinned(initialNote.isPinned)
    } else {
      setTitle("")
      setContent("")
      setColor("peach")
      setIsPinned(false)
    }
  }, [initialNote, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    onAdd({
      title: title.trim(),
      content: content.trim(),
      color,
      isPinned,
    })

    setTitle("")
    setContent("")
    setColor("peach")
    setIsPinned(false)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <span className="text-2xl">🐱</span>
            {isEditing ? "메모 수정" : "새 메모 작성"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-foreground">제목</Label>
            <Input
              id="title"
              placeholder="메모 제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-input border-border"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content" className="text-foreground">내용</Label>
            <Textarea
              id="content"
              placeholder="메모 내용을 입력하세요"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              className="resize-none bg-input border-border"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-foreground">색상</Label>
            <div className="flex gap-2">
              {colors.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  className={`h-8 w-8 rounded-full border-2 transition-all ${c.class} ${
                    color === c.value
                      ? "border-primary ring-2 ring-primary ring-offset-2"
                      : "border-transparent hover:scale-110"
                  }`}
                  onClick={() => setColor(c.value)}
                  title={c.label}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="pinned"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              className="h-4 w-4 rounded border-border accent-primary"
            />
            <Label htmlFor="pinned" className="text-sm text-muted-foreground">
              고정하기 📌
            </Label>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-border"
            >
              취소
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              {isEditing ? "수정하기" : "추가하기"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
