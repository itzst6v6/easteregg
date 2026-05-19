import { Film, Users, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export default function Menu({ onViewChange }: { onViewChange: (view: any) => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 overflow-y-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-8 md:p-12 max-w-4xl w-full text-center flex flex-col items-center shadow-2xl"
      >
        <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-pink-500 mb-2 uppercase italic tracking-tighter">Operations Menu</h2>
        <p className="text-white/50 mb-12 uppercase tracking-widest text-xs">Select your next action</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          <button onClick={() => onViewChange('game')} className="group flex-1 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-pink-500/50 p-8 rounded-3xl transition-all flex flex-col items-center shadow-xl hover:shadow-2xl hover:-translate-y-1">
            <div className="w-16 h-16 rounded-2xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 transition-transform">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold uppercase tracking-wide text-white">Play Game</h3>
            <p className="text-xs text-white/50 mt-2">Find the hidden easter eggs</p>
          </button>

          <button onClick={() => onViewChange('movies')} className="group flex-1 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-amber-500/50 p-8 rounded-3xl transition-all flex flex-col items-center shadow-xl hover:shadow-2xl hover:-translate-y-1">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-500 mb-6 group-hover:scale-110 transition-transform">
              <Film className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold uppercase tracking-wide text-white">Target Archive</h3>
            <p className="text-xs text-white/50 mt-2">View the movie list</p>
          </button>

          <button onClick={() => onViewChange('team')} className="group flex-1 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-indigo-500/50 p-8 rounded-3xl transition-all flex flex-col items-center shadow-xl hover:shadow-2xl hover:-translate-y-1">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold uppercase tracking-wide text-white">The Team</h3>
            <p className="text-xs text-white/50 mt-2">Meet Group 5 investigators</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
