import { useState } from "react";
import {
  Star,
  MoreHorizontal,
  Copy,
  Pencil,
  Trash2,
  FolderOpen,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import type { ProjectSummary } from "@/types/project";
import { formatRelativeTime } from "@/utils/format";
import { cn } from "@/utils/cn";

interface ProjectCardProps {
  project: ProjectSummary;
  onOpen: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string, name: string) => void;
  onDuplicate: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function ProjectCard({
  project,
  onOpen,
  onRename,
  onDelete,
  onDuplicate,
  onToggleFavorite,
}: ProjectCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Card hover className="group relative" onClick={() => onOpen(project.id)}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-medium text-text-primary truncate">{project.name}</h3>
            {project.favorite && <Star className="h-3 w-3 fill-warning text-warning shrink-0" />}
          </div>
          {project.description && (
            <p className="mt-1 text-xs text-text-tertiary line-clamp-2">{project.description}</p>
          )}
        </div>
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-8 z-20 w-40 rounded-lg border border-border-subtle bg-surface-2 py-1 shadow-xl">
                <MenuItem icon={FolderOpen} label="Open" onClick={() => { onOpen(project.id); setMenuOpen(false); }} />
                <MenuItem icon={Pencil} label="Rename" onClick={() => { onRename(project.id, project.name); setMenuOpen(false); }} />
                <MenuItem icon={Copy} label="Duplicate" onClick={() => { onDuplicate(project.id); setMenuOpen(false); }} />
                <MenuItem icon={Star} label={project.favorite ? "Unfavorite" : "Favorite"} onClick={() => { onToggleFavorite(project.id); setMenuOpen(false); }} />
                <div className="my-1 h-px bg-border-subtle" />
                <MenuItem icon={Trash2} label="Delete" onClick={() => { onDelete(project.id, project.name); setMenuOpen(false); }} danger />
              </div>
            </>
          )}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <Badge>{formatRelativeTime(project.updatedAt)}</Badge>
        {project.folder && <Badge variant="accent">{project.folder}</Badge>}
      </div>
    </Card>
  );
}

function MenuItem({
  icon: Icon,
  label,
  onClick,
  danger,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2 px-3 py-1.5 text-xs transition-colors",
        danger ? "text-danger hover:bg-danger/10" : "text-text-secondary hover:bg-surface-3 hover:text-text-primary"
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}
