'use client';

import { useTheme } from '@/app/context/ThemeContext';
import { useEffect } from 'react';

export default function ThemeBody({ children }) {
  const { theme } = useTheme();

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
  }, [theme]);

  return <>{children}</>;
}
