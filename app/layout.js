import "./globals.css";
import { Fredoka, Manrope } from "next/font/google";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata = {
  title: "Alejandro De La Mora | AI Architect Resume",
  description:
    "Forward-deployed AI Architect with experience architecting production-grade LLM workflows, agentic systems, and RAG solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${fredoka.className} ${manrope.className}`}>
        <div className="page-bg" aria-hidden />
        {children}
      </body>
    </html>
  );
}
