import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dmsans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Neeru Knits — Made slowly, with love",
  description:
    "Handmade crochet flowers, gajra, bookmarks, little creatures and bouquets — made one stitch at a time by Neeru, from her home to yours.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-body font-light">
        {children}
      </body>
    </html>
  );
}
