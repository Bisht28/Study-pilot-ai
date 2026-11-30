import BottomNav from "@/components/bottom-nav";

const ITEMS = [
  { href: "/app", label: "Chat", icon: "fa-comments", match: "exact" as const },
  { href: "/app/notes", label: "Notes", icon: "fa-note-sticky" },
  { href: "/app/flashcards", label: "Cards", icon: "fa-clone" },
  { href: "/app/exam", label: "Exam", icon: "fa-clipboard-check" },
  { href: "/app/progress", label: "Progress", icon: "fa-chart-line" },
];

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="app-shell" data-shell="product">
        {children}
      </div>
      <BottomNav items={ITEMS} label="Product navigation" />
    </>
  );
}
