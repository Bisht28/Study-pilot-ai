"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@/contexts/UserContext";
import { Logo } from "@/components/ui";

const PUBLIC_LINKS = [
  { href: "/", label: "Home" },
  { href: "/learning", label: "Learning" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

const ACCOUNT_LINKS = [
  { href: "/profile", label: "Profile", icon: "fa-user" },
  { href: "/profile/billing", label: "Billing", icon: "fa-credit-card" },
  { href: "/profile/usage", label: "Usage", icon: "fa-chart-simple" },
  { href: "/profile/security", label: "Security", icon: "fa-shield-halved" },
  { href: "/notifications", label: "Notifications", icon: "fa-bell" },
  { href: "/help", label: "Help & support", icon: "fa-circle-question" },
];

const PRODUCT_LINKS = [
  { href: "/app", label: "Chat", icon: "fa-comments" },
  { href: "/app/notes", label: "Notes", icon: "fa-note-sticky" },
  { href: "/app/flashcards", label: "Flashcards", icon: "fa-clone" },
  { href: "/app/mindmaps", label: "Mind maps", icon: "fa-diagram-project" },
  { href: "/app/exam", label: "Exam mode", icon: "fa-clipboard-check" },
  { href: "/app/focus", label: "Focus mode", icon: "fa-brain" },
  { href: "/app/progress", label: "Progress", icon: "fa-chart-line" },
];

function Avatar({ src, name, size = 32 }: { src?: string; name?: string; size?: number }) {
  const initial = name?.charAt(0)?.toUpperCase() || "U";
  return (
    <span
      className="grid flex-shrink-0 place-items-center overflow-hidden rounded-full bg-brand-100 text-sm font-bold text-brand-700"
      style={{ width: size, height: size }}
    >
      {src && src.trim() !== "" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name || "User"} className="h-full w-full object-cover" />
      ) : (
        initial
      )}
    </span>
  );
}

export function NavbarClient() {
  const { user, isAuthenticated, logout } = useUser();
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  const inAdmin = pathname.startsWith("/admin");
  const inProduct = pathname.startsWith("/app");
  const inShell = inAdmin || inProduct;

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
      window.location.href = "/";
    }
  };

  // Admin status
  useEffect(() => {
    if (isAuthenticated && user) {
      fetch("/api/admin/check", { credentials: "include" })
        .then((res) => res.json())
        .then((data) => setIsAdmin(data.isAdmin || false))
        .catch(() => setIsAdmin(false));
    } else {
      setIsAdmin(false);
    }
  }, [isAuthenticated, user]);

  // Elevation on scroll (marketing pages)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation / outside click / Escape
  useEffect(() => {
    setMenuOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) setAccountOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAccountOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // The bar is fixed on public pages and sticky inside the product / admin shell,
  // where the page below is a viewport-height flex column.
  const position = inShell ? "sticky top-0" : "fixed inset-x-0 top-0";
  const adminOffset = inAdmin ? "lg:-ml-64 lg:w-[calc(100%+16rem)]" : "";
  const surface = inShell || scrolled || menuOpen ? "border-b border-gray-200 bg-white/90 backdrop-blur-md" : "border-b border-transparent bg-white/70 backdrop-blur-md";

  const accountMenu = (
    <div ref={accountRef} className="relative">
      <button
        type="button"
        onClick={() => setAccountOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={accountOpen}
        className="flex items-center gap-2 rounded-full border border-gray-200 bg-white py-1 pl-1 pr-3 shadow-card transition-colors hover:border-gray-300"
      >
        <Avatar src={user?.avatar} name={user?.firstName} />
        <span className="hidden max-w-[7rem] truncate text-sm font-semibold text-gray-800 sm:block">{user?.firstName || "Account"}</span>
        <i className={`fa-solid fa-chevron-down text-[10px] text-gray-400 transition-transform ${accountOpen ? "rotate-180" : ""}`} aria-hidden="true"></i>
      </button>
      {accountOpen && (
        <div role="menu" className="absolute right-0 mt-2 w-64 origin-top-right overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-pop animate-fade-up">
          <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3">
            <Avatar src={user?.avatar} name={user?.firstName} size={40} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-900">{user?.firstName || "Student"}</p>
              <span className="badge-brand mt-0.5">{user?.plan || "Basic"} plan</span>
            </div>
          </div>
          <div className="py-1.5">
            {ACCOUNT_LINKS.map((l) => (
              <Link key={l.href} href={l.href} role="menuitem" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                <i className={`fa-solid ${l.icon} w-4 text-center text-gray-400`} aria-hidden="true"></i>
                {l.label}
              </Link>
            ))}
            {isAdmin && (
              <Link href="/admin/dashboard" role="menuitem" className="flex items-center gap-3 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50">
                <i className="fa-solid fa-lock w-4 text-center" aria-hidden="true"></i>
                Admin panel
              </Link>
            )}
          </div>
          <div className="border-t border-gray-100 py-1.5">
            <button type="button" role="menuitem" onClick={handleLogout} className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-rose-600 hover:bg-rose-50">
              <i className="fa-solid fa-arrow-right-from-bracket w-4 text-center" aria-hidden="true"></i>
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <header className={`${position} ${adminOffset} z-50 h-nav w-full transition-colors duration-200 ${surface}`}>
      <div className={`flex h-full items-center justify-between gap-4 ${inShell ? "px-4 sm:px-6" : "container-page"}`}>
        <div className="flex items-center gap-3">
          <Logo />
          {inAdmin && <span className="badge-brand hidden sm:inline-flex">Admin</span>}
        </div>

        {/* Desktop links (public site only) */}
        {!inShell && (
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {PUBLIC_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive(l.href) ? "bg-gray-100 text-gray-900" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Product shortcut inside admin / product on desktop */}
        {inShell && (
          <div className="hidden items-center gap-1 lg:flex">
            {inAdmin ? (
              <Link href="/app" className="btn-ghost btn-sm">
                <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Open product
              </Link>
            ) : (
              isAdmin && (
                <Link href="/admin/dashboard" className="btn-ghost btn-sm">
                  <i className="fa-solid fa-lock" aria-hidden="true"></i> Admin
                </Link>
              )
            )}
          </div>
        )}

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              {!inShell && (
                <Link href="/app" className="btn-primary btn-sm hidden sm:inline-flex">
                  Open app
                </Link>
              )}
              {accountMenu}
            </>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/auth/login" className="btn-ghost btn-sm">
                Sign in
              </Link>
              <Link href="/auth/signup" className="btn-primary btn-sm">
                Get started
              </Link>
            </div>
          )}

          {!inShell && (
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-lg text-gray-700 hover:bg-gray-100 lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Mobile menu (public site) */}
      {!inShell && menuOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gray-200 bg-white lg:hidden">
          <div className="container-page space-y-1 py-4">
            {PUBLIC_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`block rounded-lg px-3 py-3 text-base font-medium ${isActive(l.href) ? "bg-brand-50 text-brand-700" : "text-gray-800 hover:bg-gray-50"}`}
              >
                {l.label}
              </Link>
            ))}
            {isAuthenticated && (
              <>
                <p className="px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Study tools</p>
                {PRODUCT_LINKS.map((l) => (
                  <Link key={l.href} href={l.href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-base text-gray-800 hover:bg-gray-50">
                    <i className={`fa-solid ${l.icon} w-5 text-center text-brand-600`} aria-hidden="true"></i>
                    {l.label}
                  </Link>
                ))}
              </>
            )}
            <div className="flex flex-col gap-2 pt-4">
              {isAuthenticated ? (
                <>
                  <Link href="/app" className="btn-primary btn-lg">
                    Open app
                  </Link>
                  <button type="button" onClick={handleLogout} className="btn-secondary btn-lg">
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/auth/signup" className="btn-primary btn-lg">
                    Get started free
                  </Link>
                  <Link href="/auth/login" className="btn-secondary btn-lg">
                    Sign in
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
