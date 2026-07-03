import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  FolderOpen,
  Clock,
  Star,
  TrendingUp,
  FileText,
  Zap,
} from "lucide-react";
import { useProjectStore } from "@/stores/projectStore";
import { useHistoryStore } from "@/stores/historyStore";
import { useUIStore } from "@/stores/uiStore";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatRelativeTime } from "@/utils/format";
import { ROUTES } from "@/constants/routes";

export function DashboardPage() {
  const navigate = useNavigate();
  const projects = useProjectStore((s) => s.projects);
  const recent = useProjectStore((s) => s.recent);
  const loadProjects = useProjectStore((s) => s.loadProjects);
  const loadRecent = useProjectStore((s) => s.loadRecent);
  const openProject = useProjectStore((s) => s.openProject);
  const entries = useHistoryStore((s) => s.entries);
  const loadHistory = useHistoryStore((s) => s.loadHistory);
  const openDialog = useUIStore((s) => s.openDialog);

  useEffect(() => {
    void loadProjects();
    void loadRecent();
    void loadHistory();
  }, [loadProjects, loadRecent, loadHistory]);

  const favorites = projects.filter((p) => p.favorite);
  const recentProjects = recent.slice(0, 5);

  const handleOpenProject = async (id: string) => {
    const project = await openProject(id);
    if (project) navigate(ROUTES.EDITOR);
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl p-8 space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Dashboard</h1>
          <p className="mt-1 text-sm text-text-tertiary">
            Welcome back. Here's what's happening with your presence projects.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Card
            hover
            onClick={() => openDialog("createProject")}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15">
              <Plus className="h-5 w-5 text-accent-hover" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">New Project</p>
              <p className="text-xs text-text-tertiary">Start from scratch</p>
            </div>
          </Card>
          <Card
            hover
            onClick={() => navigate(ROUTES.PROJECTS)}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-4">
              <FolderOpen className="h-5 w-5 text-text-secondary" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">Open Project</p>
              <p className="text-xs text-text-tertiary">Browse your library</p>
            </div>
          </Card>
          <Card
            hover
            onClick={() => navigate(ROUTES.TEMPLATES)}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-4">
              <Zap className="h-5 w-5 text-text-secondary" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">Templates</p>
              <p className="text-xs text-text-tertiary">Quick start presets</p>
            </div>
          </Card>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard icon={FileText} label="Total Projects" value={projects.length.toString()} />
          <StatCard icon={Star} label="Favorites" value={favorites.length.toString()} />
          <StatCard icon={Clock} label="Recent" value={recent.length.toString()} />
          <StatCard icon={TrendingUp} label="Actions" value={entries.length.toString()} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Projects */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-text-primary">Recent Projects</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.PROJECTS)}>
                View all
              </Button>
            </div>
            {recentProjects.length === 0 ? (
              <Card className="text-center py-8">
                <p className="text-sm text-text-muted">No recent projects</p>
                <Button variant="primary" size="sm" className="mt-3" onClick={() => openDialog("createProject")}>
                  Create your first project
                </Button>
              </Card>
            ) : (
              <div className="space-y-2">
                {recentProjects.map((rp) => (
                  <Card
                    key={rp.id}
                    hover
                    className="flex items-center justify-between cursor-pointer py-3"
                    onClick={() => void handleOpenProject(rp.id)}
                  >
                    <div>
                      <p className="text-sm font-medium text-text-primary">{rp.name}</p>
                      <p className="text-xs text-text-muted">{formatRelativeTime(rp.openedAt)}</p>
                    </div>
                    <Badge>{formatRelativeTime(rp.openedAt)}</Badge>
                  </Card>
                ))}
              </div>
            )}
          </section>

          {/* Latest Updates */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-text-primary">Latest Updates</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.HISTORY)}>
                View history
              </Button>
            </div>
            {entries.length === 0 ? (
              <Card className="text-center py-8">
                <p className="text-sm text-text-muted">No activity yet</p>
              </Card>
            ) : (
              <div className="space-y-2">
                {entries.slice(0, 5).map((entry) => (
                  <Card key={entry.id} className="py-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-text-primary">
                          <span className="font-medium">{entry.projectName}</span>
                          <span className="text-text-tertiary"> — {entry.action}</span>
                        </p>
                      </div>
                      <span className="text-xs text-text-muted">{formatRelativeTime(entry.timestamp)}</span>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <Card className="flex items-center gap-3">
      <Icon className="h-4 w-4 text-text-muted" />
      <div>
        <p className="text-lg font-semibold text-text-primary">{value}</p>
        <p className="text-xs text-text-tertiary">{label}</p>
      </div>
    </Card>
  );
}
