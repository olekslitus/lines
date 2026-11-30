<script lang="ts">
  import { speak } from "../../lib/a11y";
  import { feeds } from "./feeds.svelte";
  import { cleanStream, streamKey } from "./streams";
  import { sidebarLayout } from "../../lib/sidebarLayout.svelte";
  import { refold } from "./FeedRows.svelte";
  import { t } from "../../lib/i18n/index.svelte";
  import { ui } from "../../lib/ui.svelte";
  import Prompt from "../../lib/components/ui/Prompt.svelte";

  // The box a stream's name is typed in, where its menu was: a new one for a feed (its menu's Add to
  // Stream → New Stream…), or a stream's new name (its menu's Rename…).

  const prompt = $derived(ui.streamPrompt);
  /** What's typed, starting as the name it has when it's opened to rename it. */
  let value = $derived(prompt?.rename ?? "");
  const name = $derived(cleanStream(value));

  function close() {
    ui.streamPrompt = null;
  }

  function submit() {
    if (!prompt || !name) return;
    if (prompt.rename) {
      feeds.renameStream(prompt.rename, name);
      // Its row keeps its place, size and folding.
      sidebarLayout.rename("stream", streamKey(prompt.rename), streamKey(name));
      refold(`stream:${streamKey(prompt.rename)}`, `stream:${streamKey(name)}`);
      speak(t("feeds.streams.renamed", { name }));
    } else if (prompt.feed) {
      feeds.addToStream(prompt.feed, name);
      speak(t("feeds.streams.added", { title: feeds.subscription(prompt.feed)?.title ?? "", name }));
    }
    close();
  }
</script>

<Prompt
  at={prompt}
  title={prompt?.rename ? t("feeds.streams.renameTitle", { name: prompt.rename }) : t("feeds.streams.newTitle")}
  icon="waves"
  action={prompt?.rename ? t("feeds.streams.rename") : t("feeds.streams.add")}
  ready={!!name && name !== prompt?.rename}
  bind:value
  onclose={close}
  onsubmit={submit}
  placeholder={t("feeds.streams.name")}
  aria-label={t("feeds.streams.name")}
/>
