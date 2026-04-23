"use client"

import { useEffect, useMemo, useState } from "react"
import { Header } from "@/components/header"
import { NoteCard } from "@/components/note-card"
import { AddNoteDialog } from "@/components/add-note-dialog"
import { CatMascot } from "@/components/cat-mascot"
import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"

export interface Note {
  id: string
  title: string
  content: string
  color: "peach" | "pink" | "mint" | "lavender" | "cream"
  createdAt: string
  updatedAt: string
  isPinned: boolean
}

type MeResponse = { user: { id: string; email: string } | null }
type NotesResponse = { notes: Note[] }

export default function MemoApp() {
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<MeResponse["user"]>(null)
  const [notes, setNotes] = useState<Note[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    async function boot() {
      setIsLoading(true)
      setError(null)
      try {
        const meRes = await fetch("/api/auth/me", { cache: "no-store" })
        const me = (await meRes.json()) as MeResponse
        if (cancelled) return
        setUser(me.user)
        if (!me.user) {
          setNotes([])
          return
        }
        const notesRes = await fetch("/api/notes", { cache: "no-store" })
        if (!notesRes.ok) {
          setError("메모를 불러오지 못했어요")
          setNotes([])
          return
        }
        const data = (await notesRes.json()) as NotesResponse
        setNotes(data.notes)
      } catch {
        setError("네트워크 오류가 발생했어요")
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }
    boot()
    return () => {
      cancelled = true
    }
  }, [])

  const filteredNotes = useMemo(() => {
    const q = searchQuery.toLowerCase()
    return notes.filter(
      (note) => note.title.toLowerCase().includes(q) || note.content.toLowerCase().includes(q)
    )
  }, [notes, searchQuery])

  const pinnedNotes = filteredNotes.filter((note) => note.isPinned)
  const unpinnedNotes = filteredNotes.filter((note) => !note.isPinned)

  const handleAddNote = async (note: Omit<Note, "id" | "createdAt" | "updatedAt">) => {
    if (!user) return
    setError(null)
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(note),
    })
    if (!res.ok) {
      setError("메모 추가에 실패했어요")
      return
    }
    const data = (await res.json()) as { note: Note }
    setNotes((prev) => [data.note, ...prev])
  }

  const handleEditNote = async (updatedNote: Note) => {
    if (!user) return
    setError(null)
    const res = await fetch(`/api/notes/${updatedNote.id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        title: updatedNote.title,
        content: updatedNote.content,
        color: updatedNote.color,
        isPinned: updatedNote.isPinned,
      }),
    })
    if (!res.ok) {
      setError("메모 수정에 실패했어요")
      return
    }
    const data = (await res.json()) as { note: Note | null }
    if (data.note) {
      setNotes((prev) => prev.map((n) => (n.id === data.note!.id ? data.note! : n)))
    }
    setEditingNote(null)
  }

  const handleDeleteNote = async (id: string) => {
    if (!user) return
    setError(null)
    const res = await fetch(`/api/notes/${id}`, { method: "DELETE" })
    if (!res.ok) {
      setError("메모 삭제에 실패했어요")
      return
    }
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  const handleTogglePin = async (id: string) => {
    const target = notes.find((n) => n.id === id)
    if (!target) return
    await handleEditNote({ ...target, isPinned: !target.isPinned })
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => null)
    setUser(null)
    setNotes([])
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddClick={() => setIsAddDialogOpen(true)}
        isAuthed={!!user}
        onLogout={handleLogout}
      />

      <main className="container mx-auto px-4 py-8">
        {!user ? (
          <div className="mx-auto max-w-2xl text-center">
            <CatMascot mood="happy" className="mx-auto" />
            <h2 className="mt-6 text-xl font-semibold text-foreground">
              로그인 후 메모를 저장할 수 있어요
            </h2>
            <p className="mt-2 text-muted-foreground">
              회원가입/로그인 후 나만의 메모를 DB에 안전하게 보관합니다.
            </p>
            <div className="mt-6 flex items-center justify-center gap-2">
              <Button asChild variant="outline">
                <a href="/login">로그인</a>
              </Button>
              <Button asChild>
                <a href="/register">회원가입</a>
              </Button>
            </div>
          </div>
        ) : isLoading ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground">
            불러오는 중...
          </div>
        ) : notes.length === 0 ? (
          <EmptyState onAddClick={() => setIsAddDialogOpen(true)} />
        ) : (
          <>
            {error && <p className="mb-4 text-sm text-destructive">{error}</p>}
            {pinnedNotes.length > 0 && (
              <section className="mb-8">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                  <span className="text-xl">📌</span> 고정된 메모
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {pinnedNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onEdit={() => setEditingNote(note)}
                      onDelete={() => handleDeleteNote(note.id)}
                      onTogglePin={() => handleTogglePin(note.id)}
                    />
                  ))}
                </div>
              </section>
            )}

            {unpinnedNotes.length > 0 && (
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                  <span className="text-xl">📝</span> 메모
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {unpinnedNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onEdit={() => setEditingNote(note)}
                      onDelete={() => handleDeleteNote(note.id)}
                      onTogglePin={() => handleTogglePin(note.id)}
                    />
                  ))}
                </div>
              </section>
            )}

            {filteredNotes.length === 0 && searchQuery && (
              <div className="flex flex-col items-center justify-center py-16">
                <CatMascot mood="confused" />
                <p className="mt-4 text-muted-foreground">
                  &quot;{searchQuery}&quot;에 대한 검색 결과가 없어요
                </p>
              </div>
            )}
          </>
        )}
      </main>

      {user && (
        <AddNoteDialog
          open={isAddDialogOpen}
          onOpenChange={setIsAddDialogOpen}
          onAdd={handleAddNote}
        />
      )}

      {editingNote && (
        <AddNoteDialog
          open={!!editingNote}
          onOpenChange={() => setEditingNote(null)}
          onAdd={(note) =>
            handleEditNote({
              ...note,
              id: editingNote.id,
              createdAt: editingNote.createdAt,
              updatedAt: editingNote.updatedAt,
            })
          }
          initialNote={editingNote}
          isEditing
        />
      )}

      <CatMascot mood="happy" className="fixed bottom-6 right-6 hidden md:block" />
    </div>
  )
}
