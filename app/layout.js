import { Inter, Quattrocento } from "next/font/google";
import "./globals.css";

// Headings: Quattrocento. Body copy: Inter.
const heading = Quattrocento({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-heading",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "SVAVASS | Ab Zindagi Aur Bhi Apni",
  description: "SVAVASS by DFPL Group.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
