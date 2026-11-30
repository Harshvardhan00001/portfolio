import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#fdfbf7',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Harshvardhan — Software Developer & Security Analyst",
  description: "Full-stack software developer and cybersecurity analyst building secure web apps, real-time AI tools, and applied security solutions.",
  keywords: [
    "Harshvardhan Singh Negi",
    "Harshvardhan Portfolio",
    "Software Developer",
    "Cybersecurity Analyst",
    "Full-Stack Developer",
    "React",
    "TypeScript",
    "Node.js",
    "AttendEase",
    "SecureSphere"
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
