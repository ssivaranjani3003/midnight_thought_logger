export const voiceService = {
  recognition: null as any,
  
  startListening(onResult: (text: string) => void, onEnd?: () => void) {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice input not supported in this browser. Try Chrome.');
      return;
    }
    
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    
    this.recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0].transcript)
        .join('');
      onResult(transcript);
    };
    
    this.recognition.onend = () => onEnd?.();
    this.recognition.start();
  },
  
  stopListening() {
    this.recognition?.stop();
  },
  
  detectEmotionFromVoice(text: string): string {
    const words = text.toLowerCase();
    if (words.match(/\b(can't|hate|worst|terrible|awful)\b/)) return 'frustrated';
    if (words.match(/\b(scared|worried|anxious|nervous|panic)\b/)) return 'anxious';
    if (words.match(/\b(sad|depressed|lonely|empty|hopeless)\b/)) return 'sad';
    if (words.match(/\b(happy|great|amazing|wonderful|excited)\b/)) return 'happy';
    if (words.match(/\b(calm|peaceful|relaxed|content)\b/)) return 'calm';
    return 'thoughtful';
  }
};
