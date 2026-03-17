import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: "PromptVault — 500+ Battle-Tested AI Prompts",
  description: "Stop writing bad prompts. Start shipping. Premium prompt library for devs & creators.",
  openGraph: { title: "PromptVault — 500+ Battle-Tested AI Prompts", description: "Premium prompt library for devs & creators.", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-gray-950 text-white antialiased`}>{children}</body>
    </html>
  );
}
