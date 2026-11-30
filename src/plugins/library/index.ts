import { bookFiles, bookLinks, bookView } from "./books";
import { reading } from "./books/reading.svelte";
import { BOOKS_DB, bookStorage } from "./books/storage";
import { t } from "../../lib/i18n/index.svelte";
import { addLink, linkAdds } from "../../lib/library/addLink";
import { bookmarkWork } from "../../lib/library/bookmarkImport";
import { isBookmarks } from "../../lib/library/bookmarks";
import { linkLookups } from "../../lib/library/linkNotes";
import { lists, LISTS_KEY } from "../../lib/library/lists.svelte";
import type { Kept, LibraryKind, Plugin } from "../../lib/plugins/types";

/*
 * The library (docs/library.md): books, movies, music and the rest, each a note with a `type`, listed
 * in the sidebar's Library; and a Markdown note that's just a link, looked up and filled in with what
 * the link is, by the sources other plugins add (src/plugins/web-pages, youtube…).
 */

/** Where something read, watched or listened to has got to, as written (English, the same on every device) and shown. */
const READ = [
  { value: "to read", label: t("library.status.toRead") },
  { value: "reading", label: t("library.status.reading") },
  { value: "read", label: t("library.status.read") },
];
const WATCHED = [
  { value: "to watch", label: t("library.status.toWatch") },
  { value: "watching", label: t("library.status.watching") },
  { value: "watched", label: t("library.status.watched") },
];
/** As anime lists have them (AniList's, MyAnimeList's): put aside for now, or given up on, besides. */
const WATCHED_LISTS = [
  ...WATCHED,
  { value: "on hold", label: t("library.status.onHold") },
  { value: "dropped", label: t("library.status.dropped") },
];
const LISTENED = [
  { value: "to listen", label: t("library.status.toListen") },
  { value: "listening", label: t("library.status.listening") },
  { value: "listened", label: t("library.status.listened") },
];

const KINDS: LibraryKind[] = [
  {
    type: "book",
    name: t("library.book"),
    label: t("library.books"),
    icon: "book-open",
    properties: ["author", "year", "pages", "publisher", "isbn"],
    subtitle: ["author", "year"],
    ids: ["isbn"],
    cover: "tall",
    statuses: READ,
  },
  {
    // Manga, manhwa, manhua, webtoons, comics and graphic novels: `format` says which.
    type: "comic",
    name: t("library.comic"),
    label: t("library.comics"),
    icon: "book-image",
    properties: ["author", "artist", "format", "year", "chapters", "anilist", "myanimelist"],
    subtitle: ["author", "format"],
    cover: "tall",
    // AniList's and MyAnimeList's ids, so one added from MangaDex or Wikipedia is the one added from either.
    ids: ["anilist", "myanimelist"],
    statuses: READ,
  },
  {
    type: "movie",
    name: t("library.movie"),
    label: t("library.movies"),
    icon: "film",
    properties: ["director", "year", "runtime", "genre"],
    subtitle: ["director", "year"],
    cover: "tall",
    statuses: WATCHED,
  },
  {
    type: "show",
    name: t("library.show"),
    label: t("library.shows"),
    icon: "tv",
    properties: ["creator", "year", "seasons", "genre"],
    subtitle: ["creator", "year"],
    cover: "tall",
    statuses: WATCHED,
  },
  {
    // Japanese animation, series and films. Its ids on AniList and MyAnimeList say which it is there (plugins/anilist, plugins/myanimelist).
    type: "anime",
    name: t("library.anime"),
    label: t("library.animeShelf"),
    icon: "sparkles",
    properties: ["format", "studio", "year", "season", "episodes", "anilist", "mal"],
    subtitle: ["studio", "year"],
    ids: ["anilist", "mal"],
    cover: "tall",
    counts: "episodes",
    statuses: WATCHED_LISTS,
  },
  {
    type: "video",
    name: t("library.video"),
    label: t("library.videos"),
    icon: "square-play",
    properties: ["channel", "published", "duration", "playlist", "added"],
    subtitle: ["channel", "duration"],
    mentions: ["channel"],
    cover: "wide",
    statuses: WATCHED,
  },
  {
    type: "song",
    name: t("library.song"),
    label: t("library.music"),
    icon: "music",
    properties: ["artist", "album", "year", "duration"],
    subtitle: ["artist", "album"],
    statuses: LISTENED,
  },
  {
    type: "album",
    name: t("library.album"),
    label: t("library.music"),
    icon: "music",
    shelf: "song",
    properties: ["artist", "year", "tracks"],
    subtitle: ["artist", "year"],
    statuses: LISTENED,
  },
  {
    type: "podcast",
    name: t("library.podcast"),
    label: t("library.podcasts"),
    icon: "podcast",
    properties: ["author", "feed"],
    subtitle: ["author"],
    ids: ["feed"],
    sharedLinks: true,
  },
  {
    type: "episode",
    name: t("library.episode"),
    label: t("library.episodes"),
    icon: "headphones",
    properties: ["podcast", "published", "duration", "audio", "transcript", "chapters"],
    subtitle: ["podcast", "duration"],
    ids: ["audio"],
    mentions: ["podcast"],
    sharedLinks: true,
    statuses: LISTENED,
  },
  {
    type: "article",
    name: t("library.article"),
    label: t("library.articles"),
    icon: "newspaper",
    properties: ["author", "site", "published"],
    subtitle: ["author", "site"],
    cover: "wide",
    statuses: READ,
  },
  {
    type: "paper",
    name: t("library.paper"),
    label: t("library.papers"),
    icon: "graduation-cap",
    properties: ["authors", "year", "arxiv"],
    subtitle: ["authors", "year"],
    ids: ["arxiv"],
    cover: "tall",
    statuses: READ,
  },
  {
    // A bookmark imported from a browser, or a page added that nothing could say more of (docs/library.md), until it's looked up as what it is.
    type: "resource",
    name: t("library.resource"),
    label: t("library.resources"),
    icon: "bookmark",
    properties: ["site", "folder", "added"],
    subtitle: ["folder", "site"],
    // Read later: a page added on purpose starts to be read; imported bookmarks start nowhere.
    statuses: READ,
    lookUp: true,
  },
];

/** The accounts of lists on other sites (lib/library/lists.svelte.ts), and where each book was read to (books/storage.ts). */
const kept: Kept = {
  databases: [BOOKS_DB],
  keys: [LISTS_KEY],
  rewrite: async () => {
    await lists.rewrite();
    await bookStorage.rewrite();
  },
  save: () => reading.leave(),
};

export const library = (): Plugin => ({
  id: "library",
  name: t("plugins.library.name"),
  description: t("plugins.library.description"),
  icon: "library",
  enabledByDefault: true,
  contributes: {
    libraryKinds: KINDS,
    markdown: [{ editor: [linkLookups, linkAdds] }],
    linkActions: [{ label: t("library.add.title"), icon: "library", edits: true, run: (view, link) => void addLink(view, link) }],
    imports: [
      {
        id: "bookmarks",
        into: "library",
        name: t("library.bookmarks.title"),
        note: t("library.bookmarks.note"),
        panel: () => import("../../lib/components/settings/BookmarkImport.svelte"),
        files: { extensions: ["html", "htm", "json"], recognizes: isBookmarks },
        work: bookmarkWork,
      },
    ],
    kept: [kept],
    noteViews: [bookView],
    libraryFiles: [bookFiles()],
    linkOpeners: [bookLinks],
  },
});
