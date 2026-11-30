<script lang="ts">
  import IconButton from "../../lib/components/ui/IconButton.svelte";
  import { feeds } from "../../lib/feeds/feeds.svelte";
  import { t } from "../../lib/i18n/index.svelte";
  import { feedsShown, listedFeeds } from "./list";

  // Refresh, in the note list's title bar while it lists posts (list.ts): the feeds listed, or the one.

  const listed = $derived(listedFeeds());
</script>

<IconButton
  icon="refresh"
  iconSize={16}
  busy={listed.some((url) => feeds.fetching.has(url))}
  label={feedsShown()?.feed ? t("feeds.refreshOne") : t("feeds.refresh")}
  onclick={() => feeds.refresh(listed)}
/>
