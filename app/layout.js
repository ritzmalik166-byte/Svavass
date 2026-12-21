import localFont from "next/font/local";
import "./globals.css";
import "./subpages.css";
import "./home-sections.css";

const inter = localFont({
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
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
