# Recents

Shows the ten most recently active workspaces across projects, above pinned
and all workspaces grouped by project.

## What it adds

- Screen `Recents` for the default sidebar.
- Sidebar view `Recents + Workspaces` (select it in Settings > Sidebar).
- Panel `Recents` for the main area and the Explorer (right side).
- Command Center items `Open recents` and `Open recents on the side`.

Recency uses the newest of last prompt, last status change, and creation time.
Pinned workspaces are excluded from Recents.

## Install

```bash
paseo plugin add git:spapas/paseo-recents
```

Or paste `git:spapas/paseo-recents` into Settings > Plugins > Plugin source
and select Install plugin.

Requires Paseo >= 0.21.1.

## Use

- `Ctrl+K` (or `Cmd+K`) > `Open recents on the side` docks the list in the
  Explorer on the right.
- `Open recents` shows the full-screen list.
- Settings > Sidebar > `Recents + Workspaces` replaces the sidebar list.

![Recents panel](assets/screenshot-en.png)
