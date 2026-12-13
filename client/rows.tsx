import { useCallback, useMemo } from "react";
import { Pressable, Text, View } from "react-native";
import {
  useWorkspace,
  type WorkspaceRef,
} from "@getpaseo/plugin/client";
import type { PluginTheme } from "@getpaseo/plugin";

const ROW = {
  minHeight: 28,
  paddingHorizontal: 12,
  paddingVertical: 4,
  justifyContent: "center",
} as const;

export function SectionHeading({
  theme,
  title,
  count,
  collapsed,
  onToggle,
}: {
  theme: PluginTheme;
  title: string;
  count?: number;
  collapsed: boolean;
  onToggle: () => void;
}) {
  const label = useMemo(
    () => ({
      color: theme.colors.foregroundMuted,
      fontSize: 11,
      paddingHorizontal: 12,
      paddingTop: 12,
      paddingBottom: 4,
    }),
    [theme],
  );
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${collapsed ? "Expand" : "Collapse"} ${title}`}
      accessibilityState={{ expanded: !collapsed }}
      onPress={onToggle}
    >
      <Text accessibilityRole="header" style={label}>
        {`${collapsed ? "▸" : "▾"} ${title}${typeof count === "number" ? ` (${count})` : ""}`}
      </Text>
    </Pressable>
  );
}

function statusColor(
  theme: PluginTheme,
  indicator: string | null,
): string {
  if (indicator === "failed") return theme.colors.statusDanger;
  if (indicator === "needs_input") return theme.colors.statusWarning;
  if (indicator === "running" || indicator === "waiting" || indicator === "attention") {
    return theme.colors.statusSuccess;
  }
  return theme.colors.foregroundMuted;
}

export function WorkspaceRow({
  theme,
  reference,
  active,
  onOpen,
}: {
  theme: PluginTheme;
  reference: WorkspaceRef;
  active: boolean;
  onOpen: (reference: WorkspaceRef) => void;
}) {
  const workspace = useWorkspace(reference);
  const open = useCallback(() => onOpen(reference), [onOpen, reference]);
  const container = useMemo(
    () => ({
      ...ROW,
      backgroundColor: active ? theme.colors.surface2 : undefined,
    }),
    [active, theme],
  );
  const titleStyle = useMemo(
    () => ({ color: theme.colors.foreground, fontSize: 12, lineHeight: 16 }),
    [theme],
  );
  const detailStyle = useMemo(
    () => ({ color: theme.colors.foregroundMuted, fontSize: 11 }),
    [theme],
  );
  if (!workspace) return null;
  const dot = statusColor(theme, workspace.indicator);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${workspace.title ?? workspace.name}`}
      onPress={open}
      style={container}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <View
          style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: dot }}
        />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text numberOfLines={1} style={titleStyle}>
            {workspace.title ?? workspace.name}
          </Text>
          <Text numberOfLines={1} style={detailStyle}>
            {workspace.indicatorLabel
              ? `${workspace.projectDisplayName} · ${workspace.indicatorLabel}`
              : workspace.projectDisplayName}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
