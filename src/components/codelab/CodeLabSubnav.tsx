"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Terminal,
  FileCode2,
  Palette,
  BookOpen,
  BarChart3,
  LayoutGrid,
  UserCheck,
  LogIn
} from "lucide-react";
import { getActiveStudentProfile } from "@/lib/codelab/storage";

const codelabTabs = [
  { name: "Overview", href: "/codelab", icon: LayoutGrid, exact: true },
  { name: "C Programming", href: "/codelab/c", icon: Terminal, exact: false },
  { name: "Python", href: "/codelab/python", icon: Terminal, exact: false },
  { name: "C++", href: "/codelab/cpp", icon: Terminal, exact: false },
  { name: "HTML Practice", href: "/codelab/html", icon: FileCode2, exact: false },
  { name: "CSS Practice", href: "/codelab/css", icon: Palette, exact: false },
  { name: "College Practice", href: "/codelab/college", icon: BookOpen, exact: false },
  { name: "My Progress", href: "/codelab/progress", icon: BarChart3, exact: false }
];

export function CodeLabSubnav() {
  const pathname = usePathname();
  const [profile, setProfile] = useState<{
    isAuthenticated: boolean;
    label: string;
  }>({ isAuthenticated: false, label: "Guest Mode" });

  useEffect(() => {
    const syncProfile = () => {
      const info = getActiveStudentProfile();
      setProfile({
        isAuthenticated: info.isAuthenticated,
        label: info.isAuthenticated && info.student ? info.student.fullName : "Guest Mode"
      });
    };
    syncProfile();
    window.addEventListener("kre8ech-session-change", syncProfile);
    window.addEventListener("storage", syncProfile);
    return () => {
      window.removeEventListener("kre8ech-session-change", syncProfile);
      window.removeEventListener("storage", syncProfile);
    };
  }, [pathname]);

  return (
    <div className="bg-[#FAF9F5] border-b border-gray-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <nav
          aria-label="CodeLab tracks"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none"
        >
          {codelabTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.exact
              ? pathname === tab.href
              : pathname === tab.href || pathname.startsWith(`${tab.href}/`);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-[#202124] text-white font-bold shadow-xs"
                    : "bg-white text-gray-700 font-semibold border border-gray-200/80 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#F6C900]" : "text-gray-500"}`} />
                <span>{tab.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
          {profile.isAuthenticated ? (
            <Link
              href="/codelab/progress"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-xs font-bold text-[#202124] hover:bg-amber-100/70 transition-colors"
              title="Progress is automatically synced to your student profile"
            >
              <UserCheck className="w-3.5 h-3.5 text-amber-700" />
              <span>{profile.label}</span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:text-[#202124] hover:border-gray-300 transition-colors"
              title="Currently practicing in Guest Mode — sign in to save under your student profile"
            >
              <LogIn className="w-3.5 h-3.5 text-gray-500" />
              <span>Guest Mode • Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
