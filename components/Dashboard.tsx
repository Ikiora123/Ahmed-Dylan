
import React, { useState } from 'react';
import { UserProfile } from '../types';
import Sidebar from './Sidebar';
import Profile from './Profile';
import BibleReader from './BibleReader';
import ChallengesList from './ChallengesList';
import Messaging from './Messaging';
import { getRankByLevel } from '../constants';

interface Props {
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

const Dashboard: React.FC<Props> = ({ user, onUpdateUser }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'bible' | 'challenges' | 'profile' | 'messages'>('home');

  const addXp = (amount: number, challengeId?: string) => {
    const newXp = user.xp + amount;
    const newLevel = Math.floor(newXp / 1000) + 1;
    const newRank = getRankByLevel(newXp);
    const updatedUser = {
      ...user,
      xp: newXp,
      level: newLevel,
      rank: newRank,
      completedChallenges: challengeId ? [...user.completedChallenges, challengeId] : user.completedChallenges
    };
    onUpdateUser(updatedUser);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#0a0a0c] text-slate-200">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-h-screen relative">
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-blue-900/5 rounded-full blur-[150px] pointer-events-none"></div>

        {activeTab === 'home' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
            <header className="system-bg-glass system-border p-8 rounded-lg relative overflow-hidden glow-blue">
              <div className="absolute top-0 right-0 p-2 text-[10px] font-system text-cyan-500/40 uppercase">Statut : En Ligne</div>
              <div className="relative z-10">
                <h1 className="text-3xl font-system font-black tracking-tighter text-white">BIENVENUE, <span className="text-cyan-400 glow-text">{user.pseudo.toUpperCase()}</span></h1>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs font-system font-bold text-cyan-500 uppercase tracking-widest">Classe Actuelle :</span>
                  <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-system font-black rounded uppercase glow-text">
                    {user.rank}
                  </span>
                </div>
                
                <div className="mt-8 space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-system font-bold text-cyan-500 uppercase">Évolution de Puissance</span>
                    <span className="text-xs font-system font-bold text-white">{user.xp} <span className="text-cyan-500">XP TOTAL</span></span>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="bg-gradient-to-r from-cyan-600 to-blue-400 h-full transition-all duration-1000 shadow-[0_0_10px_rgba(6,182,212,0.5)]" 
                      style={{ width: `${Math.min((user.xp / 10000) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-[9px] text-slate-500 uppercase text-right">Seuil Rang S : 10,000 XP</p>
                </div>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div 
                onClick={() => setActiveTab('challenges')}
                className="group relative h-48 bg-black border border-white/10 rounded-lg overflow-hidden cursor-pointer hover:border-cyan-500/50 transition duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 group-hover:opacity-100 transition duration-500"></div>
                <div className="absolute top-4 left-4">
                  <h3 className="text-xl font-system font-black text-white glow-text italic">SALLE DES QUÊTES</h3>
                  <p className="text-[10px] font-system text-indigo-400 uppercase tracking-widest mt-1">Gagnez de la puissance</p>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="text-4xl filter grayscale group-hover:grayscale-0 transition duration-500">⚔️</span>
                </div>
              </div>

              <div 
                onClick={() => setActiveTab('bible')}
                className="group relative h-48 bg-black border border-white/10 rounded-lg overflow-hidden cursor-pointer hover:border-amber-500/50 transition duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 to-orange-900/10 group-hover:opacity-100 transition duration-500"></div>
                <div className="absolute top-4 left-4">
                  <h3 className="text-xl font-system font-black text-white italic">GRIMOIRE SACRÉ</h3>
                  <p className="text-[10px] font-system text-amber-400 uppercase tracking-widest mt-1">Ancien & Nouveau Testament</p>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="text-4xl filter grayscale group-hover:grayscale-0 transition duration-500">📖</span>
                </div>
              </div>
            </div>

            <div className="system-bg-glass system-border p-6 rounded-lg">
                <h4 className="text-[10px] font-system font-black text-cyan-500 uppercase tracking-widest mb-4 italic">Guilde des Éveillés</h4>
                <div className={`flex items-center justify-between ${user.xp < 10000 ? 'opacity-50' : ''}`}>
                    <p className="text-xs text-slate-400 font-system uppercase">
                      {user.xp < 10000 ? 'CRÉATION DE GUILDE BLOQUÉE' : 'ACCÈS AU CENTRE DE GUILDE ACTIVÉ'}
                    </p>
                    <span className="text-xs font-system font-bold text-white">
                      {user.xp < 10000 ? 'Rang S Requis (10k XP)' : '✓ DISPONIBLE'}
                    </span>
                </div>
                {user.xp >= 10000 && (
                  <button className="mt-4 w-full py-2 bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 font-system text-[10px] font-bold uppercase hover:bg-cyan-500 hover:text-black transition">
                    Gérer ma Guilde
                  </button>
                )}
            </div>
          </div>
        )}

        {activeTab === 'bible' && <BibleReader />}
        {activeTab === 'challenges' && <ChallengesList user={user} onComplete={addXp} />}
        {activeTab === 'profile' && <Profile user={user} />}
        {activeTab === 'messages' && <Messaging user={user} />}
      </main>
    </div>
  );
};

export default Dashboard;
