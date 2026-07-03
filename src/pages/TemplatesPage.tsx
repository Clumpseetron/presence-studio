import { useNavigate } from "react-router-dom";
import { LayoutTemplate, Gamepad2, Music, Code, Users, Trophy } from "lucide-react";
import { useProjectStore } from "@/stores/projectStore";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { createDefaultPresence } from "@/utils/presence";
import { ROUTES } from "@/constants/routes";
import type { RichPresenceData } from "@/types/project";

interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  presence: Partial<RichPresenceData>;
}

const TEMPLATES: Template[] = [
  {
    id: "gaming",
    name: "Gaming Session",
    description: "Standard gaming presence with elapsed time and party support",
    category: "Games",
    icon: Gamepad2,
    presence: {
      applicationName: "My Game",
      details: "Playing Ranked Match",
      state: "Competitive · Season 3",
      largeImageKey: "game_logo",
      largeImageText: "My Game",
      smallImageKey: "rank_badge",
      smallImageText: "Diamond II",
      timestamps: { start: Date.now(), end: null },
      party: { id: "party-1", size: 3, max: 5 },
      buttons: [{ label: "Join Game", url: "https://example.com/join" }],
    },
  },
  {
    id: "music",
    name: "Music Listening",
    description: "Show what you're listening to with album art",
    category: "Media",
    icon: Music,
    presence: {
      applicationName: "Music Player",
      details: "Listening to Blinding Lights",
      state: "by The Weeknd",
      largeImageKey: "album_art",
      largeImageText: "After Hours",
      smallImageKey: "play_icon",
      smallImageText: "Playing",
      timestamps: { start: Date.now(), end: null },
    },
  },
  {
    id: "coding",
    name: "Coding Session",
    description: "Show your current development activity",
    category: "Productivity",
    icon: Code,
    presence: {
      applicationName: "VS Code",
      details: "Working on presence-studio",
      state: "Editing EditorPage.tsx",
      largeImageKey: "vscode",
      largeImageText: "Visual Studio Code",
      smallImageKey: "typescript",
      smallImageText: "TypeScript",
      timestamps: { start: Date.now(), end: null },
    },
  },
  {
    id: "social",
    name: "Social Hangout",
    description: "Voice chat or social gathering presence",
    category: "Social",
    icon: Users,
    presence: {
      applicationName: "Voice Chat",
      details: "In General Voice",
      state: "5 members connected",
      largeImageKey: "voice_icon",
      party: { id: "voice-1", size: 5, max: 10 },
      buttons: [
        { label: "Join Voice", url: "https://example.com/voice" },
        { label: "View Server", url: "https://example.com/server" },
      ],
    },
  },
  {
    id: "competitive",
    name: "Competitive Match",
    description: "Tournament or ranked match with countdown",
    category: "Games",
    icon: Trophy,
    presence: {
      applicationName: "Arena Game",
      details: "Championship Finals",
      state: "Round 3 · Best of 5",
      largeImageKey: "tournament",
      largeImageText: "Season Finals",
      timestamps: { start: null, end: Date.now() + 1800000 },
      party: { id: "match-1", size: 2, max: 2 },
      secrets: { join: "match-secret-abc", spectate: "spectate-secret-xyz", matchSecret: null },
      instance: true,
    },
  },
];

export function TemplatesPage() {
  const navigate = useNavigate();
  const createProject = useProjectStore((s) => s.createProject);

  const useTemplate = async (template: Template) => {
    const project = await createProject(template.name, template.description);
    if (project) {
      const defaultPresence = createDefaultPresence();
      useProjectStore.getState().updateCurrentProject((p) => ({
        ...p,
        presence: { ...defaultPresence, ...template.presence },
      }));
      await useProjectStore.getState().saveProject();
      navigate(ROUTES.EDITOR);
    }
  };

  const categories = [...new Set(TEMPLATES.map((t) => t.category))];

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl p-8 space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Templates</h1>
          <p className="mt-1 text-sm text-text-tertiary">
            Start quickly with pre-configured Rich Presence templates
          </p>
        </div>

        {categories.map((category) => (
          <section key={category}>
            <h2 className="text-sm font-semibold text-text-secondary mb-3">{category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TEMPLATES.filter((t) => t.category === category).map((template) => (
                <Card key={template.id} className="flex flex-col">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/15">
                      <template.icon className="h-5 w-5 text-accent-hover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-text-primary">{template.name}</h3>
                      <p className="text-xs text-text-tertiary mt-0.5">{template.description}</p>
                    </div>
                  </div>
                  <div className="mt-3 rounded-lg bg-surface-3 p-3">
                    <p className="text-xs text-text-secondary truncate">
                      {template.presence.details}
                    </p>
                    {template.presence.state && (
                      <p className="text-[10px] text-text-muted truncate mt-0.5">
                        {template.presence.state}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    className="mt-4 w-full"
                    onClick={() => void useTemplate(template)}
                  >
                    <LayoutTemplate className="h-3.5 w-3.5" />
                    Use Template
                  </Button>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
