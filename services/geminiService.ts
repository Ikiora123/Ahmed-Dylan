
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateSpiritualAdvice(weakness: string, context: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Tu es un mentor spirituel chrétien. L'utilisateur veut dominer son "péché mignon" : ${weakness}. Context: ${context}. Donne un conseil biblique court et encourageant.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Que le Seigneur te fortifie dans ton combat quotidien. Médite sur Philippiens 4:13.";
  }
}

export async function getVerseContent(book: string, chapter: number) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Donne un résumé détaillé des versets clés de ${book} chapitre ${chapter} de la Bible (Louis Segond). Formate clairement avec des numéros de versets.`,
    });
    return response.text;
  } catch (error) {
    return "Impossible de charger le contenu de la Bible pour le moment.";
  }
}

export async function generateChallenge(type: 'Daily' | 'Extreme', xpTotal: number) {
  try {
    const isVeryHard = xpTotal > 5000;
    const difficultyText = type === 'Extreme' ? 'Légendaire et très difficile' : (isVeryHard ? 'Difficile' : 'Moyen');
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Génère un défi ${type === 'Extreme' ? 'extrême inspiré d\'un héros biblique' : 'quotidien chrétien'} de difficulté ${difficultyText}. L'utilisateur a déjà ${xpTotal} XP.
      Format JSON: { "title": "...", "description": "...", "xp": 100, "character": "..." (optionnel) }`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return { title: "Prière Intensive", description: "Priez pendant 30 minutes sans interruption.", xp: 50 };
  }
}
