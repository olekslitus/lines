import { fromUtf8, utf8 } from "../../../lib/crypto";
import { isSealed, openRecord, sealRecord, vault, type Sealed } from "../../../lib/lock/vault";
import { committed, database, ObjectStore, request } from "../../../lib/notes/storage";
import type { BookPlace } from "../../../lib/plugins/types";

/*
 * Where each book kept with a note was left on this device (reading.svelte.ts), in a database of its
 * own (`lines-books`), by the note's id: encrypted like notes while the app lock is on (lock/vault.ts),
 * so nothing kept says what's read.
 */

export const BOOKS_DB = "lines-books";
const POSITIONS = "positions";

/** Where a book kept with a note was left, by the note's id. */
export interface BookPosition {
  id: string;
  /** The book's file, its attachment's name: a note with another file starts that one at its start. */
  book: string;
  place: BookPlace;
  /** How far it's been read, 0 to 1: pages turned, not places gone to. */
  furthest: number;
}

const store = new ObjectStore<BookPosition | Sealed>(POSITIONS, database(BOOKS_DB, 1, [POSITIONS]));

const seal = async (position: BookPosition): Promise<BookPosition | Sealed> =>
  vault.sealing ? sealRecord(POSITIONS, position.id, utf8(JSON.stringify(position))) : position;

const unseal = async (value: BookPosition | Sealed): Promise<BookPosition> => (isSealed(value) ? JSON.parse(fromUtf8(await openRecord(POSITIONS, value))) : value);

/**
 * Books' positions were kept among the podcast player's, in feeds' database (`lines-feeds`, under
 * the same store's name, so they're sealed alike): moved here the first time they're read, and
 * taken from there once they are. Never opens that database where there's none, as opening it would make one.
 */
const FEEDS_DB = "lines-feeds";
async function moveFromFeeds() {
  if (!(await indexedDB.databases()).some((each) => each.name === FEEDS_DB)) return;
  const db = await request(indexedDB.open(FEEDS_DB));
  try {
    if (!db.objectStoreNames.contains(POSITIONS)) return;
    const kept = await request(db.transaction(POSITIONS).objectStore(POSITIONS).getAll() as IDBRequest<({ id: string } | Sealed)[]>);
    const books: BookPosition[] = [];
    for (const value of kept) {
      const position = isSealed(value) ? JSON.parse(fromUtf8(await openRecord(POSITIONS, value))) : value;
      if ("book" in position) books.push(position);
    }
    if (!books.length) return;
    await store.put(...(await Promise.all(books.map(seal))));
    const taking = db.transaction(POSITIONS, "readwrite");
    for (const { id } of books) taking.objectStore(POSITIONS).delete(id);
    await committed(taking);
  } finally {
    db.close();
  }
}

export const bookStorage = {
  /** Where each book was left. */
  async positions(): Promise<BookPosition[]> {
    await moveFromFeeds();
    return Promise.all((await store.all()).map(unseal));
  },

  async put(position: BookPosition) {
    await store.put(await seal(position));
  },

  /** Writes them all again, encrypted or not as the app lock now says. */
  async rewrite() {
    for (const value of await store.all()) await store.put(await seal(await unseal(value)));
  },
};
