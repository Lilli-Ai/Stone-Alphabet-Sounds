import { useState, useRef, useEffect } from "react";
import { Volume2 } from "lucide-react";
import { Howl } from "howler";
import { type LetterData } from "../data/letters";

interface LetterCardProps {
  letter: LetterData;
  index: number;
}

const STONE_DARK   = "#261504";
const STONE_MID    = "#3d2608";
const STONE_LIGHT  = "#5a3810";

export function LetterCard({ letter, index }: LetterCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const howlRef = useRef<Howl | null>(null);

  const audioSrc = letter.audioUrl;

  useEffect(() => {
    howlRef.current?.unload();
    howlRef.current = null;
    setIsPlaying(false);
    return () => {
      howlRef.current?.unload();
      howlRef.current = null;
    };
  }, [audioSrc]);

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!howlRef.current) {
      howlRef.current = new Howl({
        src: [audioSrc],
        html5: true,
        preload: true,
        onplay: () => setIsPlaying(true),
        onend: () => setIsPlaying(false),
        onstop: () => setIsPlaying(false),
        onloaderror: () => setIsPlaying(false),
        onplayerror: () => setIsPlaying(false),
      });
    }
    const h = howlRef.current;
    h.stop();
    h.play();
  };

  const enterDelay = `${Math.min(index * 0.03, 1.2)}s`;

  return (
    <div
      className="card-stage card-enter"
      style={{ animationDelay: enterDelay, zIndex: isFlipped ? 10 : 1 }}
    >
      <div
        className={`flip-inner${isFlipped ? " is-flipped" : ""}`}
        onClick={() => setIsFlipped((v) => !v)}
      >
        {/* Front */}
        <div className="flip-face flip-front rounded-lg tuff-card flex flex-col items-center justify-center p-5">
          <div
            className="absolute top-3 left-4 text-[10px] font-serif tracking-widest select-none"
            style={{ color: STONE_LIGHT, opacity: 0.75 }}
          >
            {String(letter.index).padStart(2, "0")}
          </div>

          <div className="font-serif text-6xl tracking-wider leading-none mb-2 letter-engrave select-none">
            {letter.capital}
            <span className="text-4xl ml-2 opacity-90">{letter.lowercase}</span>
          </div>

          <div
            className="mt-2 text-xs font-serif tracking-[0.25em] uppercase select-none font-semibold"
            style={{ color: STONE_MID }}
          >
            {letter.nameRoman}
          </div>

          <button
            onClick={handleSpeak}
            className={`absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer playing-audio-btn ${
              isPlaying ? "playing-audio" : ""
            }`}
            style={{
              border: `1px solid ${STONE_LIGHT}88`,
              color: STONE_MID,
              background: isPlaying ? `${STONE_LIGHT}30` : "transparent",
            }}
            aria-label={`Play sound of ${letter.nameRoman}`}
          >
            <Volume2 size={16} style={{ color: isPlaying ? STONE_DARK : STONE_MID }} />
          </button>
        </div>

        {/* Back */}
        <div className="flip-face flip-back rounded-lg tuff-card flex flex-col items-center justify-center p-5 text-center">
          <div className="font-serif text-3xl leading-tight letter-engrave select-none">
            {letter.name}
          </div>
          <div
            className="font-serif text-sm tracking-[0.3em] uppercase mb-3 select-none font-semibold"
            style={{ color: STONE_MID }}
          >
            {letter.nameRoman}
          </div>

          <div
            className="w-2/3 h-[1px] mb-3"
            style={{ background: `linear-gradient(to right, transparent, ${STONE_LIGHT}88, transparent)` }}
          />

          <div
            className="text-[10px] font-sans tracking-widest uppercase mb-1 select-none font-bold"
            style={{ color: STONE_LIGHT, opacity: 0.8 }}
          >
            Example
          </div>
          <div className="font-serif text-xl leading-tight letter-engrave-soft select-none">
            {letter.exampleArmenian}
          </div>
          <div
            className="font-serif text-sm italic mt-1 select-none"
            style={{ color: STONE_MID, opacity: 0.85 }}
          >
            {letter.exampleEnglish}
          </div>
        </div>

      </div>
    </div>
  );
}
