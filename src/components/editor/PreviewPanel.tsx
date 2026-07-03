import { useState, useEffect } from "react";
import { Gamepad2, Clock, Users, ExternalLink } from "lucide-react";
import { useProjectStore } from "@/stores/projectStore";
import { formatElapsedTime, formatCountdown } from "@/utils/format";
import { hasPartyInfo, getActiveTimestamp } from "@/utils/presence";
import { cn } from "@/utils/cn";

export function PreviewPanel() {
  const presence = useProjectStore((s) => s.currentProject?.presence);
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!presence) return;
    const hasTimer =
      presence.timestamps.start !== null || presence.timestamps.end !== null;
    if (!hasTimer) return;

    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [presence]);

  if (!presence) {
    return (
      <div className="flex h-full items-center justify-center bg-surface-1 p-6">
        <p className="text-sm text-text-muted">Open a project to see preview</p>
      </div>
    );
  }

  const timestampType = getActiveTimestamp(presence);
  const showParty = hasPartyInfo(presence) && presence.party.size !== null && presence.party.max !== null;

  return (
    <div className="flex h-full flex-col bg-surface-1">
      <div className="border-b border-border-subtle px-4 py-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          Live Preview
        </h2>
        <p className="text-[10px] text-text-tertiary mt-0.5">
          Local simulation — updates as you edit
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="mx-auto max-w-sm">
          {/* Discord-style presence card */}
          <div className="rounded-xl border border-border-subtle bg-[#1e1f22] p-4 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-2 w-2 rounded-full bg-success" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">
                Playing a game
              </span>
            </div>

            <div className="flex gap-3">
              {/* Large image */}
              <div className="relative shrink-0">
                <div
                  className={cn(
                    "h-16 w-16 rounded-lg flex items-center justify-center",
                    presence.largeImageKey
                      ? "bg-accent/20 border border-accent/30"
                      : "bg-surface-4 border border-border-subtle"
                  )}
                >
                  {presence.largeImageKey ? (
                    <span className="text-[9px] font-mono text-accent-hover text-center px-1 break-all">
                      {presence.largeImageKey}
                    </span>
                  ) : (
                    <Gamepad2 className="h-6 w-6 text-text-muted" />
                  )}
                </div>
                {/* Small image overlay */}
                {presence.smallImageKey && (
                  <div className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-surface-3 border-2 border-[#1e1f22] flex items-center justify-center">
                    <span className="text-[7px] font-mono text-text-tertiary truncate px-0.5">
                      {presence.smallImageKey.slice(0, 4)}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-0.5">
                <p className="text-sm font-semibold text-white truncate">
                  {presence.applicationName || "Application"}
                </p>
                {presence.details && (
                  <p className="text-xs text-[#dbdee1] truncate">{presence.details}</p>
                )}
                {presence.state && (
                  <p className="text-xs text-[#b5bac1] truncate">{presence.state}</p>
                )}

                {timestampType === "start" && presence.timestamps.start && (
                  <div className="flex items-center gap-1 text-xs text-[#b5bac1]">
                    <Clock className="h-3 w-3" />
                    <span>{formatElapsedTime(presence.timestamps.start)} elapsed</span>
                  </div>
                )}
                {timestampType === "end" && presence.timestamps.end && (
                  <div className="flex items-center gap-1 text-xs text-[#b5bac1]">
                    <Clock className="h-3 w-3" />
                    <span>{formatCountdown(presence.timestamps.end)}</span>
                  </div>
                )}

                {showParty && (
                  <div className="flex items-center gap-1 text-xs text-[#b5bac1]">
                    <Users className="h-3 w-3" />
                    <span>
                      {presence.party.size} of {presence.party.max}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {presence.buttons.length > 0 && (
              <div className="mt-3 flex gap-2">
                {presence.buttons.map((btn, i) => (
                  <button
                    key={i}
                    className="flex-1 flex items-center justify-center gap-1 rounded bg-[#4e5058] hover:bg-[#5d6269] px-2 py-1.5 text-xs font-medium text-white transition-colors truncate"
                  >
                    <span className="truncate">{btn.label || `Button ${i + 1}`}</span>
                    {btn.url && <ExternalLink className="h-3 w-3 shrink-0 opacity-60" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Image tooltips preview */}
          {(presence.largeImageText || presence.smallImageText) && (
            <div className="mt-4 space-y-2">
              {presence.largeImageText && (
                <div className="rounded-lg bg-surface-2 border border-border-subtle px-3 py-2">
                  <span className="text-[10px] text-text-muted">Large image tooltip: </span>
                  <span className="text-xs text-text-secondary">{presence.largeImageText}</span>
                </div>
              )}
              {presence.smallImageText && (
                <div className="rounded-lg bg-surface-2 border border-border-subtle px-3 py-2">
                  <span className="text-[10px] text-text-muted">Small image tooltip: </span>
                  <span className="text-xs text-text-secondary">{presence.smallImageText}</span>
                </div>
              )}
            </div>
          )}

          {/* Status indicators */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <StatusChip label="App ID" value={presence.applicationId || "Not set"} />
            <StatusChip label="Instance" value={presence.instance ? "Yes" : "No"} />
            {presence.secrets.join && <StatusChip label="Join" value="Configured" active />}
            {presence.secrets.spectate && <StatusChip label="Spectate" value="Configured" active />}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusChip({ label, value, active }: { label: string; value: string; active?: boolean }) {
  return (
    <div className="rounded-lg bg-surface-2 border border-border-subtle px-3 py-2">
      <p className="text-[10px] text-text-muted">{label}</p>
      <p className={cn("text-xs truncate", active ? "text-success" : "text-text-secondary")}>{value}</p>
    </div>
  );
}
