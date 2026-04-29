export type Challenge = {
  id: string;
  title: string;
  description: string;
  category: "Fitness" | "Study" | "Detox" | "Social";
};

export const CHALLENGES: Challenge[] = [
  {
    id: "c1",
    title: "10‑minute morning stretch",
    description: "Start your day with a full‑body stretch routine.",
    category: "Fitness",
  },
  {
    id: "c2",
    title: "Read a chapter of a book",
    description: "Pick any nonfiction or fiction book and read a chapter.",
    category: "Study",
  },
  {
    id: "c3",
    title: "No‑phone hour",
    description: "Turn off your phone for 60 minutes and enjoy the quiet.",
    category: "Detox",
  },
  {
    id: "c4",
    title: "Compliment a stranger",
    description: "Make someone's day with a sincere compliment.",
    category: "Social",
  },
  // add more challenges up to 30‑50 as needed
];
