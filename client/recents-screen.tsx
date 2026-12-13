import { useMemo } from "react";
import { View } from "react-native";
import type { PluginScreenProps } from "@getpaseo/plugin/client";
import { RecentsScroll } from "./recents-list";

export function RecentsScreen({ theme, layout, navigation }: PluginScreenProps) {
  const styles = useMemo(
    () => ({
      screen: {
        flex: 1,
        padding: layout.compact ? 8 : 12,
        backgroundColor: theme.colors.surface0,
      },
    }),
    [theme, layout.compact],
  );
  return (
    <View style={styles.screen}>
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
