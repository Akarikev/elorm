import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #f7f2e8 0%, #efe6d4 45%, #e8dcc8 75%, #ddd0bc 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 72% 28%, rgba(255,220,180,0.35) 0%, transparent 55%), radial-gradient(circle at 18% 78%, rgba(180,200,220,0.18) 0%, transparent 45%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.35,
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
            backgroundSize: "180px 180px",
          }}
        />
        <div
          style={{
            fontSize: 96,
            fontWeight: 500,
            color: "rgba(34, 34, 34, 0.92)",
            letterSpacing: "-0.02em",
            textTransform: "lowercase",
          }}
        >
          elorm.tsx
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
