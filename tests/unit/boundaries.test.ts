import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, normalize } from "node:path";

/*
 * A plugin's code lives in its plugin, and the core reaches it only through the registry
 * (src/lib/plugins/, docs/plugins.md). These read every import in src/ and check that, and keep
 * count of the feature code still in the core until it's moved to its plugin (#496).
 */

const root = join(import.meta.dir, "../..");

/** Every source file in src/, from the repository's root. */
const sources = readdirSync(join(root, "src"), { recursive: true, encoding: "utf8" })
  .filter((path) => /\.(ts|js|svelte)$/.test(path))
  .map((path) => join("src", path));

/** What a file imports, statically or with `import()`, written as it's written there. */
const importsOf = (text: string) => [
  ...text.matchAll(/(?:^|[^.\w$])(?:import|export)\s+(?:type\s+)?(?:[\w$*{}\s,]+?\s+from\s+)?["']([^"']+)["']/gm),
  ...text.matchAll(/\bimport\(\s*["']([^"']+)["']\s*\)/g),
].map((match) => match[1]);

/** Each file's imports of other files in src/, from the repository's root, without their extensions. */
const edges = sources.flatMap((file) =>
  importsOf(readFileSync(join(root, file), "utf8"))
    .filter((spec) => spec.startsWith("."))
    .map((spec) => ({ from: file, to: normalize(join(dirname(file), spec.replace(/\?.*$/, ""))) })),
);

/** The plugin a file is in, by its folder in src/plugins/; none for the list of them and the core. */
const pluginOf = (path: string) => /^src\/plugins\/([^/]+)\//.exec(path)?.[1] ?? null;

/** Each plugin folder's ids, and the ids its plugins require, read from what it says (`requires: [...]`). */
const requires = new Map<string, Set<string>>();
for (const folder of readdirSync(join(root, "src/plugins"), { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
  const text = readFileSync(join(root, "src/plugins", folder.name, "index.ts"), "utf8");
  const ids = [...text.matchAll(/requires:\s*\[([^\]]*)\]/g)].flatMap((match) => [...match[1].matchAll(/["']([^"']+)["']/g)].map((id) => id[1]));
  requires.set(folder.name, new Set(ids.filter((id) => id !== folder.name)));
}

/** The plugins one needs, and those they need in turn. */
const needs = (id: string, seen = new Set<string>()): Set<string> => {
  for (const next of requires.get(id) ?? []) if (!seen.has(next)) needs(next, seen.add(next));
  return seen;
};

/**
 * A plugin's code used by one that doesn't require it, and why. Pele draws the same blocks as
 * Mermaid, with what Mermaid adds besides (docs/plugins.md); Styles draws its themes in the
 * Themes plugin's palettes.
 */
const SHARED = new Set(["pele -> mermaid", "styles -> themes"]);

/**
 * Feature code that's still in the core, until it's moved to its plugin (#496): what it's of, by
 * where it is.
 */
const FEATURES: [RegExp, string][] = [
  [/^src\/lib\/feeds\//, "feeds"],
  [/^src\/lib\/components\/(FeedFilters|FeedRows|PostRow|PostView|Discussion|StreamPrompt|SubscribePrompt|settings\/FeedSettings)\.svelte$/, "feeds"],
  [/^src\/lib\/library\//, "library"],
  [/^src\/lib\/components\/(AddToLibrary|LibraryCover|settings\/(LibrarySection|BookmarkImport|ListAccount|RatingSettings|ScaleEditor))\.svelte$/, "library"],
  [/^src\/lib\/player\//, "player"],
  [/^src\/lib\/components\/(MiniPlayer|EpisodePlay)\.svelte$/, "player"],
  [/^src\/lib\/books\//, "books"],
  [/^src\/lib\/components\/BookReader\.svelte$/, "books"],
];
const featureOf = (path: string) => FEATURES.find(([where]) => where.test(path))?.[1] ?? null;

/**
 * Where the rest of the core (and one feature, another) still uses feature code, by file. Each goes
 * as that code moves to its plugin and the core reaches it through the registry instead: take a
 * file off when it no longer does. Nothing is added here; the browser-test harness (src/test/) and
 * plugins are left out, plugins being checked once the code is theirs.
 */
const STILL_IN_THE_CORE: Record<string, string[]> = {
  "src/App.svelte": ["books", "feeds", "player"],
  "src/lib/books/adding.ts": ["library"],
  "src/lib/books/reading.svelte.ts": ["feeds"],
  "src/lib/components/AddButton.svelte": ["feeds", "player"],
  "src/lib/components/AddToLibrary.svelte": ["books"],
  "src/lib/components/FeedRows.svelte": ["library"],
  "src/lib/components/MiniPlayer.svelte": ["feeds", "library"],
  "src/lib/components/NoteList.svelte": ["feeds", "library", "player"],
  "src/lib/components/NoteRow.svelte": ["library", "player"],
  "src/lib/components/PostRow.svelte": ["library", "player"],
  "src/lib/components/PostView.svelte": ["library"],
  "src/lib/components/settings/LibrarySection.svelte": ["feeds"],
  "src/lib/components/settings/Settings.svelte": ["library"],
  "src/lib/components/Sidebar.svelte": ["feeds", "library", "player"],
  "src/lib/editor/Editor.svelte": ["library"],
  "src/lib/editor/links.ts": ["books"],
  "src/lib/editor/livePreview.ts": ["library"],
  "src/lib/editor/ratings.ts": ["library"],
  "src/lib/editor/richPaste.ts": ["feeds"],
  "src/lib/editor/typeTables.ts": ["library"],
  "src/lib/feeds/feeds.svelte.ts": ["library"],
  "src/lib/feeds/item.ts": ["library"],
  "src/lib/feeds/storage.ts": ["player"],
  "src/lib/imports/imports.svelte.ts": ["library"],
  "src/lib/imports/notes.ts": ["library"],
  "src/lib/library/icon.ts": ["feeds"],
  "src/lib/library/note.ts": ["feeds"],
  "src/lib/library/rows.ts": ["books"],
  "src/lib/lock/erase.ts": ["feeds"],
  "src/lib/lock/lock.svelte.ts": ["books", "feeds", "library", "player"],
  "src/lib/notes/noteDrops.ts": ["feeds"],
  "src/lib/notes/store.svelte.ts": ["library"],
  "src/lib/notes/types.ts": ["feeds"],
  "src/lib/player/episodes.ts": ["feeds", "library"],
  "src/lib/player/player.svelte.ts": ["feeds"],
  "src/lib/player/times.ts": ["library"],
  "src/lib/plugins/types.ts": ["feeds", "player"],
  "src/lib/sync/engine.svelte.ts": ["feeds", "library"],
  "src/lib/windows/channel.ts": ["library", "player"],
  "src/lib/windows/settings.svelte.ts": ["library"],
  "src/main.ts": ["books", "feeds", "library", "player"],
};

describe("the core and its plugins", () => {
  test("only a plugin, the list of them (src/plugins/index.ts) and the test harness import a plugin's code, and a plugin only the code of those it requires", () => {
    const wrong = edges
      .filter(({ from, to }) => {
        const plugin = pluginOf(to);
        const own = pluginOf(from);
        if (!plugin || own === plugin || from === "src/plugins/index.ts" || from.startsWith("src/test/")) return false;
        return !own || !(needs(own).has(plugin) || SHARED.has(`${own} -> ${plugin}`));
      })
      .map(({ from, to }) => `${from} -> ${to}`);
    expect(wrong).toEqual([]);
  });

  test("the core uses no more feature code than it did, and what's moved to its plugin is taken off the list", () => {
    const using: Record<string, Set<string>> = {};
    for (const { from, to } of edges) {
      const feature = featureOf(to);
      if (!feature || featureOf(from) === feature || pluginOf(from) || from.startsWith("src/test/")) continue;
      (using[from] ??= new Set()).add(feature);
    }
    const found = Object.fromEntries(Object.entries(using).map(([file, features]) => [file, [...features].sort()]));
    expect(found).toEqual(STILL_IN_THE_CORE);
  });

  test("these find the imports there are: static, dynamic, of types, in Svelte, and between plugins", () => {
    const has = (from: string, to: string) => edges.some((edge) => edge.from === from && edge.to === to);
    expect(has("src/plugins/tex/typeset.ts", "src/plugins/latex/text")).toBe(true);
    expect(has("src/plugins/anilist/index.ts", "src/lib/library/lists.svelte")).toBe(true);
    expect(has("src/lib/windows/channel.ts", "src/lib/player/player.svelte")).toBe(true);
    expect(has("src/lib/components/Sidebar.svelte", "src/lib/components/MiniPlayer.svelte")).toBe(true);
    expect([...needs("hacker-news")].sort()).toEqual(["feeds", "library", "web-pages"]);
  });
});
