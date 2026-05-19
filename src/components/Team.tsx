import { User, Users, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';

const teamMembers = [
  { name: 'Danilo', role: 'Head Investigator' },
  { name: 'Enzo (Henzo)', role: 'Easter Egg Analyst' },
  { name: 'Maria', role: 'Clue Decoder' },
  { name: 'Sarah', role: 'English Master' }
];

export default function Team({ onBack }: { onBack: () => void }) {
  return (
    <section className="flex-1 flex flex-col relative z-10 w-full overflow-y-auto">
      <div className="flex items-center justify-between p-6 shrink-0 max-w-6xl mx-auto w-full">
         <button onClick={onBack} className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 text-white transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
            <ChevronLeft className="w-4 h-4" /> Menu
         </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 text-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-8 md:p-12 shadow-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-12"
          >
            <div className="inline-flex items-center justify-center p-4 bg-white/5 border border-white/10 rounded-2xl mb-6 shadow-inner">
              <Users className="h-8 w-8 text-pink-400" />
            </div>
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight uppercase">Meet Group 5</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              The masterminds behind the investigation. We challenge you to find all the hidden details!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl flex flex-col items-center hover:bg-white/10 transition-colors shadow-lg"
              >
                <div className="w-16 h-16 bg-indigo-500/20 border border-indigo-500/30 rounded-2xl flex justify-center items-center mb-6">
                  <User className="h-8 w-8 text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">{member.name}</h3>
                <p className="text-xs text-white/50 uppercase tracking-widest">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
