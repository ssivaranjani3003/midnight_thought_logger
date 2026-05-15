import { useState, useEffect } from 'react';
import { api, Thought } from '../services/api';

export const useThoughts = () => {
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const [loading, setLoading] = useState(true);

  const loadThoughts = async () => {
    setLoading(true);
    const data = await api.getThoughts();
    setThoughts(data);
    setLoading(false);
  };

  useEffect(() => {
    loadThoughts();
  }, []);

  return { thoughts, loading, refresh: loadThoughts };
};
