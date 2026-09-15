import {
  Caveat,
  Covered_By_Your_Grace,
  Gochi_Hand,
  Patrick_Hand,
  Reenie_Beanie,
} from "next/font/google";
import "./wall.css";

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-wall-caveat",
  display: "swap",
});

const gochi = Gochi_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-wall-gochi",
  display: "swap",
});

const reenie = Reenie_Beanie({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-wall-reenie",
  display: "swap",
});

const patrick = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-wall-patrick",
  display: "swap",
});

const grace = Covered_By_Your_Grace({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-wall-grace",
  display: "swap",
});

export default function WallLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`wall-root ${caveat.variable} ${gochi.variable} ${reenie.variable} ${patrick.variable} ${grace.variable}`}
    >
      {children}
    </div>
  );
}
