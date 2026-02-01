'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  BarChart3,
  Users,
  BookMarked,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const menuItems = {
  admin: [
    { icon: BarChart3, label: 'Dashboard', href: '/admin' },
    { icon: BookOpen, label: 'Manage Books', href: '/admin/books' },
    { icon: Users, label: 'Manage Students', href: '/admin/students' },
    { icon: Users, label: 'Manage Staff', href: '/admin/staff' },
    { icon: BookMarked, label: 'Issued Books', href: '/admin/issued-books' },
    { icon: FileText, label: 'Fine Reports', href: '/admin/fines' },
  ],
  staff: [
    { icon: BarChart3, label: 'Dashboard', href: '/staff' },
    { icon: BookOpen, label: 'Browse Books', href: '/staff/books' },
    { icon: BookMarked, label: 'Issue Book', href: '/staff/issue-book' },
    { icon: BookMarked, label: 'Return Book', href: '/staff/return-book' },
    { icon: FileText, label: 'Issued Books', href: '/staff/issued-books' },
  ],
  student: [
    { icon: BarChart3, label: 'Dashboard', href: '/student' },
    { icon: BookOpen, label: 'Browse Books', href: '/student/books' },
    { icon: BookMarked, label: 'My Books', href: '/student/my-books' },
  ],
};

export function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  if (!user) return null;

  const items = menuItems[user.role];

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  const SidebarContent = () => (
    <>
      <div className="flex items-center gap-2 px-6 py-4 border-b border-sidebar-border">
        <BookOpen className="w-6 h-6 text-sidebar-primary" />
        <h1 className="text-xl font-bold text-sidebar-foreground">LibraryHub</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            const isTopLevel = item.href.split('/').length === 2;
            const isActive = isTopLevel 
              ? pathname === item.href 
              : pathname === item.href || pathname.startsWith(item.href + '/');

            return (
              <Link key={item.href} href={item.href}>
                <button
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="border-t border-sidebar-border px-4 py-4 space-y-3">
        <div className="px-4 py-3 bg-sidebar-accent rounded-lg">
          <p className="text-xs text-sidebar-accent-foreground font-medium">Logged in as</p>
          <p className="text-sm font-bold text-sidebar-foreground mt-1">{user.name}</p>
          <p className="text-xs text-sidebar-accent-foreground capitalize">{user.role}</p>
        </div>

        <Button onClick={handleLogout} variant="outline" className="w-full gap-2 bg-transparent">
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-40">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <div
        className={`lg:hidden fixed left-0 top-0 h-full w-64 bg-sidebar z-30 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent />
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-col h-screen w-64 bg-sidebar border-r border-sidebar-border fixed left-0 top-0">
        <SidebarContent />
      </div>
    </>
  );
}
