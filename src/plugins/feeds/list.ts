import { feedRowLabel, feeds, type FeedsFilter, type Row } from "../../lib/feeds/feeds.svelte";
import type { FeedGroup } from "../../lib/feeds/groups";
import { t } from "../../lib/i18n/index.svelte";
import { notes } from "../../lib/notes/store.svelte";
import type { ListView } from "../../lib/plugins/types";
import { ui } from "../../lib/ui.svelte";
import FeedsHeader from "./FeedsHeader.svelte";
import FeedsNotices from "./FeedsNotices.svelte";
import PostItem from "./PostItem.svelte";

/*
 * The Feeds' posts in the note list, for the sidebar's Feeds rows (every feed's, a kind's, a
 * stream's, or one's): refreshed from the title bar or by pulling the list down, subscribed to
 * from its +.
 */

/** The Feeds shown, if they are. */
export const feedsShown = (): FeedsFilter | null => (notes.filter.kind === "feeds" ? notes.filter : null);

/** The feeds whose posts are listed. */
export const listedFeeds = (): string[] => {
  const filter = feedsShown();
  return filter ? feeds.feedsOf(filter) : [];
};

export const postList: ListView<Row> = {
  filter: "feeds",
  title() {
    const filter = feedsShown();
    // A group the sidebar's rows set is one of the Feeds' (feeds/groups.ts), whatever the core calls it.
    return (filter?.feed && feeds.subscription(filter.feed)?.title) || filter?.stream || feedRowLabel(filter?.group as FeedGroup | undefined);
  },
  items: () => feeds.listed,
  key: (row) => row.post.key,
  open() {
    const open = feeds.open;
    return (open && feeds.listed.find(({ feed, post }) => feed === open.feed && post.id === open.id)?.post.key) || null;
  },
  row: PostItem,
  header: FeedsHeader,
  notices: FeedsNotices,
  add: {
    label: t("feeds.subscribe"),
    icon: "rss",
    open: () => !!ui.subscribePrompt,
    run: (at) => (ui.subscribePrompt = at),
  },
  refresh: {
    can: () => listedFeeds().length > 0,
    run: () => feeds.refresh(listedFeeds()),
  },
};
