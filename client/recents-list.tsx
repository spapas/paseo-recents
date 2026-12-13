import { useMemo, useState } from "react";
import { Text, View } from "react-native";
import {
  useProject,
  useProjects,
  useWorkspaces,
  type ProjectRef,
  type WorkspaceRef,
} from "@getpaseo/plugin/client";
import type { PluginTheme } from "@getpaseo/plugin";
import { ScrollView } from "@getpaseo/plugin/client/ui";
import { compareRecency, RECENT_LIMIT } from "./recency";
import { SectionHeading, WorkspaceRow } from "./rows";

function ProjectGroup({
  theme,
  reference,
  activeKey,
  onOpen,
}: {
  theme: PluginTheme;
  reference: ProjectRef;
  activeKey: string | null;
  onOpen: (reference: WorkspaceRef) => void;
}) {
  const workspaces = useWorkspaces({
    where: (item) => item.project.key === reference.key,
    orderBy: "name",
  });
  if (workspaces.length === 0) return null;
  return (
    <View>
      {workspaces.map((workspace) => (
        <WorkspaceRow
          key={workspace.key}
          theme={theme}
          reference={workspace}
          active={activeKey === workspace.key}
          onOpen={onOpen}
        />
      ))}
    </View>
  );
}

function ProjectTitle({
  theme,
  reference,
}: {
  theme: PluginTheme;
  reference: ProjectRef;
}) {
  const project = useProject(reference);
  if (!project) return null;
  return (
    <Text
      accessibilityRole="header"
      numberOfLines={1}
      style={{
        color: theme.colors.foregroundMuted,
        fontSize: 11,
        paddingHorizontal: 12,
        paddingTop: 12,
        paddingBottom: 4,
      }}
    >
      {project.displayName}
    </Text>
  );
}

export function RecentsSections({
  theme,
  activeKey,
  onOpen,
  showProjects = true,
}: {
  theme: PluginTheme;
  activeKey: string | null;
  onOpen: (reference: WorkspaceRef) => void;
  showProjects?: boolean;
}) {
  const [recentsCollapsed, setRecentsCollapsed] = useState(false);
  const [pinnedCollapsed, setPinnedCollapsed] = useState(false);
  const [allCollapsed, setAllCollapsed] = useState(false);

  const recentRefs = useWorkspaces({
    where: (item) => !item.pinnedAt,
    orderBy: compareRecency,
  });
  const pinnedRefs = useWorkspaces({
    where: (item) => !!item.pinnedAt,
    orderBy: "name",
  });
  const projects = useProjects({ orderBy: "displayName" });

  const recents = useMemo(() => recentRefs.slice(0, RECENT_LIMIT), [recentRefs]);

  return (
    <View>
      <SectionHeading
        theme={theme}
        title="Recents"
        count={recents.length}
        collapsed={recentsCollapsed}
        onToggle={() => setRecentsCollapsed((value) => !value)}
      />
      {recentsCollapsed ? null : recents.length === 0 ? (
        <Text
          style={{ color: theme.colors.foregroundMuted, fontSize: 11, paddingHorizontal: 12 }}
        >
          No recent workspaces.
        </Text>
      ) : (
        recents.map((reference) => (
          <WorkspaceRow
            key={reference.key}
            theme={theme}
            reference={reference}
            active={activeKey === reference.key}
            onOpen={onOpen}
          />
        ))
      )}

      {pinnedRefs.length > 0 ? (
        <View>
          <SectionHeading
            theme={theme}
            title="Pinned"
            count={pinnedRefs.length}
            collapsed={pinnedCollapsed}
            onToggle={() => setPinnedCollapsed((value) => !value)}
          />
          {pinnedCollapsed
            ? null
            : pinnedRefs.map((reference) => (
                <WorkspaceRow
                  key={reference.key}
                  theme={theme}
                  reference={reference}
                  active={activeKey === reference.key}
                  onOpen={onOpen}
                />
              ))}
        </View>
      ) : null}

      {showProjects ? (
        <View>
          <SectionHeading
            theme={theme}
            title="Workspaces"
            collapsed={allCollapsed}
            onToggle={() => setAllCollapsed((value) => !value)}
          />
          {allCollapsed
            ? null
            : projects.map((project) => (
                <View key={project.key}>
                  <ProjectTitle theme={theme} reference={project} />
                  <ProjectGroup
                    theme={theme}
                    reference={project}
                    activeKey={activeKey}
                    onOpen={onOpen}
                  />
                </View>
              ))}
        </View>
      ) : null}
    </View>
  );
}

export function RecentsScroll({
  theme,
  activeKey,
  onOpen,
  showProjects,
}: {
  theme: PluginTheme;
  activeKey: string | null;
  onOpen: (reference: WorkspaceRef) => void;
  showProjects?: boolean;
}) {
  return (
    <ScrollView>
      <RecentsSections
        theme={theme}
        activeKey={activeKey}
        onOpen={onOpen}
        showProjects={showProjects}
      />
    </ScrollView>
  );
}
