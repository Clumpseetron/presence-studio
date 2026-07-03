import { useEffect } from "react";
import { FolderOpen, Info } from "lucide-react";
import { useSettingsStore } from "@/stores/settingsStore";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { Switch } from "@/components/ui/Switch";
import type { AppSettings } from "@/types/settings";

export function SettingsPage() {
  const settings = useSettingsStore((s) => s.settings);
  const dataDirectory = useSettingsStore((s) => s.dataDirectory);
  const isLoaded = useSettingsStore((s) => s.isLoaded);
  const loadSettings = useSettingsStore((s) => s.loadSettings);
  const updateSettings = useSettingsStore((s) => s.updateSettings);

  useEffect(() => {
    if (!isLoaded) void loadSettings();
  }, [isLoaded, loadSettings]);

  const update = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    void updateSettings({ [key]: value });
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-2xl p-8 space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Settings</h1>
          <p className="mt-1 text-sm text-text-tertiary">
            Configure Presence Studio to your preferences
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-text-secondary">Appearance</h2>
          <Card className="space-y-4">
            <Select
              label="Theme"
              value={settings.theme}
              onChange={(e) => update("theme", e.target.value as AppSettings["theme"])}
              options={[
                { value: "dark", label: "Dark" },
                { value: "light", label: "Light" },
                { value: "system", label: "System" },
              ]}
            />
            <Select
              label="Language"
              value={settings.language}
              onChange={(e) => update("language", e.target.value)}
              options={[
                { value: "en", label: "English" },
                { value: "es", label: "Español" },
                { value: "fr", label: "Français" },
                { value: "de", label: "Deutsch" },
                { value: "ja", label: "日本語" },
              ]}
            />
          </Card>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-text-secondary">Projects</h2>
          <Card className="space-y-4">
            <Select
              label="Autosave Interval"
              value={settings.autosaveInterval.toString()}
              onChange={(e) => update("autosaveInterval", parseInt(e.target.value, 10))}
              options={[
                { value: "0", label: "Disabled" },
                { value: "15", label: "Every 15 seconds" },
                { value: "30", label: "Every 30 seconds" },
                { value: "60", label: "Every minute" },
                { value: "300", label: "Every 5 minutes" },
              ]}
            />
            <Input
              label="Default Project Location"
              placeholder="Leave empty for default"
              value={settings.defaultProjectLocation}
              onChange={(e) => update("defaultProjectLocation", e.target.value)}
              hint="Custom directory for new projects"
            />
            {dataDirectory && (
              <div className="flex items-start gap-2 rounded-lg bg-surface-3 p-3">
                <FolderOpen className="h-4 w-4 text-text-muted mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-text-secondary">Data Directory</p>
                  <p className="text-xs font-mono text-text-muted mt-0.5 break-all">{dataDirectory}</p>
                </div>
              </div>
            )}
          </Card>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-text-secondary">Privacy & Advanced</h2>
          <Card className="space-y-4">
            <Switch
              label="Telemetry"
              description="Send anonymous usage data to help improve Presence Studio"
              checked={settings.telemetryEnabled}
              onChange={(checked) => update("telemetryEnabled", checked)}
            />
            <Switch
              label="Developer Mode"
              description="Show additional debug information in the status bar"
              checked={settings.developerMode}
              onChange={(checked) => update("developerMode", checked)}
            />
          </Card>
        </section>

        <Card className="bg-accent-muted/20 border-accent/20">
          <div className="flex gap-3">
            <Info className="h-4 w-4 text-accent-hover shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-text-primary">About Presence Studio</p>
              <p className="text-xs text-text-tertiary mt-1">
                Version 0.1.0 — A visual editor for Discord Rich Presence.
                Built with Tauri, React, and Rust.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
