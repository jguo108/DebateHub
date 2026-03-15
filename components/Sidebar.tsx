'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Users, 
  Settings, 
  LogOut,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useIsMobile } from '@/hooks/use-mobile';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  // Close sidebar when route changes on mobile
  useEffect(() => {
    if (isMobile && isOpen) {
      const timer = setTimeout(() => setIsOpen(false), 0);
      return () => clearTimeout(timer);
    }
  }, [pathname, isMobile, isOpen]);

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Debates', href: '/debates', icon: MessageSquare },
    { name: 'Network', href: '/network', icon: Users },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-xl border border-slate-200 shadow-sm text-slate-600"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Overlay */}
      {isOpen && isMobile && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={cn(
        "w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-40 transition-transform duration-300 ease-in-out",
        !isOpen && isMobile ? "-translate-x-full" : "translate-x-0"
      )}>
      <div className="p-6 flex flex-col gap-8">
        {/* User Profile Brief */}
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-full bg-[#256af4]/10 flex items-center justify-center overflow-hidden border-2 border-[#256af4]/20 relative">
            <Image 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" 
              alt="Alex" 
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-slate-900 text-base font-bold leading-none">Alex</h1>
            <p className="text-slate-500 text-xs font-medium mt-1">Middle School Debater</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold text-sm",
                  isActive 
                    ? "bg-[#256af4] text-white shadow-lg shadow-[#256af4]/20" 
                    : "text-slate-600 hover:bg-[#256af4]/10 hover:text-[#256af4]"
                )}
              >
                <item.icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Sidebar Component */}
      <div className="mt-auto p-6 border-t border-slate-100">
        <Link 
          href="#" 
          className="flex items-center gap-3 px-4 py-3 mb-4 rounded-xl text-slate-600 hover:bg-[#256af4]/10 hover:text-[#256af4] transition-all font-semibold text-sm"
        >
          <Settings size={20} />
          Settings
        </Link>
        <div className="bg-[#256af4]/5 rounded-xl p-4">
          <div className="flex justify-between items-center mb-2">
            <p className="text-xs font-bold text-[#256af4] uppercase tracking-wider">Level 12</p>
            <p className="text-[10px] text-slate-500 font-bold">70%</p>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full">
            <div className="bg-[#256af4] h-2 rounded-full w-[70%]"></div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">450 XP until Level 13</p>
        </div>
      </div>
    </aside>
    </>
  );
}
