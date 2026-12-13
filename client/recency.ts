import type { PluginWorkspaceSnapshot } from "@getpaseo/plugin";

export const RECENT_LIMIT = 10;

function timeOf(value: string | null): number {
  if (!value) return 0;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

// A workspace is recent when it was prompted, changed status, or created.
// Take the newest of the three so older hosts with partial timestamps still sort.
export function recencyOf(snapshot: Pick<
  PluginWorkspaceSnapshot,
  "lastPromptAt" | "statusEnteredAt" | "createdAt"
>): number {
  return Math.max(
    timeOf(snapshot.lastPromptAt),
    timeOf(snapshot.statusEnteredAt),
    timeOf(snapshot.createdAt),
  );
}

export function compareRecency(
  a: Pick<PluginWorkspaceSnapshot, "lastPromptAt" | "statusEnteredAt" | "createdAt">,
  b: Pick<PluginWorkspaceSnapshot, "lastPromptAt" | "statusEnteredAt" | "createdAt">,
): number {
  return recencyOf(b) - recencyOf(a);
}
