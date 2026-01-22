
export interface UserProfile {
  pseudo: string;
  recoveryEmail: string;
  prayerFrequency: string;
  meditationFrequency: string;
  fastingFrequency: string;
  weakness: string;
  xp: number;
  level: number;
  rank: string;
  completedChallenges: string[];
  avatar?: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  difficulty: 'Facile' | 'Moyen' | 'Difficile' | 'Extrême' | 'Légendaire';
  character?: string;
  category: 'Daily' | 'Extreme';
}

export interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: Date;
  isAi?: boolean;
}

export enum Rank {
  NOVICE = 'Rang E : Novice',
  DISCIPLE = 'Rang D : Disciple',
  GUERRIER = 'Rang C : Guerrier',
  APOTRE = 'Rang B : Apôtre',
  CONQUERANT = 'Rang A : Conquérant',
  MONARQUE = 'Rang S : Monarque de la Foi',
  NATION = 'Rang Spécial : Niveau National'
}
