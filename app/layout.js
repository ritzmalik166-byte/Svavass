import "./globals.css";

export const metadata = {
  title: "SVAVASS | Ab Zindagi Aur Bhi Apni",
  description: "SVAVASS by DFPL Group.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
