<script lang="ts">
  import { flushSync } from "svelte";
  import type { Attachment } from "svelte/attachments";
  import { speak } from "../../lib/a11y";
  import PostRow from "../../lib/components/PostRow.svelte";
  import { dismissPosts, feeds, type Row } from "../../lib/feeds/feeds.svelte";
  import type { Dismissal } from "../../lib/feeds/marks";
  import { t } from "../../lib/i18n/index.svelte";
  import { feedsShown } from "./list";

  // A post's row in the note list (list.ts): ↑ and ↓ open the post above or below, Home and End the
  // first and last; E and ⌫ dismiss it, N as not interesting.

  let {
    item: row,
    index,
    count,
    top,
    measure,
    selected,
    tabbable,
    now,
  }: { item: Row; index: number; count: number; top?: number; measure: Attachment<HTMLElement>; selected: boolean; tabbable: boolean; now: Date } = $props();

  /** The list the row is in. */
  const list = () => document.querySelector<HTMLElement>(".note-list .items");

  /** The row ↑, ↓, Home or End go to from row `at` (-1 for none) of `length`; null for another key. */
  function step(key: string, at: number, length: number): number | null {
    const to = key === "ArrowDown" ? at + 1 : key === "ArrowUp" ? at - 1 : key === "Home" ? 0 : key === "End" ? length - 1 : null;
    return to === null ? null : Math.max(0, Math.min(length - 1, to));
  }

  function onkeydown(event: KeyboardEvent) {
    if (!event.metaKey && !event.ctrlKey && !event.altKey && !feedsShown()?.dismissed) {
      const key = event.key.toLowerCase();
      const why: Dismissal | null = key === "e" || key === "backspace" || key === "delete" ? "done" : key === "n" ? "uninteresting" : null;
      if (why) {
        event.preventDefault();
        dismiss(why);
        return;
      }
    }
    // From the row focused, which is the open one but after a dismiss or a click on another's button.
    const posts = feeds.listed;
    const to = step(event.key, posts.findIndex(({ post }) => post.key === row.post.key), posts.length);
    const next = to === null ? undefined : posts[to];
    if (!next) return;
    event.preventDefault();
    feeds.show(next.feed, next.post.id);
    flushSync();
    list()?.querySelector<HTMLElement>(`[data-post="${next.post.key}"]`)?.focus();
  }

  /**
   * Dismisses the post (`why`), or puts a dismissed one back (null). If focus was in the list, it goes
   * to the row that takes its place (the post opened there, if it was the open one), the list staying
   * where it was.
   */
  function dismiss(why: Dismissal | null) {
    const posts = feeds.listed;
    const at = posts.findIndex(({ post }) => post.key === row.post.key);
    const focused = !!list()?.contains(document.activeElement);
    if (why) dismissPosts([row], why);
    else {
      feeds.restore([row]);
      speak(t("feeds.didRestore", { count: 1 }));
    }
    flushSync();
    if (!focused) return;
    const left = feeds.listed;
    const next = left[Math.min(at, left.length - 1)];
    const target = next && list()?.querySelector<HTMLElement>(`[data-post="${next.post.key}"]`);
    // With none left, the button to see those dismissed, or the search field.
    const elsewhere =
      document.querySelector<HTMLElement>(".note-list [data-list-empty] button") ?? document.querySelector<HTMLElement>('.note-list input[type="search"]');
    (target ?? elsewhere)?.focus({ preventScroll: true });
  }
</script>

<PostRow {row} {now} {index} {count} {top} {measure} {selected} {tabbable} {onkeydown} ondismiss={dismiss} />
