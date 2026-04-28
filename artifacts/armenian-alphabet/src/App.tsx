import { useState } from "react";
import { letters } from "./data/letters";
import { LetterCard } from "./components/LetterCard";
import { motion } from "framer-motion";

function App() {
  return (
    <div className="min-h-[100dvh] w-full text-foreground selection:bg-primary/30 selection:text-primary relative overflow-x-hidden">
      {/* Subtle ambient light */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px] -z-10" />

      <main className="max-w-6xl mx-auto px-6 py-16 md:py-24 flex flex-col items-center">
        
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-16 w-full max-w-2xl"
        >
          <h1 className="font-serif text-4xl md:text-6xl font-medium tracking-[0.1em] text-primary mb-4 drop-shadow-sm uppercase">
            Armenian Stone
          </h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary/50" />
            <div className="w-2 h-2 rotate-45 border border-primary/50" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-primary/50" />
          </div>
          <p className="text-muted-foreground text-sm md:text-base font-sans tracking-wide leading-relaxed max-w-md mx-auto">
            Discover the 39 sacred letters of an ancient script, carved in obsidian and illuminated in gold.
          </p>
        </motion.header>

        {/* Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {letters.map((letter, index) => (
            <LetterCard key={letter.index} letter={letter} index={index} />
          ))}
          {/* 40th cell ornament */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 39 * 0.05 }}
            className="w-full h-48 rounded-xl border border-border/50 stone-texture flex items-center justify-center opacity-50"
          >
            <div className="w-8 h-8 border border-primary/20 rotate-45 flex items-center justify-center">
              <div className="w-4 h-4 border border-primary/10" />
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-24 pt-8 border-t border-border/30 w-full text-center"
        >
          <p className="text-xs text-primary/40 font-serif tracking-widest uppercase">
            A Museum-Grade Experience
          </p>
        </motion.footer>

      </main>
    </div>
  );
}

export default App;
