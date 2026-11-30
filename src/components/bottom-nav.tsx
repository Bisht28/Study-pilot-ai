"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface BottomNavItem {
  href: string;
  label: string;
  icon: string; // Font Awesome class
  match?: "exact" | "prefix";
}

/**
 * Phone-only tab bar. Used by the product app and the admin panel so both
 * behave the same way on small screens.
 */
export default function BottomNav({ items, label }: { items: BottomNavItem[]; label: string }) {
  const pathname = usePathname() || "";

  return (
    <nav
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur pb-safe lg:hidden"
    >
      <ul className="mx-auto flex h-bottom-nav max-w-xl items-stretch justify-around">
        {items.map((item) => {
          const active = item.match === "exact" ? pathname === item.href : pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                  active ? "text-brand-600" : "text-gray-500 hover:text-gray-800"
                }`}
              >
                <i className={`fa-solid ${item.icon} text-base ${active ? "" : "opacity-80"}`} aria-hidden="true"></i>
                <span>{item.label}</span>
                {active && <span className="absolute top-0 h-0.5 w-8 rounded-full bg-brand-600" aria-hidden="true" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
