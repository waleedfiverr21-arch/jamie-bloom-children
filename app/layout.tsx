import type { Metadata } from "next";
import "@fontsource/fredoka/latin-400.css";
import "@fontsource/fredoka/latin-600.css";
import "@fontsource/nunito-sans/latin-400.css";
import "@fontsource/nunito-sans/latin-600.css";
import "@fontsource/nunito-sans/latin-700.css";
import "@fontsource/patrick-hand/latin-400.css";
import "./globals.css";
import Chrome from "@/components/chrome";
export const metadata: Metadata = {
  metadataBase: new URL(
    "https://jamie-bloom-children.flashyrhea8.chatgpt.site",
  ),
  title: {
    default: "Jamie Bloom — Small books. Big adventures.",
    template: "%s | Jamie Bloom",
  },
  description:
    "Meet six original children’s book concepts, make a tiny tale and find reading activities for grown-ups. A playful Chapterform author website portfolio.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Jamie Bloom — Small books. Big adventures.",
    description: "Little stories for big, busy imaginations.",
    images: ["/images/storybook-hero.webp"],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
