"use client";

import { useState } from "react";

const WISHES = [
  {
    emoji: "🌸",
    title: "Joy",
    front: "Tap for a wish",
    back: "May your days be filled with laughter that catches you off guard — the kind that makes your cheeks hurt.",
  },
  {
    emoji: "✨",
    title: "Growth",
    front: "Tap for a wish",
    back: "I hope you find people and places that let you grow without asking you to shrink.",
  },
  {
    emoji: "🌙",
    title: "Peace",
    front: "Tap for a wish",
    back: "Wishing you quiet mornings, unhurried evenings, and a heart that feels at ease more often than not.",
  },
  {
    emoji: "🎈",
    title: "Adventure",
    front: "Tap for a wish",
    back: "Here's to a year of saying yes to things that scare you a little — and loving every bit of it.",
  },
];

export function WishCards() {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
      {WISHES.map((wish, i) => {
        const isFlipped = flipped.has(i);
        return (
          <button
            key={wish.title}
            onClick={() => toggle(i)}
            className="wish-card relative h-40 md:h-44 rounded-2xl cursor-pointer perspective-[600px] focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            style={{ perspective: "600px" }}
            aria-pressed={isFlipped}
          >
            <div
              className="relative w-full h-full transition-transform duration-500"
              style={{
                transformStyle: "preserve-3d",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              <div
                className="absolute inset-0 glass-card rounded-2xl flex flex-col items-center justify-center gap-2 p-4 shadow-md"
                style={{ backfaceVisibility: "hidden" }}
              >
                <span className="text-3xl">{wish.emoji}</span>
                <span
                  className="text-lg font-semibold text-[var(--ink)]"
                  style={{ fontFamily: "var(--font-caveat), cursive" }}
                >
                  {wish.title}
                </span>
                <span className="text-xs text-[var(--ink)]/50">{wish.front}</span>
              </div>
              <div
                className="absolute inset-0 rounded-2xl flex items-center justify-center p-4 shadow-md"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  background:
                    "linear-gradient(135deg, #ff8fab22, #c9b1ff33)",
                  border: "1px solid rgba(255,143,171,0.3)",
                }}
              >
                <p className="text-sm leading-relaxed text-[var(--ink)]/85 text-center">
                  {wish.back}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
