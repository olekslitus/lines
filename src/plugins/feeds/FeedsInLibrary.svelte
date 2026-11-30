<script lang="ts">
  import { speak } from "../../lib/a11y";
  import { feeds } from "../../lib/feeds/feeds.svelte";
  import { t } from "../../lib/i18n/index.svelte";
  import Icon from "../../lib/icons/Icon.svelte";
  import { downloadText, isTauri } from "../../lib/platform";
  import { FEED_REFRESH, type FeedRefresh, prefs } from "../../lib/prefs.svelte";
  import Button from "../../lib/components/ui/Button.svelte";
  import Callout from "../../lib/components/ui/Callout.svelte";
  import FieldGroup from "../../lib/components/ui/FieldGroup.svelte";
  import FieldRow from "../../lib/components/ui/FieldRow.svelte";
  import Segmented from "../../lib/components/ui/Segmented.svelte";
  import Select from "../../lib/components/ui/Select.svelte";
  import Switch from "../../lib/components/ui/Switch.svelte";
  import TextField from "../../lib/components/ui/TextField.svelte";
  import { termsOf, writeTerms } from "../../lib/feeds/filters";
  import { mutedWords } from "../../lib/feeds/muted.svelte";

  // The feeds' part of Settings → Library: how they're listed in the sidebar, how often they're
  // fetched, whether a post read leaves the list, and OPML in and out; and the words hidden in every
  // feed (feeds/filters.ts), which sync.

  /** What's typed, starting as they are. */
  let muted = $derived(writeTerms(mutedWords.words));

  const inSidebar = [
    { id: "kind", label: t("feeds.byKind") },
    { id: "together", label: t("feeds.together") },
  ] as const;

  const intervals = FEED_REFRESH.map((minutes) => ({
    value: String(minutes),
    label: minutes ? t("feeds.every", { minutes }) : t("feeds.onlyWhenAsked"),
  }));

  let picker = $state<HTMLInputElement>();
  let importing = $state(false);
  let imported = $state<{ added: number; local: number } | null>(null);
  let error = $state<string | null>(null);

  async function importChosen() {
    const file = picker?.files?.[0];
    if (!file) return;
    importing = true;
    imported = null;
    error = null;
    try {
      imported = await feeds.importOpml(await file.text());
      speak(importedText(imported));
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    } finally {
      importing = false;
      if (picker) picker.value = "";
    }
  }

  /** What an import did: how many it subscribed to, and how many on this computer or its network it left out. */
  const importedText = ({ added, local }: { added: number; local: number }) => [t("feeds.imported", { count: added }), ...(local ? [t("feeds.importedLocal", { count: local })] : [])].join(". ");

  function exportAll() {
    downloadText("feeds.opml", feeds.exportOpml(), "text/x-opml");
    speak(t("settings.downloaded", { filename: "feeds.opml" }));
  }
</script>

<FieldGroup title={t("feeds.title")} note={isTauri ? undefined : t("feeds.webHint")}>
  <FieldRow label={t("feeds.inSidebar")} note={t("feeds.inSidebarNote")}>
    <Segmented label={t("feeds.inSidebar")} options={inSidebar} value={prefs.feedsInSidebar} onselect={(id) => (prefs.feedsInSidebar = id)} />
  </FieldRow>
  <FieldRow label={t("feeds.refreshEvery")} note={t("feeds.refreshEveryNote")}>
    <Select
      label={t("feeds.refreshEvery")}
      value={String(prefs.feedRefresh)}
      options={intervals}
      onchange={(minutes) => (prefs.feedRefresh = Number(minutes) as FeedRefresh)}
    />
  </FieldRow>
  <FieldRow label={t("feeds.timeNotes")} note={t("feeds.timeNotesNote")}>
    <Switch label={t("feeds.timeNotes")} checked={prefs.timeNotes} onchange={(on) => (prefs.timeNotes = on)} />
  </FieldRow>
  <FieldRow label={t("feeds.dismissOnRead")} note={t("feeds.dismissOnReadNote")}>
    <Switch label={t("feeds.dismissOnRead")} checked={prefs.dismissOnRead} onchange={(on) => (prefs.dismissOnRead = on)} />
  </FieldRow>
  <FieldRow label={t("feeds.opml")} note={t("feeds.opmlNote")}>
    <Button icon="import" onclick={() => picker?.click()} disabled={importing}>{importing ? t("feeds.importing") : t("feeds.importOpml")}</Button>
    <Button icon="download" onclick={exportAll} disabled={!feeds.subscriptions.length}>{t("feeds.exportOpml")}</Button>
    <input bind:this={picker} type="file" accept=".opml,.xml,text/x-opml,application/xml,text/xml" class="hidden" onchange={importChosen} />
    {#snippet below()}
      {#if imported !== null}
        <p class="m-0 mt-2 flex items-center gap-2 text-sm leading-normal text-muted" role="status">
          <Icon name="check" size={15} class="shrink-0 text-success" />
          {importedText(imported)}
        </p>
      {/if}
      {#if error}
        <Callout tone="danger" class="mt-2 w-full">{error}</Callout>
      {/if}
    {/snippet}
  </FieldRow>
</FieldGroup>

<FieldGroup title={t("feeds.filters.group")}>
  <FieldRow label={t("feeds.filters.everywhere")} note={t("feeds.filters.everywhereNote")}>
    <!-- Kept as it's left, or on Enter. -->
    <TextField
      class="w-[min(280px,100%)]"
      bind:value={muted}
      aria-label={t("feeds.filters.everywhere")}
      placeholder={t("feeds.filters.excludeExample")}
      autocomplete="off"
      spellcheck="false"
      onchange={() => mutedWords.set(termsOf(muted))}
    />
  </FieldRow>
</FieldGroup>
