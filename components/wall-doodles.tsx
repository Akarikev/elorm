import type { WallStamp } from "@/lib/wall";

export function WallDoodle({
  stamp,
  className,
}: {
  stamp: Exclude<WallStamp, "none">;
  className?: string;
}) {
  const doodles = {
    spray: SprayCan,
    bottle: DrinkBottle,
    star: DoodleStar,
    burst: DoodleBurst,
  } as const;
  const Doodle = doodles[stamp];
  return <Doodle className={className} />;
}

function SprayCan({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 64"
      className={className}
      fill="none"
      aria-hidden
    >
      <path
        d="M20 8.5c.4-2.4 2.3-4.2 4.8-4.3 2.2 0 4.2 1.4 4.8 3.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M18.5 12.2h12.2c.7 0 1.3.6 1.2 1.3l-.4 3.2H17.8l-.5-3.3c0-.7.5-1.2 1.2-1.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16.2 17.2h16.4c1.6.2 2.8 1.6 2.7 3.2l-1.2 33.4c-.2 2.4-2.2 4.2-4.6 4.2H19.4c-2.5 0-4.5-1.9-4.6-4.4L13.5 20.5c-.1-1.7 1.1-3.1 2.7-3.3Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M21.2 34.5 28.4 27M21.4 27.2 28.6 34.6"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M33.8 7.2c2.4-.8 5.2-1 7.4.6M35.2 11.4c2.1.1 4.4.8 5.8 2.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

function DrinkBottle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 68"
      className={className}
      fill="none"
      aria-hidden
    >
      <path
        d="M15.4 6.2h9.4c.8 0 1.4.6 1.4 1.4v4.2c0 .5-.2 1-.6 1.3l-1.6 1.2v4.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M14.2 6.5h12.2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M16.8 19.1c-4.4 2.2-7.1 7-7.2 12.2l-.6 25.6c0 3.3 2.6 6 5.9 6.1h10.8c3.3 0 6-2.6 6.1-5.9l.5-26c-.2-5-3-9.8-7.4-12.1l-1.6-.8h-5z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M12.2 36.5h16.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M14.8 41.8h11.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

function DoodleStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 52 52"
      className={className}
      fill="none"
      aria-hidden
    >
      <path
        d="M26.2 5.2 31 19.4l15.2 1.2-11.6 9.6 3.6 14.8-12.2-7.8-12.6 7.2 4.2-14.6L6.2 20.4l15.4-.8z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DoodleBurst({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 52 52"
      className={className}
      fill="none"
      aria-hidden
    >
      <path
        d="M26 6.2v8.4M26 37.4v8.2M6.4 26h8.2M37.6 26h8M12.4 12.6l5.8 5.6M33.8 33.6l5.8 5.8M39.6 12.4l-5.8 5.8M18.2 33.8l-5.8 5.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle
        cx="26"
        cy="26"
        r="5.2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}
