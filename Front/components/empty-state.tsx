"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CatMascot } from "@/components/cat-mascot"

interface EmptyStateProps {
  onAddClick: () => void
}

export function EmptyState({ onAddClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <CatMascot mood="sleeping" />
      
      <div className="mt-6 text-center">
        <h2 className="text-xl font-semibold text-foreground">
          아직 메모가 없어요
        </h2>
        <p className="mt-2 text-muted-foreground">
          첫 번째 메모를 작성해보세요!
        </p>
      </div>

      <Button
        onClick={onAddClick}
        className="mt-6 gap-2 bg-primary hover:bg-primary/90"
        size="lg"
      >
        <Plus className="h-5 w-5" />
        새 메모 작성하기
      </Button>

      <div className="mt-12 grid grid-cols-3 gap-4 opacity-30">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-32 w-24 animate-pulse rounded-lg bg-muted"
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
