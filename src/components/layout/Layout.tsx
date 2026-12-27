import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import AnimatedBackground, { type AnimatedBgTheme } from '@/components/AnimatedBackground';
import { useTheme, type ThemeMode } from '@/context/ThemeContext';

const THEME_TO_BG: Record<ThemeMode, AnimatedBgTheme> = {
  daylight: 'light',
  dusk: 'dark',
  coast: 'coast',
};

export function Layout({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();

  return (
    <div className="relative min-h-screen flex flex-col text-[#263B43]">
      <AnimatedBackground theme={THEME_TO_BG[theme]} />
      <Navbar />
      <main className="flex-1 overflow-x-hidden">{children}</main>
      <Footer />
    </div>
  );
}
