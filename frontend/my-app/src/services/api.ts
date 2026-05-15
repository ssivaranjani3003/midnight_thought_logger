export interface Thought {
  id: number;
  content: string;
  mood: string;
  timestamp: string;
  tags?: string[];
  energy_level?: number;
  is_private?: boolean;
}

export interface Insights {
  mood_trends: Record<string, number>;
  peak_hours: Record<string, number>;
  themes: string[];
  weekly_moods: { day: string; mood: string; count: number }[];
  mood_transitions: { from: string; to: string; count: number }[];
  energy_correlation: { mood: string; avg_energy: number }[];
  thought_streak: number;
  sentiment_score: number;
}

const STORAGE_KEY = 'midnight_thoughts';

export const api = {
  getThoughts(): Thought[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  createThought(content: string, mood: string, energyLevel?: number, tags?: string[]): void {
    const thoughts = this.getThoughts();
    const newThought: Thought = {
      id: Date.now(),
      content,
      mood,
      timestamp: new Date().toISOString(),
      energy_level: energyLevel,
      tags: tags || [],
      is_private: false
    };
    thoughts.unshift(newThought);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(thoughts));
  },

  getInsights(): Insights {
    const thoughts = this.getThoughts();
    
    if (thoughts.length === 0) {
      return { mood_trends: {}, peak_hours: {}, themes: [], weekly_moods: [], mood_transitions: [], energy_correlation: [], thought_streak: 0, sentiment_score: 0 };
    }

    const moodCounts: Record<string, number> = {};
    const hourCounts: Record<string, number> = {};
    const words: string[] = [];

    thoughts.forEach(t => {
      moodCounts[t.mood] = (moodCounts[t.mood] || 0) + 1;
      
      const hour = new Date(t.timestamp).getHours();
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
      
      const matches = t.content.toLowerCase().match(/\b\w{4,}\b/g);
      if (matches) words.push(...matches);
    });

    const wordCounts: Record<string, number> = {};
    words.forEach(w => wordCounts[w] = (wordCounts[w] || 0) + 1);
    
    const stopWords = ['that', 'this', 'with', 'have', 'from', 'they', 'been', 'were', 'what', 'your'];
    const themes = Object.entries(wordCounts)
      .filter(([word]) => !stopWords.includes(word))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([word]) => word);

    const weeklyMoods = this.getWeeklyMoodAnalysis();
    const moodTransitions = this.getMoodTransitions();
    const energyCorrelation = this.getEnergyCorrelation();
    const thoughtStreak = this.getThoughtStreak();
    const sentimentScore = this.calculateSentimentScore();
    
    return { 
      mood_trends: moodCounts, 
      peak_hours: hourCounts, 
      themes, 
      weekly_moods: weeklyMoods,
      mood_transitions: moodTransitions,
      energy_correlation: energyCorrelation,
      thought_streak: thoughtStreak,
      sentiment_score: sentimentScore
    };
  },

  getWeeklyMoodAnalysis(): { day: string; mood: string; count: number }[] {
    const thoughts = this.getThoughts();
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const weekThoughts = thoughts.filter(t => new Date(t.timestamp) >= weekAgo);
    
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayMoods: Record<string, Record<string, number>> = {};
    
    weekThoughts.forEach(t => {
      const day = days[new Date(t.timestamp).getDay()];
      if (!dayMoods[day]) dayMoods[day] = {};
      dayMoods[day][t.mood] = (dayMoods[day][t.mood] || 0) + 1;
    });
    
    const result: { day: string; mood: string; count: number }[] = [];
    days.forEach(day => {
      if (dayMoods[day]) {
        Object.entries(dayMoods[day]).forEach(([mood, count]) => {
          result.push({ day, mood, count });
        });
      }
    });
    
    return result;
  },

  getMoodTransitions(): { from: string; to: string; count: number }[] {
    const thoughts = this.getThoughts();
    const transitions: Record<string, number> = {};
    
    for (let i = 0; i < thoughts.length - 1; i++) {
      const key = `${thoughts[i + 1].mood}→${thoughts[i].mood}`;
      transitions[key] = (transitions[key] || 0) + 1;
    }
    
    return Object.entries(transitions)
      .map(([key, count]) => {
        const [from, to] = key.split('→');
        return { from, to, count };
      })
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  },

  getEnergyCorrelation(): { mood: string; avg_energy: number }[] {
    const thoughts = this.getThoughts().filter(t => t.energy_level !== undefined);
    const moodEnergy: Record<string, number[]> = {};
    
    thoughts.forEach(t => {
      if (!moodEnergy[t.mood]) moodEnergy[t.mood] = [];
      moodEnergy[t.mood].push(t.energy_level!);
    });
    
    return Object.entries(moodEnergy)
      .map(([mood, energies]) => ({
        mood,
        avg_energy: energies.reduce((a, b) => a + b, 0) / energies.length
      }))
      .sort((a, b) => b.avg_energy - a.avg_energy);
  },

  getThoughtStreak(): number {
    const thoughts = this.getThoughts();
    if (thoughts.length === 0) return 0;
    
    let streak = 1;
    const today = new Date().setHours(0, 0, 0, 0);
    const lastThought = new Date(thoughts[0].timestamp).setHours(0, 0, 0, 0);
    
    if (today - lastThought > 86400000) return 0;
    
    for (let i = 0; i < thoughts.length - 1; i++) {
      const current = new Date(thoughts[i].timestamp).setHours(0, 0, 0, 0);
      const next = new Date(thoughts[i + 1].timestamp).setHours(0, 0, 0, 0);
      const diff = (current - next) / 86400000;
      
      if (diff === 1) streak++;
      else if (diff > 1) break;
    }
    
    return streak;
  },

  calculateSentimentScore(): number {
    const thoughts = this.getThoughts();
    if (thoughts.length === 0) return 0;
    
    const moodScores: Record<string, number> = {
      '😊 Happy': 5,
      '😌 Calm': 4,
      '🤔 Thoughtful': 3,
      '😤 Frustrated': 2,
      '😰 Anxious': 1,
      '😔 Sad': 0
    };
    
    const total = thoughts.reduce((sum, t) => sum + (moodScores[t.mood] || 3), 0);
    return Math.round((total / (thoughts.length * 5)) * 100);
  },

  searchThoughts(query: string): Thought[] {
    const thoughts = this.getThoughts();
    const lowerQuery = query.toLowerCase();
    return thoughts.filter(t => 
      t.content.toLowerCase().includes(lowerQuery) ||
      t.mood.toLowerCase().includes(lowerQuery) ||
      t.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  },

  exportData(): string {
    return JSON.stringify(this.getThoughts(), null, 2);
  },

  importData(jsonData: string): void {
    try {
      const thoughts = JSON.parse(jsonData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(thoughts));
    } catch (e) {
      throw new Error('Invalid data format');
    }
  },

  deleteThought(id: number): void {
    const thoughts = this.getThoughts().filter(t => t.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(thoughts));
  }
};
