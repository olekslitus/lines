import "./silence";
import { syntaxParserRunning } from "@codemirror/language";
import { EditorView } from "@codemirror/view";
import { codeLanguage } from "../lib/editor/codeLanguages";
import { feeds } from "../plugins/feeds/feeds.svelte";
import { NoFeed } from "../plugins/feeds/find";
import { htmlToMarkdown, saysMore } from "../lib/web/markdown";
import { readOpml } from "../plugins/feeds/opml";
import { siteIcon } from "../lib/library/icon";
import { iconPicture } from "../lib/pictures";
import { isFeed, NotAFeed, readFeed } from "../lib/web/feeds/parse";
import { htmlToText } from "../plugins/feeds/text";
import { readBookmarks } from "../lib/library/bookmarks";
import { lists } from "../lib/library/lists.svelte";
import { readTranscript, sentences } from "../plugins/feeds/transcripts";
import { lock } from "../lib/lock/lock.svelte";
import { lockedNotes } from "../lib/notes/locked.svelte";
import { attachmentNames, getAttachment, saveAttachment } from "../lib/notes/attachments";
import { readRatings } from "../lib/library/ratings";
import { ratings } from "../lib/library/ratings.svelte";
import { noteKeys } from "../lib/notes/noteKeys.svelte";
import { notes } from "../lib/notes/store.svelte";
import { panes } from "../lib/panes.svelte";
import { player } from "../plugins/feeds/player/player.svelte";
import { plugins } from "../lib/plugins/registry.svelte";
import { prefs } from "../lib/prefs.svelte";
import { sidebarLayout } from "../lib/sidebarLayout.svelte";
import { customThemes } from "../lib/themes/custom.svelte";
import { themeDrafts } from "../lib/themes/drafts.svelte";
import { presets, writePresetFile } from "../lib/themes/presets.svelte";
import { sync } from "../lib/sync/engine.svelte";
import { readThread } from "../plugins/hacker-news/thread";
import type { ExportedFile } from "../lib/imports/exported";
import { Tally } from "../lib/imports/notes";
import { readNotebook } from "../plugins/evernote/enex";
import { Unpacking } from "../lib/zip";

/*
 * What the browser tests (tests/browser/) use inside the page, in builds made with `--mode test`
 * only: the open note's editor, Settings as the app keeps them, and a way to open a note of any
 * format with any text.
 */

/** The open note's editor, in its pane wherever the others are (Panes.svelte). */
const editor = () => {
  const dom = document.querySelector<HTMLElement>('.editor-pane [data-pane-content="main"] .cm-editor');
  return dom ? EditorView.findFromDOM(dom) : null;
};

/**
 * Resolves once `ready()` is true, checked each frame; rejects after `timeout` ms. It can be async,
 * for what's only read so (the clipboard, attachments), which Playwright's waitForFunction can't
 * wait on: it takes the promise for the answer.
 */
async function until(ready: () => unknown, timeout = 10_000) {
  const start = performance.now();
  while (!(await ready())) {
    if (performance.now() - start > timeout) throw new Error("timed out");
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}

const testing = {
  notes,
  noteKeys,
  feeds,
  player,
  /** Reading feeds, their HTML and OPML (plugins/feeds/), bookmarks files (lib/library/bookmarks.ts), transcripts (plugins/feeds/transcripts.ts) and sites' icons, as lines does. */
  reading: { readFeed, isFeed, NotAFeed, NoFeed, htmlToMarkdown, saysMore, readOpml, readBookmarks, readTranscript, sentences, siteIcon, iconPicture },
  /** Reading an Evernote notebook's .enex (plugins/evernote/), which needs the page's DOMParser: its notes, the paths of their files, and the report; its files allowed `total` bytes all told. */
  readEnex(notebook: string, xml: string, total?: number) {
    const report = new Tally();
    const attachments: ExportedFile[] = [];
    const notes = readNotebook(notebook, xml, attachments, report, new Unpacking(total));
    return { notes, attachments: attachments.map((file) => file.path), report: Object.fromEntries([...report.kinds].map(([kind, { count, examples }]) => [kind, [count, ...examples]])) };
  },
  /** Reading a discussion: its comments' HTML (plugins/feeds/text.ts), and Hacker News' threads (plugins/hacker-news/). */
  discussions: { htmlToText, readThread },
  /** The app lock, to turn on as Settings does. */
  lock,
  /** Locked notes' password: opening, locking and changing it, as their dialogs and Settings do. */
  lockedNotes,
  /** What the Library's kinds are rated on, and reading another device's `ratings.json`, as sync does. */
  ratings,
  /** Lists on other sites kept in step (lib/library/lists.svelte.ts), and lines' own sync, whose first pass they wait for. */
  lists,
  sync,
  readRatings,
  panes,
  sidebarLayout,
  plugins,
  prefs,
  customThemes,
  themeDrafts,
  presets,
  writePresetFile,
  saveAttachment,
  attachmentNames,
  getAttachment,
  editor,
  until,
  /** The language a code block names (```js), which it's highlighted as once `load()` resolves. */
  codeLanguage,
  /** The open note's text. */
  text: () => editor()?.state.doc.toString() ?? null,
  /** Adds a note with this text, in `format` (Markdown if left out), and opens it, once its editor shows it. */
  async open(body: string, format?: string) {
    const now = Date.now();
    const id = crypto.randomUUID();
    await notes.insert({ id, body, format, createdAt: now, updatedAt: now, pinned: false, trashed: false });
    notes.select(id);
    await until(() => editor()?.state.doc.toString() === body);
    return id;
  },
  /**
   * Resolves once the open note is parsed, its code blocks in their languages' colors: each loads
   * the first time a note uses it (codeLanguages.ts), and CodeMirror parses it again only when idle,
   * which in WebKit, without `requestIdleCallback`, is half a second later.
   */
  highlighted: () =>
    until(() => {
      const view = editor();
      return !view || !syntaxParserRunning(view);
    }),
  /** Puts the cursor at `pos` in the open note (its end, if left out), with the keyboard in the note. */
  place(pos?: number) {
    const view = editor()!;
    view.focus();
    view.dispatch({ selection: { anchor: pos ?? view.state.doc.length }, scrollIntoView: true });
  },
};

declare global {
  interface Window {
    testing: typeof testing;
  }
}

window.testing = testing;
