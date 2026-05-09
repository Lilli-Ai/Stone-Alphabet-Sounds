import { useState } from "react";
import { type LetterData } from "../data/letters";

interface LetterCardProps {
  letter: LetterData;
  index: number;
}

export function LetterCard({ letter, index }: LetterCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const enterDelay = `${Math.min(index * 0.03, 1.2)}s`;

  return (
    <div
      className="card-stage card-enter cursor-pointer"
      style={{ animationDelay: enterDelay }}
      onClick={() => setIsFlipped((v) => !v)}
    >
      <div className={`flip-inner ${isFlipped ? "is-flipped" : ""}`}>
        {/* Front */}
        <div className="flip-face flip-front rounded-lg tuff-card flex flex-col items-center justify-center p-5">
          <div className="absolute top-3 left-4 text-[10px] font-serif text-primary/50 tracking-widest">
            {String(letter.index).padStart(2, "0")}
          </div>

          <div className="font-serif text-6xl text-primary tracking-wider leading-none mb-2 letter-engrave">
            {letter.capital}
            <span className="text-4xl ml-2 opacity-90">{letter.lowercase}</span>
          </div>

          <div className="mt-2 text-xs font-serif text-primary/70 tracking-[0.25em] uppercase">
            {letter.nameRoman}
          </div>
        </div>

        {/* Back */}
        <div className="flip-face flip-back rounded-lg tuff-card flex flex-col items-center justify-center p-5 text-center">
          <div className="font-serif text-2xl text-primary leading-tight letter-engrave">
            {letter.name}
          </div>
          <div className="font-serif text-[11px] text-primary/70 tracking-[0.25em] uppercase mb-2">
            {letter.nameRoman}
          </div>

          <div className="w-2/3 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent mb-2" />

          <div className="text-[10px] font-sans text-primary/50 tracking-widest uppercase mb-1">
            Example
          </div>
          <div className="font-serif text-2xl text-foreground leading-tight letter-engrave-soft">
            {letter.exampleArmenian}
          </div>
          <div className="font-serif text-sm text-muted-foreground italic mt-1">
            {letter.exampleEnglish}
          </div>
        </div>
      </div>
    </div>
  );
}
