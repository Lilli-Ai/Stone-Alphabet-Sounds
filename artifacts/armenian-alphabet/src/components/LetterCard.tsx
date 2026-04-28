import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { Howl } from "howler";
import { type LetterData } from "../data/letters";

interface LetterCardProps {
  letter: LetterData;
  index: number;
}

export function LetterCard({ letter, index }: LetterCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const howlRef = useRef<Howl | null>(null);

  const padded = String(letter.index).padStart(2, "0");
  const audioSrc = `${import.meta.env.BASE_URL}audio/${padded}.mp3`;

  useEffect(() => {
    return () => {
      howlRef.current?.unload();
      howlRef.current = null;
    };
  }, []);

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.03, 1.2),
        ease: "easeOut",
      }}
      className="perspective-1000 w-full h-48 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front of card — sculpted Orange Tuff stone */}
        <div className="absolute inset-0 backface-hidden rounded-lg tuff-card flex flex-col items-center justify-center p-4">
          <div className="absolute top-2 left-3 text-[10px] font-serif text-primary/50 tracking-widest">
            {String(letter.index).padStart(2, "0")}
          </div>

          <div className="font-serif text-5xl text-primary tracking-wider leading-none mb-1 letter-engrave">
            {letter.capital}
            <span className="text-3xl ml-1 opacity-90">{letter.lowercase}</span>
          </div>

          <div className="mt-1 text-xs font-serif text-primary/70 tracking-[0.2em] uppercase">
            {letter.nameRoman}
          </div>

          <button
            onClick={handleSpeak}
            className={`absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center border border-primary/40 text-primary hover:bg-primary/15 transition-colors ${
              isPlaying ? "playing-audio bg-primary/20" : ""
            }`}
            aria-label={`Play pronunciation of ${letter.nameRoman}`}
          >
            <Volume2 size={14} className={isPlaying ? "text-primary" : "text-primary/80"} />
          </button>
        </div>

        {/* Back of card */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-lg tuff-card flex flex-col items-center justify-center p-4 text-center">
          <div className="font-serif text-3xl text-primary mb-1 letter-engrave">{letter.name}</div>
          <div className="font-serif text-base text-primary/70 tracking-[0.2em] uppercase mb-3">
            {letter.nameRoman}
          </div>

          <div className="w-2/3 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent mb-3"></div>

          <div className="font-serif text-xl text-foreground mb-1">{letter.exampleArmenian}</div>
          <div className="font-sans text-xs text-muted-foreground italic">{letter.exampleEnglish}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}
