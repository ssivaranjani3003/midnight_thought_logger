interface Thought {
  id: string;
  content: string;
  mood: string;
  timestamp: string;
  energyLevel: number;
  tags: string[];
}

export const patternAnalysis = {
  analyzePatterns(thoughts: Thought[]) {
    if (thoughts.length < 3) return null;
    
    const moodCounts: Record<string, number> = {};
    const triggerWords: Record<string, number> = {};
    const timePatterns: Record<string, number> = {};
    let totalEnergy = 0;
    
    thoughts.forEach(t => {
      moodCounts[t.mood] = (moodCounts[t.mood] || 0) + 1;
      totalEnergy += t.energyLevel;
      
      const hour = new Date(t.timestamp).getHours();
      const timeSlot = hour < 6 ? 'late-night' : hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
      timePatterns[timeSlot] = (timePatterns[timeSlot] || 0) + 1;
      
      const words = t.content.toLowerCase().split(/\s+/);
      words.forEach(w => {
        if (w.length > 4 && ['work', 'family', 'sleep', 'anxiety', 'stress'].includes(w)) {
          triggerWords[w] = (triggerWords[w] || 0) + 1;
        }
      });
    });
    
    const dominantMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0];
    const avgEnergy = (totalEnergy / thoughts.length).toFixed(1);
    const topTriggers = Object.entries(triggerWords).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const peakTime = Object.entries(timePatterns).sort((a, b) => b[1] - a[1])[0];
    
    return {
      dominantMood: dominantMood[0],
      avgEnergy,
      topTriggers: topTriggers.map(t => t[0]),
      peakTime: peakTime[0],
      insight: this.generateInsight(dominantMood[0], avgEnergy, peakTime[0], topTriggers)
    };
  },
  
  generateInsight(mood: string, energy: string, time: string, triggers: [string, number][]): string {
    const insights = [];
    
    if (mood === 'anxious' && triggers.some(t => t[0] === 'work')) {
      insights.push('Work seems to be a major anxiety trigger. Consider setting boundaries.');
    }
    if (parseFloat(energy) < 2.5) {
      insights.push('Your energy levels are consistently low. Prioritize rest and self-care.');
    }
    if (time === 'late-night') {
      insights.push('You journal most at night. Late-night thoughts can be more negative - be gentle with yourself.');
    }
    if (mood === 'sad' && triggers.some(t => t[0] === 'family')) {
      insights.push('Family dynamics are affecting your mood. It might help to talk to someone.');
    }
    
    return insights.length > 0 ? insights.join(' ') : 'Keep journaling - patterns will emerge over time.';
  }
};
