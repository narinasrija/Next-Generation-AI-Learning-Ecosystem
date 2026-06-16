import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LearnSphere AI — AI-Powered Learning Platform",
  description: "Transform your study materials into an interactive AI-powered learning experience. Chat with PDFs, generate quizzes, get summaries, and track your progress.",
  keywords: "AI learning, study assistant, PDF chat, quiz generator, personalized education",
  openGraph: {
    title: "LearnSphere AI",
    description: "AI-powered personalized learning platform",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
