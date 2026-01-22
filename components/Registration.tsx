
import React, { useState } from 'react';
import { UserProfile, Rank } from '../types';
import { getRankByLevel } from '../constants';

interface Props {
  onRegister: (user: UserProfile) => void;
}

const Registration: React.FC<Props> = ({ onRegister }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    pseudo: '',
    recoveryEmail: '',
    prayerFrequency: '',
    meditationFrequency: '',
    fastingFrequency: '',
    weakness: '',
    avatar: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: UserProfile = {
      ...formData,
      xp: 0,
      level: 1,
      rank: getRankByLevel(1),
      completedChallenges: []
    };
    onRegister(newUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#0a0a0c]">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px]"></div>

      <div className="system-bg-glass system-border rounded-lg w-full max-w-lg overflow-hidden relative z-10 glow-blue">
        <div className="border-b border-cyan-500/30 p-6 bg-black/40 text-center">
          <h1 className="text-xl font-system font-extrabold text-cyan-400 glow-text uppercase tracking-widest">Initialisation de votre Compte</h1>
          <p className="text-[11px] font-system text-slate-400 uppercase mt-1">Créez votre profil pour commencer l'aventure</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex flex-col items-center mb-6">
                <label className="cursor-pointer group relative">
                  <div className="w-24 h-24 rounded-full border-2 border-dashed border-cyan-500/50 overflow-hidden flex items-center justify-center bg-black/40 group-hover:border-cyan-400 transition">
                    {formData.avatar ? (
                      <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-cyan-500/50 text-xs text-center font-system">Ajouter Photo</span>
                    )}
                  </div>
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
              </div>

              <div>
                <label className="block text-xs font-system font-bold text-cyan-500 uppercase mb-1">Votre Pseudo</label>
                <input
                  required
                  name="pseudo"
                  value={formData.pseudo}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 p-3 text-white focus:border-cyan-500 outline-none transition rounded"
                  placeholder="Ex: David_Guerrier"
                />
              </div>
              <div>
                <label className="block text-xs font-system font-bold text-cyan-500 uppercase mb-1">Email de récupération</label>
                <input
                  required
                  type="email"
                  name="recoveryEmail"
                  value={formData.recoveryEmail}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 p-3 text-white focus:border-cyan-500 outline-none transition rounded"
                  placeholder="votre@email.com"
                />
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full py-4 bg-cyan-600/10 border border-cyan-500/50 text-cyan-400 font-system font-black hover:bg-cyan-500 hover:text-black transition uppercase tracking-widest glow-blue"
              >
                Continuer
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-sm font-system font-bold text-white uppercase tracking-wider text-center">Vos Habitudes Spirituelles</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-system font-bold text-cyan-500 uppercase mb-1">Fréquence de Prière</label>
                  <input
                    name="prayerFrequency"
                    value={formData.prayerFrequency}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 p-3 text-white focus:border-cyan-500 outline-none transition rounded"
                    placeholder="Ex: 3 fois par jour"
                  />
                </div>
                <div>
                  <label className="block text-xs font-system font-bold text-cyan-500 uppercase mb-1">Méditation (Quand et Combien)</label>
                  <input
                    name="meditationFrequency"
                    value={formData.meditationFrequency}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 p-3 text-white focus:border-cyan-500 outline-none transition rounded"
                    placeholder="Ex: 20 min le matin"
                  />
                </div>
                <div>
                  <label className="block text-xs font-system font-bold text-cyan-500 uppercase mb-1">Jours de Jeûne</label>
                  <input
                    name="fastingFrequency"
                    value={formData.fastingFrequency}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 p-3 text-white focus:border-cyan-500 outline-none transition rounded"
                    placeholder="Ex: Chaque vendredi"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3 border border-white/10 text-white/40 font-system uppercase text-xs"
                >
                  Retour
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="w-2/3 py-3 bg-cyan-600/10 border border-cyan-500/50 text-cyan-400 font-system font-black hover:bg-cyan-500 hover:text-black transition uppercase glow-blue"
                >
                  Suivant
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-sm font-system font-bold text-red-500 uppercase tracking-wider text-center">Votre Combat Personnel</h2>
              <p className="text-[11px] text-slate-400 text-center italic uppercase leading-relaxed">
                Quel est le défaut ou le péché que vous voulez dominer avec l'aide de Dieu ?
              </p>
              <div>
                <textarea
                  name="weakness"
                  required
                  value={formData.weakness}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-black/40 border border-red-500/20 p-3 text-white focus:border-red-500 outline-none transition rounded"
                  placeholder="Ex: La colère, l'impureté, la paresse..."
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-1/3 py-3 border border-white/10 text-white/40 font-system uppercase text-xs"
                >
                  Retour
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 bg-red-600/10 border border-red-500/50 text-red-500 font-system font-black hover:bg-red-500 hover:text-black transition uppercase shadow-[0_0_20px_rgba(239,68,68,0.2)]"
                >
                  Activer mon Profil
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Registration;
