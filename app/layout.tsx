import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "St. Pete's Tires | 3420 4th St N, St. Petersburg, FL",
  description:
    'Framed gold and slate tire workshop in St. Petersburg, FL. Calm breakdown guidance, interactive rotating service wheel, and shop contact details.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#15171A] text-[#D8D4CC] antialiased selection:bg-[#D4AF37] selection:text-[#141619]">
        {children}
      </body>
    </html>
  );
}