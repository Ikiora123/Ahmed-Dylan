
import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, Message } from '../types';
import { generateSpiritualAdvice } from '../services/geminiService';

interface Props {
  user: UserProfile;
}

const Messaging: React.FC<Props> = ({ user }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'SYSTEM',
      content: `[ ALERTE SYSTÈME ]\n\nÉveillé ${user.pseudo}, votre progression spirituelle est surveillée. Votre combat contre ${user.weakness.toUpperCase()} nécessite un apport de mana constant. Comment le système peut-il vous assister ?`,
      timestamp: new Date(),
      isAi: true
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: user.pseudo,
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    const advice = await generateSpiritualAdvice(user.weakness, inputValue);
    
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      sender: 'SYSTEM',
      content: `[ ANALYSE TERMINÉE ]\n\n${advice}`,
      timestamp: new Date(),
      isAi: true
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <div className="max-w-3xl mx-auto bg-black border border-cyan-900/30 rounded-lg flex flex-col h-[700px] overflow-hidden shadow-2xl relative">
      <div className="absolute inset-0 bg-cyan-950/5 pointer-events-none"></div>

      <div className="bg-black/60 border-b border-cyan-900/30 p-5 flex items-center justify-between relative z-10 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 border border-cyan-500/40 rounded flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-cyan-500/10 animate-pulse"></div>
            <span className="relative z-10 text-xl text-cyan-400">⚡</span>
          </div>
          <div>
            <h3 className="font-system font-black text-white italic text-lg uppercase leading-none tracking-tighter">MENTOR SYSTÈME</h3>
            <p className="text-[9px] font-system text-cyan-500 uppercase tracking-widest mt-1 animate-pulse">Synchronisation Directe : ACTIVE</p>
          </div>
        </div>
        <div className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded text-[8px] font-system font-black text-cyan-400 uppercase tracking-widest">
            CANAL PRIVÉ
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 p-8 overflow-y-auto space-y-6 bg-[#0d0d0f] relative">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.isAi ? 'justify-start' : 'justify-end'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`max-w-[85%] p-5 rounded relative ${
              msg.isAi 
                ? 'bg-cyan-950/20 border border-cyan-500/30 text-cyan-50' 
                : 'bg-white/5 border border-white/10 text-slate-100'
            }`}>
              {msg.isAi && <div className="absolute -top-2 left-4 px-2 bg-cyan-500 text-black text-[8px] font-system font-black uppercase">SYSTÈME INFO</div>}
              {!msg.isAi && <div className="absolute -top-2 right-4 px-2 bg-white/20 text-white text-[8px] font-system font-black uppercase">ÉVEILLÉ</div>}
              
              <div className={`text-sm leading-relaxed whitespace-pre-wrap font-medium ${msg.isAi ? 'font-system tracking-tight' : ''}`}>
                {msg.content}
              </div>
              
              <div className={`text-[8px] font-system mt-3 opacity-40 uppercase tracking-widest ${msg.isAi ? 'text-cyan-400' : 'text-slate-400'}`}>
                LOG_TS: {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-cyan-500/10 border border-cyan-500/20 p-4 rounded">
              <div className="flex gap-2">
                <div className="w-1 h-1 bg-cyan-500 rounded-full animate-pulse"></div>
                <div className="w-1 h-1 bg-cyan-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                <div className="w-1 h-1 bg-cyan-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-6 bg-black/60 border-t border-cyan-900/30 flex gap-4 relative z-10">
        <div className="flex-1 relative">
            <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="COMMUNIQUER AVEC LE SYSTÈME..."
            className="w-full p-4 bg-white/5 border border-white/10 rounded font-system text-xs font-bold text-white uppercase placeholder-white/20 focus:outline-none focus:border-cyan-500 transition"
            />
        </div>
        <button 
          type="submit"
          className="bg-cyan-600/10 border border-cyan-500/50 text-cyan-400 p-4 rounded hover:bg-cyan-500 hover:text-black transition shadow-[0_0_15px_rgba(0,229,255,0.2)]"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </button>
      </form>
      
      <div className="h-1 w-full bg-cyan-500/10 overflow-hidden">
         <div className="h-full bg-cyan-500 w-1/4 animate-[move_3s_linear_infinite]"></div>
      </div>
    </div>
  );
};

export default Messaging;
