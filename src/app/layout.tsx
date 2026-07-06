import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Nguyễn Hoài Nam — Full-stack Software Engineer",
  description:
    "Full-stack Software Engineer building enterprise applications from backend services to modern web frontends.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}
      className={dmSans.variable}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
