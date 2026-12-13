import type {
  PluginClientContext,
  PluginSidebarItemProps,
} from "@getpaseo/plugin/client";
import { SidebarRow } from "@getpaseo/plugin/client/ui";
import { RecentsPanel } from "./client/recents-panel";
import { RecentsScreen } from "./client/recents-screen";
import { RecentsView } from "./client/recents-view";

function RecentsItem({ currentScreen, openScreen }: PluginSidebarItemProps) {
  return (
    <SidebarRow
      icon="History"
      active={currentScreen?.screenId === "recents"}
      onPress={() => openScreen({ screenId: "recents" })}
    />
  );
}

export default function contribute(client: PluginClientContext) {
  const cleanups = [
    client.addScreen({ id: "recents", title: "Recents", Component: RecentsScreen }),
    client.addSidebarHeaderItem({ id: "recents", title: "Recents", Component: RecentsItem }),
    client.addSidebarView({
      id: "recents-workspaces",
      title: "Recents + Workspaces",
      description: "Ten most recent workspaces on top, then pinned and all by project.",
      Component: RecentsView,
    }),
    client.addWorkspacePanel({
      id: "recents",
      title: "Recents",
      icon: "History",
      locations: ["workspace", "explorer"],
      Component: RecentsPanel,
    }),
    client.addCommandCenterItem({
      id: "open-recents",
      title: "Open recents",
      icon: "History",
      context: "global",
      onSelect({ openScreen }) {
        openScreen({ screenId: "recents" });
      },
    }),
    client.addCommandCenterItem({
      id: "open-recents-side",
      title: "Open recents on the side",
      icon: "PanelRight",
      context: "workspace",
      onSelect({ workspaceLayout }) {
        workspaceLayout.open({ panelId: "recents" }, { placement: { type: "explorer" } });
      },
    }),
  ];
  return () => {
    for (const cleanup of cleanups) cleanup();
  };
}
