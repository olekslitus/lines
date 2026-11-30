import type { LanguageDescription } from "@codemirror/language";
import type { EditorState, Extension } from "@codemirror/state";
import type { EditorView } from "@codemirror/view";
import type { SyntaxNode } from "@lezer/common";
import type { MarkdownConfig } from "@lezer/markdown";
import type { Component } from "svelte";
import type { Attachment } from "svelte/attachments";
import type { PaletteColor } from "../palette";
import type { SlashCommand } from "../editor/slashCommands";
import type { IconName } from "../icons/icons";
import type { NoteStats } from "../notes/stats";
import type { Entry } from "../notes/store.svelte";
import type { Filter, NoteMeta } from "../notes/types";
import type { Asking } from "../outside";
import type { Parts } from "../print/parts";
import type { ImportWork } from "../imports/imports.svelte";
import type { SharedFolder } from "../sync/engine.svelte";
import type { MenuItem } from "../ui.svelte";

/*
 * What a plugin is, and what it can add to lines (docs/plugins.md). lines' own languages, themes,
 * icon sets and engines are plugins too: the core knows them only through what's here. A plugin
 * module exports a function that returns its Plugin, called once lines has started.
 */

export interface Plugin {
  /** Unique and lasting: it's what's saved when someone turns the plugin on or off. */
  id: string;
  /** Its name and what it does, in the app's language, for Settings → Plugins. */
  name: string;
  description: string;
  icon: IconName;
  /** On until turned off, as lines' own plugins are; false waits to be turned on. */
  enabledByDefault: boolean;
  /** lines can't do without it, so it can't be turned off. */
  required?: boolean;
  /** The plugins it needs, by id; it's off while any of them is. */
  requires?: string[];
  /** Plugins that do the same work, by id (two engines for the same blocks): turning it on turns them off. */
  alternatives?: string[];
  /** Whether it can work here (SF Symbols, only in the Apple apps), and if not, where it does. */
  available?: boolean;
  availability?: string;
  /**
   * Its own page in Settings, under Plugins: the settings it brings, shown below its switch while
   * it's on. Loaded the first time Settings opens. Named `<Id>Settings.svelte` (`MascotsSettings`),
   * its words are found by Settings' search.
   */
  settings?: () => Promise<{ default: Component }>;
  contributes: Contributions;
}

/** What a plugin adds. Every part is optional, and a plugin can add several kinds of things. */
export interface Contributions {
  /** Markup languages notes can be written in. */
  languages?: NoteLanguage[];
  /** Color palettes: named lists of colors, which themes are drawn in. */
  palettes?: Palette[];
  /** Color themes, each a palette and which of its colors each part of lines is drawn in, light and dark. */
  themes?: ThemeDefinition[];
  /** Whole looks for the app, beyond its colors: shapes, type, borders, shadows; each a preset (Settings → Presets). */
  styles?: AppStyle[];
  /** Fonts to write notes in (Settings → Typography → Font family), beside your system's. */
  fonts?: NoteFont[];
  /** Kinds of theme files made for other apps (VS Code, Base16, a terminal's) that lines can read themes from. */
  themeFormats?: ThemeFormat[];
  /** Ways to draw the icons lines uses. */
  iconSets?: IconSet[];
  /** Engines that draw math, `$x^2$` or `\[…\]`, in notes of any language. */
  math?: MathEngine[];
  /** Engines that draw a code block of their language as a picture: ```mermaid as a diagram. */
  renderers?: Renderer[];
  /** Ways to show attached files of some kinds in a note, rather than as a card naming them: a 3D model to turn. */
  files?: FileView[];
  /** Ways to read books kept with a note (a PDF, an EPUB) in the note's place, keeping where you are and quotes from them. */
  bookReaders?: BookReader[];
  /** Ways to make a note's PDF other than lines' own pages, like TeX for LaTeX notes. */
  typesetters?: Typesetter[];
  /** Engines that work out formulas (`=SUM(B2:B4)`) in tables and spreadsheets. */
  formulas?: FormulaEngine[];
  /** New syntax for Markdown notes: block types and marks within text, and their "/" commands. */
  markdown?: MarkdownAddition[];
  /** How code blocks in more languages are highlighted, in the editor and on paper: ```http. */
  codeLanguages?: LanguageDescription[];
  /** Links to a site that read short, the way the site writes them: GitHub's `owner/repo#12`. */
  links?: ShortLinks[];
  /** Where research papers are found, to search from a note and link to: arXiv. */
  papers?: PaperSource[];
  /** Paper to write on: patterns drawn behind a note (ruled lines, dots, squares), textures under them, and backdrops behind the page. */
  paperStyles?: PaperStyle[];
  /** What marks lines in a note's margin, as a code editor marks the lines changed. */
  markers?: MarkerSource[];
  /** Keyboards to hear as you type (Settings → Plugins → Keyboards). */
  keyboardSounds?: KeyboardSound[];
  /** Companions that live in the window, walk about and keep you company as you write (Settings → Plugins → Mascots). */
  mascots?: Mascot[];
  /** Pictures on the web to make a theme from, and the backdrop (Settings → Theme → New → From …). */
  pictureLibraries?: PictureLibrary[];
  /** Kinds of things kept in the library (books, movies, songs…), each a note's `type`, and its row in the sidebar's Library. */
  libraryKinds?: LibraryKind[];
  /** Where lines finds out what a link is, to fill a library note with it: a site's catalog, or any page's own description of itself. */
  librarySources?: LibrarySource[];
  /** What a web link in a note can be used for, in its menu (right-click it) after Open and Copy: added to the Library, say. */
  linkActions?: LinkAction[];
  /**
   * Ways to bring things in from elsewhere, each a group of Settings: notes from another app
   * (Obsidian), in Export and Import; things for the Library (a browser's bookmarks, Readwise), in Library.
   */
  imports?: Import[];
  /** Sites whose discussion of a post lines shows under it, from the post's comments link: Hacker News'. */
  discussions?: DiscussionSource[];
  /** What the podcast player has for the episode in it: buttons beside its own, and what shows above it (a transcript). */
  playerParts?: PlayerPart[];
  /** Sites that keep someone's list of what they watch (AniList, MyAnimeList), kept in step with the Library's notes once signed in to. */
  lists?: ListSite[];
  /** What a plugin keeps on this device beside notes, for the app lock to encrypt, save and erase with the rest. */
  kept?: Kept[];
  /** What shows in a note's place, the editor hidden, with a button in its toolbar to show it and go back: a book kept with the note, read there. */
  noteViews?: NoteView[];
  /** Files that become something in the Library, kept with its note: chosen on their shelf in Add to Library, or dropped anywhere. */
  libraryFiles?: LibraryFiles[];
  /** Links in notes a plugin opens itself, rather than in the browser or the file's app: a quote's link to its place in a book. */
  linkOpeners?: LinkOpener[];
  /** What docks at the foot of the sidebar, or of the note list while the sidebar's a drawer: the podcast player. */
  docked?: Docked[];
  /** Keys a plugin answers anywhere in the main window, a note's text too, before the app's own: the podcast player's. */
  keys?: Keys[];
  /** Items a plugin adds to a note's menu in the list (right-click its row): Play Episode. */
  noteMenu?: NoteMenu[];
  /** What a plugin does in the main window alone, which syncs and plays: work it starts there, and what other windows ask of it. */
  mainWindow?: MainWindow[];
  /** Groups a plugin adds to one of Settings' own sections, at its end: Feeds', under Library. */
  settingsGroups?: SectionGroup[];
  /** What Settings, in a window of its own, has the main window do for a plugin: Feeds' importing OPML. */
  settingsCalls?: SettingsCalls[];
  /** What a conflicted copy of a note sync makes leaves out, so it isn't a second of something: a feed's subscription. */
  conflictCopies?: ConflictCopy[];
  /** Rows of the sidebar's a note can be dropped on, a plugin's: a feed's subscription onto a stream. */
  noteDrops?: NoteDrop[];
  /** What a plugin opens in the note's place with no note open, with its own toolbar: a feed's post. */
  paneViews?: PaneView[];
  /** What ⌘Z undoes of a plugin's, before a note's edit: posts dismissed. */
  undos?: Undo[];
  /** What a plugin draws over the app, once, shown when it says: its dialogs (Subscribe, a stream's name, a feed's filters). */
  overlays?: Overlay[];
  /** A list of a plugin's own in the note list, for a filter of its own: the Feeds' posts. */
  listViews?: ListView[];
  /** Rows a plugin adds to a section of the sidebar, among its own: the Library's streams and feeds. */
  sidebarRows?: SidebarRows[];
}

/**
 * What a plugin shows in a note's place (App.svelte), the editor hidden but kept, so its undo
 * history and place stay: a book kept with a library note, read there. Its button, in the note's
 * toolbar, shows it and goes back to the note.
 */
export interface NoteView {
  id: string;
  icon: IconName;
  /** What its button says, shown or not: "Read", "Back to Note". */
  label(shown: boolean): string;
  /**
   * What it shows of an open note (not locked, not in the Trash), as a key that changes when that
   * does, drawing it afresh (the note's book's file); null where it has nothing, and no button.
   */
  of(entry: Entry): string | null;
  /** Whether it's shown in the note's place now; and showing it, or going back to the note. */
  shown(id: string): boolean;
  toggle(id: string): void;
  component: Component<{ entry: Entry }>;
}

/**
 * Files that become something in the Library, with the file kept with its note (a book's PDF or
 * EPUB): chosen on their kind's shelf in Add to Library, or dropped anywhere in lines that nothing
 * else takes them (main.ts).
 */
export interface LibraryFiles {
  /** The kind they become (`book`), whose shelf in Add to Library offers to add one from a file. */
  type: string;
  /** What that button says ("Add a Book from a File…"), and its icon. */
  label: string;
  icon: IconName;
  /** The files' extensions (`pdf`, `epub`), as they're chosen, and their media types, all a drag says of them until they're dropped. */
  extensions(): string[];
  types(): string[];
  /** Adds one as its note, saying what went wrong if it can't be: the note's id, or null. */
  add(file: File): Promise<string | null>;
}

/** Links in notes a plugin opens itself (editor/links.ts), before they're opened in the browser or the file's app. */
export interface LinkOpener {
  /** Opens a link's address, as the note writes it, if it's one of the plugin's: true if it did. */
  open(href: string): boolean;
}

/**
 * What a plugin keeps on this device beside notes and their attachments (its own database, its keys
 * in localStorage), so the app lock (lib/lock/) treats it as it does notes without knowing the plugin.
 * Asked of every plugin lines has, on or not, as what one kept stays when it's turned off.
 */
export interface Kept {
  /** Its IndexedDB databases and localStorage keys, deleted with the notes when this device is erased (a forgotten passphrase). */
  databases?: string[];
  keys?: string[];
  /** Writes what it keeps again, encrypted or not as the app lock now says (lock/vault.ts). */
  rewrite?(): Promise<void>;
  /** Keeps what it has only in memory (where a book is read to, an episode played to) before the window locks, closes or quits. */
  save?(): Promise<void>;
  /** Folders of its own sync keeps in step with other devices, beside notes (`SharedFolder`): Feeds' marks. */
  folders?: SharedFolder[];
  /**
   * Reads what it keeps, in the main window once sync has started (`synced` resolves once its first
   * pass is done), so what its folders share is there: Feeds' posts and marks. It waits to be on for
   * anything more (fetching feeds).
   */
  start?(synced: Promise<void>): Promise<void>;
}

/**
 * A group a plugin adds at the end of one of Settings' own sections (`library`), while it's on.
 * Settings' search finds what it says when its file, in the plugin's folder, is named for the
 * section, `…In<Section>.svelte` (`FeedsInLibrary.svelte`).
 */
export interface SectionGroup {
  id: string;
  section: string;
  component: Component;
}

/**
 * What Settings, in a window of its own in the desktop apps, has the main window do for a plugin
 * (windows/settings.svelte.ts): these methods of `target`, called in the main window by `name`,
 * each giving back what it gives back there, as Settings calls them in its own window.
 */
export interface SettingsCalls {
  name: string;
  target: object;
  methods: string[];
}

/** What a conflicted copy of a note leaves out (sync/engine.svelte.ts), asked of every plugin, on or not. */
export interface ConflictCopy {
  /** The copy's text as it's kept: with what makes it a second of something taken off, if the note it's a copy of (`kept`'s text) has the same. */
  copy(body: string, kept: string | undefined): string;
}

/**
 * Rows of the sidebar a note can be dropped on (notes/noteDrops.ts), a plugin's, each saying so as
 * `data-note-drop="<kind>:<name>"`: a feed's subscription onto a stream, `stream:Must read`.
 */
export interface NoteDrop {
  kind: string;
  /** Whether dropping the note on the row named `name` would do something it hasn't done already. */
  accepts(entry: Entry, name: string): boolean;
  /** Does it, and says so. */
  drop(entry: Entry, name: string): void;
}

/**
 * What a plugin opens in the note's place (App.svelte) while no note is open: a feed's post, read
 * there. It has the pane's toolbar for its buttons, and on a phone the pane slides in over the
 * list, as a note's does, its Back closing it.
 */
export interface PaneView {
  id: string;
  /** What it has open now, as a key that changes when that does, drawing it afresh (a post's); null when nothing is. */
  open(): string | null;
  /** Closes it: back to the list, on a phone. */
  close(): void;
  /** What Back says on a phone while it's open ("Back to Posts"). */
  back: string;
  /** Its buttons, at the end of the pane's toolbar; and what it shows below it. */
  toolbar: Component;
  component: Component;
  /** What the pane says with nothing open while its list is shown (`notes.filter.kind`): "Choose a post". */
  empty?: { filter: string; icon: IconName; label: string };
}

/**
 * A list of a plugin's own in the note list (NoteList.svelte), shown for its filter (`notes.filter.kind`)
 * in place of notes: the Feeds' posts. The list keeps its title bar, search field and scrolling, and
 * draws only the rows in view (listWindow.svelte.ts); the plugin says what's listed and draws each row.
 */
export interface ListView<T = any> {
  /** The filter's kind it's shown for (`feeds`), which the sidebar's rows set. */
  filter: string;
  /** The list's title. */
  title(): string;
  /** What's listed now, in order, and each one's lasting key. */
  items(): readonly T[];
  key(item: T): string;
  /** The open one's key, shown in the list as it opens (not as it only moves) and where Tab lands; else Tab lands on the first. */
  open(): string | null;
  /** A row, an `<li>` the list places: `measure` attached to it, at `top`, its `index` of `count` for screen readers; `tabbable` once. */
  row: Component<{ item: T; index: number; count: number; top?: number; measure: Attachment<HTMLElement>; selected: boolean; tabbable: boolean; now: Date }>;
  /** Buttons in the title bar before its + (Refresh). */
  header?: Component;
  /** What's above the rows: a notice, and what the list says while it's empty, with `data-list-empty` on it. */
  notices?: Component;
  /**
   * What it adds, in its title bar's + (on a phone the round + at the bottom) and in the round +'s
   * menu: "Subscribe to a Feed". `run` opens it at a point, lined up there; `open` says it is.
   */
  add?: { label: string; icon: IconName; open(): boolean; run(at: { x: number; y: number; align: "center" | "end" }): void };
  /** Pulled down past its top on a touch screen, it refreshes (rather than showing the search) while it `can`. */
  refresh?: { can(): boolean; run(): unknown };
}

/**
 * Rows a plugin adds to a section of the sidebar (Sidebar.svelte), ordered, sized and hidden along
 * with the section's own, by their keys: the Library's streams and kinds of feed, among its
 * shelves. They're never tiles, as rows nest under them.
 */
export interface SidebarRows<T = any> {
  /** The section they're in: `library`. */
  section: string;
  /** Its rows now, in its own order (the section's order goes first), and each one's lasting key, `<kind>:<name>` (`stream:work`, `feeds:rss`). */
  rows(): readonly T[];
  key(row: T): string;
  /** Every key a row of its can have, to size with the section's other rows. */
  keys(): string[];
  /** A hidden row's name and icon, by its key, for Show Hidden; null for one that isn't the plugin's or is gone. */
  hidden(key: string): { label: string; icon: IconName } | null;
  /**
   * Draws a row (`<li>`s): given its `size`, whether its menu's open (`marked`), `reorder` to attach
   * for dragging it, and the sidebar's ways to show a list (`onchoose`) and to open the row's menu with
   * its own items (`onmenu`), to which the sidebar adds sizing and hiding it.
   */
  component: Component<{
    row: T;
    size: "small" | "standard";
    marked: boolean;
    onchoose: (filter: Filter) => void;
    onmenu: (label: string, items: MenuItem[], x: number, y: number) => void;
    reorder: Attachment<HTMLElement>;
  }>;
  /** What the section's + offers besides its own (Subscribe to a Feed), opened at a point; `choose` shows a list first. */
  add?: { label: string; icon: IconName; run(at: { x: number; y: number; align: "center" | "end" }, choose: (filter: Filter) => void): void };
}

/** What ⌘Z undoes of a plugin's (App.svelte), asked before a note's own undo, outside text being typed in. */
export interface Undo {
  /** Undoes what was done last, if ⌘Z pressed on `target` is for it: what to say it did, or null. */
  undo(target: HTMLElement): string | null;
}

/** What a plugin draws over the app (App.svelte), once: a dialog, which shows itself when it's asked for. */
export interface Overlay {
  id: string;
  component: Component;
}

/**
 * What docks at the foot of the sidebar where that's a column, else of the note list (`ui.dockInSidebar`):
 * the podcast player (MiniPlayer.svelte). The Add button on a phone sits above it while it's shown.
 */
export interface Docked {
  id: string;
  /** Whether it has something to show now: an episode in the player. */
  shown(): boolean;
  /** Drawn there, where it shows only while it has something; `class` places it in the note list. */
  component: Component<{ class?: string }>;
}

/** Keys a plugin answers anywhere in the main window (App.svelte), in a note's text too: the podcast player's ⌃⌘P. */
export interface Keys {
  /** Does what a key pressed asks, if it's one of the plugin's and there's something for it to do: whether it did. */
  press(event: KeyboardEvent): boolean;
}

/** Items a plugin adds to a note's menu in the list (NoteRow.svelte), in a section of their own: an episode note's Play. */
export interface NoteMenu {
  /** Its items for a note, not one in the Trash: none where it has nothing for it. */
  items(entry: Entry): Exclude<MenuItem, "separator">[];
}

/**
 * What a plugin does in the main window alone, which syncs, fetches and plays (main.ts): work it
 * starts once notes are loaded, stopped while it's turned off; and what the other windows (a
 * floating note) ask it to do, with `askMain` (windows/channel.ts).
 */
export interface MainWindow {
  /** Starts its work, sync started (`synced` resolves once its first pass is done); again if it's turned off and on. */
  start?(synced: Promise<void>): void | Promise<void>;
  /** Stops it, turned off. */
  stop?(): void;
  /** What another window can ask of it, by name, and the data that comes with it. */
  asked?: Record<string, (data: unknown) => void>;
}

/** Something to play: a feed's episode, an `episode` note's audio, or a sound a note links to a time in. */
export interface Episode {
  /** What its place is kept under. */
  key: string;
  audio: string;
  title: string;
  /** The podcast it's an episode of. */
  show?: string;
  /** Its picture: a feed's, on the web; or a note's cover, an attachment's name. */
  artwork?: string;
  cover?: string;
  /** Its length in seconds, as its feed or note says, until the audio says itself. */
  duration?: number;
  /** Its transcript and chapters, where its feed names them (Podcasting 2.0's). */
  transcript?: Named;
  chapters?: Named;
  /** Where it opens from the player: its post in the Feeds, or its `episode` note; a sound alone opens nowhere. */
  from: { feed: string; post: string } | { note: string } | { sound: string };
}

/** What a feed is written in: RSS 2.0, Atom, RSS 1.0 (RDF), or JSON Feed. */
export type FeedFormat = "rss" | "atom" | "rdf" | "json";

/** A feed as it was read. */
export interface Feed {
  title: string;
  /** What it's written in; not known of one only listed somewhere (an OPML file). */
  format?: FeedFormat;
  /** The site it's from. */
  link?: string;
  description?: string;
  author?: string;
  /** Its picture: a podcast's artwork, a site's logo. */
  image?: string;
  /** Its posts, as the feed lists them. */
  posts: Post[];
}

/** A feed's post, as it was read. */
export interface Post {
  /** What tells it from the feed's other posts: its guid or id, else its link, else its title and date. */
  id: string;
  title: string;
  link?: string;
  /** Where it's talked about: its comments' page (Hacker News'), if the feed says. */
  comments?: string;
  author?: string;
  /** Its categories or tags, as the feed names them, if it does. */
  categories?: string[];
  /** When it was published (or last updated, if that's all it says), in milliseconds. */
  date?: number;
  /** Its date is a guess, from "3 days ago" (a YouTube channel's page): kept as it was once one's known. */
  approximate?: boolean;
  /** Its content, as HTML. */
  html: string;
  /** Where its content's relative links and pictures are from. */
  base: string;
  /** What it says, in a sentence or two of plain text. */
  excerpt: string;
  image?: string;
  /** An episode's sound, or any file it comes with that plays. */
  audio?: { url: string; type?: string };
  /** In seconds. */
  duration?: number;
  season?: number;
  episode?: number;
  /** Podcasting 2.0's transcript of an episode, in the format with most in it that lines reads, and its chapters. */
  transcript?: Named;
  chapters?: Named;
}

/** A file a feed names for an episode: its transcript (`podcast:transcript`), its chapters (`podcast:chapters`). */
export interface Named {
  url: string;
  type?: string;
}

/**
 * A plugin's part of the podcast player (MiniPlayer.svelte), for the episode in it: buttons at the
 * left of its row of controls, and what shows above it, each a component given the episode.
 */
export interface PlayerPart {
  id: string;
  buttons?: Component<{ episode: Episode }>;
  above?: Component<{ episode: Episode }>;
}

/**
 * A site that keeps someone's list of what they watch or read, with where they've got to and what
 * they thought of it, which the Library keeps in step with its notes of that kind, both ways, once
 * signed in to (lib/library/lists.svelte.ts). Its account is this device's alone.
 */
export interface ListSite {
  id: string;
  /** As people know it: "AniList". */
  name: string;
  /** The kind its list is of (`anime`), and the property its notes keep its id for each in (`anilist`). */
  kind: string;
  key: string;
  /** Why it can't be signed in to here, if it can't: this build has no client id for it, or it answers only the apps. */
  unavailable?: string;
  /**
   * How it's signed in to: with a token the site shows once you've said yes there (`page`, where to
   * say it), pasted into Settings; or in the browser, which comes back to lines by itself.
   */
  signIn: { page: string } | { browser: true };
  /** How lines reads and writes its scores (lib/library/lists.ts): AniList's out of 100, whatever format someone shows theirs in there. */
  scale: { max: number; step: number };
  /** Signs in, with the token pasted (or in the browser, for null): who's signed in. Rejects with a ListError. */
  connect(token: string | null, signal: AbortSignal): Promise<ListAccount>;
  /** Everything on the list. Rejects with a ListError; may refresh the account's token as it asks. */
  entries(account: ListAccount, signal: AbortSignal): Promise<ListEntry[]>;
  /** Puts something on the list, or changes it there, as `change` says (its status in lines' words, which it may have none for), saying what it has of it after. */
  save(account: ListAccount, change: ListChange, signal: AbortSignal): Promise<Pick<ListEntry, "status" | "score" | "progress">>;
}

/** Who's signed in to a list's site, and how: kept on this device, encrypted under the app lock. */
export interface ListAccount {
  name: string;
  token: string;
  /** A token to get another with, and when this one runs out (ms), where the site has them. */
  refresh?: string;
  expires?: number;
  /** Their id there, where the site asks for the list by it. */
  user?: number;
}

/** Something on a list: its id there (and other sites', where it knows them), where it's got to, its score (0, none) and progress, and when it last changed (ms). */
export interface ListEntry {
  id: number;
  ids?: Record<string, number>;
  status: string | null;
  score: number;
  progress: number;
  updated: number;
  /** What it is, for a note of it made from the list. */
  item: LibraryItem;
}

/** What to change of something on a list, by its id there: what's left out stays as it is (AniList's watching again, MyAnimeList's rewatching). */
export interface ListChange {
  id: number;
  status?: string | null;
  score?: number;
  progress?: number;
}

/** A file chosen to import, read. */
export interface ImportFile {
  name: string;
  text: string;
}

/**
 * A way to bring things into lines from another app or its files: its group of Settings, which says
 * what importing would do before anything's written (ImportStep.svelte), then has the import done in
 * the main window (lib/imports/imports.svelte.ts), which can take it back.
 */
export interface Import {
  id: string;
  /** What it brings in, which says where in Settings it's offered: notes (Export and Import), or things for the Library. */
  into: "notes" | "library";
  /** Its group's heading and what it says under it: "Bookmarks". */
  name: string;
  note: string;
  /**
   * Its group's rows, loaded the first time they're shown: where to import from, and what importing
   * would do. Given `files` chosen elsewhere (Export and Import's Import Files…), it asks about those,
   * and `onclose` when it's done with them.
   */
  panel: () => Promise<{ default: Component<{ files?: ImportFile[]; onclose?: () => void }> }>;
  /** Files of its own that Export and Import's Import Files… hands it: their extensions, and whether a file's text is one (its start is enough), quickly. */
  files?: { extensions: string[]; recognizes(text: string): boolean };
  /**
   * What importing `input` (what its panel gave `imports.start`, as it was sent between windows)
   * writes, worked out against the notes as they are when it starts (`notes`).
   */
  work(input: unknown): ImportWork | Promise<ImportWork>;
}

/**
 * A site whose discussion of a post lines shows under it in the reader (Discussion.svelte), rather
 * than only linking to it: from the post's comments link (RSS's `<comments>`), only to read.
 */
export interface DiscussionSource {
  id: string;
  /** As people know it: "Hacker News". */
  name: string;
  /** Whether it's a link to a discussion it reads; quick, and without asking anyone. */
  recognizes(url: URL): boolean;
  /** The discussion's page on the site, for a link it recognizes, to open there: made from what names it, not the link as it came. */
  page(url: URL): string;
  /** The discussion at a link it recognizes. Rejects when it can't be read (offline). */
  load(url: URL, signal: AbortSignal): Promise<Discussion>;
}

/** A post's discussion: its comments, each with the replies to it. */
export interface Discussion {
  /** Who posted what's discussed, whose comments are marked as theirs. */
  author?: string;
  /** How many comments the site counts, which can be more than it gave (some left out, or not there yet). */
  count?: number;
  comments: DiscussionComment[];
}

/** A comment, and the replies to it. */
export interface DiscussionComment {
  id: string;
  author: string;
  /** When it was written, in ms since 1970, where the site says. */
  time?: number;
  text: TextBlock[];
  replies: DiscussionComment[];
}

/**
 * Text a site gave as HTML, kept as what lines draws itself (plugins/feeds/text.ts) and never as HTML:
 * paragraphs, quotes and code, with links, emphasis and code within them.
 */
export interface TextBlock {
  kind: "paragraph" | "quote" | "code";
  spans: TextSpan[];
}

export interface TextSpan {
  text: string;
  /** Only ever to the web, http(s). */
  href?: string;
  emphasis?: boolean;
  strong?: boolean;
  code?: boolean;
}

/** A web link in a Markdown note: its whole Markdown (`[text](…)`, `<…>` or a bare address), where it is, its address and its text. */
export interface WebLink {
  from: number;
  to: number;
  markdown: string;
  href: string;
  text: string;
}

/** Something to do with a web link in a note, from its menu (editor/linkMenu.ts). */
export interface LinkAction {
  label: string;
  icon: IconName;
  /** Whether it changes the note: if so, a note that can't be changed doesn't offer it. */
  edits?: boolean;
  /** Whether it's offered for `link`; for every link if it doesn't say. */
  offers?(link: WebLink): boolean;
  run(view: EditorView, link: WebLink): void;
}

/**
 * What a source found out about something, before it's a note: lib/library/note.ts writes the note,
 * the same way for every way of adding one.
 */
export interface LibraryItem {
  /** Its kind's `type`: "book", "movie"… */
  type: string;
  title: string;
  /** The page it's from, as the page names itself where it says. */
  link?: string;
  /** Its properties, in the order they're written, before `link` and `status`: `["author", "Frank Herbert"]`. */
  properties: [key: string, value: string][];
  /**
   * The pages of what its properties its kind `mentions` name, by key (a video's channel's): the
   * library's note with that link is mentioned, or else the page linked to by its name.
   */
  linked?: Record<string, string>;
  /** A picture of it (a poster, a cover, artwork), downloaded and kept with the note. */
  cover?: string;
  /** A site whose icon is its picture where it has none of its own (a feed's): kept, at its own size, as its cover. */
  icon?: string;
  /** What it's about, in a few plain sentences. */
  description?: string;
  /** Tags it's filed under (a bookmark's), written as the note's `#tags`: lines' own, as `normalizeTag` makes them. */
  tags?: string[];
  /**
   * What else it's known as, as sources' `key`s write it (Wikidata says a film's IMDb id,
   * `imdb:tt8962124`), so a note of it made from another link is found (library/same.ts). Not written in the note.
   */
  ids?: string[];
}

/**
 * A kind of thing in the library: a note's `type`, and the row its notes are listed under in the
 * sidebar's Library. `type`, the property keys and `status` values are stable English words, the
 * same on every device; the names are in the app's language.
 */
export interface LibraryKind {
  /** The note's `type`: "book". */
  type: string;
  /** One of them: "Book". */
  name: string;
  /** Its row in the Library, in the sidebar: "Books". */
  label: string;
  icon: IconName;
  /**
   * Another kind's type, whose row it's listed in: an album's is "song", so both are Music. False
   * for no row: a feed's notes are subscriptions, and the Library's Feeds lists them by their posts.
   */
  shelf?: string | false;
  /** Its properties' keys, in the order its notes have them, before `link` and `status`. */
  properties: string[];
  /** What its rows show under their titles, by key, those it has joined with " · ": author and year. */
  subtitle: string[];
  /** The shape its covers come in, which its rows show them in: a book's tall, an album's square (the first), a video's wide. */
  cover?: "square" | "tall" | "wide";
  /**
   * Its properties whose value names something with a note of its own, each key the `type` of that
   * note (an episode's `podcast`, a video's `channel`): written as a mention of it while it's in the
   * Library; else as a link to its page (`LibraryItem.linked`), or as just its name.
   */
  mentions?: string[];
  /** The property its notes' `progress` is counted out of (an anime's `episodes`, `progress: 12`), so its row shows how far through. */
  counts?: string;
  /** Where it's got to, in order (the first is where it starts): what's written, and what's shown. None for kinds without (a podcast). */
  statuses?: { value: string; label: string }[];
  /**
   * Its notes are a link and its name so far (a bookmark): their row's menu has Look Up Details, which
   * makes one what its link is (a book, a video…) where a source knows it, keeping its properties
   * and tags.
   */
  lookUp?: boolean;
  /** Its properties that say which thing a note is, besides its link (library/same.ts): a book's `isbn`, a feed's `feed`. */
  ids?: string[];
  /**
   * Its notes' links aren't theirs alone (an episode's is often its show's page; a podcast's or a
   * feed's, its site's home page, which a bookmark of the site has too): they're told apart by their `ids` alone.
   */
  sharedLinks?: boolean;
}

/**
 * Where lines finds out what a link is. Sources are asked in turn, those for a site first and then
 * the `general` ones, and the first to recognize the link and find what it is fills the note.
 * Only what's needed is sent: the link, or an id read from it.
 */
export interface LibrarySource {
  id: string;
  /** As people know it: "Open Library". */
  name: string;
  /** Reads any page rather than a site's, so it's asked after the rest. */
  general?: boolean;
  /**
   * Plugins it needs running, by id, besides its own: until they are, it isn't asked, nor named
   * among the sources that work (a site's feed, found by reading its page, needs Web Pages, which
   * reads pages: only in the apps, and only while it's on).
   */
  requires?: string[];
  /** Whether it's a link it knows; quick, and without asking anyone. */
  recognizes(url: URL): boolean;
  /**
   * What a link it knows is to, however it's written, as an id of the source's (`imdb:tt8962124`,
   * `youtube:dQw4w9WgXcQ`): how the Library tells it has that thing already (library/same.ts).
   */
  key?(url: URL): string | null;
  /** What the link is, or null if it isn't something the library keeps. Rejects when it can't be asked (offline). */
  lookup(url: URL, signal: AbortSignal, asking?: Asking): Promise<LibraryItem | null>;
  /** The kinds it can search for, by type, in Add to Library. */
  searches?: string[];
  /**
   * What `text` (a title, a name) finds of things of `type`, the best first: as much as a search
   * says of each (a small `cover`, its `link`), the rest looked up by its link once one is chosen.
   */
  search?(type: string, text: string, signal: AbortSignal): Promise<LibraryItem[]>;
  /**
   * The podcast feed a link it knows names, if it names one (a podcast's page on Apple Podcasts):
   * Subscribe asks, and so does looking for a site's feed among the links on its page.
   */
  feed?(url: URL, signal: AbortSignal): Promise<string | null>;
  /**
   * What subscribing to a link it knows makes, if it's a subscription of a kind of its own (a
   * YouTube channel): the library item, its `feed` among its properties. Subscribe asks first.
   */
  subscription?(url: URL, signal: AbortSignal): Promise<LibraryItem | null>;
  /**
   * A feed it knows (by its address) read another way when the feed itself can't be had (YouTube's,
   * which goes missing, from the channel's page); null for one it doesn't know. Rejects when that
   * can't be read either, or doesn't read as it should (a page changed): never a feed of guesses.
   */
  feedInstead?(feed: URL, signal: AbortSignal): Promise<Feed | null>;
}

/** A font to write notes in, which the plugin brings with it (`@font-face`) so it's there on every computer. */
export interface NoteFont {
  /** Lowercase letters, digits and dashes. */
  id: string;
  /** What it's called: "IBM Plex Sans". */
  name: string;
  /** Its CSS font-family, with fonts to fall back on. */
  family: string;
}

/** The poses a mascot is drawn in. */
export type MascotPose = "stand" | "walk1" | "walk2" | "sit" | "sleep" | "cheer";

/**
 * A companion that lives in the window: pixel art in a few poses, which lines walks about the note,
 * sits beside the line you're writing, puts to sleep and has react (lib/mascot/).
 */
export interface Mascot {
  id: string;
  name: string;
  /** What it's like, under its name in Settings. */
  description?: string;
  /**
   * Its poses, facing right: pixel art, a row a line, each character a color from `palette` (`.`
   * see-through), all as wide and as tall as the rest. A pose can be another with its eyes shut.
   */
  frames: Record<MascotPose, string[] | { like: MascotPose; closed: true }>;
  /**
   * Its colors by character: CSS colors, or `accent` and `accent-dark` for the theme's. `e` is its
   * eyes and `i` their shine, which a blink turns to `lid`'s color, leaving a line.
   */
  palette: Record<string, string>;
  lid: string;
  /** How it gets about: on foot, floating (bobbing as it goes), or hopping. */
  moves: "walk" | "float" | "hop";
  /** What it says, its own way ("mrrp"), besides what lines has every mascot say. */
  sounds?: string[];
}

/**
 * A keyboard to hear as you type: its sounds, made or read for an audio context the first time
 * it's chosen. Sound packs of your own (Mechvibes') are listed after the plugins' keyboards.
 */
export interface KeyboardSound {
  id: string;
  name: string;
  /** What it sounds like, or who recorded it, under its name in Settings. */
  description?: string;
  load(context: BaseAudioContext): Promise<KeySounds>;
}

/** A keyboard's sounds, by the key (`KeyboardEvent.code`, `KeyA`) going down and coming back up. */
export interface KeySounds {
  press(code: string): KeyClip | undefined;
  release(code: string): KeyClip | undefined;
}

/** A sound: a buffer, or the part of one from `offset` for `duration` seconds. */
export interface KeyClip {
  buffer: AudioBuffer;
  offset?: number;
  duration?: number;
}

/** The colors a line can be marked in: the theme's accent, or one of its palette (palette.ts). */
export type MarkerColor = PaletteColor;

/** Lines marked in the margin beside a note. */
export interface LineMarker {
  /** The first line marked, from 1, and the last (the same, if left out). */
  from: number;
  to?: number;
  color: MarkerColor;
  /** What the mark means, shown on pointing at it. */
  label?: string;
  /** A small wedge at the top of `from` instead of a bar beside it: where lines were taken out. */
  between?: boolean;
}

/**
 * Marks lines in a note's margin, beside the note's own marks (each source in a lane of its own).
 * Asked as the note changes, with its text then and as it was when it was opened, so it has to be
 * quick: it runs on every change.
 */
export interface MarkerSource {
  id: string;
  markers(note: { text: string; opened: string; format: string }): LineMarker[];
}

/** A mark written in a note, at the end of a line: where it starts in the line, its color and what it says. */
export interface WrittenMark {
  at: number;
  color: MarkerColor;
  label?: string;
}

/** One background layer, as CSS's `background` takes them: an image, its size and where it starts. */
export interface PaperLayer {
  image: string;
  size: string;
  position?: string;
}

/**
 * Paper a note's page can look like (Settings → Plugins → Paper): a pattern drawn behind the text, a texture
 * under it, or a backdrop behind the page, one of each at a time. Patterns draw in `--paper-color`
 * (the theme's ink, its accent, or a color chosen) at `--paper-opacity` (0 to 1: a line's, more for
 * what's smaller), every `--paper-step`: a line of text, or the size chosen. A texture is told the
 * scheme it's shown in, and so is a backdrop, which fills the space around the page.
 */
export interface PaperStyle {
  id: string;
  /** In the app's language: "Dots". */
  name: string;
  kind: "pattern" | "texture" | "backdrop";
  /** Drawn across the page (around it, for a backdrop). */
  layers?(scheme: "light" | "dark"): PaperLayer[];
  /**
   * Drawn under each line of the note instead, in tiles `1lh` high (the line's own height) and
   * `--paper-step` wide: rows the text sits in, one per line, headings and wrapped lines too. Used
   * while Spacing follows the text, and always by a pattern without `layers` (ruled lines). In
   * `--paper-color`, so the same in light and dark.
   */
  lineLayers?(): PaperLayer[];
  /** With `lineLayers`, what's drawn down the whole text column from its left edge, unbroken by lines: a grid's columns. */
  columnLayers?(): PaperLayer[];
}

/**
 * Links to a site, drawn short with the site's mark in front, in notes of any format and on paper.
 * The note keeps the whole address, which shows again while the cursor is on it.
 */
export interface ShortLinks {
  id: string;
  /** The mark in front, as SVG markup drawn in the text's color (`fill="currentColor"`). */
  mark: string;
  /** How a link reads in short (`olekslitus/lines#12`), or null for one that stays as it is. */
  text(url: URL): string | null;
}

/** One page of what a search on the web found, and whether there are more. */
export interface SearchPage<T> {
  items: T[];
  more: boolean;
}

/** A picture a library found. */
export interface FoundImage {
  id: string;
  /** A small version, for the picker. */
  thumb: string;
  /** Its color while the thumbnail loads, if the library says. */
  color?: string;
  /** Who made it, shown over it in the picker. */
  by?: string;
  /** Its address and description in the note: `![alt](src)`. */
  src: string;
  alt: string;
}

export interface ImageLibrary {
  /** As it's known: "Unsplash". */
  name: string;
  /** The credit under the picker, linking to the library ("Powered by GIPHY"). */
  credit: { text: string; href: string };
  /**
   * One page (1 for the first) of what `query` finds, or with no query what's featured, and
   * whether there are more pages.
   */
  search(query: string, page: number, signal: AbortSignal): Promise<SearchPage<FoundImage>>;
  /** Told which picture went in the note, for libraries that count them (Unsplash). */
  chosen?(image: FoundImage): void;
}

/**
 * A library whose pictures can be had whole, not only shown from it: a picture chosen in a note is
 * kept with it, and one can be a theme's colors and the backdrop (Settings → Theme → New).
 */
export interface PictureLibrary extends ImageLibrary {
  /** The picture itself, as large as the library has it. */
  picture(image: FoundImage, signal?: AbortSignal): Promise<Blob>;
}

/** A research paper, as a source found it. */
export interface Paper {
  /** The source's own name for it, unique among what it finds: arXiv's `1706.03762`. */
  id: string;
  title: string;
  /** Its authors' names, in order. */
  authors: string[];
  /** The year it came out. */
  year?: number;
  /** Where it's from, said after the year: arXiv's category (`cs.CL`), or a journal. */
  venue?: string;
  /** Where the note links to: its page, with its abstract. */
  url: string;
  /** What it's about, if the source says. */
  abstract?: string;
}

/**
 * A place research papers are found. Each is searched from Markdown and LaTeX notes with "/paper",
 * which links to the paper chosen.
 */
export interface PaperSource {
  id: string;
  /** As people know it: "arXiv". */
  name: string;
  /** Said under its search, linking to it, as its terms ask. `title` is more, shown on hover. */
  credit: { text: string; href: string; title?: string };
  /**
   * One page (1 for the first) of the papers `query` finds: words, an author, or how the source
   * names a paper (`1706.03762`, a link to it). With no query, nothing.
   */
  search(query: string, page: number, signal: AbortSignal): Promise<SearchPage<Paper>>;
}

/**
 * Where a new note was made: under a tag or a type in the sidebar, or on the Calendar, which gives
 * it properties (`date`, or an event's `type`, `start` and `end`).
 */
export interface Made {
  tag?: string;
  type?: string;
  properties?: Record<string, string>;
}

/** A markup language notes can be written in. Nothing in lines outside its plugin knows how it reads. */
export interface NoteLanguage {
  /** What a note written in it keeps as its format, here and in synced files: "latex". */
  id: string;
  /** As people know it: "LaTeX". */
  name: string;
  /** Its file extensions, the usual one first, which exports and downloads use. */
  extensions: string[];
  mimeType: string;
  /**
   * How the editor reads it and draws it as you type, and its keys and commands (CodeMirror
   * extensions): the same each time it's asked, unless they should change.
   */
  editor(): Extension;
  /** What the note list, sidebar and search know of a note: its title, excerpt, tags, open todos… */
  meta(body: string): NoteMeta;
  /** The note as plain text, without markup, for copying and sharing. */
  plainText(body: string): string;
  /** Its words, sentences and paragraphs as a reader counts them, for the note's ⓘ panel. */
  stats(body: string): NoteStats;
  /** The note with `#tag` added, where this language keeps tags. */
  addTag(body: string, tag: string): string;
  /**
   * The note with its title changed by `mark`, given the title as written, where this language
   * keeps one apart from the text (a LaTeX document's `\title{…}`), or where changing the line it's
   * read from would change what the note does (a code note's, which may be a line of code); null
   * for a note without one. For a conflicted copy's title: without it, the line the title is read
   * from is marked.
   */
  markTitle?(body: string, mark: (title: string) => string): string | null;
  /** A new note's text, made in the sidebar's tag or type, or on a day of the Calendar, if it was. */
  newNote(made: Made): string;
  /**
   * A note as a file of its own, the way exports and downloads write it: as it is, unless the
   * language needs more to stand alone. With `attachments`, links to its images and files point
   * into that folder instead.
   */
  file(body: string, attachments?: string): string;
  /**
   * The reverse of `file` with `attachments`, for a file it wrote that's imported again: its links to
   * images and files in that folder pointing at the note's own again. Without, links stay as they are.
   */
  fromFile?(text: string, attachments: string): string;
  /** The note laid out as a document, for its PDF, printing and images (print/). */
  print(body: string, parts: Parts): HTMLElement;
  /**
   * For a language whose notes copy and download as something other than their text as written:
   * what that's called, and the note as it ("CSV", a spreadsheet's cells without its title).
   */
  copyAs?: { name: string; text(body: string): string };
  /** Other files its notes can be downloaded as, besides their own: a spreadsheet as an Excel workbook. */
  exports?: NoteExport[];
  /**
   * How a line is marked in its notes by whoever writes them (Mark Lines, ⌘⇧M): something at the
   * line's end that other apps don't show, like a comment. `read` finds one in a line's text, if it
   * has one; `skip` says where one isn't a mark after all (in code), asked again as the note changes
   * around it; and `write` makes one.
   */
  lineMarks?: {
    read(text: string): WrittenMark | null;
    skip?(state: EditorState, pos: number): boolean;
    write(color?: MarkerColor, label?: string): string;
  };
  /**
   * Formats that are kinds of one thing (Code, in each programming language), shown in a note's ⓘ
   * panel as one choice and then which; `default` is the one chosen first.
   */
  group?: { id: string; name: string; default: string };
  /** Other extensions it can make notes from (an Excel workbook's), besides its own. */
  opens?: string[];
  /** The notes a file of its extensions makes, if not one with the file's text as it is. */
  read?(file: { name: string; data: Uint8Array }): Promise<string[]>;
}

export interface NoteExport {
  /** What the share menu says: "Download Excel Workbook". */
  label: string;
  icon: IconName;
  extension: string;
  mimeType: string;
  write(body: string): Promise<Uint8Array<ArrayBuffer>>;
}

/**
 * A theme's colors, by custom property without its `--` (app.css). These base colors are needed;
 * a theme can set any other property app.css has, which otherwise it works out from them.
 */
export interface ThemeColors {
  bg: string;
  "bg-list": string;
  "bg-sidebar": string;
  "bg-elevated": string;
  text: string;
  "text-sidebar": string;
  "text-muted": string;
  "text-faint": string;
  accent: string;
  "tag-text": string;
  /** What faint overlays (borders, hovers) are mixed from. */
  ink: string;
  [property: string]: string;
}

/**
 * A palette: the colors a theme is drawn in, as Nord's sixteen are, 4 to 32 of them as a rule. A
 * theme says which is for what; their shades are worked out, not listed.
 */
export interface Palette {
  /** Unique and lasting: what themes refer to it by. */
  id: string;
  name: string;
  /** Who made it, for a well-known palette or one someone shared. */
  author?: string;
  colors: PaletteEntry[];
}

/** One of a palette's colors. */
export interface PaletteEntry {
  /** Lasting and never shown: what themes refer to it by, so renaming or changing it keeps them. */
  id: string;
  /** Its own name (Nord's "Polar Night 1"); without one, lines names it from its color ("Teal"). */
  name?: string;
  /** Hex or `rgb()`, as `parse` in themes/color.ts reads it, so lines can work out shades of it. */
  color: string;
}

/** Which of a palette's colors each part of lines is drawn in: palette colors' ids, by ThemeColors' keys. */
export type ThemeAssignment = Record<string, string>;

/**
 * A color theme as a plugin gives it, and as yours are kept: a palette, and for light, dark or both,
 * which of its colors each part of lines is drawn in. The rest is worked out from those
 * (themes/palette.ts, app.css), and the registry lists it as a Theme.
 */
export interface ThemeDefinition {
  id: string;
  name: string;
  /** Who made it, for a theme someone shared. */
  author?: string;
  /**
   * Made for low vision or color blindness: listed in a group of their own, and with faint text
   * readable enough for placeholders too.
   */
  accessible?: boolean;
  /**
   * Its palette's id; or one for each scheme, where its light and dark colors are separate palettes,
   * as families of themes publish them (Catppuccin Latte and Mocha). Each scheme's parts are drawn in
   * its own palette's colors.
   */
  palette: string | { light: string; dark: string };
  /**
   * Its parts' colors for a scheme. A theme with only one, as most made for other apps are, is shown
   * in it whatever Settings → Theme → Light or dark says.
   */
  light?: ThemeAssignment;
  dark?: ThemeAssignment;
  /**
   * Custom properties it sets beside its colors, made from them alone (`var(--ink)`): how much of a
   * color a mix takes (`color-mix(in srgb, var(--ink) 62%, transparent)`), callouts' tint, shadows.
   */
  properties?: Partial<Record<"light" | "dark", Record<string, string>>>;
}

/** A theme as lines shows it: its definition, worked out into colors for light and dark. */
export interface Theme {
  id: string;
  name: string;
  /** Who made it, for a theme someone shared. */
  author?: string;
  /** For a theme with colors for one scheme only: it's shown in that one, and its `light` and `dark` are the same. */
  scheme?: "light" | "dark";
  accessible?: boolean;
  light: ThemeColors;
  dark: ThemeColors;
  /** What changes with Settings → Theme → Contrast → Increased, or the device's Increase Contrast. */
  moreContrast?: { light?: Partial<ThemeColors>; dark?: Partial<ThemeColors> };
  /** What it's made of: its palette, and which of its colors each part is drawn in. */
  definition: ThemeDefinition;
}

/**
 * A look for the whole app, beside the colors a theme gives it: its corners, type, borders and
 * shadows, and what makes it itself, a 90s desktop's bevels or a neon glow. The app's parts are made
 * from tokens (app.css) a style sets, and carry `data-ui` (`button`, `field`, `menu`…) for the rest.
 */
export interface AppStyle {
  id: string;
  name: string;
  /** What it's like, in a few words, under its name in Settings. */
  description?: string;
  /** The color theme it's made with, chosen with it; any other can be chosen after. */
  theme?: string;
  /**
   * Its preset's other settings, by their names in lines' settings (docs/themes.md lists them):
   * `{ caretShape: "block", pointerStyle: "retro" }`. Those it leaves out are lines' own.
   */
  settings?: Record<string, unknown>;
  /** Its own font, for the app and as notes' first font in Settings → Typography: what it's called, and its CSS font-family. */
  font?: { name: string; family: string };
  /** Its own font for notes' headings, where it isn't the text's: what Settings → Typography → Fonts for formatting's first choice for them is. */
  headingFont?: { name: string; family: string };
  /**
   * Custom properties it sets, by name: the radii (`radius-sm` … `radius-xl`), shadows (`card-shadow`,
   * `shadow-menu`, `shadow-dialog`, `shadow-segment`), fonts (`font-system`, `font-mono`), heights
   * (`control`, `row`).
   */
  properties?: Record<string, string>;
  /**
   * CSS for the rest, shown only while it's chosen: every rule's selector starts with
   * `:root[data-style="<id>"]`. Comes after the app's own, so it outranks it.
   */
  css?: string;
}

/**
 * A kind of theme file made for another app, which lines reads themes from (Settings → Theme →
 * Import). Several formats can share an extension (`.json`), so each says whether a file is its own.
 */
export interface ThemeFormat {
  id: string;
  /** What it's called where formats are listed: "VS Code". */
  name: string;
  /** The extensions its files have, without the dot; tried first for files with these. */
  extensions: string[];
  /** The themes in a file's text, or none if it isn't one of this format's. */
  read(text: string, fileName: string): Promise<ImportedTheme[]>;
}

/** One theme as a file made for another app has it: colors for one scheme, light or dark. */
export interface ImportedTheme {
  name: string;
  author?: string;
  colors: ImportedColors;
}

/**
 * What a theme made for another app says its colors are for, as much of it as it has: lines makes
 * a palette of them and works the rest out (`importedColors` in themes/palette.ts), and whether it's
 * light or dark from its background. Any color CSS can read, or hex without the `#`.
 */
export interface ImportedColors {
  background: string;
  foreground: string;
  /** The panel beside the text, like an editor's file tree: lines' sidebar. */
  sidebar?: string;
  sidebarForeground?: string;
  /** Menus, popovers and dialogs. */
  elevated?: string;
  /** Secondary text, and fainter text still (placeholders, line numbers). */
  muted?: string;
  faint?: string;
  /** Links, buttons and what's chosen. */
  accent?: string;
  danger?: string;
  success?: string;
  warning?: string;
  info?: string;
  /** The colors of a terminal's palette, or Base16's. */
  hues?: Partial<Record<"red" | "orange" | "yellow" | "green" | "cyan" | "blue" | "magenta", string>>;
  /** What code is highlighted in. */
  syntax?: Partial<Record<"keyword" | "string" | "number" | "comment" | "function" | "type", string>>;
}

/** What every icon set draws: one of lines' icons, at a size in pixels. */
export interface IconProps {
  name: IconName;
  size: number;
  strokeWidth: number;
  class?: string;
}

export interface IconSet {
  id: string;
  name: string;
  /** Draws any of lines' icons (icons/icons.ts). It's decoration: screen readers skip it. */
  component: Component<IconProps>;
}

export interface MathEngine {
  id: string;
  name: string;
  /** Gets ready to draw, loading what it needs the first time. */
  load(): Promise<void>;
  /**
   * Draws `tex` into `dom`, displayed on its own or within text, with the note's own commands
   * (`\newcommand`) in `macros`. Throws, with what's wrong, on math it can't read.
   */
  render(dom: HTMLElement, tex: string, options: { display: boolean; macros: Record<string, string> }): void;
}

export interface Renderer {
  id: string;
  name: string;
  /** The code block languages it draws: ["mermaid"]. */
  languages: string[];
  /** What it draws, for screen readers: "Diagram". */
  label: string;
  /**
   * Draws a code block's `source`: on screen in the theme's colors, or for paper in black on white.
   * Resolves to SVG markup or an element; rejects, with what's wrong, on code it can't draw.
   * `note` is the whole note's text, when it's known, for what depends on the rest of the note.
   */
  render(source: string, options: { paper: boolean; note?: string }): Promise<string | Element>;
  /** Buttons on what it draws, like a diagram's "Copy and Edit as Drawing". */
  actions?: BlockAction[];
  /**
   * Attached files it makes one of its blocks from, as a CSV file makes a ```csv block: a button on
   * the file's card in a note puts the block in the file's place.
   */
  fromFiles?: BlockFromFile;
  /**
   * Draws its blocks in the editor as something to work in, instead of `render`'s picture, which
   * still prints: a ```csv block as a spreadsheet's grid. It's put into `dom`, in place of the
   * block's code, and writes what's changed back through `block`.
   */
  editor?(dom: HTMLElement, block: EditableBlock): BlockEditor;
}

/** A code block drawn in the editor as something to work in (`Renderer.editor`). */
export interface EditableBlock {
  readonly view: EditorView;
  /** Its code as written, kept up to date. */
  readonly source: string;
  /** Where it starts in the note now. */
  readonly from: number;
  /** Its name, written after its language (```csv name=costs), by which other blocks and notes can find it. */
  readonly name: string | null;
  /** The most it's shown wide, in pixels, written after a bar (```csv |400), if it gives one. */
  readonly width: number | null;
  readonly readOnly: boolean;
  /** Writes its code, as one step to undo. */
  write(source: string): void;
  /** Writes its name after its language, or takes it out (null). */
  rename(name: string | null): void;
  /** Out of it, into the note's text above it or below (a line is added below one that ends the note). */
  leave(up: boolean): void;
  /** Shows its code in place of what's drawn, the cursor at its start. */
  showCode(): void;
}

/** What a renderer's editor gives back for a block it's put into. */
export interface BlockEditor {
  /** Its code, name or width, the note around it, or whether the note is read-only, changed. */
  update(): void;
  /** Takes the keyboard, from the line above it (↓) or below (↑). */
  focus(from: "above" | "below"): void;
  /** The editor's size or text size changed. */
  layout?(): void;
  destroy(): void;
}

/**
 * Shows attached files of some kinds in a note, above the card naming them (a 3D model to turn, a
 * terminal recording to play), and on paper. An attached file is one on a line of its own, a link
 * to it: `[Bracket.stl](../attachments/…)`.
 */
export interface FileView {
  id: string;
  /** The extensions of the files it shows, in lowercase: ["stl", "obj"]. */
  extensions: string[];
  /** Shows a file in `dom`. */
  show(dom: HTMLElement, file: ViewedFile): Shown;
  /** A picture of the file, for paper; rejects, with what's wrong, on a file it can't read. Without it, the file prints as its name. */
  print?(file: ViewedFile): Promise<Element>;
}

export interface ViewedFile {
  /** The name it's attached as, which ends in its extension. */
  name: string;
  /** What it's called in the note, its link's text. */
  label: string;
  data: Blob;
}

/**
 * What a plugin shows of a file, or draws of a link, while it's in the note. Inside an element with
 * the class `cm-lp-own-input` (editor/util.ts), clicks and keys are its own, as a player's are.
 */
export interface Shown {
  /** Takes the keyboard, as Enter on it does while it's selected: a recording starts playing. */
  focus?(): void;
  destroy(): void;
}

/**
 * Reads books of some kinds kept with a note, a link to the file on a line of its own
 * (`[Emma.epub](../attachments/….epub)`), in the note's place (plugins/library/books/): a PDF's pages, an EPUB's
 * chapters. A place in a book is text its reader writes and reads back (`page=12`, an EPUB CFI),
 * which a quote kept from it links to after the book's file: `../attachments/….pdf#page=12`.
 */
export interface BookReader {
  id: string;
  /** The extensions of the files it reads, in lowercase: ["epub"]. */
  extensions: string[];
  /** Their media types, which is all a drag says of its files until they're dropped: ["application/epub+zip"]. */
  types: string[];
  /** What the book says of itself, from its file's bytes (which it may take over, as pdf.js does), to fill in its note when it's added from its file. */
  details(bytes: Uint8Array<ArrayBuffer>): Promise<BookDetails>;
  /** Shows the book in `dom`, at `book.at`, once it's read the file. */
  open(dom: HTMLElement, book: OpenBook): Promise<Reading>;
}

export interface BookDetails {
  title?: string;
  /** In the order the book kind writes them: author, year, pages, publisher, isbn. */
  properties: [key: string, value: string][];
  /** Its cover, to keep with the note. */
  cover?: Blob;
  description?: string;
}

/** A place in a book: where, as its reader writes it; how far through, 0 to 1; and what it's called ("Page 12", a chapter's title). */
export interface BookPlace {
  at: string;
  progress: number;
  label: string;
}

/** Pages to turn, or one long page to scroll. */
export type BookFlow = "paginated" | "scrolled";

export interface OpenBook {
  data: Blob;
  /** Its note's title, for screen readers. */
  title: string;
  /** Where to open it, a place it gave; its start if none. */
  at?: string;
  flow: BookFlow;
  /** Its pages in the theme's colors rather than as printed, where the reader draws them (a PDF's), its pictures left as they are. */
  themeColors: boolean;
  /**
   * Called as the place shown changes: `read` when it got there by reading on (a page turned, the
   * view scrolled), not by going to a place (the contents, a search, a quote's link).
   */
  moved(place: BookPlace, read: boolean): void;
  /** Called as text is chosen in it, or no longer is. */
  selected(chosen: boolean): void;
  /** Keys pressed in a document of its own (an EPUB's frame), for lines: to turn pages with, or its shortcuts (⌘Z); whether lines took the key. */
  keydown(event: KeyboardEvent): boolean;
  /** Something else done in a document of its own (the pointer moved, the wheel turned), which counts as using lines (the app lock's). */
  active(): void;
}

/** A book open in a reader. */
export interface Reading {
  /** Its table of contents, in order, each entry with its depth (0 at the top). */
  contents: { label: string; at: string; depth: number }[];
  /** Its pages turn from right to left (an Arabic or Hebrew book): ← goes on. */
  rtl?: boolean;
  /** Goes to a place it gave, marking `mark` there (a search's match), if given. */
  go(at: string, mark?: string): void;
  /** The next page, or screen, or the one before. */
  turn(forward: boolean): void;
  setFlow(flow: BookFlow): void;
  /** Draws its pages in the theme's colors, or as printed; only a reader that draws pages has it. */
  setThemeColors?(on: boolean): void;
  /** The text chosen in it and where it starts, or null. */
  selection(): (BookPlace & { text: string }) | null;
  /** Where `query` is in it, each with the words around it; at most `limit`. */
  search(query: string, limit: number, signal: AbortSignal): Promise<(BookPlace & { excerpt: string })[]>;
  /** Takes the keyboard, so the keys that scroll it do. */
  focus(): void;
  /** Its place changed size, or the theme or text size changed. */
  layout(): void;
  destroy(): void;
}

export interface BlockAction {
  label: string;
  icon: IconName;
  /** `pos` is in the code block. */
  run(view: EditorView, pos: number): void;
}

/** How a renderer makes one of its blocks from an attached file (`Renderer.fromFiles`). */
export interface BlockFromFile {
  /** The files' extensions, in lowercase: ["csv", "tsv"]. */
  extensions: string[];
  /** What the file card's button says: "Convert to Spreadsheet". */
  label: string;
  icon: IconName;
  /** The block's code, and its name (from the file's, `name` being what the note calls it, with its extension), if it takes one. */
  read(file: { name: string; data: Uint8Array }): FileBlock | Promise<FileBlock>;
}

export type FileBlock = { code: string; name: string | null };

export type TypesetProgress = { phase: "download" | "compile"; percent?: number };

/**
 * A failure's first error, the whole log, and the note's line the error is on when the typesetter
 * says; `starting` when the typesetter itself couldn't start (its files didn't download).
 */
export type TypesetResult = { ok: true; pdf: Uint8Array } | { ok: false; error: string; log: string; line: number | null; starting?: boolean };

export interface Typesetter {
  id: string;
  name: string;
  /** The languages it typesets, by id. */
  languages: string[];
  /** What the first download weighs, said while it happens: "about 125 MB". */
  download?: string;
  /** Whether it can run in this build. */
  available(): Promise<boolean>;
  /** Makes a note's PDF from its text, saying how it's going. */
  typeset(body: string, progress: (progress: TypesetProgress) => void): Promise<TypesetResult>;
}

/** A cell as a formula engine works it out. */
export interface CellValue {
  /** As it shows: "1,650.50", "TRUE", "#DIV/0!". */
  text: string;
  kind: "empty" | "number" | "text" | "boolean" | "error";
}

/** A sheet kept by a formula engine, worked out again as its cells change. */
export interface FormulaSheet {
  /** Its cells as written ("12", "=SUM(B2:B4)"), by row; only what changed since last time is worked out again. */
  update(cells: string[][]): void;
  /** What a cell shows, by row and column from 0, including ones a formula spills into. */
  value(row: number, column: number): CellValue;
  free(): void;
}

/** Cells by row, as written: a sheet's, or a table's. */
export type Cells = string[][];

/** What can go at a place in a formula being written. Places count UTF-16 units, as strings do. */
export interface FormulaCompletion {
  /** A function's name is being typed: what's typed of it so far, starting at `from`. */
  name?: { typed: string; from: number };
  /** Inside a function's parentheses: which function, and which of its arguments (from 0). */
  argument?: { name: string; index: number };
  /** Whether a cell or a range of them can go here (after `=`, `(`, a comma, an operator). */
  reference: boolean;
}

/** A function an engine knows, for suggesting it. */
export interface FormulaFunction {
  name: string;
  /** What it does, in a sentence. */
  about: string;
  args: { name: string; about: string; optional: boolean; /** "…": as many more as wanted. */ more: boolean }[];
}

/** Cells from one corner to the other, by row and column from 0. */
export interface CellArea {
  top: number;
  left: number;
  bottom: number;
  right: number;
}

/** A reference in a formula: where it's written (from–to), and the cells it points at. */
export interface FormulaReference extends CellArea {
  from: number;
  to: number;
}

/**
 * Another sheet a formula reaches into by name (`Budget!B4`), as found from the sheet it's in: the
 * same `id` however it's named, its cells, and how the names in its own formulas are found.
 */
export interface LinkedSheet {
  id: string;
  cells: Cells;
  find: FindSheet;
}

/** The sheet a name in a formula stands for, from where it's written; null if there's none. */
export type FindSheet = (name: string) => LinkedSheet | null;

export interface FormulaEngine {
  id: string;
  name: string;
  /** Gets ready, loading what it needs the first time. Everything else waits for it. */
  load(): Promise<void>;
  /** A sheet to work cells out in; `find` finds the other sheets its formulas name. */
  sheet(find?: FindSheet): FormulaSheet;
  /** `cells` with `count` rows or columns put in at `at` (taken out, if negative), formulas still pointing at the same cells. */
  shift(cells: Cells, axis: "row" | "column", at: number, count: number): Cells;
  /** `cells` with those in `area` moved `rows` down and `columns` across, as cutting and pasting them does: formulas pointing at them follow. */
  moveCells(cells: Cells, area: CellArea, rows: number, columns: number): Cells;
  /** A formula as it reads copied `rows` down and `columns` across: its relative references move with it. */
  move(formula: string, rows: number, columns: number): string;
  /** A formula with the other sheets it names (`Budget!B4`) called what `rename` returns for each name; those it returns nothing for stay as written. */
  renameSheets(formula: string, rename: (name: string) => string | undefined): string;
  /** What can go at `cursor` in a formula being written. */
  complete(formula: string, cursor: number): FormulaCompletion;
  /** The references in a formula to cells of its own sheet. */
  references(formula: string): FormulaReference[];
  /** Every function it knows, by name. */
  functions(): FormulaFunction[];
  /** The sheets of an Excel workbook, each cell as written (its formula, or its value as it shows). */
  readWorkbook?(data: Uint8Array): { name: string; cells: Cells }[];
  /** A sheet as an Excel workbook, with its formulas and their values, and the sheets they name (`find`) as more sheets. */
  writeWorkbook?(name: string, cells: Cells, find?: FindSheet): Uint8Array<ArrayBuffer>;
}

/** New syntax for Markdown notes (Linedown): a block type, or a mark within text. */
export interface MarkdownAddition {
  /** How the parser reads it: a @lezer/markdown extension. */
  syntax?: MarkdownConfig;
  /** How the editor draws it, and any keys it takes (CodeMirror extensions). */
  editor?: Extension;
  /** "/" commands that insert it. */
  commands?: SlashCommand[];
  /** How it prints: for each node its syntax adds, by name, what it prints as. */
  print?: Record<string, MarkdownPrinter>;
  /** Links on a line of their own drawn as something to watch or use: an asciinema recording as its player. */
  embeds?: Embed[];
}

/**
 * A link on a line of its own, drawn as something to watch or use in place of the link: a
 * recording's player, say. It's drawn where images and files are (attachments.ts), and is
 * selected, moved and deleted as they are.
 */
export interface Embed {
  id: string;
  /** Whether it draws this link. */
  draws(link: EmbedLink): boolean;
  /** Draws a link it draws into `dom`, calling `changed` whenever its size may have changed. */
  draw(dom: HTMLElement, link: EmbedLink, changed: () => void): Shown;
  /** What a link pasted on an empty line is written as, if it's one to draw: an address as its embed code. */
  paste?(href: string): string | null;
}

/** A link as Markdown writes it: `[text](href)`, an image `![label](image)`, or an image that links somewhere. */
export interface EmbedLink {
  /** Where it links; null for an image that doesn't. */
  href: string | null;
  /** The image it shows, if it's one. */
  image: string | null;
  /** Its text, or the image's description. */
  label: string;
}

/** Prints a node of the note; null prints nothing. */
export type MarkdownPrinter = (node: SyntaxNode, doc: MarkdownPrint) => Node | null;

/** What a printer can use to print a node's text and what's inside it, the way the rest prints. */
export interface MarkdownPrint {
  /** The note's text between two places. */
  slice(from: number, to: number): string;
  /** The text and marks inside `node`, printed into `into`. */
  inline(node: SyntaxNode, into: Node): void;
  /** The blocks inside `node`, printed into `into`. */
  blocks(node: SyntaxNode, into: HTMLElement): void;
  /** Math, code, pictures and icons, which take a moment to draw. */
  parts: Parts;
}
