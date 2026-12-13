import type { PluginSidebarViewProps } from "@getpaseo/plugin/client";
import { RecentsScroll } from "./recents-list";

export function RecentsView(view: PluginSidebarViewProps) {
  return (
    <RecentsScroll
      theme={view.theme}
      activeKey={view.active.workspace?.key ?? null}
      onOpen={(reference) => view.navigation.openWorkspace(reference)}
    />
  );
}
