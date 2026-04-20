"use client"

import { cn } from "@/lib/utils"

interface CatMascotProps {
  mood: "happy" | "confused" | "sleeping"
  className?: string
}

export function CatMascot({ mood, className }: CatMascotProps) {
  return (
    <div className={cn("select-none", className)}>
      <div className="relative animate-bounce" style={{ animationDuration: "3s" }}>
        <svg
          width="80"
          height="80"
          viewBox="0 0 100 100"
          className="drop-shadow-lg"
        >
          {/* Body */}
          <ellipse cx="50" cy="65" rx="35" ry="28" fill="oklch(0.75 0.12 45)" />
          
          {/* Head */}
          <circle cx="50" cy="40" r="30" fill="oklch(0.75 0.12 45)" />
          
          {/* Ears */}
          <polygon points="25,25 32,5 42,22" fill="oklch(0.75 0.12 45)" />
          <polygon points="75,25 68,5 58,22" fill="oklch(0.75 0.12 45)" />
          
          {/* Inner Ears */}
          <polygon points="28,22 33,10 39,20" fill="oklch(0.85 0.1 350)" />
          <polygon points="72,22 67,10 61,20" fill="oklch(0.85 0.1 350)" />
          
          {/* Eyes */}
          {mood === "happy" && (
            <>
              {/* Happy closed eyes */}
              <path
                d="M 35 38 Q 40 42, 45 38"
                stroke="oklch(0.3 0.02 50)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M 55 38 Q 60 42, 65 38"
                stroke="oklch(0.3 0.02 50)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            </>
          )}
          {mood === "confused" && (
            <>
              {/* Confused eyes */}
              <circle cx="40" cy="38" r="6" fill="oklch(0.3 0.02 50)" />
              <circle cx="60" cy="38" r="6" fill="oklch(0.3 0.02 50)" />
              <circle cx="42" cy="36" r="2" fill="white" />
              <circle cx="62" cy="36" r="2" fill="white" />
              {/* Question mark */}
              <text x="72" y="25" fontSize="16" fill="oklch(0.5 0 0)">?</text>
            </>
          )}
          {mood === "sleeping" && (
            <>
              {/* Sleeping eyes */}
              <line x1="35" y1="38" x2="45" y2="38" stroke="oklch(0.3 0.02 50)" strokeWidth="2" />
              <line x1="55" y1="38" x2="65" y2="38" stroke="oklch(0.3 0.02 50)" strokeWidth="2" />
              {/* Zzz */}
              <text x="70" y="25" fontSize="12" fill="oklch(0.5 0 0)">z</text>
              <text x="76" y="18" fontSize="10" fill="oklch(0.5 0 0)">z</text>
              <text x="80" y="12" fontSize="8" fill="oklch(0.5 0 0)">z</text>
            </>
          )}
          
          {/* Nose */}
          <ellipse cx="50" cy="48" rx="4" ry="3" fill="oklch(0.85 0.1 350)" />
          
          {/* Mouth */}
          <path
            d="M 46 52 Q 50 56, 54 52"
            stroke="oklch(0.3 0.02 50)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          
          {/* Whiskers */}
          <line x1="20" y1="45" x2="35" y2="48" stroke="oklch(0.5 0.02 50)" strokeWidth="1.5" />
          <line x1="20" y1="50" x2="35" y2="50" stroke="oklch(0.5 0.02 50)" strokeWidth="1.5" />
          <line x1="20" y1="55" x2="35" y2="52" stroke="oklch(0.5 0.02 50)" strokeWidth="1.5" />
          <line x1="80" y1="45" x2="65" y2="48" stroke="oklch(0.5 0.02 50)" strokeWidth="1.5" />
          <line x1="80" y1="50" x2="65" y2="50" stroke="oklch(0.5 0.02 50)" strokeWidth="1.5" />
          <line x1="80" y1="55" x2="65" y2="52" stroke="oklch(0.5 0.02 50)" strokeWidth="1.5" />
          
          {/* Tail */}
          <path
            d="M 80 70 Q 95 60, 90 80 Q 85 95, 75 85"
            stroke="oklch(0.75 0.12 45)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
          
          {/* Paws */}
          <ellipse cx="35" cy="88" rx="10" ry="6" fill="oklch(0.75 0.12 45)" />
          <ellipse cx="65" cy="88" rx="10" ry="6" fill="oklch(0.75 0.12 45)" />
          
          {/* Paw pads */}
          <circle cx="33" cy="90" r="2" fill="oklch(0.85 0.1 350)" />
          <circle cx="37" cy="90" r="2" fill="oklch(0.85 0.1 350)" />
          <circle cx="63" cy="90" r="2" fill="oklch(0.85 0.1 350)" />
          <circle cx="67" cy="90" r="2" fill="oklch(0.85 0.1 350)" />
        </svg>
        
        {/* Speech bubble */}
        {mood === "happy" && (
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-card px-3 py-1 text-sm shadow-md">
            <span className="text-foreground">냥~ 메모해요!</span>
          </div>
        )}
      </div>
    </div>
  )
}
