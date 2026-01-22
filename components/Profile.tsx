
import React from 'react';
import { UserProfile, Rank } from '../types';
import { getRankByLevel } from '../constants';

interface Props {
  user: UserProfile;
}

const Profile: React.FC<Props> = ({ user }) => {
  const stats = [
    { label: 'QUÊTES', value: user.completedChallenges.length, icon: '⚔️' },
    { label: 'NIVEAU', value: user.level, icon: '⚡' },
    { label: 'PUISSANCE', value: user.xp, icon: '🔥' },
    { label: 'RANG', value: getRankByLevel(user.xp).includes('Rang S') ? 'S' : (getRankByLevel(user.xp).includes('Nation') ? 'Nation' : getRankByLevel(user.xp).split(':')[0].split(' ')[1]), icon: '🏆' },
  ];

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-700 pb-20">
      <div className="system-bg-glass border border-white/10 rounded-lg overflow-hidden mb-8 glow-blue scanline-effect relative">
        <div className="h-48 bg-gradient-to-r from-slate-950 via-cyan-900/40 to-slate-950 relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="absolute -bottom-16 left-12 p-1 bg-[#0a0a0c] border border-cyan-500/30 rounded shadow-2xl">
            <div className="w-32 h-32 bg-slate-900 flex items-center justify-center text-5xl relative overflow-hidden group">
              {user.avatar ? (
                <img src={user.avatar} alt="Profil" className="w-full h-full object-cover" />
              ) : (
                <span className="relative z-10 drop-shadow-[0_0_10px_rgba(0,229,255,0.5)]">👤</span>
              )}
              <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/10 transition"></div>
            </div>
          </div>
          <div className="absolute top-4 right-6">
             <span className="text-[10px] font-system font-black text-cyan-500/40 uppercase tracking-[0.3em]">Player Status Interface v.5.0</span>
          </div>
        </div>
        
        <div className="pt-20 pb-10 px-12 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-system font-black text-white tracking-tighter italic glow-text uppercase">{user.pseudo}</h1>
            <div className="flex items-center gap-3">
               <span className="text-xs font-system font-black text-cyan-500/80 uppercase">TITRE :</span>
               <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-system font-black rounded uppercase">
                {getRankByLevel(user.xp)}
               </span>
            </div>
          </div>
          <div className="flex gap-3">
             <div className="text-right">
                <p className="text-[9px] font-system font-bold text-slate-500 uppercase">Synchronisation</p>
                <p className="text-xs font-system font-black text-cyan-400">OPTIMISÉE</p>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-black/60 border border-white/5 p-6 rounded text-center group hover:border-cyan-500/30 transition">
            <div className="text-2xl mb-3 opacity-40 group-hover:scale-110 group-hover:opacity-100 transition duration-300">{stat.icon}</div>
            <div className="text-2xl font-system font-black text-white tracking-tighter uppercase">{stat.value}</div>
            <div className="text-[9px] font-system font-black text-cyan-500/50 uppercase tracking-[0.2em] mt-2 group-hover:text-cyan-400 transition">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-black/60 border border-white/10 p-8 rounded-lg">
          <h3 className="text-sm font-system font-black text-cyan-500 uppercase tracking-widest mb-6 italic border-b border-white/5 pb-2">Rapport d'Habitudes</h3>
          <ul className="space-y-4">
            <li className="flex justify-between items-center p-4 bg-white/5 rounded border border-white/5">
              <span className="text-xs font-system text-slate-400 uppercase">COMMUNICATION (Prière)</span>
              <span className="font-system font-bold text-white italic">{user.prayerFrequency}</span>
            </li>
            <li className="flex justify-between items-center p-4 bg-white/5 rounded border border-white/5">
              <span className="text-xs font-system text-slate-400 uppercase">ABSORPTION (Méditation)</span>
              <span className="font-system font-bold text-white italic">{user.meditationFrequency}</span>
            </li>
            <li className="flex justify-between items-center p-4 bg-white/5 rounded border border-white/5">
              <span className="text-xs font-system text-slate-400 uppercase">RESTRICTION (Jeûne)</span>
              <span className="font-system font-bold text-white italic">{user.fastingFrequency}</span>
            </li>
          </ul>
        </div>

        <div className="bg-red-900/10 border border-red-500/30 p-8 rounded-lg relative overflow-hidden group">
          <h3 className="text-sm font-system font-black text-red-500 uppercase tracking-widest mb-2 italic border-b border-red-500/20 pb-2">Cible d'Extermination</h3>
          <p className="text-2xl font-system font-black text-white uppercase italic mt-4 glow-text">{user.weakness}</p>
          <p className="text-[11px] font-medium text-slate-400 mt-4 leading-relaxed uppercase">
            "Ma grâce te suffit, car ma puissance s'accomplit dans la faiblesse." - 2 CORINTHIENS 12:9
          </p>
          
          <div className="mt-10">
            <div className="flex items-center justify-between mb-2">
              <div className="text-[9px] font-system font-black text-red-500/50 uppercase tracking-widest">Contrôle de l'Anomalie</div>
              <div className="text-xs font-system font-black text-red-500">{(user.level * 3) % 100}%</div>
            </div>
            <div className="w-full bg-red-950/40 rounded-full h-2 overflow-hidden border border-red-500/20">
              <div className="bg-gradient-to-r from-red-900 to-red-600 h-full transition-all duration-1000 shadow-[0_0_10px_rgba(239,68,68,0.5)]" style={{ width: `${(user.level * 3) % 100}%` }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
