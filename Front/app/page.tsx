"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { NoteCard } from "@/components/note-card"
import { AddNoteDialog } from "@/components/add-note-dialog"
import { CatMascot } from "@/components/cat-mascot"
import { EmptyState } from "@/components/empty-state"

export interface Note {
  id: string
  title: string
  content: string
  color: "peach" | "pink" | "mint" | "lavender" | "cream"
  createdAt: Date
  isPinned: boolean
}

const initialNotes: Note[] = [
  {
    id: "1",
    title: "오늘의 할 일",
    content: "장보기, 운동하기, 책 읽기",
    color: "peach",
    createdAt: new Date(),
    isPinned: true,
  },
  {
    id: "2",
    title: "고양이 사료 주문",
    content: "참치맛 캔 사료 10개, 건사료 2kg 한 봉지",
    color: "pink",
    createdAt: new Date(),
    isPinned: false,
  },
  {
    id: "3",
    title: "주말 계획",
    content: "토요일: 카페 가기\n일요일: 영화 보기",
    color: "mint",
    createdAt: new Date(),
    isPinned: false,
  },
]

export default function MemoApp() {
  const [notes, setNotes] = useState<Note[]>(initialNotes)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | null>(null)

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const pinnedNotes = filteredNotes.filter((note) => note.isPinned)
  const unpinnedNotes = filteredNotes.filter((note) => !note.isPinned)

  const handleAddNote = (note: Omit<Note, "id" | "createdAt">) => {
    const newNote: Note = {
      ...note,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    setNotes([newNote, ...notes])
  }

  const handleEditNote = (updatedNote: Note) => {
    setNotes(notes.map((note) => (note.id === updatedNote.id ? updatedNote : note)))
    setEditingNote(null)
  }

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id))
  }

  const handleTogglePin = (id: string) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, isPinned: !note.isPinned } : note
      )
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddClick={() => setIsAddDialogOpen(true)}
      />

      <main className="container mx-auto px-4 py-8">
        {notes.length === 0 ? (
          <EmptyState onAddClick={() => setIsAddDialogOpen(true)} />
        ) : (
          <>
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

      <AddNoteDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAdd={handleAddNote}
      />

      {editingNote && (
        <AddNoteDialog
          open={!!editingNote}
          onOpenChange={() => setEditingNote(null)}
          onAdd={(note) => handleEditNote({ ...note, id: editingNote.id, createdAt: editingNote.createdAt })}
          initialNote={editingNote}
          isEditing
        />
      )}

      <CatMascot mood="happy" className="fixed bottom-6 right-6 hidden md:block" />
    </div>
  )
}
