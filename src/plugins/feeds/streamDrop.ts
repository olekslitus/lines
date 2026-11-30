import { speak } from "../../lib/a11y";
import { feedOf, feeds } from "../../lib/feeds/feeds.svelte";
import { streamKey, streamsOf } from "../../lib/feeds/streams";
import { t } from "../../lib/i18n/index.svelte";
import type { NoteDrop } from "../../lib/plugins/types";

/** A subscription dragged onto a stream's row (`stream:Must read`) goes in that stream. */
export const intoStream: NoteDrop = {
  kind: "stream",
  accepts: ({ meta }, name) => !!feedOf(meta.properties) && !streamsOf(meta.properties).some((each) => streamKey(each) === streamKey(name)),
  drop({ meta }, name) {
    feeds.addToStream(feedOf(meta.properties)!, name);
    speak(t("feeds.streams.added", { title: meta.title, name }));
  },
};
