<script lang="ts">
  import type { Attachment } from "svelte/attachments";
  import FeedRows from "../../lib/components/FeedRows.svelte";
  import type { Filter } from "../../lib/notes/types";
  import type { MenuItem } from "../../lib/ui.svelte";
  import type { FeedsRowOf } from "./sidebar";

  // One of the Feeds' rows in the sidebar's Library (sidebar.ts), with its feeds under it.

  let {
    row,
    ...rest
  }: {
    row: FeedsRowOf;
    size: "small" | "standard";
    marked: boolean;
    onchoose: (filter: Filter) => void;
    onmenu: (label: string, items: MenuItem[], x: number, y: number) => void;
    reorder: Attachment<HTMLElement>;
  } = $props();
</script>

<FeedRows group={row.group} stream={row.stream} subscriptions={row.subscriptions} unread={row.unread} {...rest} />
