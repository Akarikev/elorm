import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { TheWall } from "@/components/the-wall";
import { seedMarks } from "@/lib/wall";
import { getWallMarks } from "@/lib/wall-store";

export const metadata: Metadata = {
  title: "the wall",
  description: "leave a mark on the plaster. a quiet guestbook at elorm.xyz.",
  openGraph: {
    title: "the wall | elorm.tsx",
    description: "leave a mark on the plaster.",
    url: "https://elorm.xyz/wall",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "the wall at elorm.tsx",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "the wall | elorm.tsx",
    description: "leave a mark on the plaster.",
    images: ["/og-image.png"],
  },
};

async function WallWithMarks() {
  await connection();
  const marks = await getWallMarks();
  return <TheWall initialMarks={marks} />;
}

export default function WallPage() {
  return (
    <Suspense fallback={<TheWall initialMarks={seedMarks} />}>
      <WallWithMarks />
    </Suspense>
  );
}
