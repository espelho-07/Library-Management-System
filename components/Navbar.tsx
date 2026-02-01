'use client';

import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Bell } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Navbar() {
  const { user } = useAuth();
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);

  if (!user) return null;

  const toggleTheme = () => {
    if (mounted) {
      document.documentElement.classList.toggle('dark');
      setIsDark(!isDark);
    }
  };

  return (
    <nav className="hidden lg:flex h-16 border-b border-border bg-background items-center justify-between px-8 ml-64 sticky top-0 z-10">
      <div className="flex-1">
        <h2 className="text-xl font-semibold text-foreground">
          {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Portal
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => {}}>
          <Bell className="w-5 h-5" />
        </Button>

        <Button variant="ghost" size="icon" onClick={toggleTheme}>
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>
      </div>
    </nav>
  );
}
