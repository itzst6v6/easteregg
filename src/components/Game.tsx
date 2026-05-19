import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Target, ShieldAlert, ScanSearch, CheckCircle2 } from 'lucide-react';

type GameState = 'intro' | 'playing' | 'won' | 'all_completed';

const LEVELS = [
  {
    id: 'toystory',
    title: "Toy Story",
    description: "Search the toy room for a green alien sent by the Claw!",
    targets: [
      { id: 'alien', name: "Toy Story Alien", x: 80, y: 70, radius: 4, found: false, hint: "IN the toy box, ON the floor.", icon: "👽" }
    ]
  },
  {
    id: 'tangled',
    title: "Tangled",
    description: "It's your birthday! Find the glowing lantern near the tower.",
    targets: [
      { id: 'lantern', name: "Tangled Lantern", x: 70, y: 30, radius: 4, found: false, hint: "IN the sky, ABOVE the tower.", icon: "🏮" }
    ]
  },
  {
    id: 'frozen',
    title: "Frozen",
    description: "A cold breeze is blowing. Try to find the snowflake by the ice peaks!",
    targets: [
      { id: 'snowflake', name: "Frozen Snowflake", x: 50, y: 60, radius: 4, found: false, hint: "BETWEEN the two ice peaks.", icon: "❄️" }
    ]
  },
  {
    id: 'luca',
    title: "Luca",
    description: "Silenzio Bruno! Find the sea monster hiding underwater.",
    targets: [
      { id: 'luca', name: "Luca's Fin", x: 30.6, y: 79.1, radius: 4, found: false, hint: "BEHIND the rock, UNDER the water.", icon: "🌊" }
    ]
  },
  {
    id: 'easteregg',
    title: "Ultimate Easter Egg",
    description: "You've entered the Detective's office! Find the hidden pink Easter Egg to complete the game!",
    targets: [
      { id: 'egg', name: "Pink Easter Egg", x: 88.1, y: 23.8, radius: 3, found: false, hint: "ON the shelf, NEXT TO the books.", icon: "🥚" }
    ]
  }
];

export default function Game({ onBack }: { onBack: () => void }) {
  const [levelIndex, setLevelIndex] = useState(0);
  const [gameState, setGameState] = useState<GameState>('intro');
  const [clicks, setClicks] = useState<{x: number, y: number, isHit: boolean}[]>([]);
  const [targets, setTargets] = useState(LEVELS[0].targets);
  const [activeHint, setActiveHint] = useState<string | null>(null);

  const currentLevel = LEVELS[levelIndex];

  const startGame = () => {
    setTargets(currentLevel.targets);
    setClicks([]);
    setActiveHint(null);
    setGameState('playing');
  };

  const nextLevel = () => {
    if (levelIndex < LEVELS.length - 1) {
      const nextIdx = levelIndex + 1;
      setLevelIndex(nextIdx);
      setTargets(LEVELS[nextIdx].targets);
      setClicks([]);
      setActiveHint(null);
      setGameState('intro');
    } else {
      setGameState('all_completed');
    }
  };

  const handleAreaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (gameState !== 'playing') return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    let hitTarget = null;
    for (const t of targets) {
        if (t.found) continue;
        const dx = (x - t.x) * 8; 
        const dy = (y - t.y) * 6; 
        const distPx = Math.sqrt(dx * dx + dy * dy);
        if (distPx <= t.radius * 8) {
            hitTarget = t;
            break;
        }
    }

    if (hitTarget) {
        const newTargets = targets.map(t => t.id === hitTarget.id ? { ...t, found: true } : t);
        setTargets(newTargets);
        setClicks(prev => [...prev, { x, y, isHit: true }]);
        if (newTargets.every(t => t.found)) {
            setGameState('won');
        }
    } else {
        setClicks(prev => [...prev, { x, y, isHit: false }]);
    }
  };

  return (
    <section className="flex-1 flex flex-col h-full bg-[#020617] overflow-y-auto">
      <div className="flex items-center justify-between p-6 bg-white/5 border-b border-white/10 shrink-0">
         <button onClick={onBack} className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 text-white transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
            <ChevronLeft className="w-4 h-4" /> Menu
         </button>
         <div className="flex items-center gap-3">
           <ShieldAlert className="w-5 h-5 text-pink-400" />
           <h2 className="text-xl font-black text-white uppercase tracking-tight">Level {levelIndex + 1}: {currentLevel.title}</h2>
         </div>
         <div className="w-[84px]"></div>
      </div>

      <div className="flex-1 p-4 md:p-8 flex flex-col xl:flex-row gap-6">
        {/* Game Area */}
        <div className="flex-1 flex flex-col bg-white/5 border border-white/10 rounded-[40px] p-4 relative backdrop-blur-xl items-center justify-center min-h-[500px] overflow-hidden">
           {gameState === 'intro' && (
              <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-[40px]">
                 <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-slate-900 border border-slate-700 p-8 rounded-3xl text-center max-w-md mx-4 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                    <Target className="w-12 h-12 text-pink-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-pink-400 uppercase tracking-widest mb-2">Level {levelIndex + 1}</h3>
                    <h2 className="text-3xl font-black text-white uppercase mb-4">{currentLevel.title}</h2>
                    <div className="text-slate-300 text-sm mb-8 space-y-2 leading-relaxed">
                       <p>{currentLevel.description}</p>
                       <p className="text-slate-500 text-xs">Use the clues containing <span className="text-pink-400 font-mono">prepositions</span> to locate the item.</p>
                    </div>
                    <button onClick={startGame} className="w-full py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all">
                      Start Scanning
                    </button>
                 </motion.div>
              </div>
           )}

           {gameState === 'won' && (
              <div className="absolute inset-0 z-30 flex items-center justify-center bg-green-900/60 backdrop-blur-md rounded-[40px]">
                 <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-slate-900 border border-green-500/30 p-8 rounded-3xl text-center max-w-md mx-4 shadow-2xl">
                    <div className="text-6xl mb-4">🏆</div>
                    <h3 className="text-2xl font-black text-green-400 uppercase mb-2">Level Cleared!</h3>
                    <p className="text-green-300/80 text-sm mb-6">Great job working as a team and using prepositions of place!</p>
                    <button onClick={nextLevel} className="w-full py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">
                      {levelIndex < LEVELS.length - 1 ? 'Next Level' : 'Finish Game'}
                    </button>
                 </motion.div>
              </div>
           )}

           {gameState === 'all_completed' && (
              <div className="absolute inset-0 z-30 flex items-center justify-center bg-indigo-900/60 backdrop-blur-md rounded-[40px]">
                 <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-slate-900 border border-indigo-500/30 p-8 rounded-3xl text-center max-w-md mx-4 shadow-2xl">
                    <div className="text-6xl mb-4">🎉</div>
                    <h3 className="text-2xl font-black text-indigo-400 uppercase mb-2">You Did It!</h3>
                    <p className="text-indigo-300/80 text-sm mb-6">You found all the Easter Eggs across every movie level! You are a true detective.</p>
                    <button onClick={() => { setLevelIndex(0); setGameState('intro'); }} className="w-full py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">
                      Play Again
                    </button>
                 </motion.div>
              </div>
           )}

           <div 
             className="relative w-full max-w-[800px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex-shrink-0"
             style={{ aspectRatio: '4/3' }}
             onClick={handleAreaClick}
           >
             <svg viewBox="0 0 800 600" className={`w-full h-full block transition-opacity duration-300 ${gameState === 'playing' ? 'opacity-100 cursor-crosshair' : 'opacity-40'}`}>
                {/* 1. TOY STORY BACKGROUND */}
                <g style={{ opacity: currentLevel.id === 'toystory' ? 1 : 0, pointerEvents: currentLevel.id === 'toystory' ? 'auto' : 'none' }} className="transition-opacity duration-1000">
                  <rect width="800" height="450" fill="#22d3ee" />
                  <g fill="white" opacity="0.7">
                     <ellipse cx="150" cy="100" rx="40" ry="15" />
                     <ellipse cx="140" cy="90" rx="30" ry="20" />
                     <ellipse cx="160" cy="95" rx="25" ry="15" />

                     <ellipse cx="650" cy="150" rx="40" ry="15" />
                     <ellipse cx="640" cy="140" rx="30" ry="20" />
                     <ellipse cx="660" cy="145" rx="25" ry="15" />

                     <ellipse cx="350" cy="220" rx="40" ry="15" />
                     <ellipse cx="340" cy="210" rx="30" ry="20" />
                     <ellipse cx="360" cy="215" rx="25" ry="15" />
                  </g>
                  
                  {/* Window */}
                  <rect x="250" y="80" width="200" height="250" fill="#020617" rx="10" />
                  <rect x="260" y="90" width="180" height="230" fill="#38bdf8" />
                  <path d="M 260 250 Q 300 200 350 250 T 440 200 L 440 320 L 260 320 Z" fill="#4ade80" />
                  <rect x="250" y="80" width="200" height="250" fill="none" stroke="#f8fafc" strokeWidth="12" rx="10" />
                  <rect x="344" y="80" width="12" height="250" fill="#f8fafc" />
                  <rect x="250" y="199" width="200" height="12" fill="#f8fafc" />

                  {/* Floor */}
                  <rect y="450" width="800" height="150" fill="#d97706" />
                  <rect y="450" width="800" height="150" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="800,20" />
                  <path d="M 0 490 L 800 490 M 0 530 L 800 530 M 0 570 L 800 570" stroke="#b45309" strokeWidth="2" />

                  {/* Bookshelf */}
                  <g transform="translate(680, 100)">
                     <rect x="0" y="0" width="100" height="350" fill="#fcd34d" />
                     <rect x="0" y="80" width="100" height="10" fill="#f59e0b" />
                     <rect x="0" y="180" width="100" height="10" fill="#f59e0b" />
                     <rect x="0" y="280" width="100" height="10" fill="#f59e0b" />
                     {/* Books */}
                     <rect x="10" y="20" width="15" height="60" fill="#ef4444" />
                     <rect x="30" y="30" width="15" height="50" fill="#3b82f6" />
                     {/* Army Man */}
                     <path d="M 20 170 L 30 150 L 40 170 Z" fill="#166534" />
                     <rect x="15" y="170" width="30" height="5" fill="#166534" />
                     <circle cx="30" cy="140" r="5" fill="#166534" />
                     {/* Etch A Sketch */}
                     <rect x="15" y="230" width="50" height="40" fill="#ef4444" rx="4" />
                     <rect x="25" y="235" width="30" height="25" fill="#e5e5e5" />
                     <circle cx="20" cy="265" r="3" fill="#f8fafc" />
                     <circle cx="60" cy="265" r="3" fill="#f8fafc" />
                  </g>

                  {/* Bed */}
                  <g transform="translate(40, 280)">
                     {/* Headboard */}
                     <rect x="0" y="0" width="40" height="170" fill="#7f1d1d" rx="8" />
                     <rect x="10" y="10" width="20" height="150" fill="#991b1b" rx="4" />
                     {/* Mattress */}
                     <rect x="20" y="120" width="300" height="50" fill="#e2e8f0" rx="10" />
                     {/* Blanket */}
                     <rect x="120" y="115" width="210" height="60" fill="#1d4ed8" rx="8" />
                     {/* Stars on blanket */}
                     <g fill="#fde047" transform="scale(0.8) translate(160, 160)">
                        <polygon points="10,0 13,7 20,7 15,12 17,20 10,15 3,20 5,12 0,7 7,7" />
                        <polygon points="50,15 53,22 60,22 55,27 57,35 50,30 43,35 45,27 40,22 47,22" />
                        <polygon points="100,5 103,12 110,12 105,17 107,25 100,20 93,25 95,17 90,12 97,12" />
                     </g>
                     {/* Pillow */}
                     <ellipse cx="70" cy="115" rx="35" ry="15" fill="#f8fafc" />
                     {/* Footboard */}
                     <rect x="310" y="80" width="30" height="90" fill="#7f1d1d" rx="8" />
                  </g>

                  {/* Pixar Ball */}
                  <g transform="translate(450, 500)">
                     <circle cx="0" cy="0" r="25" fill="#fde047" />
                     <path d="M -25 0 A 25 15 0 0 1 25 0" stroke="#3b82f6" strokeWidth="6" fill="none" />
                     <path d="M -15 -10 L -5 -10 L 0 -18 L 5 -10 L 15 -10 L 8 -3 L 10 7 L 0 2 L -10 7 L -8 -3 Z" fill="#ef4444" transform="scale(0.8) translate(0, 0)" />
                  </g>

                  {/* Blocks */}
                  <g transform="translate(150, 520)">
                     <rect x="0" y="0" width="30" height="30" fill="#ef4444" />
                     <text x="6" y="22" fill="#f8fafc" fontSize="20" fontWeight="bold">A</text>
                     <rect x="35" y="-10" width="30" height="30" fill="#10b981" transform="rotate(15 50 10)" />
                     <text x="42" y="13" fill="#f8fafc" fontSize="20" fontWeight="bold" transform="rotate(15 50 10)">B</text>
                  </g>

                  {/* Toy Box & Alien */}
                  <g transform="translate(550, 380)">
                     <g opacity="0.6" transform="translate(0, 15)">
                       <ellipse cx="90" cy="25" rx="15" ry="10" fill="#16a34a" />
                       <path d="M 90 15 L 85 20 L 95 20 Z" fill="#16a34a" />
                       <circle cx="82" cy="23" r="3" fill="white" opacity="0.8" />
                       <circle cx="90" cy="22" r="3" fill="white" opacity="0.8" />
                       <circle cx="98" cy="23" r="3" fill="white" opacity="0.8" />
                       <circle cx="82" cy="23" r="1" fill="black" />
                       <circle cx="90" cy="22" r="1" fill="black" />
                       <circle cx="98" cy="23" r="1" fill="black" />
                     </g>
                     <rect x="20" y="50" width="140" height="100" fill="#b45309" rx="8" />
                     <rect x="30" y="60" width="120" height="80" fill="#92400e" rx="4" />
                     <text x="55" y="110" fill="#fcd34d" fontSize="28" fontWeight="900" fontFamily="sans-serif" letterSpacing="2">TOYS</text>
                  </g>
                </g>

                {/* 2. TANGLED BACKGROUND */}
                <g style={{ opacity: currentLevel.id === 'tangled' ? 1 : 0, pointerEvents: currentLevel.id === 'tangled' ? 'auto' : 'none' }} className="transition-opacity duration-1000">
                  <rect width="800" height="600" fill="#1e1b4b" />
                  <g fill="white">
                     <circle cx="100" cy="50" r="1.5" opacity="0.8" />
                     <circle cx="300" cy="80" r="1" opacity="0.6" />
                     <circle cx="500" cy="40" r="2" opacity="0.9" />
                     <circle cx="700" cy="90" r="1.5" opacity="0.5" />
                     <circle cx="200" cy="150" r="1" opacity="0.7" />
                     <circle cx="600" cy="180" r="1.5" opacity="0.8" />
                  </g>
                  <rect x="100" y="200" width="150" height="400" fill="#312e81" />
                  <polygon points="75,200 275,200 175,50" fill="#4c1d95" />
                  <rect x="150" y="250" width="50" height="70" fill="#fde047" rx="25" />
                  <rect x="400" y="100" width="15" height="20" fill="#fde047" rx="2" opacity="0.8" />
                  <rect x="700" y="250" width="20" height="30" fill="#fde047" rx="3" opacity="0.6" />
                  <g transform="translate(560, 180) scale(0.3)" opacity="0.6">
                     <rect x="-15" y="-20" width="30" height="40" fill="#fde047" rx="4" />
                     <circle cx="0" cy="0" r="30" fill="#fde047" opacity="0.4" filter="blur(10px)" />
                  </g>
                </g>

                {/* 3. FROZEN BACKGROUND */}
                <g style={{ opacity: currentLevel.id === 'frozen' ? 1 : 0, pointerEvents: currentLevel.id === 'frozen' ? 'auto' : 'none' }} className="transition-opacity duration-1000">
                  <rect width="800" height="600" fill="#082f49" />
                  <polygon points="-100,600 200,200 450,600" fill="#0284c7" />
                  <polygon points="350,600 600,100 850,600" fill="#0ea5e9" />
                  <polygon points="150,600 400,300 650,600" fill="#38bdf8" />
                  <path d="M 0 500 Q 400 400 800 500 L 800 600 L 0 600 Z" fill="#bae6fd" />
                  <g transform="translate(400, 360) scale(0.4)" stroke="#e0f2fe" strokeWidth="3" opacity="0.3">
                     <line x1="0" y1="-20" x2="0" y2="20" />
                     <line x1="-17" y1="-10" x2="17" y2="10" />
                     <line x1="-17" y1="10" x2="17" y2="-10" />
                  </g>
                </g>

                {/* 4. LUCA BACKGROUND */}
                <g style={{ opacity: currentLevel.id === 'luca' ? 1 : 0, pointerEvents: currentLevel.id === 'luca' ? 'auto' : 'none' }} className="transition-opacity duration-1000">
                  <rect width="800" height="600" fill="#0369a1" />
                  <path d="M 0 550 Q 200 450 400 550 T 800 480 L 800 600 L 0 600 Z" fill="#d97706" />
                  <path d="M 100 600 Q 120 450 90 350" stroke="#15803d" strokeWidth="15" fill="none" strokeLinecap="round" />
                  <path d="M 700 600 Q 650 450 720 300" stroke="#166534" strokeWidth="20" fill="none" strokeLinecap="round" />
                  <g transform="translate(230, 460) scale(0.6)" opacity="0.5">
                     <path d="M 15 15 C 5 -10, 25 -15, 25 15 Z" fill="#0369a1" />
                     <path d="M 18 5 L 22 0" stroke="#075985" strokeWidth="2" />
                  </g>
                  <ellipse cx="210" cy="540" rx="80" ry="50" fill="#475569" />
                  <ellipse cx="300" cy="560" rx="60" ry="40" fill="#334155" />
                  <g transform="translate(500, 500) scale(0.8)" opacity="0.6">
                     <circle cx="0" cy="30" r="20" fill="#1e293b" />
                     <circle cx="100" cy="30" r="20" fill="#1e293b" />
                     <rect x="20" y="10" width="60" height="20" fill="#ef4444" rx="10" />
                     <path d="M 80 15 L 90 -10 L 70 -10 Z" fill="#ef4444" />
                  </g>
                </g>

                {/* 5. EASTER EGG (DETECTIVE ROOM) */}
                <g style={{ opacity: currentLevel.id === 'easteregg' ? 1 : 0, pointerEvents: currentLevel.id === 'easteregg' ? 'auto' : 'none' }} className="transition-opacity duration-1000">
                  <rect width="800" height="450" fill="#1e1b4b" />
                  <rect y="450" width="800" height="150" fill="#0f172a" />
                  
                  <rect x="250" y="80" width="200" height="250" fill="#020617" rx="10" />
                  <circle cx="280" cy="120" r="2" fill="white" opacity="0.8" />
                  <circle cx="400" cy="180" r="2.5" fill="white" opacity="0.6" />
                  <circle cx="320" cy="250" r="1.5" fill="white" opacity="0.9" />
                  <rect x="250" y="80" width="200" height="250" fill="none" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="12" rx="10" />
                  <rect x="344" y="80" width="12" height="250" fill="#ffffff" fillOpacity="0.1" />
                  <rect x="250" y="199" width="200" height="12" fill="#ffffff" fillOpacity="0.1" />

                  <g transform="translate(40, 350)">
                     <rect x="20" y="0" width="300" height="25" fill="#334155" rx="4" />
                     <rect x="40" y="25" width="20" height="200" fill="#0f172a" />
                     <rect x="280" y="25" width="20" height="200" fill="#0f172a" />
                     <rect x="120" y="-60" width="100" height="60" fill="#94a3b8" rx="6" />
                     <rect x="100" y="0" width="140" height="10" fill="#cbd5e1" rx="4" />
                  </g>

                  <g transform="translate(560, 160)">
                     <rect x="0" y="0" width="180" height="20" fill="#78350f" rx="6" />
                     <rect x="20" y="-80" width="30" height="80" fill="#ef4444" rx="3" />
                     <rect x="55" y="-70" width="25" height="70" fill="#3b82f6" rx="3" />
                     <polygon points="90,-60 115,-60 100,0 85,0" fill="#10b981" />
                     <g transform="translate(130, -35) scale(0.4)" opacity="0.7">
                        <ellipse cx="15" cy="18" rx="14" ry="18" fill="#fbcfe8" />
                        <path d="M 2 18 Q 15 8 28 18" stroke="#db2777" strokeWidth="3" fill="none"/>
                        <path d="M 5 26 Q 15 16 25 26" stroke="#f472b6" strokeWidth="3" fill="none"/>
                        <circle cx="22" cy="8" r="2" fill="white" opacity="0.6" />
                     </g>
                  </g>
                </g>
             </svg>
             
             {/* Target Interaction Overlay */}
             <AnimatePresence>
               {gameState === 'playing' && clicks.map((click, i) => (
                 <motion.div
                   key={i}
                   initial={{ scale: 0, opacity: 1 }}
                   animate={click.isHit ? { scale: 1, opacity: 0.8 } : { scale: 1, opacity: 0 }}
                   transition={click.isHit ? { type: 'spring' } : { duration: 1 }}
                   className={`absolute w-12 h-12 -ml-6 -mt-6 rounded-full border-[6px] pointer-events-none drop-shadow-xl ${click.isHit ? 'border-green-400 bg-green-400/20' : 'border-red-500'}`}
                   style={{ left: `${click.x}%`, top: `${click.y}%` }}
                 />
               ))}
             </AnimatePresence>
           </div>
        </div>

        {/* Sidebar */}
        <div className="w-full xl:w-80 flex flex-col gap-6 shrink-0 h-[500px] xl:h-auto">
          <div className="bg-white/5 border border-white/10 rounded-[40px] p-6 flex flex-col items-center justify-center text-center backdrop-blur-md">
             <div className="text-4xl font-black text-white">{clicks.length}</div>
             <div className="text-[10px] uppercase tracking-widest text-white/50 mt-1">Attempts Made</div>
          </div>
          
          <div className="flex-1 bg-white/5 border border-white/10 rounded-[40px] p-6 flex flex-col overflow-hidden backdrop-blur-md">
             <div className="flex items-center justify-between mb-4 shrink-0">
                <div className="flex items-center gap-2 text-indigo-300">
                  <ScanSearch className="w-4 h-4" />
                  <h3 className="text-xs font-bold uppercase tracking-widest">Targets</h3>
                </div>
                <div className="text-xs font-mono font-bold text-white/50">{targets.filter(t => t.found).length}/{targets.length}</div>
             </div>
             
             <div className="flex-1 overflow-y-auto space-y-3 pr-2">
               {gameState === 'playing' || gameState === 'won' ? targets.map(target => (
                 <div key={target.id} className={`p-4 rounded-2xl border transition-all ${target.found ? 'bg-green-500/10 border-green-500/30' : 'bg-white/5 border-white/10'}`}>
                   <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                         <span className="text-lg grayscale-0">{target.found ? target.icon : '❓'}</span>
                         <span className={`text-[10px] font-bold uppercase tracking-widest ${target.found ? 'text-green-400' : 'text-white/80'}`}>
                            {target.found ? target.name : 'Hidden Target'}
                         </span>
                      </div>
                      {!target.found && (
                         <button 
                           onClick={() => setActiveHint(activeHint === target.id ? null : target.id)}
                           className="text-[10px] uppercase font-bold text-pink-400 hover:text-pink-300 transition-colors"
                         >
                           {activeHint === target.id ? 'Hide Clue' : 'Clue?'}
                         </button>
                      )}
                      {target.found && (
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                      )}
                   </div>
                   {!target.found && activeHint === target.id && (
                     <motion.div 
                       initial={{ opacity: 0, height: 0 }} 
                       animate={{ opacity: 1, height: 'auto' }} 
                       className="mt-3 text-[11px] text-white/60 font-mono leading-relaxed border-t border-white/10 pt-3"
                     >
                       {target.hint}
                     </motion.div>
                   )}
                 </div>
               )) : (
                 <div className="h-full flex items-center justify-center text-center">
                   <p className="text-xs text-white/30 uppercase tracking-widest font-bold">Start scanning to view targets</p>
                 </div>
               )}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

