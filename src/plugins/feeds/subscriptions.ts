import { feedOf } from "../../lib/feeds/subscribed";
import { frontMatter, setProperties } from "../../lib/notes/properties";
import type { ConflictCopy } from "../../lib/plugins/types";

/**
 * A copy of a feed's subscription (lib/feeds/subscribed.ts) is a note of its own, not a second
 * subscription to the same feed: its `feed:` is taken off when the note it's a copy of (`kept`) has
 * the same, which keeps it. Any other `feed:` stays: one that isn't a feed's link is the note's own
 * (`feed: 120 ml at 3am`), and a feed's address changed on one device is a second subscription, the
 * copy's, to keep or put in the Trash.
 */
export const unsubscribedCopy: ConflictCopy = {
  copy(body, kept) {
    const feed = feedOf(frontMatter(body)?.properties ?? []);
    return feed && kept !== undefined && feed === feedOf(frontMatter(kept)?.properties ?? []) ? setProperties(body, { feed: null }) : body;
  },
};
