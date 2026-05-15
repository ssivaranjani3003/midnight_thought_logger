import { api } from './api';
import { crisisDetection } from './crisisDetection';

// Using intelligent fallback system (no API needed)
let model: any = null;

const initializeModel = async () => {
  console.log('✅ Using Intelligent Fallback System (No API needed)');
  console.log('✨ Context-aware responses based on your input');
  model = { type: 'fallback' };
};

initializeModel();

export const aiService = {
  async getResponse(userInput: string, mood: string, context?: string): Promise<string> {
    const crisis = crisisDetection.detectCrisis(userInput);
    if (crisis.isCrisis) {
      return crisisDetection.getImmediateHelp(crisis.severity);
    }
    return this.getFallbackResponse(mood, userInput);
  },

  getFallbackResponse(mood: string, userInput: string): string {
    const timestamp = Date.now();
    const inputWords = userInput.toLowerCase().split(' ');
    const hasWork = inputWords.some(w => ['work', 'job', 'boss', 'career'].includes(w));
    const hasFamily = inputWords.some(w => ['family', 'mom', 'dad', 'parent', 'sibling'].includes(w));
    const hasSleep = inputWords.some(w => ['sleep', 'tired', 'exhausted', 'rest'].includes(w));
    const hasRelationship = inputWords.some(w => ['relationship', 'partner', 'boyfriend', 'girlfriend', 'love'].includes(w));
    
    const responses: Record<string, string[]> = {
      happy: [
        "I can feel the joy in your words. To keep this momentum, try writing down 3 things you're grateful for right now.",
        "Your happiness is radiating through. Consider sharing this feeling with someone you care about.",
        "This positive energy is beautiful. Take a moment to really savor this feeling - it's yours to keep.",
        "I love seeing you in this space. Maybe capture this moment in a photo or journal entry to revisit later.",
        "Your joy is contagious. What if you did something creative to express this feeling?"
      ],
      sad: [
        "I hear you, and your sadness is valid. Try this: place your hand on your heart, take 3 deep breaths.",
        "What you're carrying feels heavy. Consider reaching out to a friend, or try journaling more.",
        "Sadness is part of being human. Let yourself feel it without judgment. You're doing your best.",
        "This pain is real. Sometimes we need to sit with sadness before it can pass. I'm here with you.",
        "Your feelings matter. Try gentle movement - even a short walk can help shift the weight a little."
      ],
      anxious: [
        "Your mind is racing. Try the 5-4-3-2-1 technique: name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste.",
        "Anxiety is overwhelming you. Take 3 slow breaths - inhale for 4, hold for 4, exhale for 6.",
        "I can feel your worry. Try this: write down your anxious thoughts, then challenge each one with evidence.",
        "Your nervous system is on high alert. Place your feet flat on the ground and press down - feel the stability.",
        "Anxiety lies to us. What's one small thing you can control right now? Start there."
      ],
      calm: [
        "There's a beautiful stillness in your words. To deepen this peace, try a 5-minute meditation.",
        "I can sense your peace. Consider writing down what helped you reach this calm state.",
        "This calm is precious. Maybe take a few moments to just breathe and be present with it.",
        "You've found your center. This is what balance feels like - remember this feeling.",
        "Peace looks good on you. What if you shared this calm energy with someone who needs it?"
      ],
      thoughtful: [
        "Your mind is exploring something deep. Try writing freely for 10 more minutes without stopping.",
        "You're processing something important. Consider talking this through with someone you trust.",
        "I can see you're reflecting deeply. Sometimes the answers come when we stop searching.",
        "Your thoughts are valuable. Keep exploring - there's wisdom in this process.",
        "Deep thinking takes courage. What patterns are you noticing as you reflect?"
      ],
      frustrated: [
        "I can feel the tension. Try this: tense all your muscles for 5 seconds, then release. Repeat 3 times.",
        "Frustration is draining you. Step away for 5 minutes - walk, stretch, or splash cold water on your face.",
        "This frustration is valid. Sometimes we need to feel angry before we can move forward.",
        "You're at your limit. That's okay. Try punching a pillow or screaming into it - physical release helps.",
        "Frustration means something matters to you. What boundary needs to be set here?"
      ]
    };
    
    if (hasSleep) {
      responses[Object.keys(responses).find(k => mood.toLowerCase().includes(k)) || 'thoughtful'].push(
        "Sleep issues are tough. Try the 4-7-8 breathing: inhale 4, hold 7, exhale 8. Repeat until drowsy."
      );
    }
    if (hasWork) {
      responses[Object.keys(responses).find(k => mood.toLowerCase().includes(k)) || 'thoughtful'].push(
        "Work stress is real. Set a boundary: no work thoughts after a certain time. You deserve rest."
      );
    }
    if (hasFamily) {
      responses[Object.keys(responses).find(k => mood.toLowerCase().includes(k)) || 'thoughtful'].push(
        "Family dynamics are complex. Remember: you can love someone and still need distance sometimes."
      );
    }
    if (hasRelationship) {
      responses[Object.keys(responses).find(k => mood.toLowerCase().includes(k)) || 'thoughtful'].push(
        "Relationships take work. Communication is key - have you shared how you're really feeling?"
      );
    }

    const moodKey = Object.keys(responses).find(k => mood.toLowerCase().includes(k)) || 'thoughtful';
    const moodResponses = responses[moodKey];
    const index = (timestamp + userInput.length) % moodResponses.length;
    return moodResponses[index];
  },

  async getSolution(problem: string, mood: string): Promise<string> {
    return this.getFallbackResponse(mood, problem);
  },

  async getGroundingExercise(): Promise<string> {
    return this.getFallbackResponse('anxious', 'I need grounding');
  },

  async getReflectiveQuestion(userInput: string): Promise<string> {
    const questions = [
      "What specific action could help you feel better right now?",
      "What would you tell a friend in this situation?",
      "What's one small step you could take to address this?",
      "How does your body feel as you think about this?",
      "What's the kindest thing you could do for yourself right now?"
    ];
    const index = (Date.now() + userInput.length) % questions.length;
    return questions[index];
  },

  isConfigured(): boolean {
    return model !== null;
  }
};
