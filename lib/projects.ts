type contentType = {
  id: number;
  contentName: string;
  contentLink: string;
  contentDescription: string;
  isLive: boolean;
  icon?: string;
}[];

export const featuredContent: contentType = [
  {
    id: 9,
    contentName: "TinyFolio",
    contentLink: "https://tinyfolio.link",
    contentDescription:
      "A developer-first platform designed to create minimalist, high-performance portfolios in seconds. Built for speed and simplicity, it lets you showcase your work without the overhead.",
    isLive: true,
    icon: "briefcase",
  },
  {
    id: 2,
    contentName: "CineMatch",
    contentLink: "https://cinematch.elorm.xyz/",
    contentDescription:
      "Movie discovery app with mood filters, live TMDB ratings, and personalized recommendations.",
    isLive: true,
    icon: "film",
  },
  {
    id: 8,
    contentName: "Elorm Music",
    contentLink: "https://music.elorm.xyz/",
    contentDescription:
      "A minimal artist page for Prince Elorm to share songs and direct listeners to streaming platforms.",
    isLive: true,
    icon: "music",
  },
  {
    id: 3,
    contentName: "Quickity",
    contentLink: "https://quickity.elorm.xyz/",
    contentDescription:
      "A simple Jira alternative for smaller teams to track tasks with a focused, lightweight workflow.",
    isLive: true,
    icon: "kanban",
  },
  {
    id: 4,
    contentName: "Tiny - Reminders",
    contentLink: "https://github.com/elormdev/tiny-reminders",
    contentDescription:
      "A React Native reminders app built with Expo, currently in development with early tester access.",
    isLive: false,
    icon: "briefcase",
  },
  {
    id: 11,
    contentName: "Tune Tribe",
    contentLink: "https://github.com/elormdev/tune-tribe",
    contentDescription:
      "A Spotify-powered community app for sharing playlists and discovering music together.",
    isLive: false,
    icon: "music",
  },
  {
    id: 12,
    contentName: "PocketSignal",
    contentLink: "https://pocketsignal.elorm.xyz/",
    contentDescription:
      "An AI-assisted market dashboard for signal analysis, confidence scoring, and historical trade signal tracking.",
    isLive: true,
    icon: "line-chart",
  },
];

export const devTools: contentType = [
  {
    id: 10,
    contentName: "elorm/ui",
    contentLink: "https://ui.elorm.xyz/",
    contentDescription:
      "A copy-paste React component system with CLI support, Base UI or Radix options, and installable agent skills.",
    isLive: true,
    icon: "blocks",
  },
  {
    id: 1,
    contentName: "Bonsai",
    contentLink: "https://www.bonsaijs.site/",
    contentDescription:
      "Bonsai is a flexible state management library for React applications that grows with you. It offers tree state, flat state, built-in middleware, zero dependencies, and TypeScript-first design with developer-friendly APIs and DevTools.",
    isLive: true,
    icon: "tree-pine",
  },
  {
    id: 5,
    contentName: "reuseonline",
    contentDescription:
      "A custom React hook designed to monitor the online status of a user's device.",
    contentLink: "http://reuseonline.vercel.app",
    isLive: true,
    icon: "wifi",
  },
];

export const AITools: contentType = [
  {
    id: 6,
    contentName: "Kira chat",
    contentDescription:
      "Kira is an integration of ChatGPT on WhatsApp for conversational interactions.",
    contentLink: "https://kira-ai.vercel.app/",
    isLive: false,
    icon: "message-square",
  },
  {
    id: 7,
    contentName: "Gem Ai",
    contentDescription:
      "Gem AI is an integration of Gemini AI Pro  for conversational interactions.",
    contentLink: "https://gemai.vercel.app/",
    isLive: true,
    icon: "sparkles",
  },
];
