import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#fdfbf7',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Harshvardhan Singh Negi — Full-Stack Developer & Cybersecurity",
  description: "B.Tech CSE (Cybersecurity) student & Software Developer Intern building full-stack apps in React, Node.js/Express, MongoDB, with hands-on web security testing (SQLi, XSS, Burp Suite). Cisco Certified Ethical Hacker.",
  keywords: [
    "Harshvardhan Singh Negi",
    "Harshvardhan Portfolio",
    "Software Developer Intern",
    "Full-Stack Developer",
    "Cybersecurity",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "AttendEase",
    "GenAI Resume Analyzer",
    "NexusCzar",
    "IBM-PBEL",
    "Cisco Ethical Hacker"
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Patrick+Hand&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
