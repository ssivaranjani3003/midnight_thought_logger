import { useState, useEffect } from 'react';
import { api, Thought } from '../services/api';

export const useThoughts = () => {
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const [loading, setLoading] = useState(true);

  const loadThoughts = () => {
    setLoading(true);
    setThoughts(api.getThoughts());
    setLoading(false);
  };

  useEffect(() => {
    loadThoughts();
  }, []);

  return { thoughts, loading, refresh: loadThoughts };
};
