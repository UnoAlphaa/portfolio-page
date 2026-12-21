import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unoamaka Charles Asielue — Frontend Engineer & LLM Code Evaluator",
  description:
    "Frontend engineer and LLM code evaluator in Abuja, Nigeria. I evaluate frontier model outputs, build React/TypeScript interfaces, and write developer documentation for AI agent frameworks.",
  keywords: [
    "LLM evaluation",
    "code generation evaluation",
    "frontend engineer",
    "React",
    "TypeScript",
    "Next.js",
    "technical writing",
    "AI agents",
    "Mastra",
  ],
  authors: [{ name: "Unoamaka Charles Asielue" }],
  openGraph: {
    title: "Unoamaka Charles Asielue — Frontend Engineer & LLM Code Evaluator",
    description:
      "I evaluate frontier LLM outputs, build React/TypeScript interfaces, and document AI agent frameworks.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Unoamaka Charles Asielue — Frontend Engineer & LLM Code Evaluator",
    description:
      "LLM code evaluation, React/TypeScript engineering, and AI-agent technical writing.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
