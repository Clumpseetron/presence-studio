import { useState } from "react";
import { Image, Upload, Grid, List } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/SearchInput";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";

interface Asset {
  id: string;
  name: string;
  key: string;
  type: "large" | "small";
  size: string;
  addedAt: string;
}

const BUILT_IN_ASSETS: Asset[] = [
  { id: "1", name: "Game Controller", key: "game_controller", type: "large", size: "512×512", addedAt: "2026-01-15" },
  { id: "2", name: "Music Note", key: "music_note", type: "large", size: "512×512", addedAt: "2026-01-15" },
  { id: "3", name: "Code Editor", key: "code_editor", type: "large", size: "512×512", addedAt: "2026-01-20" },
  { id: "4", name: "Level Badge", key: "level_badge", type: "small", size: "128×128", addedAt: "2026-01-20" },
  { id: "5", name: "Status Online", key: "status_online", type: "small", size: "128×128", addedAt: "2026-02-01" },
  { id: "6", name: "Trophy", key: "trophy", type: "small", size: "128×128", addedAt: "2026-02-10" },
];

export function AssetsPage() {
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filter, setFilter] = useState<"all" | "large" | "small">("all");

  const filtered = BUILT_IN_ASSETS.filter((a) => {
    if (filter !== "all" && a.type !== filter) return false;
    if (search && !a.name.toLowerCase().includes(search.toLowerCase()) && !a.key.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-text-primary">Assets</h1>
            <p className="mt-1 text-sm text-text-tertiary">
              Manage image assets for your Rich Presence configurations
            </p>
          </div>
          <Button variant="primary" size="sm">
            <Upload className="h-3.5 w-3.5" />
            Import Asset
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search assets..."
            className="flex-1 max-w-sm"
          />
          <div className="flex gap-1">
            {(["all", "large", "small"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                  filter === f
                    ? "bg-accent-muted text-accent-hover"
                    : "bg-surface-3 text-text-secondary hover:text-text-primary"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex gap-1 ml-auto">
            <Button variant={viewMode === "grid" ? "secondary" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setViewMode("grid")}>
              <Grid className="h-3.5 w-3.5" />
            </Button>
            <Button variant={viewMode === "list" ? "secondary" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setViewMode("list")}>
              <List className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Image}
            title="No assets found"
            description="Import image assets to use in your Rich Presence configurations."
          />
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((asset) => (
              <Card key={asset.id} hover className="cursor-pointer">
                <div className={`rounded-lg bg-surface-3 flex items-center justify-center mb-3 ${
                  asset.type === "large" ? "h-24" : "h-16 w-16 mx-auto"
                }`}>
                  <Image className="h-8 w-8 text-text-muted" />
                </div>
                <p className="text-sm font-medium text-text-primary truncate">{asset.name}</p>
                <p className="text-xs font-mono text-text-muted mt-0.5">{asset.key}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge>{asset.type}</Badge>
                  <span className="text-[10px] text-text-muted">{asset.size}</span>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((asset) => (
              <Card key={asset.id} hover className="flex items-center gap-4 cursor-pointer py-3">
                <div className="h-10 w-10 rounded-lg bg-surface-3 flex items-center justify-center shrink-0">
                  <Image className="h-5 w-5 text-text-muted" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary">{asset.name}</p>
                  <p className="text-xs font-mono text-text-muted">{asset.key}</p>
                </div>
                <Badge>{asset.type}</Badge>
                <span className="text-xs text-text-muted">{asset.size}</span>
              </Card>
            ))}
          </div>
        )}

        <Card className="bg-accent-muted/30 border-accent/20">
          <p className="text-sm text-text-secondary">
            <strong className="text-text-primary">Note:</strong> Assets must be uploaded to the Discord Developer Portal
            to appear in live Rich Presence. This library helps you organize and reference asset keys locally.
          </p>
        </Card>
      </div>
    </div>
  );
}
