export type WorkCategory =
  | "Gallery"
  | "Linux Desktop"
  | "Developer Tools"
  | "Web Applications"
  | "AI Experiments";

export type WorkItem = {
  id: number;
  name: string;
  url: string;
  description: string;
  category: WorkCategory;
  year?: string;
  isLive?: boolean;
  accessOnly?: boolean;
};

export const allWork: WorkItem[] = [
  {
    id: 1,
    name: "loops!",
    url: "https://loops.elorm.xyz",
    description: "A gallery for sharing and discovering loops.",
    category: "Gallery",
    isLive: true,
  },
  {
    id: 2,
    name: "prompts!",
    url: "https://prompts.elorm.xyz",
    description:
      "A practical directory of copy-paste AI prompts for coding agents, engineering workflows, and tools that help you ship faster.",
    category: "Gallery",
    isLive: true,
  },
  {
    id: 3,
    name: "harbor",
    url: "https://harbor.elorm.xyz",
    description:
      "A Linux tray app to see every dev server running on localhost — open URLs, inspect process stats, and kill servers safely.",
    category: "Linux Desktop",
    isLive: true,
  },
  {
    id: 4,
    name: "Luma",
    url: "https://akarikev.github.io/luma/",
    description:
      "A Linux tray companion for focus and break sessions, tasks, reminders, clipboard history, and system stats — local-first, no account required.",
    category: "Linux Desktop",
    isLive: true,
  },
  {
    id: 17,
    name: "Ochre",
    url: "https://ochrelang.org",
    description:
      "A statically typed, general-purpose programming language written in Rust with zero null crashes, colorless concurrency, and Cranelift native AOT compilation.",
    category: "Developer Tools",
    isLive: true,
  },
  {
    id: 5,
    name: "elorm/ui",
    url: "https://ui.elorm.xyz/",
    description:
      "A copy-paste React component system with CLI support, Base UI or Radix options, and installable agent skills.",
    category: "Developer Tools",
    isLive: true,
  },
  {
    id: 6,
    name: "Bonsai",
    url: "https://www.bonsaijs.site/",
    description:
      "A flexible state management library for React with middleware support, zero dependencies, and TypeScript-first APIs.",
    category: "Developer Tools",
    isLive: true,
  },
  {
    id: 7,
    name: "reuseonline",
    url: "http://reuseonline.vercel.app",
    description:
      "A custom React hook designed to monitor the online status of a user's device.",
    category: "Developer Tools",
    isLive: true,
  },
  {
    id: 18,
    name: "Nib",
    url: "https://nib.elorm.xyz",
    description:
      "A cozy browser-based idle and simulation game where you code small virtual projects and adopt a desk cat.",
    category: "Web Applications",
    isLive: true,
  },
  {
    id: 8,
    name: "TinyFolio",
    url: "https://tinyfolio.link",
    description:
      "A developer-first platform to spin up minimalist, high-performance portfolios quickly.",
    category: "Web Applications",
    isLive: true,
  },
  {
    id: 9,
    name: "CineMatch",
    url: "https://cinematch.elorm.xyz/",
    description:
      "Movie discovery app with mood filters, live TMDB ratings, and personalized recommendations.",
    category: "Web Applications",
    isLive: true,
  },
  {
    id: 10,
    name: "Elorm Music",
    url: "https://music.elorm.xyz/",
    description:
      "A minimal artist landing page for Prince Elorm that centralizes releases and streaming links.",
    category: "Web Applications",
    isLive: true,
  },
  {
    id: 11,
    name: "Quickity",
    url: "https://quickity.elorm.xyz/",
    description:
      "A simple Jira alternative for smaller teams to track tasks with a focused, lightweight workflow.",
    category: "Web Applications",
    isLive: true,
  },
  {
    id: 12,
    name: "PocketSignal",
    url: "https://pocketsignal.elorm.xyz/",
    description:
      "An AI-assisted market dashboard for signal analysis, confidence scoring, and historical trade signal tracking.",
    category: "Web Applications",
    isLive: true,
  },
  {
    id: 13,
    name: "Tiny - Reminders",
    url: "",
    description:
      "A React Native reminders app built with Expo. Email me if you'd like to test it out.",
    category: "Web Applications",
    isLive: false,
    accessOnly: true,
  },
  {
    id: 14,
    name: "Tune Tribe",
    url: "",
    description:
      "A Spotify-powered community app for sharing playlists and discovering music together. Email me for access.",
    category: "Web Applications",
    isLive: false,
    accessOnly: true,
  },
  {
    id: 15,
    name: "Gem Ai",
    url: "https://gemai.vercel.app/",
    description:
      "An integration of Gemini AI Pro for conversational interactions.",
    category: "AI Experiments",
    isLive: true,
  },
  {
    id: 16,
    name: "Kira chat",
    url: "https://kira-ai.vercel.app/",
    description:
      "An integration of ChatGPT on WhatsApp for conversational interactions.",
    category: "AI Experiments",
    isLive: false,
  },
];

export const workByCategory = allWork.reduce(
  (acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  },
  {} as Record<WorkCategory, WorkItem[]>
);

export const categoryOrder: WorkCategory[] = [
  "Gallery",
  "Linux Desktop",
  "Developer Tools",
  "Web Applications",
  "AI Experiments",
];
