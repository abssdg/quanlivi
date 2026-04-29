import { useMemo } from "react";
import { Challenge } from "../constants/challenges";

type HistoryItem = Challenge & { date: string };

export const useStats = (history: HistoryItem[]) => {
  const total = history.length;

  const { current, longest } = useMemo(() => {
    if (!history.length) return { current: 0, longest: 0 };
    const dates = history.map(h => new Date(h.date)).sort((a, b) => b.getTime() - a.getTime());
    let current = 1;
    let longest = 1;
    for (let i = 1; i < dates.length; i++) {
      const diff = (dates[i - 1].getTime() - dates[i].getTime()) / (1000 * 60 * 60 * 24);
      if (diff === 1) {
        current += 1;
      } else {
        current = 1;
      }
      longest = Math.max(longest, current);
    }
    return { current, longest };
  }, [history]);

  return { total, current, longest };
};
