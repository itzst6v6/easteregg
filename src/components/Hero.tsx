import { Search, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="flex-1 flex flex-col items-center justify-center text-center p-8">
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-6"
        >
          <div className="rounded-2xl bg-white/5 p-4 border border-white/10 backdrop-blur-md shadow-2xl">
            <Search className="h-12 w-12 text-pink-400" />
          </div>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-pink-500 mb-6 drop-shadow-lg"
        >
          Easter Egg HQ
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto max-w-2xl text-xl text-white/70 mb-10"
        >
          Welcome to Group 5's Investigation Station! We hunt for hidden secrets in your favorite animated movies. Get ready to use your English skills to find the clues.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <button onClick={onStart} className="flex items-center gap-2 rounded-2xl bg-white text-black px-8 py-4 font-black text-sm uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            Start Investigation
            <ChevronRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
      
      {/* Decorative floating elements */}
      <motion.div 
        animate={{ y: [0, -10, 0], opacity: [0.3, 0.6, 0.3] }} 
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 text-indigo-400 pointer-events-none"
      >
        <Search className="h-16 w-16 opacity-30" />
      </motion.div>
    </section>
  );
}
