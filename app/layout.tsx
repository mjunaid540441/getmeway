import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GetMeWay - Building Smart Digital Solutions',
  description: 'GetMeWay provides web development, mobile apps, and AI solutions for your business.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
