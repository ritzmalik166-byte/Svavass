import localFont from "next/font/local";
import "./globals.css";
import "./subpages.css";
import "./home-sections.css";

// Fonts are self-hosted from app/fonts (latin subset), so builds and the dev
// server never depend on reaching Google Fonts.
// Headings: Quattrocento. Body copy: Inter.
const heading = localFont({
  src: [
    { path: "./fonts/quattrocento-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/quattrocento-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
});

const body = localFont({
  src: "./fonts/inter-latin-variable.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "SVAVASS | Ab Zindagi Aur Bhi Apni",
  description: "SVAVASS — An Estate for Wellbeing & Senior Living by DFPL Group. Ab Zindagi Aur Bhi Apni.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
