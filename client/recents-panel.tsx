import { useMemo } from "react";
import { View } from "react-native";
import type { PluginWorkspacePanelProps } from "@getpaseo/plugin/client";
import { RecentsScroll } from "./recents-list";

export function RecentsPanel({ theme, layout, navigation }: PluginWorkspacePanelProps) {
  const styles = useMemo(
    () => ({
      root: {
        flex: 1,
        padding: layout.compact ? 8 : 12,
        backgroundColor: theme.colors.surface0,
      },
    }),
    [theme, layout.compact],
  );
  return (
    <View style={styles.root}>
      <RecentsScroll
        theme={theme}
        activeKey={null}
        onOpen={(reference) =>
          navigation?.openWorkspace({
            workspaceId: reference.id,
            serverId: reference.hostId,
          })
        }
      />
    </View>
  );
}
