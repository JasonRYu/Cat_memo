"use client"

import { Search, Plus, Cat } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface HeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onAddClick: () => void
  isAuthed: boolean
  onLogout: () => void
}

export function Header({ searchQuery, onSearchChange, onAddClick, isAuthed, onLogout }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Cat className="h-5 w-5 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold text-foreground">
            냥냥 메모
          </h1>
        </div>

        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="메모 검색..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 bg-input border-border focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2">
          {isAuthed ? (
            <>
              <Button onClick={onAddClick} className="gap-2 bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">새 메모</span>
              </Button>
              <Button variant="outline" onClick={onLogout}>
                로그아웃
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="outline">
                <Link href="/login">로그인</Link>
              </Button>
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link href="/register">회원가입</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
