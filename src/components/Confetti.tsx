"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

const COLORS = [
  "#10b981",
  "#34d399",
  "#fbbf24",
  "#fb7185",
  "#38bdf8",
  "#a78bfa",
];

interface Piece {
  left: number;
  drift: number;
  spin: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  round: boolean;
}

const PIECES: Piece[] = Array.from({ length: 36 }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  drift: ((index * 53) % 220) - 110,
  spin: 360 + (index % 6) * 150,
  delay: (index % 9) * 55,
  duration: 1_900 + (index % 6) * 170,
  size: index % 4 === 0 ? 6 : 8,
  color: COLORS[index % COLORS.length] ?? "#10b981",
  round: index % 3 === 0,
}));

/** Kunlik maqsad bajarilganda qisqa konfetti yomg'iri. */
export function Confetti({ onDone }: { onDone: () => void }) {
  const doneRef = useRef(onDone);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const timer = window.setTimeout(() => doneRef.current(), 2_900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {PIECES.map((piece, index) => {
        const style = {
          left: `${piece.left}%`,
          width: piece.size,
          height: piece.round ? piece.size : piece.size * 1.7,
          backgroundColor: piece.color,
          borderRadius: piece.round ? "9999px" : "2px",
          animationDelay: `${piece.delay}ms`,
          animationDuration: `${piece.duration}ms`,
          "--drift": `${piece.drift}px`,
          "--spin": `${piece.spin}deg`,
        } as CSSProperties;

        return (
          <span key={index} className="confetti-piece" style={style} />
        );
      })}
    </div>
  );
}
