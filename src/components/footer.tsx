"use client";

import Link from "next/link";
import { Logo } from "@/components/ui";

const CURRENT_YEAR = new Date().getFullYear();

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/app", label: "Open the app" },
      { href: "/pricing", label: "Pricing" },
      { href: "/learning", label: "Learning materials" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/help", label: "Help & support" },
      { href: "/auth/login", label: "Sign in" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/terms", label: "Terms of service" },
      { href: "/legal/privacy", label: "Privacy policy" },
      { href: "/legal/refund", label: "Refund policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-gray-600">From doubt to done - an AI study platform for homework, exams and revision.</p>
            <Link href="/auth/signup" className="btn-primary btn-sm mt-5">
              Get started free
            </Link>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold text-gray-900">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-gray-600 transition-colors hover:text-brand-600">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gray-200 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-500">&copy; {CURRENT_YEAR} StudyPilot AI Pvt Ltd. All rights reserved.</p>
          <p className="text-xs text-gray-500">Built for students, in your browser.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
