import { letters } from "./data/letters";
import { LetterCard } from "./components/LetterCard";
import { Arevakhach } from "./components/Arevakhach";
import { motion } from "framer-motion";

const base = import.meta.env.BASE_URL;

function App() {
  return (
    <div
      className="min-h-[100dvh] w-full text-foreground selection:bg-primary/30 selection:text-primary relative overflow-x-hidden"
      style={{
        "--bg-dark": `url(${base}khachkar-dark.png)`,
        "--bg-light": `url(${base}khachkar-light.png)`,
      } as React.CSSProperties}
    >
      {/* Real khachkar photo page background */}
      <div className="khachkar-bg pointer-events-none fixed inset-0 -z-10" />

      {/* Soft warm ambient glow from above */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary/5 rounded-full blur-[140px] -z-10" />

      <main className="max-w-7xl mx-auto px-6 py-16 md:py-20 flex flex-col items-center">

        {/* Arevakhach divider at top */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="mb-8"
        >
          <Arevakhach size={96} className="drop-shadow-[0_0_18px_rgba(212,175,55,0.35)]" />
        </motion.div>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="text-center mb-14 w-full max-w-2xl"
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-[0.12em] mb-4 uppercase title-engrave">
            Armenian Stone Alphabet
          </h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-primary/70" />
            <div className="w-1.5 h-1.5 rotate-45 bg-primary/70" />
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-primary/70" />
          </div>
          <p className="text-foreground/80 text-base md:text-xl font-serif italic tracking-wide leading-relaxed max-w-lg mx-auto drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
            Thirty-nine sacred letters carved in tuff and obsidian, illuminated in gold. Tap a stone to turn it and reveal its name.
          </p>
        </motion.header>

        {/* Grid: 4 columns × 10 rows on desktop */}
        <div
          className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
          style={{ gap: "20px", gridAutoRows: "280px" }}
        >
          {letters.map((letter, index) => (
            <LetterCard key={letter.index} letter={letter} index={index} />
          ))}
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.6 }}
          className="mt-20 pt-10 w-full text-center flex flex-col items-center gap-6"
        >
          <div className="flex items-center justify-center gap-5">
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-primary/40" />
            <Arevakhach size={28} className="opacity-70" />
            <div className="h-[1px] w-24 bg-gradient-to-l from-transparent to-primary/40" />
          </div>

          {/* Mesrop Mashtots historical image */}
          <div className="flex flex-col items-center gap-5 w-full max-w-2xl">
            <div className="relative w-full rounded-xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.80)] border border-primary/30"
              style={{ background: "linear-gradient(135deg, #1a0c04, #2a1508)" }}
            >
              <img
                src={`${base}mesrop-historical.png`}
                alt="Mesrop Mashtots — painter's portrait and Armenian illuminated manuscript"
                className="w-full object-cover"
                style={{ maxHeight: "240px", objectPosition: "center 20%" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute inset-0 rounded-xl"
                style={{ boxShadow: "inset 0 0 0 1px rgba(212,175,55,0.25)" }}
              />
            </div>
            <p className="text-base md:text-xl font-serif italic tracking-wider drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]"
              style={{ color: "rgba(240,216,152,0.90)" }}
            >
              Created in honor of Mesrop Mashtots, 405 AD.
            </p>
          </div>
        </motion.footer>

      </main>
    </div>
  );
}

export default App;
