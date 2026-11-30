<script lang="ts">
  import { EditorState, Prec } from "@codemirror/state";
  import { Decoration, EditorView } from "@codemirror/view";
  import { onMount } from "svelte";
  import { readingExtensions } from "../../lib/editor/setup";
  import { feeds, type Row } from "./feeds.svelte";
  import { destination, htmlToMarkdown, markdownLink, saysMore } from "../../lib/web/markdown";
  import { formatDay } from "../../lib/format";
  import { t } from "../../lib/i18n/index.svelte";
  import Icon from "../../lib/icons/Icon.svelte";
  import { pageSummary, readsPages } from "../../lib/web/requests";
  import { escapeMarkdown } from "../../lib/notes/escape";
  import { plugins } from "../../lib/plugins/registry.svelte";
  import { prefs } from "../../lib/prefs.svelte";
  import Discussion from "./Discussion.svelte";

  // A feed's post in the note's place, drawn as a note is but only to be read (setup.ts'
  // readingExtensions): its HTML as Markdown (web/markdown.ts), under its title, a link to it,
  // and a line of where it's from, by whom and when, and where it's talked about. A post that says
  // nothing of its own, only a link (Hacker News'), shows what the page it links to says of itself,
  // where pages are read. Where a plugin reads its discussion (Hacker News'), it's under the post,
  // the two scrolled as one, on one page, and the byline's Comments goes to it. A new one for each
  // post (App.svelte keys it): marking it read changes its row, not what it says.

  type Summary = Awaited<ReturnType<typeof pageSummary>>;

  let { row }: { row: Row } = $props();

  let host: HTMLDivElement;
  let view: EditorView | undefined;
  /** Its content couldn't be read from this device's storage. */
  let unreadable = $state(false);
  /** What reads its discussion, if a plugin does. */
  const source = $derived(row.post.comments ? plugins.discussion(row.post.comments) : undefined);
  let thread = $state<ReturnType<typeof Discussion>>();

  /** The title, a link to the post in its own color, and the line under it, smaller and quieter than the text (editor.css). */
  const byline = EditorView.decorations.compute(["doc"], (state) =>
    state.doc.lines > 1
      ? Decoration.set([Decoration.line({ class: "cm-post-title" }).range(0), Decoration.line({ class: "cm-post-byline" }).range(state.doc.line(2).from)])
      : Decoration.none,
  );

  /** The byline's Comments goes to the discussion under the post, where there's one, rather than to the site. */
  const toDiscussion = Prec.highest(
    EditorView.domEventHandlers({
      mousedown(event) {
        const link = (event.target as Element).closest<HTMLElement>(".cm-post-byline .cm-lp-link");
        if (event.button !== 0 || !thread || !link || link.dataset.href !== row.post.comments) return false;
        event.preventDefault();
        thread.focus();
        return true;
      },
    }),
  );

  const hostOf = (href: string) => new URL(href).hostname.replace(/^www\./, "");

  function textOf({ feed, post }: Row, html: string | undefined, summary?: Summary) {
    const record = feeds.records.get(feed);
    const source = feeds.subscription(feed)?.title ?? record?.title;
    // A post of another site's, as an aggregator's are: which one.
    const elsewhere = post.link && hostOf(post.link) !== hostOf(record?.link ?? feed) ? markdownLink(hostOf(post.link), post.link) : undefined;
    const by = [
      source && escapeMarkdown(source),
      elsewhere,
      // By whom, but not again where it's the feed's own name (a channel's videos are by the channel).
      post.author && post.author !== source && escapeMarkdown(post.author),
      post.date && escapeMarkdown(post.approximate ? t("feeds.about", { date: formatDay(post.date) }) : formatDay(post.date)),
      post.comments && markdownLink(t("feeds.comments"), post.comments),
    ].filter(Boolean);
    const title = post.link ? markdownLink(post.title, post.link) : escapeMarkdown(post.title);
    // One a site's player plays (a YouTube video), that player first: its link on a line of its own.
    const played = post.link && plugins.embed({ href: post.link, image: null, label: post.title }) ? markdownLink(post.title, post.link) : "";
    const body = [played, bodyOf(post, html, summary, !played)].filter(Boolean).join("\n\n");
    // No empty lines for a body it hasn't, between its byline and its comments.
    return `# ${title}\n${by.join(" · ")}${body && `\n\n${body}\n`}`;
  }

  /**
   * What a post says, after its own picture (an image enclosure, Media RSS's, as NASA's Image of the
   * Day's posts have) where what it says shows none; where it says nothing of its own, what its page
   * says of itself, its picture too. No picture where a player of it shows one (`picture`), nor an
   * episode's artwork, which its player shows.
   */
  function bodyOf(post: Row["post"], html: string | undefined, summary: Summary | undefined, picture: boolean) {
    if (html === undefined) return escapeMarkdown(post.excerpt);
    const own = picture && !post.audio && !/<img\b/i.test(html) ? post.image : undefined;
    const image = (src: string | undefined) => src && `![](${destination(src)})`;
    if (saysMore(html, post.base, [post.link, post.comments])) return [image(own), htmlToMarkdown(html, post.base)].filter(Boolean).join("\n\n");
    return [image(own ?? (picture ? summary?.image : undefined)), summary?.description && escapeMarkdown(summary.description)].filter(Boolean).join("\n\n");
  }

  /** Whether to ask the page a post links to what it says of itself: it says nothing of its own. */
  const asksPage = (post: Row["post"], html: string) => !!post.link && prefs.lookUpLinks && readsPages() && !saysMore(html, post.base, [post.link, post.comments]);

  onMount(() => {
    const shown = row;
    const editor = (view = new EditorView({
      parent: host,
      state: EditorState.create({ extensions: [readingExtensions(t("feeds.postLabel", { title: shown.post.title })), byline, toDiscussion] }),
    }));
    const leaving = new AbortController();
    feeds
      .content(shown.post)
      .then(async (html) => {
        if (leaving.signal.aborted) return;
        editor.dispatch({ changes: { from: 0, insert: textOf(shown, html) } });
        if (html === undefined || !asksPage(shown.post, html)) return;
        const summary = await pageSummary(shown.post.link!, leaving.signal).catch(() => null);
        if (summary && !leaving.signal.aborted) editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: textOf(shown, html, summary) } });
      })
      .catch((error) => {
        console.error("lines: couldn't read the post", error);
        unreadable = true;
      });
    return () => {
      leaving.abort();
      editor.destroy();
      view = undefined;
    };
  });

  $effect(() => {
    prefs.watchLayout();
    view?.requestMeasure();
  });
</script>

<div class={["h-full min-h-0", source && "bounce relative overflow-y-auto"]} hidden={unreadable}>
  <!-- With its discussion, one page (editor.css): the post as tall as it is, the comments under it. -->
  <div class={source ? "post-page" : "h-full"}>
    <div class={source ? "post-with-discussion" : "h-full"} bind:this={host}></div>
    {#if source}
      <Discussion bind:this={thread} {source} link={row.post.comments!} />
    {/if}
  </div>
</div>
{#if unreadable}
  <div class="flex flex-1 flex-col items-center justify-center gap-3 pb-(--titlebar-h) text-faint" role="alert">
    <Icon name="circle-alert" size={36} strokeWidth={1.25} />
    <p class="m-0 text-md">{t("feeds.unreadable")}</p>
  </div>
{/if}
