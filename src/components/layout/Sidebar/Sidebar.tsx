import { NavLink } from "react-router-dom";
import { cn } from "../../../utils/cn";
import { ROUTES } from "../../../constants/routes";
import { useAuthStore } from "../../../store/auth.store";

const links = [
  { to: ROUTES.DASHBOARD, label: "Dashboard" },
  { to: ROUTES.USERS, label: "Users" },
  { to: ROUTES.POSTS, label: "Posts" },
  { to: ROUTES.ABOUT, label: "About" },
  { to: ROUTES.SETTINGS, label: "Settings", adminOnly: true },
];

export function Sidebar() {
  const role = useAuthStore((s) => s.user?.role);

  return (
    <aside className="w-56 border-r bg-gray-50 p-4">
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
              {l.label}
            </NavLink>
          ))}
      </nav>
    </aside>
  );
}
