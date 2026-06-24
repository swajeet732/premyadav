import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Prem Yadav | Testing Engineer Portfolio',
  description: 'Prem Yadav is a skilled testing engineer specializing in manual, automation, Java, Selenium, Playwright, and web technologies.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
