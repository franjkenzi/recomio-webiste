import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Recomio | AI Competitor Email Intelligence",
  description:
    "Monitor competitor newsletters, detect promotions, and receive AI-generated competitive email summaries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
