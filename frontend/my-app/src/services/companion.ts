import { api } from './api';

interface CompanionResponse {
  message: string;
  tone: 'gentle' | 'supportive' | 'reflective' | 'grounding';
}

const responses = {
  happy: {
    general: [
      "I can feel the lightness in your words. It's beautiful to witness your joy.",
      "Your happiness is radiating through. Take a moment to really feel this.",
      "This moment of contentment... let it settle in your heart.",
      "I'm here with you in this good feeling. You deserve this peace."
    ],
    lateNight: [
      "Even at this late hour, your spirit is bright. That's something special.",
      "It's rare to feel this way when the world is quiet. Cherish it.",
      "The night seems softer when you're feeling this way, doesn't it?"
    ]
  },
  sad: {
    general: [
      "I hear you. Sometimes sadness just needs to be felt, not fixed.",
      "It's okay to sit with this feeling. I'm here, no judgment.",
      "Your sadness is valid. You don't have to explain it or push it away.",
      "Whatever you're carrying right now... you don't have to carry it alone."
    ],
    lateNight: [
      "The night can make everything feel heavier. But you're not alone in this darkness.",
      "Late nights have a way of amplifying our pain. Be gentle with yourself.",
      "I'm sitting here with you in this quiet sadness. You're allowed to feel this."
    ],
    recurring: [
      "I notice this feeling has been visiting you often. That must be exhausting.",
      "You've been carrying this weight for a while. I see you trying."
    ]
  },
  anxious: {
    general: [
      "Your mind is racing, I can tell. Let's just breathe together for a moment.",
      "Anxiety can feel so overwhelming. But right now, in this moment, you're safe.",
      "I hear the worry in your thoughts. You don't have to solve everything tonight.",
      "Your nervous system is on high alert. That's not your fault."
    ],
    lateNight: [
      "The quiet of night can make anxious thoughts so much louder. I'm here with you.",
      "Your body might be tired, but your mind won't rest. That's really hard.",
      "Late-night anxiety is its own kind of difficult. You're doing your best."
    ],
    recurring: [
      "This anxious feeling keeps returning. Your mind is trying to protect you, even if it doesn't feel helpful.",
      "I see you've been wrestling with this worry. It's exhausting to feel this way so often."
    ]
  },
  calm: {
    general: [
      "There's a stillness in your words. This is a gift.",
      "I can sense the peace you're feeling. Let it fill you completely.",
      "This calm... it's yours. You created this space for yourself.",
      "In this moment, everything is okay. Feel that truth."
    ],
    lateNight: [
      "Finding calm at this hour is rare and precious. You've earned this peace.",
      "The world is asleep, and you've found your center. Beautiful."
    ]
  },
  thoughtful: {
    general: [
      "Your mind is exploring something deep. I'm listening.",
      "There's wisdom in the way you're reflecting. Keep going.",
      "You're processing something important. Take all the time you need.",
      "I can feel you working through something. That takes courage."
    ],
    lateNight: [
      "The late hours are when we often see things most clearly. What are you discovering?",
      "Night has a way of bringing clarity. Your thoughts matter."
    ]
  },
  frustrated: {
    general: [
      "I can feel the tension in your words. Frustration is so draining.",
      "It's okay to be frustrated. You don't have to be patient or understanding right now.",
      "Something isn't working the way you need it to. That's really hard.",
      "Your frustration is telling you something matters to you. That's important."
    ],
    lateNight: [
      "Being frustrated when you're already tired makes everything harder. I see you.",
      "The day wore you down, and now this. You're allowed to feel fed up."
    ],
    recurring: [
      "This frustration keeps showing up. Something needs to change, but you don't have to figure it out tonight."
    ]
  }
};

const groundingPrompts = [
  "Take a breath. Feel your body in this chair, in this room, in this moment.",
  "Notice three things you can see right now. You're here. You're present.",
  "Put your hand on your heart. Feel it beating. You're alive. You're okay.",
  "The floor beneath you is solid. The air around you is gentle. You're safe.",
  "This moment will pass. But right now, you're here, and that's enough."
];

const reflectivePrompts = [
  "What does this feeling remind you of?",
  "If this emotion could speak, what would it say?",
  "What do you need most right now?",
  "How does your body feel as you write this?",
  "What would you tell a friend feeling this way?"
];

export const companion = {
  getResponse(mood: string, content: string, energyLevel?: number): CompanionResponse {
    const hour = new Date().getHours();
    const isLateNight = hour >= 22 || hour <= 4;
    const thoughts = api.getThoughts();
    const recentMoods = thoughts.slice(0, 5).map(t => t.mood);
    const isRecurring = recentMoods.filter(m => m === mood).length >= 3;

    const moodKey = Object.keys(responses).find(k => mood.toLowerCase().includes(k)) || 'thoughtful';
    const moodResponses = responses[moodKey as keyof typeof responses];

    let messagePool: string[] = [];

    if (isRecurring && 'recurring' in moodResponses) {
      messagePool = moodResponses.recurring;
    } else if (isLateNight && 'lateNight' in moodResponses) {
      messagePool = [...moodResponses.lateNight, ...moodResponses.general];
    } else {
      messagePool = moodResponses.general;
    }

    const message = messagePool[Math.floor(Math.random() * messagePool.length)];
    
    let tone: CompanionResponse['tone'] = 'gentle';
    if (mood.includes('Anxious') || mood.includes('Frustrated')) tone = 'grounding';
    else if (mood.includes('Sad')) tone = 'supportive';
    else if (mood.includes('Thoughtful')) tone = 'reflective';

    return { message, tone };
  },

  getGroundingPrompt(): string {
    return groundingPrompts[Math.floor(Math.random() * groundingPrompts.length)];
  },

  getReflectivePrompt(): string {
    return reflectivePrompts[Math.floor(Math.random() * reflectivePrompts.length)];
  },

  getContextualGreeting(): string {
    const hour = new Date().getHours();
    const thoughts = api.getThoughts();
    
    if (hour >= 22 || hour <= 4) {
      if (thoughts.length > 0) {
        return "You're here again in the quiet hours. I'm listening.";
      }
      return "The world is asleep, but your mind is awake. I'm here with you.";
    } else if (hour >= 5 && hour < 12) {
      return "Morning thoughts can be just as important. What's on your mind?";
    } else if (hour >= 12 && hour < 18) {
      return "Taking a moment to reflect in the middle of the day. I'm here.";
    } else {
      return "Evening is settling in. How are you feeling?";
    }
  },

  getCheckIn(lastThought: any): string {
    if (!lastThought) return "";
    
    const hoursSince = (Date.now() - new Date(lastThought.timestamp).getTime()) / (1000 * 60 * 60);
    
    if (hoursSince < 2) {
      return "You came back. I'm glad you're here.";
    } else if (hoursSince < 24) {
      return "It's been a little while. How are things now?";
    } else if (hoursSince < 72) {
      return "A few days have passed. I've been here, waiting to listen.";
    } else {
      return "It's been some time. Welcome back. I'm here whenever you need.";
    }
  },

  getClosingMessage(mood: string): string {
    const closings = {
      sad: "You don't have to be okay right now. Just be.",
      anxious: "One moment at a time. You're doing enough.",
      frustrated: "It's okay to rest, even in the middle of frustration.",
      happy: "Hold onto this feeling. You deserve it.",
      calm: "Carry this peace with you, even when things get hard again.",
      thoughtful: "Your reflections matter. Keep exploring."
    };

    const moodKey = Object.keys(closings).find(k => mood.toLowerCase().includes(k)) || 'thoughtful';
    return closings[moodKey as keyof typeof closings];
  }
};
