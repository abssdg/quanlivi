import { useEffect, useState, useCallback } from "react";
import { CHALLENGES, Challenge } from "../constants/challenges";
import { getItem, setItem } from "../utils/storage";

const TODAY_KEY = "habit:today";
const HISTORY_KEY = "habit:history";

type HistoryItem = Challenge & { date: string };

export const useChallenges = () => {
  const [today, setToday] = useState<Challenge | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load persisted data once
  useEffect(() => {
    (async () => {
      const saved = await getItem<Challenge>(TODAY_KEY);
      const hist = await getItem<HistoryItem[]>(HISTORY_KEY);
      if (saved) setToday(saved);
      if (hist) setHistory(hist);
    })();
  }, []);

  const generate = useCallback(async () => {
    const remaining = CHALLENGES.filter(c => !today || c.id !== today.id);
    const random = remaining[Math.floor(Math.random() * remaining.length)];
    setToday(random);
    await setItem(TODAY_KEY, random);
  }, [today]);

  const markDone = useCallback(
    async (challenge: Challenge) => {
      const newEntry = { ...challenge, date: new Date().toISOString() };
      const newHist = [newEntry, ...history];
      setHistory(newHist);
      await setItem(HISTORY_KEY, newHist);
      setToday(null);
      await setItem(TODAY_KEY, null);
    },
    [history]
  );

  return { today, generate, markDone, history };
};
