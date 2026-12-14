"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useUser } from "@/contexts/UserContext";
import { Logo } from "@/components/ui";

interface AppSidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  children?: ReactNode;
}

const STUDY = [
  { href: "/app", icon: "fa-comments", label: "Chat" },
  { href: "/app/notes", icon: "fa-note-sticky", label: "Notes" },
  { href: "/app/flashcards", icon: "fa-clone", label: "Flashcards" },
  { href: "/app/mindmaps", icon: "fa-diagram-project", label: "Mind maps" },
  { href: "/app/exam", icon: "fa-clipboard-check", label: "Exam mode" },
  { href: "/app/focus", icon: "fa-brain", label: "Focus mode" },
];

const INSIGHTS = [
  { href: "/app/progress", icon: "fa-chart-line", label: "Progress" },
  { href: "/app/achievements", icon: "fa-trophy", label: "Achievements" },
];

const MORE = [
  { href: "/learning", icon: "fa-book-open", label: "Learning materials" },
  { href: "/help", icon: "fa-circle-question", label: "Help & support" },
];

/**
 * Product sidebar. Always visible on desktop; a slide-over drawer on phones
 * (where the bottom tab bar covers the five most-used tools).
 */
export default function AppSidebar({ sidebarOpen, setSidebarOpen, children }: AppSidebarProps) {
  const pathname = usePathname() || "";
  const { user } = useUser();

  const isActive = (path: string) => (path === "/app" ? pathname === "/app" : pathname.startsWith(path));
  const close = () => setSidebarOpen(false);

  const renderItem = (item: { href: string; icon: string; label: string }) => {
    const active = isActive(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={close}
        aria-current={active ? "page" : undefined}
        className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
          active ? "bg-brand-50 text-brand-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        }`}
      >
        <i className={`fa-solid ${item.icon} w-4 text-center text-[15px] ${active ? "text-brand-600" : "text-gray-400 group-hover:text-gray-600"}`} aria-hidden="true"></i>
        {item.label}
      </Link>
    );
  };

  return (
    <>
      {/* Phone backdrop */}
      {sidebarOpen && <div className="fixed inset-0 z-[55] bg-gray-900/40 backdrop-blur-[1px] lg:hidden" onClick={close} aria-hidden="true" />}

      <aside
        aria-label="Study tools"
        className={`fixed inset-y-0 left-0 z-[60] flex w-72 max-w-[85vw] flex-col border-r border-gray-200 bg-white shadow-pop transition-transform duration-300 ease-out
          lg:static lg:z-auto lg:w-64 lg:max-w-none lg:translate-x-0 lg:shadow-none
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Drawer header (phones only; desktop has the top bar) */}
        <div className="flex h-nav flex-shrink-0 items-center justify-between border-b border-gray-100 px-4 lg:hidden">
          <Logo />
          <button type="button" onClick={close} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-lg text-gray-500 hover:bg-gray-100">
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
          {children && <div>{children}</div>}

          <div>
            <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Study</p>
            <div className="space-y-0.5">{STUDY.map(renderItem)}</div>
          </div>
          <div>
            <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Insights</p>
            <div className="space-y-0.5">{INSIGHTS.map(renderItem)}</div>
          </div>
          <div>
            <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">More</p>
            <div className="space-y-0.5">{MORE.map(renderItem)}</div>
          </div>
        </div>

        {/* Account card */}
        <div className="flex-shrink-0 border-t border-gray-100 p-3 pb-safe">
          <Link href="/profile" onClick={close} className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3 transition-colors hover:border-brand-200 hover:bg-brand-50">
            <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-brand-600 text-white">
              <i className="fa-solid fa-user text-sm" aria-hidden="true"></i>
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-gray-900">{user?.firstName || "Your"} profile</span>
              <span className="block text-xs text-gray-500">All features free</span>
            </span>
          </Link>
        </div>
      </aside>
    </>
  );
}
