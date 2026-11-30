import { FEED_SOURCE, feeds, namedFeed } from "../../lib/feeds/feeds.svelte";
import { MUTED_KEY } from "../../lib/feeds/muted.svelte";
import { FEEDS_DB } from "../../lib/feeds/storage";
import { feedItem } from "../../lib/web/feeds/item";
import { fetchFeed } from "../../lib/web/feeds/fetch";
import { findFeed, looksLikeFeed, NoFeed } from "../../lib/feeds/find";
import { isFeed, readFeed } from "../../lib/web/feeds/parse";
import { t } from "../../lib/i18n/index.svelte";
import { episodePlay } from "../../lib/player/notePlay";
import { noteTimes, timeCommand } from "../../lib/player/noteTimes";
import { player } from "../../lib/player/player.svelte";
import type { Kept, LibraryKind, LibrarySource, PlayerPart, Plugin } from "../../lib/plugins/types";
import FeedFilters from "../../lib/components/FeedFilters.svelte";
import StreamPrompt from "../../lib/components/StreamPrompt.svelte";
import SubscribePrompt from "../../lib/components/SubscribePrompt.svelte";
import FeedsInLibrary from "./FeedsInLibrary.svelte";
import ListeningButtons from "./ListeningButtons.svelte";
import { postList } from "./list";
import { feedRows } from "./sidebar";
import { dismissalUndo, dismissKeys, postPane } from "./pane";
import { episodeMenu, miniPlayer, playerKeys, playing } from "./player";
import { intoStream } from "./streamDrop";
import { unsubscribedCopy } from "./subscriptions";
import Transcript from "./Transcript.svelte";

/*
 * Feeds (docs/library.md#feeds): a site's or a podcast's feed subscribed to, as a note with a
 * `feed:` property, its posts read in the Library's Feeds (lib/feeds). A site's subscription is a
 * `feed` (a podcast's is a `podcast`, on its shelf), listed under Feeds rather than a shelf of its
 * own. And a note that's just a link to a feed becomes a subscription, as any link becomes what it is,
 * and so does one to a site's page that isn't anything else the library keeps (a blog's front page).
 */

const FEED: LibraryKind = {
  type: "feed",
  name: t("feeds.feed"),
  label: t("feeds.title"),
  icon: "rss",
  properties: ["author", "feed"],
  subtitle: ["author"],
  ids: ["feed"],
  sharedLinks: true,
  shelf: false,
};

const source: LibrarySource = {
  id: FEED_SOURCE,
  name: t("feeds.title"),
  recognizes: looksLikeFeed,
  async lookup(url, signal, asking) {
    const response = await fetchFeed(url.href, {}, signal, asking);
    if (!response.changed || !isFeed(response.text)) return null;
    const feed = readFeed(response.text, response.url);
    // Kept now, so the subscription's posts are there with its note, without fetching it again.
    await feeds.take(url.href, feed, response.validators, asking);
    return feedItem(url.href, feed);
  },
};

/**
 * A page no other source took for something (a blog's, a podcast's, a site's front page): its
 * site's feed, or its podcast's (findFeed). Asked last, and only while Web Pages reads pages.
 */
const site: LibrarySource = {
  id: "feeds-site",
  name: t("feeds.title"),
  general: true,
  requires: ["web-pages"],
  recognizes: (url) => url.protocol === "https:" || url.protocol === "http:",
  async lookup(url, signal, asking) {
    try {
      const found = await findFeed(url.href, signal, namedFeed, asking);
      await feeds.take(found.url, found.feed, found.validators, { own: asking?.own && new URL(found.url).origin === url.origin });
      return feedItem(found.url, found.feed);
    } catch (error) {
      if (error instanceof NoFeed) return null;
      throw error;
    }
  },
};

/** Notes while listening, in the podcast player: Take Notes, and the episode's transcript and chapters above it. */
const listening: PlayerPart = { id: "listening", buttons: ListeningButtons, above: Transcript };

/**
 * Feeds' posts, marks and the words muted, and where each episode was stopped, with the one in the
 * player. Its marks (what was done with posts) sync, and are read with the posts, on or not.
 */
const kept: Kept = {
  databases: [FEEDS_DB],
  keys: [MUTED_KEY],
  rewrite: () => feeds.rewrite(),
  save: () => player.keep(),
  folders: [feeds.marksFolder],
  start: () => feeds.start(),
};

export const feedsPlugin = (): Plugin => ({
  id: "feeds",
  name: t("feeds.title"),
  description: t("plugins.feeds.description"),
  icon: "rss",
  enabledByDefault: true,
  requires: ["library"],
  contributes: {
    libraryKinds: [FEED],
    librarySources: [source, site],
    markdown: [{ editor: [episodePlay, noteTimes], commands: [timeCommand] }],
    playerParts: [listening],
    docked: [miniPlayer],
    keys: [playerKeys, dismissKeys],
    noteMenu: [episodeMenu],
    mainWindow: [playing],
    settingsGroups: [{ id: "feeds", section: "library", component: FeedsInLibrary }],
    // OPML is read in the main window, which fetches the feeds it subscribes to.
    settingsCalls: [{ name: "feeds", target: feeds, methods: ["importOpml"] }],
    conflictCopies: [unsubscribedCopy],
    noteDrops: [intoStream],
    paneViews: [postPane],
    listViews: [postList],
    sidebarRows: [feedRows],
    undos: [dismissalUndo],
    overlays: [
      { id: "subscribe", component: SubscribePrompt },
      { id: "stream", component: StreamPrompt },
      { id: "filters", component: FeedFilters },
    ],
    kept: [kept],
  },
});
