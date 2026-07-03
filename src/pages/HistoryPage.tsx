import { useEffect } from "react";
import { History, FileText, FolderOpen, Save, Trash2, Copy, Pencil } from "lucide-react";
import { useHistoryStore } from "@/stores/historyStore";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatDateTime } from "@/utils/format";
import type { HistoryAction } from "@/types/history";

const ACTION_CONFIG: Record<string, { icon: React.ComponentType<{ className?: string }>; label: string; variant: "default" | "accent" | "success" | "warning" | "danger" }> = {
  created: { icon: FileText, label: "Created", variant: "success" },
  opened: { icon: FolderOpen, label: "Opened", variant: "accent" },
  saved: { icon: Save, label: "Saved", variant: "default" },
  saved_as: { icon: Save, label: "Saved As", variant: "default" },
  deleted: { icon: Trash2, label: "Deleted", variant: "danger" },
  renamed: { icon: Pencil, label: "Renamed", variant: "warning" },
  duplicated: { icon: Copy, label: "Duplicated", variant: "accent" },
};

export function HistoryPage() {
  const entries = useHistoryStore((s) => s.entries);
  const isLoading = useHistoryStore((s) => s.isLoading);
  const loadHistory = useHistoryStore((s) => s.loadHistory);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-3xl p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">History</h1>
          <p className="mt-1 text-sm text-text-tertiary">
            Track all actions across your projects
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-16 text-sm text-text-muted">Loading history...</div>
        ) : entries.length === 0 ? (
          <EmptyState
            icon={History}
            title="No history yet"
            description="Actions like creating, opening, and saving projects will appear here."
          />
        ) : (
          <div className="relative">
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border-subtle" />
            <div className="space-y-1">
              {entries.map((entry) => {
                const config = ACTION_CONFIG[entry.action as HistoryAction] ?? ACTION_CONFIG.saved!;
                const Icon = config.icon;
                return (
                  <Card key={entry.id} className="relative ml-10 py-3">
                    <div className="absolute -left-10 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-surface-2 border border-border-subtle">
                      <Icon className="h-4 w-4 text-text-tertiary" />
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-text-primary">
                            {entry.projectName}
                          </span>
                          <Badge variant={config.variant}>{config.label}</Badge>
                        </div>
                        {entry.details && (
                          <p className="text-xs text-text-muted mt-0.5 truncate">{entry.details}</p>
                        )}
                      </div>
                      <time className="text-xs text-text-muted whitespace-nowrap">
                        {formatDateTime(entry.timestamp)}
                      </time>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
