interface CopingTechnique {
  id: string;
  name: string;
  description: string;
  category: 'breathing' | 'grounding' | 'movement' | 'cognitive' | 'social';
  effectiveness: number;
  timesUsed: number;
  lastUsed?: string;
}

const defaultTechniques: Omit<CopingTechnique, 'effectiveness' | 'timesUsed'>[] = [
  {
    id: 'box-breathing',
    name: 'Box Breathing',
    description: 'Inhale 4, hold 4, exhale 4, hold 4. Repeat 4 times.',
    category: 'breathing'
  },
  {
    id: '5-4-3-2-1',
    name: '5-4-3-2-1 Grounding',
    description: 'Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste.',
    category: 'grounding'
  },
  {
    id: 'progressive-relaxation',
    name: 'Progressive Muscle Relaxation',
    description: 'Tense each muscle group for 5 seconds, then release. Start with toes, work up.',
    category: 'movement'
  },
  {
    id: 'thought-challenge',
    name: 'Challenge Negative Thoughts',
    description: 'Write the thought. Ask: Is it true? What\'s the evidence? What would I tell a friend?',
    category: 'cognitive'
  },
  {
    id: 'reach-out',
    name: 'Reach Out',
    description: 'Text or call someone you trust. Even "I\'m struggling" is enough.',
    category: 'social'
  },
  {
    id: '4-7-8-breathing',
    name: '4-7-8 Breathing',
    description: 'Inhale 4, hold 7, exhale 8. Calms nervous system.',
    category: 'breathing'
  },
  {
    id: 'cold-water',
    name: 'Cold Water Splash',
    description: 'Splash cold water on face or hold ice cube. Activates dive reflex.',
    category: 'grounding'
  },
  {
    id: 'walk',
    name: 'Short Walk',
    description: 'Even 5 minutes outside can shift your mood.',
    category: 'movement'
  }
];

export const copingToolkit = {
  getTechniques(): CopingTechnique[] {
    const stored = localStorage.getItem('copingTechniques');
    if (stored) return JSON.parse(stored);
    
    const initialized = defaultTechniques.map(t => ({
      ...t,
      effectiveness: 0,
      timesUsed: 0
    }));
    this.saveTechniques(initialized);
    return initialized;
  },

  saveTechniques(techniques: CopingTechnique[]) {
    localStorage.setItem('copingTechniques', JSON.stringify(techniques));
  },

  markAsUsed(id: string, wasHelpful: boolean) {
    const techniques = this.getTechniques();
    const technique = techniques.find(t => t.id === id);
    if (!technique) return;

    technique.timesUsed++;
    technique.lastUsed = new Date().toISOString();
    
    if (wasHelpful) {
      technique.effectiveness = Math.min(10, technique.effectiveness + 1);
    } else {
      technique.effectiveness = Math.max(0, technique.effectiveness - 0.5);
    }
    
    this.saveTechniques(techniques);
  },

  getRecommendations(mood: string, limit = 3): CopingTechnique[] {
    const techniques = this.getTechniques();
    
    const moodMap: Record<string, string[]> = {
      anxious: ['breathing', 'grounding'],
      sad: ['movement', 'social', 'cognitive'],
      frustrated: ['movement', 'grounding'],
      calm: ['breathing', 'cognitive'],
      happy: ['social', 'movement'],
      thoughtful: ['cognitive', 'breathing']
    };
    
    const preferredCategories = moodMap[mood] || ['breathing', 'grounding'];
    
    return techniques
      .filter(t => preferredCategories.includes(t.category))
      .sort((a, b) => {
        const scoreA = a.effectiveness - (a.timesUsed * 0.1);
        const scoreB = b.effectiveness - (b.timesUsed * 0.1);
        return scoreB - scoreA;
      })
      .slice(0, limit);
  },

  getTopTechniques(limit = 5): CopingTechnique[] {
    return this.getTechniques()
      .sort((a, b) => b.effectiveness - a.effectiveness)
      .slice(0, limit);
  }
};
