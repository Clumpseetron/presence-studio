import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FolderOpen,
  Pencil,
  Image,
  LayoutTemplate,
  History,
  Settings,
  PanelLeftClose,
  PanelLeft,
  Sparkles,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { useUIStore } from "@/stores/uiStore";
import { useProjectStore } from "@/stores/projectStore";
import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/Button";

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: "Dashboard", icon: LayoutDashboard },
  { to: ROUTES.PROJECTS, label: "Projects", icon: FolderOpen },
  { to: ROUTES.EDITOR, label: "Editor", icon: Pencil },
  { to: ROUTES.ASSETS, label: "Assets", icon: Image },
  { to: ROUTES.TEMPLATES, label: "Templates", icon: LayoutTemplate },
  { to: ROUTES.HISTORY, label: "History", icon: History },
  { to: ROUTES.SETTINGS, label: "Settings", icon: Settings },
];

export function Sidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const currentProject = useProjectStore((s) => s.currentProject);
  const isDirty = useProjectStore((s) => s.isDirty);

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-border-subtle bg-surface-1 transition-all duration-200",
        collapsed ? "w-[60px]" : "w-[240px]"
      )}
    >
      <div className="flex h-12 items-center gap-2 border-b border-border-subtle px-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/20">
          <Sparkles className="h-4 w-4 text-accent-hover" />
        </div>
        {!collapsed && (
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold text-text-primary truncate">Presence Studio</span>
            <span className="text-[10px] text-text-muted">v0.1.0</span>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-accent-muted text-accent-hover"
                  : "text-text-secondary hover:bg-surface-3 hover:text-text-primary"
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {currentProject && !collapsed && (
        <div className="border-t border-border-subtle p-3">
          <div className="rounded-lg bg-surface-2 p-2.5">
            <p className="text-xs font-medium text-text-primary truncate">
              {currentProject.metadata.name}
              {isDirty && <span className="text-warning ml-1">•</span>}
            </p>
            <p className="text-[10px] text-text-muted mt-0.5 truncate">
              {currentProject.presence.applicationName || "Untitled"}
            </p>
          </div>
        </div>
      )}

      <div className="border-t border-border-subtle p-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="w-full"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </Button>
      </div>
    </aside>
  );
}
