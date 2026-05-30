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
    id: 1,
    contentName: "elorm/ui",
    contentLink: "https://ui.elorm.xyz/",
    contentDescription:
      "A copy-paste React component system with CLI support, Base UI or Radix options, and installable agent skills.",
    isLive: true,
    icon: "blocks",
  },
  {
    id: 2,
    contentName: "Elorm Music",
    contentLink: "https://music.elorm.xyz/",
    contentDescription:
      "A minimal artist landing page for Prince Elorm that centralizes releases and streaming links.",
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
    id: 5,
    contentName: "Tune Tribe",
    contentLink: "https://github.com/elormdev/tune-tribe",
    contentDescription:
      "A Spotify-powered community app for sharing playlists and discovering music together.",
    isLive: false,
    icon: "music",
  },
  {
    id: 6,
    contentName: "CineMatch",
    contentLink: "https://cinematch.elorm.xyz/",
    contentDescription:
      "Movie discovery app with mood filters, live TMDB ratings, and personalized recommendations.",
    isLive: true,
    icon: "film",
  },
  {
    id: 7,
    contentName: "PocketSignal",
    contentLink: "https://pocketsignal.elorm.xyz/",
    contentDescription:
      "An AI-assisted market dashboard for signal analysis, confidence scoring, and historical trade signal tracking.",
    isLive: true,
    icon: "line-chart",
  },
  {
    id: 8,
    contentName: "Bonsai",
    contentLink: "https://www.bonsaijs.site/",
    contentDescription:
      "A flexible state management library for React with middleware support, zero dependencies, and TypeScript-first APIs.",
    isLive: true,
    icon: "tree-pine",
  },
  {
    id: 9,
    contentName: "TinyFolio",
    contentLink: "https://tinyfolio.link",
    contentDescription:
      "A developer-first platform to spin up minimalist, high-performance portfolios quickly.",
    isLive: true,
    icon: "briefcase",
  },
];
