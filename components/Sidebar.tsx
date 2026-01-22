
import React from 'react';

interface Props {
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

const Sidebar: React.FC<Props> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'home', icon: '🏠', label: 'ACCUEIL' },
    { id: 'bible', icon: '📖', label: 'BIBLE' },
    { id: 'challenges', icon: '⚔️', label: 'QUÊTES' },
    { id: 'messages', icon: '💬', label: 'MESSAGES' },
    { id: 'profile', icon: '👤', label: 'STATUT' },
  ];

  return (
    <nav className="w-full md:w-24 lg:w-64 bg-[#0d0d0f] border-r border-white/5 flex md:flex-col items-center py-6 sticky top-0 z-50">
      <div className="hidden md:block px-6 mb-12 text-center w-full">
        <h2 className="text-xl font-system font-black tracking-tighter text-cyan-500 glow-text italic">SYSTEM</h2>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent mt-2"></div>
      </div>
      
      <div className="flex md:flex-col w-full justify-around md:justify-start px-3 space-y-0 md:space-y-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`group flex flex-col md:flex-row items-center p-3 rounded-lg transition duration-300 w-full ${
              activeTab === item.id 
                ? 'bg-cyan-500/10 border border-cyan-500/30' 
                : 'hover:bg-white/5 border border-transparent'
            }`}
          >
            <span className={`text-xl md:mr-3 transition ${activeTab === item.id ? 'scale-110 drop-shadow-[0_0_8px_rgba(0,229,255,0.5)]' : 'opacity-40 grayscale group-hover:opacity-100 group-hover:grayscale-0'}`}>
              {item.icon}
            </span>
            <span className={`hidden lg:block text-[10px] font-system font-bold uppercase tracking-wider ${
              activeTab === item.id ? 'text-cyan-400' : 'text-slate-500'
            }`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <div className="hidden md:flex flex-col items-center mt-auto w-full px-4 gap-2">
        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-cyan-500 w-2/3 animate-pulse"></div>
        </div>
        <span className="text-[8px] font-system text-slate-600 uppercase">Mana Sync : 64%</span>
      </div>
    </nav>
  );
};

export default Sidebar;
