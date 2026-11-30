"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", hint: "Users, analytics, billing", icon: "fa-gauge-high" },
  { href: "/admin/learning", label: "Learning content", hint: "Boards, classes, videos, PDFs", icon: "fa-book-open" },
  { href: "/admin/notifications", label: "Notifications", hint: "Send announcements", icon: "fa-bell" },
];

/**
 * Desktop admin rail. Uses exactly the same item styling as the product
 * sidebar (AppSidebar) so the two surfaces feel like one product.
 * On phones the BottomNav takes over.
 */
export default function AdminRail() {
  const pathname = usePathname() || "";

  return (
    <aside
      aria-label="Admin navigation"
      className="fixed bottom-0 left-0 top-nav z-30 hidden w-64 flex-col border-r border-gray-200 bg-white lg:flex"
    >
      <div className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        <div>
          <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Manage</p>
          <div className="space-y-0.5">
            {ITEMS.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active ? "bg-brand-50 text-brand-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  <i className={`fa-solid ${item.icon} w-4 text-center text-[15px] ${active ? "text-brand-600" : "text-gray-400 group-hover:text-gray-600"}`} aria-hidden="true"></i>
                  <span className="min-w-0">
                    <span className="block truncate">{item.label}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
        <div>
          <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Product</p>
          <Link href="/app" className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900">
            <i className="fa-solid fa-arrow-up-right-from-square w-4 text-center text-[15px] text-gray-400 group-hover:text-gray-600" aria-hidden="true"></i>
            Open the student app
          </Link>
        </div>
      </div>
      <div className="border-t border-gray-100 p-4 text-xs text-gray-500">
        Signed in as an administrator. Changes here affect all students.
      </div>
    </aside>
  );
}
