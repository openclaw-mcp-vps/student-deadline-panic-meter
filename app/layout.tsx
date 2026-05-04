import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Deadline Panic Meter – Stress-Based Deadline Management",
  description: "Track assignment deadlines, measure stress levels, get break suggestions, and prevent burnout. Built for college students."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4f54ab79-1e4e-4b4f-9329-38e7be7e3450"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
