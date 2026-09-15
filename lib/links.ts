export type SiteLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const siteLinks: SiteLink[] = [
  { label: "GitHub", href: "https://github.com/Akarikev", external: true },
  { label: "Twitter", href: "https://twitter.com/elorm_elom", external: true },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/prince-elorm",
    external: true,
  },
  { label: "Email", href: "mailto:princeelorm17@gmail.com", external: true },
  { label: "Wall", href: "/wall" },
  { label: "Candies", href: "/candies" },
  { label: "Roast Me", href: "/roaastme" },
  { label: "Music", href: "https://music.elorm.xyz", external: true },
];
