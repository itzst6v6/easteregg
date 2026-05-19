import { Sparkles, Snowflake, Puzzle, Film, ChevronLeft, Waves } from 'lucide-react';
import { motion } from 'motion/react';

const movies = [
  {
    title: 'Tangled',
    icon: Sparkles,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-400/10',
    borderColor: 'border-yellow-400/20',
    description: "Look for hidden references to other fairytales, spinning wheels, and Disney magic hidden in Rapunzel's tower."
  },
  {
    title: 'Frozen 2',
    icon: Snowflake,
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
    borderColor: 'border-blue-400/20',
    description: "Discover hidden snowgies, secret runes, and echoes of the past throughout the Enchanted Forest."
  },
  {
    title: 'Toy Story (1, 2 & 3)',
    icon: Puzzle,
    color: 'text-red-400',
    bgColor: 'bg-red-400/10',
    borderColor: 'border-red-400/20',
    description: "The ultimate Easter egg hunt! Find Pizza Planet trucks, A113 codes, and Luxo balls scattered across Andy's room and beyond."
  },
  {
    title: 'Luca',
    icon: Waves,
    color: 'text-teal-400',
    bgColor: 'bg-teal-400/10',
    borderColor: 'border-teal-400/20',
    description: "Dive into the Italian Riviera! Search for sea monster fins, vespa scooters, and hidden underwater secrets."
  }
];

export default function Movies({ onBack }: { onBack: () => void }) {
  return (
    <section className="flex-1 flex flex-col relative z-10 w-full overflow-y-auto">
      <div className="flex items-center justify-between p-6 shrink-0 max-w-6xl mx-auto w-full">
         <button onClick={onBack} className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 text-white transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
            <ChevronLeft className="w-4 h-4" /> Menu
         </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="max-w-6xl w-full mx-auto text-center">
          <div className="mb-12">
             <div className="inline-flex items-center justify-center p-4 bg-white/5 border border-white/10 rounded-2xl mb-6 shadow-inner">
              <Film className="h-8 w-8 text-amber-500" />
            </div>
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight uppercase">
              Our Investigation Targets
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-sm">
              We are analyzing these cinematic masterpieces to uncover their deepest visual secrets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {movies.map((movie, index) => {
              const Icon = movie.icon;
              let iconColorCls = 'text-white';
              let iconBgCls = 'bg-white/10 border-white/20';
              if (movie.title === 'Tangled') { iconColorCls = 'text-amber-500'; iconBgCls = 'bg-amber-500/20 border-amber-500/30'; }
              if (movie.title === 'Frozen 2') { iconColorCls = 'text-blue-400'; iconBgCls = 'bg-blue-500/20 border-blue-500/30'; }
              if (movie.title.includes('Toy Story')) { iconColorCls = 'text-pink-400'; iconBgCls = 'bg-pink-500/20 border-pink-500/30'; }
              if (movie.title === 'Luca') { iconColorCls = 'text-teal-400'; iconBgCls = 'bg-teal-500/20 border-teal-500/30'; }

              return (
                <motion.div
                  key={movie.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[40px] hover:bg-white/10 transition-colors group flex flex-col shadow-2xl"
                >
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/5">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${iconBgCls} ${iconColorCls} group-hover:scale-110 transition-transform`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{movie.title}</h3>
                      <div className="text-[10px] uppercase tracking-widest text-white/50">Target Archive</div>
                    </div>
                  </div>
                  <p className="text-sm text-white/70 leading-relaxed flex-1">
                    {movie.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
