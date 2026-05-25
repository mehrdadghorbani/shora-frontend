import { Link, useLocation } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { Home, Wallet, Receipt, FileText, Users } from "lucide-react";
import type { Role } from "../types";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
}

const householdNav: NavItem[] = [
  { to: "/", label: "خانه", icon: Home, exact: true },
  { to: "/incomes", label: "درآمد", icon: Wallet },
  { to: "/expenses", label: "هزینه", icon: Receipt },
  { to: "/reports", label: "گزارش", icon: FileText, exact: true },
];

const councilNav: NavItem[] = [
  { to: "/council", label: "خانه", icon: Home, exact: true },
  { to: "/incomes", label: "درآمد", icon: Wallet },
  { to: "/council/households", label: "خانوارها", icon: Users },
  { to: "/reports", label: "گزارش", icon: FileText, exact: true },
];

function isActive(pathname: string, item: NavItem) {
  if (item.exact) return pathname === item.to;
  return pathname === item.to || pathname.startsWith(`${item.to}/`);
}

export function BottomNav({ role }: { role: Role }) {
  const location = useLocation();
  const items = role === "council" ? councilNav : householdNav;

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 w-full max-w-[556px] border-t border-border bg-surface">
      <div className={items.length === 3 ? "grid grid-cols-3" : "grid grid-cols-4"}>
        {items.map((item) => {
          const active = isActive(location.pathname, item);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex min-h-16 flex-col items-center justify-center gap-1 py-2 text-xs ${
                active ? "text-primary" : "text-text-muted"
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
