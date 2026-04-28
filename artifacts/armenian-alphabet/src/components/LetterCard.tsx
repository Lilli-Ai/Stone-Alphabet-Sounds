import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { type LetterData } from "../data/letters";

interface LetterCardProps {
  letter: LetterData;
  index: number;
}

export function LetterCard({ letter, index }: LetterCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Make sure we update state when voices change/ready
    const handleVoicesChanged = () => {
      window.speechSynthesis.getVoices();
    };
    window.speechSynthesis.addEventListener("voiceschanged", handleVoicesChanged);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", handleVoicesChanged);
  }, []);

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!("speechSynthesis" in window)) return;
    
    window.speechSynthesis.cancel();
    
    const text = letter.name; // speak the letter name
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hy-AM";
    utterance.rate = 0.85;
    utterance.pitch = 1;
    
    const voices = window.speechSynthesis.getVoices();
    const hyVoice = voices.find((v) => v.lang.startsWith("hy"));
    if (hyVoice) {
      utterance.voice = hyVoice;
    }
    
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    
    window.speechSynthesis.speak(utterance);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.05,
        ease: "easeOut"
      }}
      className="perspective-1000 w-full h-48 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative preserve-3d transition-transform duration-500"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Front of card */}
        <div className="absolute inset-0 backface-hidden rounded-xl border border-border stone-texture gold-glow flex flex-col items-center justify-center transition-colors duration-300 p-4">
          <div className="absolute top-2 left-3 text-[10px] font-sans text-muted-foreground opacity-70">
            {letter.index}
          </div>
          
          <div className="font-serif text-5xl text-primary tracking-wider leading-none mb-1 shadow-sm drop-shadow-sm">
            {letter.capital}
            <span className="text-3xl ml-1 opacity-90">{letter.lowercase}</span>
          </div>

          <button
            onClick={handleSpeak}
            className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center border border-primary/30 text-primary hover:bg-primary/10 transition-colors ${isPlaying ? "playing-audio bg-primary/20" : ""}`}
            aria-label="Play pronunciation"
          >
            <Volume2 size={14} className={isPlaying ? "text-primary" : "text-primary/70"} />
          </button>
        </div>

        {/* Back of card */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl border border-border stone-texture gold-glow flex flex-col items-center justify-center transition-colors duration-300 p-4 text-center">
          <div className="font-serif text-2xl text-primary mb-1">{letter.nameRoman}</div>
          <div className="font-sans text-sm text-muted-foreground mb-3">/{letter.ipa}/</div>
          
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-3"></div>
          
          <div className="font-serif text-lg text-foreground mb-1">{letter.exampleArmenian}</div>
          <div className="font-sans text-xs text-muted-foreground">{letter.exampleEnglish}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}