import { allWork, workByCategory } from "@/lib/work";

type contentType = {
  id: number;
  contentName: string;
  contentLink: string;
  contentDescription: string;
  isLive: boolean;
  icon?: string;
}[];

const toLegacy = (items: typeof allWork): contentType =>
  items.map((item) => ({
    id: item.id,
    contentName: item.name,
    contentLink: item.url,
    contentDescription: item.description,
    isLive: item.isLive ?? true,
  }));

export const featuredContent = toLegacy(workByCategory["Web Applications"] ?? []);
export const devTools = toLegacy(workByCategory["Developer Tools"] ?? []);
export const AITools = toLegacy(workByCategory["AI Experiments"] ?? []);
