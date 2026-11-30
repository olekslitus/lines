<script lang="ts">
  import Button from "../../lib/components/ui/Button.svelte";
  import { feedError, feeds, type FeedsFilter } from "../../lib/feeds/feeds.svelte";
  import { t } from "../../lib/i18n/index.svelte";
  import { notes } from "../../lib/notes/store.svelte";
  import { isTauri } from "../../lib/platform";
  import { ui } from "../../lib/ui.svelte";
  import { feedsShown, listedFeeds } from "./list";

  // Above the posts in the note list (list.ts): why a feed couldn't be fetched, the way back from the
  // posts dismissed, and what the list says while it has no posts to show.

  const shown = $derived(feedsShown());
  const listed = $derived(listedFeeds());
  const posts = $derived(feeds.listed);
  /** The feed listed, if it's one, as it was last fetched. */
  const record = $derived(shown?.feed ? feeds.records.get(shown.feed) : undefined);
  /** Whether the feeds listed have posts but every one is dismissed. */
  const caughtUp = $derived(!!shown && !shown.dismissed && listed.some((url) => feeds.records.get(url)?.posts.length));

  /** The same feeds' posts still in the list. */
  function withoutDismissed(view: FeedsFilter): FeedsFilter {
    const { dismissed: _, ...filter } = view;
    return filter;
  }

  /** The box to subscribe in, centered under the empty list's button. */
  function openSubscribe(event: MouseEvent & { currentTarget: HTMLElement }) {
    const box = event.currentTarget.getBoundingClientRect();
    ui.subscribePrompt = { x: box.left + box.width / 2, y: box.bottom + 4, align: "center" };
  }
</script>

{#if shown}
  <!-- Why a feed couldn't be fetched; on the web, that most can't be. -->
  {#if record?.error}
    <p class="mx-3 mb-2 rounded-lg bg-input px-2.5 py-2 text-xs leading-normal text-muted" role="status">{feedError(record.error)}</p>
  {:else if !isTauri && !shown.feed && listed.some((url) => feeds.records.get(url)?.error === "blocked")}
    <p class="mx-3 mb-2 rounded-lg bg-input px-2.5 py-2 text-xs leading-normal text-muted">{t("feeds.webHint")}</p>
  {/if}
  <!-- The posts dismissed, as the Trash's notes are shown: what they are, and the way back to the list. -->
  {#if shown.dismissed}
    <div class="mx-3 mb-2 flex items-center justify-between gap-2 rounded-lg bg-input px-2.5 py-2 text-xs text-muted">
      <span>{t("feeds.outHint")}</span>
      <button class="-my-1 min-h-6 font-semibold whitespace-nowrap text-accent coarse:-my-3 coarse:min-h-11" onclick={() => notes.setFilter(withoutDismissed(shown))}>
        {t("feeds.hideDismissed")}
      </button>
    </div>
  {/if}
  {#if !posts.length}
    <div class="mx-6 my-8 flex flex-col items-center gap-3 text-center text-base text-faint" data-list-empty>
      {#if notes.query}
        <p class="m-0">{t("feeds.noMatches", { query: notes.query })}</p>
      {:else if !feeds.subscriptions.length}
        <p class="m-0">{t("feeds.none")}</p>
        <Button variant="quiet" icon="plus" onclick={openSubscribe}>{t("feeds.subscribe")}</Button>
      {:else if shown.dismissed}
        <p class="m-0">{t("feeds.noneOut")}</p>
      {:else if caughtUp}
        <p class="m-0">{t("feeds.allCaughtUp")}</p>
        <Button variant="quiet" icon="archive" onclick={() => notes.setFilter({ ...shown, dismissed: true })}>{t("feeds.showDismissed")}</Button>
      {:else}
        <p class="m-0">{listed.some((url) => feeds.fetching.has(url)) ? t("feeds.fetching") : t("feeds.noPosts")}</p>
      {/if}
    </div>
  {/if}
{/if}
