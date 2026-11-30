import BottomNav from "@/components/bottom-nav";
import AdminRail from "@/components/admin-sidebar";

const ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "fa-gauge-high" },
  { href: "/admin/learning", label: "Content", icon: "fa-book-open" },
  { href: "/admin/notifications", label: "Notify", icon: "fa-bell" },
  { href: "/app", label: "Product", icon: "fa-arrow-up-right-from-square", match: "exact" as const },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdminRail />
      <div className="app-shell lg:pl-64" data-shell="admin">
        {children}
      </div>
      <BottomNav items={ITEMS} label="Admin navigation" />
    </>
  );
}
