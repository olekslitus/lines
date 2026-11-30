import { focusList } from "../../lib/components/listFocus";
import { dismissPosts, feeds, type Row, undoDismissal } from "../../lib/feeds/feeds.svelte";
import type { Dismissal } from "../../lib/feeds/marks";
import { t } from "../../lib/i18n/index.svelte";
import { notes } from "../../lib/notes/store.svelte";
import type { Keys, PaneView, Undo } from "../../lib/plugins/types";
import { speak } from "../../lib/a11y";
import PostPane from "./PostPane.svelte";
import PostToolbar from "./PostToolbar.svelte";

/*
 * A feed's post, open in the note's place in the Feeds (PostView.svelte), with its buttons in the
 * pane's toolbar: play it, save it, mark it unread, open it in the browser, and dismiss it (E or ⌫,
 * and N), which ⌘Z undoes.
 */

/** The feed's post open in the note's place: in the Feeds, with no note open, and one of the feeds listed. */
export function openPost(): Row | null {
  const filter = notes.filter;
  const row = feeds.openRow;
  return !notes.selected && filter.kind === "feeds" && row && feeds.chose(filter, row.feed) ? row : null;
}

/** Dismisses the open post (`why`), or puts it back in the list (null); with none opened in its place, focus goes to the list. */
export function dismissOpen(row: Row, why: Dismissal | null) {
  if (why) dismissPosts([row], why);
  else {
    feeds.restore([row]);
    speak(t("feeds.didRestore", { count: 1 }));
  }
  if (!feeds.openRow) focusList();
}

export const postPane: PaneView = {
  id: "post",
  open: () => openPost()?.post.key ?? null,
  close: () => (feeds.open = null),
  back: t("feeds.back"),
  toolbar: PostToolbar,
  component: PostPane,
  empty: { filter: "feeds", icon: "rss", label: t("feeds.choosePost") },
};

/**
 * Whether a key pressed on `target` is for the Feeds' posts: pressed in their list, in the open
 * post, or with focus on nothing in particular while they're shown (where WebKit leaves it after a click).
 */
const forPosts = (target: HTMLElement) =>
  notes.filter.kind === "feeds" &&
  !notes.selected &&
  (target === document.body || !!target.closest(".note-list") || (!!openPost() && !!target.closest(".editor-pane")));

/** E or ⌫, and N, dismiss the open post as they do its row, pressed in it or with focus on nothing in particular. */
export const dismissKeys: Keys = {
  press(event) {
    const target = event.target as HTMLElement;
    const post = openPost();
    if (!post || post.post.dismissed || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return false;
    if (target.closest(".note-list") || target.matches("input, textarea, select, [contenteditable=true]") || !forPosts(target)) return false;
    const key = event.key.toLowerCase();
    const why: Dismissal | null = key === "e" || key === "backspace" || key === "delete" ? "done" : key === "n" ? "uninteresting" : null;
    if (why) dismissOpen(post, why);
    return !!why;
  },
};

/** Posts dismissed come back from where they were, as the notice's Undo does. */
export const dismissalUndo: Undo = { undo: (target) => (forPosts(target) ? undoDismissal() : null) };
