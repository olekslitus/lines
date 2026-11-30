import { feedRowLabel, feeds, type Subscription } from "../../lib/feeds/feeds.svelte";
import { FEED_GROUPS, type FeedGroup } from "../../lib/feeds/groups";
import { streamKey } from "../../lib/feeds/streams";
import { t } from "../../lib/i18n/index.svelte";
import type { SidebarRows } from "../../lib/plugins/types";
import { prefs } from "../../lib/prefs.svelte";
import { ui } from "../../lib/ui.svelte";
import FeedsRow from "./FeedsRow.svelte";

/*
 * The Feeds' rows in the sidebar's Library (FeedRows.svelte): its streams, then its feeds, a row for
 * each kind with subscriptions or one for them all, as Settings → Library says. A stream's row is
 * ordered, sized and hidden as `stream:work`, a kind's as `feeds:rss`, every feed's as `feeds:all`.
 */

export interface FeedsRowOf {
  key: string;
  /** Its kind of feed, or null for every feed (or a stream's). */
  group: FeedGroup | null;
  /** Its stream's name, if it's a stream's. */
  stream?: string;
  subscriptions: Subscription[];
  unread: number;
}

export const feedRows: SidebarRows<FeedsRowOf> = {
  section: "library",
  rows: () => [
    ...feeds.streams.map(({ name, subscriptions, unread }) => ({ key: `stream:${streamKey(name)}`, group: null, stream: name, subscriptions, unread })),
    ...(prefs.feedsInSidebar === "together"
      ? [{ key: "feeds:all", group: null, subscriptions: feeds.subscriptions, unread: feeds.totalUnread }]
      : feeds.groups.map(({ group, subscriptions, unread }) => ({ key: `feeds:${group}`, group, subscriptions, unread }))),
  ],
  key: (row) => row.key,
  keys: () => [...feeds.streams.map(({ name }) => `stream:${streamKey(name)}`), "feeds:all", ...FEED_GROUPS.map((group) => `feeds:${group}`)],
  hidden(key) {
    const [kind, name] = [key.slice(0, key.indexOf(":")), key.slice(key.indexOf(":") + 1)];
    if (kind === "feeds") return { label: feedRowLabel(name === "all" ? null : (name as FeedGroup)), icon: "rss" };
    if (kind !== "stream") return null;
    const stream = feeds.streams.find((each) => streamKey(each.name) === name);
    return stream ? { label: stream.name, icon: "waves" } : null;
  },
  component: FeedsRow,
  add: {
    label: t("feeds.subscribe"),
    icon: "rss",
    run(at, choose) {
      choose({ kind: "feeds" });
      ui.subscribePrompt = at;
    },
  },
};
