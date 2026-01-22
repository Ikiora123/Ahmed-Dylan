
import React, { useState, useEffect } from 'react';
import { BIBLE_BOOKS } from '../constants';
import { getVerseContent } from '../services/geminiService';

const BibleReader: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState(BIBLE_BOOKS[4]); // Jean
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBible = async () => {
      setLoading(true);
      const text = await getVerseContent(selectedBook.name, selectedChapter);
      setContent(text);
      setLoading(false);
    };
    fetchBible();
  }, [selectedBook, selectedChapter]);

  return (
    <div className="max-w-4xl mx-auto bg-black/60 border border-amber-900/30 rounded-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-500">
      <div className="p-6 border-b border-amber-900/30 bg-black/40 flex flex-wrap gap-6 items-center">
        <div className="flex items-center gap-3 mr-auto">
            <div className="w-10 h-10 border border-amber-500/30 rounded flex items-center justify-center text-amber-500">📖</div>
            <div>
                <h2 className="text-lg font-system font-black text-amber-500 italic uppercase leading-none">ARCHIVES DIVINES</h2>
                <span className="text-[9px] font-system text-amber-500/40 uppercase tracking-widest">Accès aux scripts de l'Éternel</span>
            </div>
        </div>

        <div className="flex gap-4">
            <select 
            value={selectedBook.name}
            onChange={(e) => {
                const b = BIBLE_BOOKS.find(book => book.name === e.target.value);
                if (b) {
                    setSelectedBook(b);
                    setSelectedChapter(1);
                }
            }}
            className="bg-black/60 border border-amber-900/50 p-2 text-[10px] font-system font-black text-amber-400 outline-none rounded uppercase focus:border-amber-500 transition"
            >
            {BIBLE_BOOKS.map(b => <option key={b.name} value={b.name}>{b.name}</option>)}
            </select>

            <select 
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(parseInt(e.target.value))}
            className="bg-black/60 border border-amber-900/50 p-2 text-[10px] font-system font-black text-amber-400 outline-none rounded uppercase focus:border-amber-500 transition w-32"
            >
            {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map(c => (
                <option key={c} value={c}>CHAPITRE {c}</option>
            ))}
            </select>
        </div>
      </div>

      <div className="p-10 min-h-[500px] relative">
        <div className="absolute top-10 right-10 opacity-5 pointer-events-none">
            <span className="text-[200px] font-serif-holy italic text-amber-500">✞</span>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="w-12 h-12 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
            <p className="font-system text-[10px] font-black text-amber-500/60 uppercase tracking-[0.4em] animate-pulse">Extraction de données sacrées...</p>
          </div>
        ) : (
          <div className="relative z-10 font-serif-holy text-xl leading-relaxed text-amber-50/80 first-letter:text-5xl first-letter:text-amber-500 first-letter:font-black first-letter:mr-3 whitespace-pre-wrap">
            {content}
          </div>
        )}
      </div>

      <div className="p-4 bg-amber-950/10 border-t border-amber-900/20 text-center">
         <span className="text-[8px] font-system text-amber-500/30 uppercase tracking-[0.5em]">FIN DE TRANSMISSION - KADOSH KADOSH KADOSH</span>
      </div>
    </div>
  );
};

export default BibleReader;
