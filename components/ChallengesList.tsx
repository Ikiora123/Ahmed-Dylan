
import React, { useState, useEffect } from 'react';
import { UserProfile, Challenge } from '../types';
import { INITIAL_EXTREME_CHALLENGES } from '../constants';
import { generateChallenge } from '../services/geminiService';

interface Props {
  user: UserProfile;
  onComplete: (xp: number, id: string) => void;
}

const ChallengesList: React.FC<Props> = ({ user, onComplete }) => {
  const [dailyChallenges, setDailyChallenges] = useState<Challenge[]>([]);
  const [extremeChallenges, setExtremeChallenges] = useState<Challenge[]>(INITIAL_EXTREME_CHALLENGES);
  const [loading, setLoading] = useState(true);
  const [activeExtremeId, setActiveExtremeId] = useState<string | null>(null);
  const [focusWarning, setFocusWarning] = useState(false);

  useEffect(() => {
    const fetchDailies = async () => {
      setLoading(true);
      const challenges = await Promise.all([
        generateChallenge('Daily', user.xp),
        generateChallenge('Daily', user.xp)
      ]);
      setDailyChallenges(challenges.map((c, i) => ({
        ...c,
        id: `daily-${Date.now()}-${i}`,
        category: 'Daily',
        difficulty: user.xp > 5000 ? 'Difficile' : 'Moyen',
        xpReward: c.xp || 50
      })));
      setLoading(false);
    };
    fetchDailies();
  }, [user.completedChallenges.length]);

  // Focus Mode Logic
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (activeExtremeId && document.visibilityState === 'hidden') {
        setFocusWarning(true);
      }
    };
    const handleBlur = () => {
        if (activeExtremeId) setFocusWarning(true);
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
    };
  }, [activeExtremeId]);

  const startExtremeChallenge = (id: string) => {
      if (window.confirm("ALERTE SYSTÈME : Ce défi nécessite un FOCUS TOTAL. Quitter l'app = ÉCHEC. Commencer ?")) {
          setActiveExtremeId(id);
      }
  };

  const completeChallenge = async (xp: number, id: string, category: 'Daily' | 'Extreme') => {
      onComplete(xp, id);
      setActiveExtremeId(null);
      setFocusWarning(false);

      if (category === 'Extreme') {
        // Générer un nouveau défi encore plus dur
        const nextHard = await generateChallenge('Extreme', user.xp + xp);
        setExtremeChallenges(prev => [...prev, {
          ...nextHard,
          id: `ext-${Date.now()}`,
          category: 'Extreme',
          difficulty: 'Légendaire',
          xpReward: (nextHard.xp || 500) + 150 // On corse la récompense et donc la difficulté
        }]);
      }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {focusWarning && (
          <div className="fixed inset-0 z-[100] bg-red-950/95 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in-95 backdrop-blur-xl border-4 border-red-500">
              <h2 className="text-5xl font-system font-black text-red-500 mb-6 italic uppercase glow-text">RUPTURE DE FOCUS</h2>
              <p className="text-white text-xl max-w-lg font-bold">Le SYSTÈME a détecté une distraction. L'épreuve est annulée et votre progression est gelée.</p>
              <button 
                onClick={() => setFocusWarning(false)}
                className="mt-12 px-12 py-4 bg-red-600 text-white font-system font-black uppercase rounded shadow-lg shadow-red-900/50 hover:bg-red-500 transition"
              >
                Tenter de se reconnecter
              </button>
          </div>
      )}

      <section>
        <div className="flex items-center justify-between mb-8 border-l-4 border-cyan-500 pl-4">
          <div>
            <h2 className="text-2xl font-system font-black text-white italic uppercase tracking-tighter">LISTE DES QUÊTES</h2>
            <p className="text-[10px] font-system text-cyan-500/60 uppercase mt-1">Le chemin vers le Rang National</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loading ? [1, 2].map(i => <div key={i} className="h-40 bg-white/5 border border-white/10 animate-pulse rounded-lg"></div>) : 
            dailyChallenges.map((challenge) => (
                <div key={challenge.id} className="system-bg-glass border border-white/10 p-6 rounded-lg group hover:border-cyan-500/50 transition">
                <h3 className="text-lg font-system font-black text-white group-hover:text-cyan-400 italic uppercase">{challenge.title}</h3>
                <p className="text-slate-400 text-xs mt-3 leading-relaxed">{challenge.description}</p>
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-cyan-400 font-system font-black text-sm">+{challenge.xpReward} XP</span>
                    <button 
                      disabled={user.completedChallenges.includes(challenge.id)}
                      onClick={() => completeChallenge(challenge.xpReward, challenge.id, 'Daily')}
                      className={`px-6 py-2 rounded font-system text-[10px] font-black uppercase transition ${
                        user.completedChallenges.includes(challenge.id) ? 'bg-white/5 text-slate-500' : 'bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500 hover:text-black'
                      }`}
                    >
                    {user.completedChallenges.includes(challenge.id) ? 'ACCOMPLI' : 'RELEVER'}
                    </button>
                </div>
                </div>
            ))}
        </div>
      </section>

      <section className="relative">
        <div className="flex items-center justify-between mb-8 border-l-4 border-red-500 pl-4">
          <div>
            <h2 className="text-2xl font-system font-black text-white italic uppercase tracking-tighter">QUÊTES DE CHANGEMENT DE CLASSE</h2>
            <p className="text-[10px] font-system text-red-500/60 uppercase mt-1">ÉVÉNEMENTS UNIQUES ET ÉPIQUES</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 pb-12">
          {extremeChallenges.filter(c => !user.completedChallenges.includes(c.id)).map((challenge) => (
            <div key={challenge.id} className={`bg-black/60 border p-8 rounded-lg relative overflow-hidden group transition-all duration-500 ${activeExtremeId === challenge.id ? 'border-cyan-500 glow-blue' : 'border-red-900/30'}`}>
              <div className="absolute -right-10 -bottom-10 text-[100px] font-system font-black text-red-900/5 italic select-none">
                {challenge.character?.toUpperCase() || 'HÉROS'}
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-2 py-1 bg-red-600/10 border border-red-500/50 text-red-500 text-[9px] font-system font-black rounded uppercase">
                    {challenge.difficulty === 'Légendaire' ? '⚡ LÉGENDAIRE' : 'QUÊTE ROUGE'}
                  </span>
                  {activeExtremeId === challenge.id && <span className="text-cyan-400 text-[10px] font-system font-black animate-pulse">VERROUILLAGE DU SYSTÈME...</span>}
                </div>
                
                <h3 className="text-2xl font-system font-black text-white mb-4 italic uppercase tracking-tight">{challenge.title}</h3>
                <p className="text-slate-300 text-lg mb-8 leading-relaxed max-w-2xl font-medium">{challenge.description}</p>
                
                <div className="flex flex-wrap items-center gap-6">
                  <div className="bg-black/40 border border-white/5 px-5 py-3 rounded">
                    <span className="block text-[9px] text-slate-500 uppercase font-system font-bold mb-1">XP RÉCOMPENSE</span>
                    <span className="text-white font-system font-black text-2xl group-hover:text-red-400 transition">+{challenge.xpReward} XP</span>
                  </div>
                  
                  {activeExtremeId === challenge.id ? (
                      <button 
                        onClick={() => completeChallenge(challenge.xpReward, challenge.id, 'Extreme')}
                        className="ml-auto px-10 py-4 bg-green-600/20 border border-green-500/50 text-green-500 rounded font-system font-black uppercase hover:bg-green-500 hover:text-black transition glow-blue"
                      >
                        Valider l'Épreuve
                      </button>
                  ) : (
                    <button 
                        disabled={user.level < 10}
                        onClick={() => startExtremeChallenge(challenge.id)}
                        className={`ml-auto px-10 py-4 rounded font-system text-sm font-black transition duration-500 uppercase tracking-tighter border ${
                        user.level < 10 ? 'bg-white/5 border-white/10 text-slate-500' : 'bg-red-600/10 border border-red-500/50 text-red-500 hover:bg-red-600 hover:text-black shadow-[0_0_20px_rgba(239,68,68,0.2)]'
                        }`}
                    >
                        {user.level < 10 ? 'NIVEAU 10 REQUIS' : 'DÉMARRER L\'INSTANCED'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {extremeChallenges.filter(c => !user.completedChallenges.includes(c.id)).length === 0 && (
              <div className="text-center p-12 bg-white/5 border border-dashed border-white/10 rounded-lg">
                  <p className="font-system text-cyan-500 font-bold uppercase italic">En attente de nouvelles épreuves du Système...</p>
              </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ChallengesList;
