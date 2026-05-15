export interface Thought {
  id: number;
  content: string;
  mood: string;
  timestamp: string;
}

export interface Insights {
  mood_trends: Record<string, number>;
  peak_hours: Record<string, number>;
  themes: string[];
}

export const api = {
  async getThoughts(): Promise<Thought[]> {
    const res = await fetch('/api/thoughts');
    return res.json();
  },

  async createThought(content: string, mood: string): Promise<void> {
    await fetch('/api/thoughts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, mood })
    });
  },

  async getInsights(): Promise<Insights> {
    const res = await fetch('/api/insights');
    return res.json();
  }
};
