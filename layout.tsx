import type { Metadata } from 'next';
import { Manrope, Russo_One } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
  display: 'swap',
});

const russoOne = Russo_One({
  weight: '400',
  subsets: ['latin', 'cyrillic'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CRMP — сервер криминальной России',
  description: 'Официальный сайт CRMP-сервера: форум, чаты, личный кабинет.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${manrope.variable} ${russoOne.variable}`}>
      <body className="min-h-screen bg-bg-base font-sans text-text-primary">
        <Navbar />
        {children}
        <footer className="mt-16 border-t border-line-subtle py-8 text-center text-caption text-text-muted">
          CRMP Community © 2026 · Фанатский проект, не аффилирован с Mobius Software
        </footer>
      </body>
    </html>
  );
}
