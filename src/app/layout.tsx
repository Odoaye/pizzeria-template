import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'XE Pizzeria | Pizzeria 24/7 — Port Harcourt',
  description:
    'Open 24 hours, 7 days a week. Premium pizza in the heart of Port Harcourt, Rivers State, Nigeria. Order online for delivery.',
  keywords: 'pizza, Port Harcourt, Nigeria, delivery, 24/7, XE Pizzeria',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
