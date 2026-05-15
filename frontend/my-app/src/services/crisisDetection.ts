export const crisisDetection = {
  detectCrisis(text: string): { isCrisis: boolean; severity: 'low' | 'medium' | 'high' } {
    const words = text.toLowerCase();
    
    const highRisk = /\b(suicide|kill myself|end it all|want to die|no reason to live)\b/;
    const mediumRisk = /\b(can't go on|give up|hopeless|worthless|no point)\b/;
    const lowRisk = /\b(overwhelmed|can't cope|breaking down|falling apart)\b/;
    
    if (highRisk.test(words)) return { isCrisis: true, severity: 'high' };
    if (mediumRisk.test(words)) return { isCrisis: true, severity: 'medium' };
    if (lowRisk.test(words)) return { isCrisis: true, severity: 'low' };
    
    return { isCrisis: false, severity: 'low' };
  },
  
  getImmediateHelp(severity: 'low' | 'medium' | 'high'): string {
    if (severity === 'high') {
      return `🚨 IMMEDIATE HELP AVAILABLE:\n\n` +
        `• National Suicide Prevention Lifeline: 988\n` +
        `• Crisis Text Line: Text HOME to 741741\n` +
        `• International: findahelpline.com\n\n` +
        `You matter. Please reach out now.`;
    }
    if (severity === 'medium') {
      return `💙 You're going through something hard. Let's try a grounding exercise:\n\n` +
        `1. Name 5 things you can see\n` +
        `2. 4 things you can touch\n` +
        `3. 3 things you can hear\n` +
        `4. 2 things you can smell\n` +
        `5. 1 thing you can taste\n\n` +
        `If you need to talk: 988 (24/7)`;
    }
    return `Take a deep breath. You're safe right now. Try:\n` +
      `• Box breathing: 4 in, 4 hold, 4 out, 4 hold\n` +
      `• Call a friend\n` +
      `• Step outside for fresh air`;
  }
};
