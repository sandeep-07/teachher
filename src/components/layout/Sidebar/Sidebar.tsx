import { NavLink } from "react-router-dom";
import { cn } from "../../../utils/cn";
import { ROUTES } from "../../../constants/routes";
import { useAuthStore } from "../../../store/auth.store";
import { useUIStore } from "../../../store/ui.store";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { useEffect } from "react";

const MOBILE_BREAKPOINT = 768;

const links = [
  { to: ROUTES.DASHBOARD, label: "Dashboard" },
  { to: ROUTES.USERS, label: "Users" },
  { to: ROUTES.POSTS, label: "Posts" },
  { to: ROUTES.SETTINGS, label: "Settings", adminOnly: true },
];

export function Sidebar() {
  const role = useAuthStore((s) => s.user?.role);

  // ✅ hook
  const { width } = useWindowSize();

  // ✅ zustand store
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  const setSidebarOpen = useUIStore((s) => s.setSidebarOpen);

  // ✅ auto collapse logic
  useEffect(() => {
    if (width < MOBILE_BREAKPOINT && sidebarOpen) {
      setSidebarOpen(false);
    } else if (width >= MOBILE_BREAKPOINT && !sidebarOpen) {
      setSidebarOpen(true);
    }
  }, [width, sidebarOpen, setSidebarOpen]);

  return (
    <aside
      className={cn(
        "border-r bg-gray-50 p-4 transition-all",
        sidebarOpen ? "w-56" : "w-16",
      )}
    >
      <nav className="flex flex-col gap-1">
        {links
          .filter((l) => !l.adminOnly || role === "admin")
          .map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "px-3 py-2 rounded text-sm transition-colors",
                  isActive
                    ? "bg-blue-100 text-blue-700 font-medium"
                    : "text-gray-700 hover:bg-gray-100",
                )
              }
            >
              {/* 👇 hide label when collapsed */}
              {sidebarOpen ? l.label : l.label.charAt(0)}
            </NavLink>
          ))}
      </nav>
    </aside>
  );
}
