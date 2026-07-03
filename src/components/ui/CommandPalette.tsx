import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  LayoutDashboard,
  FolderOpen,
  Pencil,
  Image,
  LayoutTemplate,
  History,
  Settings,
  Plus,
  Save,
  FileDown,
} from "lucide-react";
import { useUIStore } from "@/stores/uiStore";
import { useProjectStore } from "@/stores/projectStore";
import { ROUTES } from "@/constants/routes";
import { formatShortcut } from "@/utils/platform";
import { cn } from "@/utils/cn";

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  shortcut?: string;
  action: () => void;
  group: string;
}

export function CommandPalette() {
  const navigate = useNavigate();
  const open = useUIStore((s) => s.dialogs.commandPalette);
  const closeDialog = useUIStore((s) => s.closeDialog);
  const openDialog = useUIStore((s) => s.openDialog);
  const saveProject = useProjectStore((s) => s.saveProject);
  const projects = useProjectStore((s) => s.projects);

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const onClose = useCallback(() => {
    closeDialog("commandPalette");
    setQuery("");
    setSelectedIndex(0);
  }, [closeDialog]);

  const commands: CommandItem[] = [
    { id: "nav-dashboard", label: "Go to Dashboard", icon: <LayoutDashboard className="h-4 w-4" />, action: () => { navigate(ROUTES.DASHBOARD); onClose(); }, group: "Navigation" },
    { id: "nav-projects", label: "Go to Projects", icon: <FolderOpen className="h-4 w-4" />, shortcut: formatShortcut({ key: "p", ctrl: true }), action: () => { navigate(ROUTES.PROJECTS); onClose(); }, group: "Navigation" },
    { id: "nav-editor", label: "Go to Editor", icon: <Pencil className="h-4 w-4" />, action: () => { navigate(ROUTES.EDITOR); onClose(); }, group: "Navigation" },
    { id: "nav-assets", label: "Go to Assets", icon: <Image className="h-4 w-4" />, action: () => { navigate(ROUTES.ASSETS); onClose(); }, group: "Navigation" },
    { id: "nav-templates", label: "Go to Templates", icon: <LayoutTemplate className="h-4 w-4" />, action: () => { navigate(ROUTES.TEMPLATES); onClose(); }, group: "Navigation" },
    { id: "nav-history", label: "Go to History", icon: <History className="h-4 w-4" />, action: () => { navigate(ROUTES.HISTORY); onClose(); }, group: "Navigation" },
    { id: "nav-settings", label: "Go to Settings", icon: <Settings className="h-4 w-4" />, action: () => { navigate(ROUTES.SETTINGS); onClose(); }, group: "Navigation" },
    { id: "new-project", label: "New Project", icon: <Plus className="h-4 w-4" />, shortcut: formatShortcut({ key: "n", ctrl: true }), action: () => { openDialog("createProject"); onClose(); }, group: "Actions" },
    { id: "save", label: "Save Project", icon: <Save className="h-4 w-4" />, shortcut: formatShortcut({ key: "s", ctrl: true }), action: () => { void saveProject(); onClose(); }, group: "Actions" },
    { id: "save-as", label: "Save As...", icon: <FileDown className="h-4 w-4" />, shortcut: formatShortcut({ key: "s", ctrl: true, shift: true }), action: () => { openDialog("saveAs"); onClose(); }, group: "Actions" },
    ...projects.slice(0, 5).map((p) => ({
      id: `open-${p.id}`,
      label: `Open ${p.name}`,
      icon: <FolderOpen className="h-4 w-4" />,
      action: () => {
        void useProjectStore.getState().openProject(p.id);
        navigate(ROUTES.EDITOR);
        onClose();
      },
      group: "Recent Projects",
    })),
  ];

  const filtered = query
    ? commands.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.group.toLowerCase().includes(query.toLowerCase())
      )
    : commands;

  const groups = filtered.reduce<Record<string, CommandItem[]>>((acc, cmd) => {
    if (!acc[cmd.group]) acc[cmd.group] = [];
    acc[cmd.group]!.push(cmd);
    return acc;
  }, {});

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cmd = filtered[selectedIndex];
      if (cmd) cmd.action();
    }
  };

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 backdrop-blur-sm pt-[20vh]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.15 }}
            className="w-full max-w-lg rounded-2xl border border-border-subtle bg-surface-1 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border-subtle px-4">
              <Search className="h-4 w-4 text-text-muted shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command or search..."
                className="h-12 flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
              />
              <kbd className="hidden sm:inline-flex h-5 items-center rounded border border-border-subtle bg-surface-3 px-1.5 text-[10px] font-medium text-text-tertiary">
                ESC
              </kbd>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {Object.entries(groups).map(([group, items]) => (
                <div key={group} className="mb-1">
                  <div className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                    {group}
                  </div>
                  {items.map((item) => {
                    flatIndex++;
                    const idx = flatIndex;
                    return (
                      <button
                        key={item.id}
                        onClick={item.action}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm transition-colors",
                          idx === selectedIndex
                            ? "bg-accent-muted text-text-primary"
                            : "text-text-secondary hover:bg-surface-3"
                        )}
                      >
                        <span className="text-text-tertiary">{item.icon}</span>
                        <span className="flex-1">{item.label}</span>
                        {item.shortcut && (
                          <kbd className="text-[10px] text-text-muted">{item.shortcut}</kbd>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="py-8 text-center text-sm text-text-tertiary">
                  No commands found
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
