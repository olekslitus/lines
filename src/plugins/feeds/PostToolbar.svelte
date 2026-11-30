<script lang="ts">
  import { speak } from "../../lib/a11y";
  import IconButton from "../../lib/components/ui/IconButton.svelte";
  import { feeds, savePost } from "../../lib/feeds/feeds.svelte";
  import { t } from "../../lib/i18n/index.svelte";
  import { notes } from "../../lib/notes/store.svelte";
  import { openExternal } from "../../lib/platform";
  import { postEpisode } from "../../lib/player/episodes";
  import { player } from "../../lib/player/player.svelte";
  import { dismissOpen, openPost } from "./pane";

  // The open post's buttons, in the note pane's toolbar (pane.ts): play its episode, save it to the
  // Library (or open its note), mark it unread, open it in the browser, and dismiss it or put it back.

  const post = $derived(openPost());
</script>

{#if post}
  {@const { feed, post: shown } = post}
  {@const episode = postEpisode(post)}
  {#if episode}
    {@const playing = player.isPlaying(episode.key)}
    <IconButton
      icon={playing ? "pause" : "play"}
      iconSize={17}
      label={playing ? t("player.pauseEpisode") : t("player.playEpisode")}
      onclick={() => player.toggle(episode)}
    />
  {/if}
  {@const saved = feeds.savedNote(post)}
  <IconButton
    icon={saved ? "bookmark" : "bookmark-plus"}
    iconSize={17}
    on={!!saved}
    label={saved ? t("feeds.openSaved") : t("feeds.save")}
    busy={feeds.saving.has(shown.key)}
    disabled={feeds.saving.has(shown.key)}
    onclick={() => (saved ? notes.show(saved.note.id) : void savePost(post))}
  />
  <IconButton
    icon="circle-dot"
    iconSize={17}
    label={t("feeds.markUnread")}
    onclick={() => {
      feeds.setRead(feed, [shown.id], false);
      speak(t("feeds.didUnread"));
    }}
  />
  {#if shown.link}
    {@const link = shown.link}
    <IconButton icon="external-link" iconSize={17} label={t("feeds.openInBrowser")} onclick={() => void openExternal(link)} />
  {/if}
  {#if !shown.dismissed}
    <IconButton
      icon="thumbs-down"
      iconSize={17}
      label={t("feeds.uninteresting")}
      tooltip={t("feeds.uninterestingWithKey", { key: "N" })}
      onclick={() => dismissOpen(post, "uninteresting")}
    />
  {/if}
  <!-- One button either way, so focus stays on it. -->
  <IconButton
    icon={shown.dismissed ? "restore" : "archive"}
    iconSize={17}
    label={shown.dismissed ? t("feeds.restore") : t("feeds.dismiss")}
    tooltip={shown.dismissed ? undefined : t("feeds.dismissWithKey", { key: "E" })}
    onclick={() => dismissOpen(post, shown.dismissed ? null : "done")}
  />
{/if}
