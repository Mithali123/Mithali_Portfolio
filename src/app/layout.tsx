
import type { Metadata } from "next";
import { Bodoni_Moda, Inter_Tight } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mithali Kunder | Product Analyst, QA & UX/UI",
  description:
    "Portfolio of Mithali Kunder, showcasing product analysis, quality assurance, functional testing, UX research, UI/UX evaluation and frontend development.",
  openGraph: {
    title: "Mithali Kunder | Product Analyst, QA & UX/UI",
    description:
      "Portfolio of Mithali Kunder: Product Analysis, QA & Functional Testing, UX Research, UI/UX Evaluation, and Frontend Development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${interTight.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if('scrollRestoration'in history)history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);window.scrollTo(0,0);`,
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
