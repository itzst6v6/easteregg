import { useState } from 'react';
import Hero from './components/Hero';
import Team from './components/Team';
import Movies from './components/Movies';
import Game from './components/Game';
import Menu from './components/Menu';

export default function App() {
  const [view, setView] = useState<'title' | 'menu' | 'movies' | 'team' | 'game'>('title');

  return (
    <div className="relative h-screen w-screen bg-[#020617] font-sans text-slate-100 selection:bg-pink-500/30 overflow-hidden flex flex-col">
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-pink-600 rounded-full blur-[150px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-amber-500 rounded-full blur-[130px]"></div>
      </div>
      
      <div className="relative z-10 flex flex-col h-full w-full">
        {view === 'title' && <Hero onStart={() => setView('menu')} />}
        {view === 'menu' && <Menu onViewChange={setView} />}
        {view === 'movies' && <Movies onBack={() => setView('menu')} />}
        {view === 'team' && <Team onBack={() => setView('menu')} />}
        {view === 'game' && <Game onBack={() => setView('menu')} />}
      </div>
    </div>
  );
}
