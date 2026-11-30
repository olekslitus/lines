import { t } from "../../../lib/i18n/index.svelte";
import { plugins } from "../../../lib/plugins/registry.svelte";
import type { LibraryFiles, LinkOpener, NoteView } from "../../../lib/plugins/types";
import { addBookFile, bookTypes } from "./adding";
import { placeLink } from "./books";
import BookView from "./BookView.svelte";
import { reading } from "./reading.svelte";

/*
 * Books kept with library notes (docs/library.md#books-you-keep), as the Library plugin adds them:
 * read in the note's place, added from their files, and a quote's link opening its book there.
 * What reads each kind of file is a plugin of its own (`bookReaders`: PDF Reader, EPUB Reader).
 */

/** The book a library note keeps, read in its place; its button says Read, and Back to Note. */
export const bookView: NoteView = {
  id: "book",
  icon: "book-open",
  label: (shown) => (shown ? t("books.backToNote") : t("books.read")),
  of: (entry) => reading.bookOf(entry)?.name ?? null,
  shown: (id) => reading.isReading(id),
  toggle: (id) => reading.toggle(id),
  component: BookView,
};

/** Books added from their files, as their readers read them: on the Books shelf, or dropped on lines. */
export const bookFiles = (): LibraryFiles => ({
  type: "book",
  label: t("books.fromFile"),
  icon: "book-open",
  extensions: () => plugins.bookReaders.flatMap((reader) => reader.extensions),
  types: bookTypes,
  add: addBookFile,
});

/** A quote's link to its place in a book kept with a note, opened there in its reader; with none to read it (its reader off, its note gone or locked), it's opened as any file is. */
export const bookLinks: LinkOpener = {
  open(href) {
    const place = placeLink(href);
    return !!place && !!plugins.bookReader(place.name) && reading.openAt(place.name, place.at);
  },
};
