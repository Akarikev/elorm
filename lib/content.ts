import { allWork } from "@/lib/work";

type contentType = {
  id: number;
  contentName: string;
  contentLink: string;
  contentDescription: string;
  isLive: boolean;
  icon?: string;
}[];

export const featuredContent: contentType = allWork.map((item) => ({
  id: item.id,
  contentName: item.name,
  contentLink: item.url,
  contentDescription: item.description,
  isLive: item.isLive ?? true,
}));
