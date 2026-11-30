# Changelog

What changed in each release of Lines. Written by `bun scripts/release.mjs prepare` from the commits since the release before (docs/releasing.md).

## [0.9.0](https://github.com/olekslitus/lines/compare/v0.8.0...v0.9.0) (2026-11-30)

### Features

- **plugins:** let a plugin say what it keeps on this device, for the app lock ([#504](https://github.com/olekslitus/lines/pull/504))
- **editor:** keep links, lists and emphasis when pasting from Slack, web pages and documents ([#491](https://github.com/olekslitus/lines/pull/491))
- **editor:** formatting and lists in a bar on top of the keyboard on phones ([#478](https://github.com/olekslitus/lines/pull/478))
- **editor:** move a heading with its whole section ([#474](https://github.com/olekslitus/lines/pull/474))
- **editor:** fold a note's sections by their headings ([#473](https://github.com/olekslitus/lines/pull/473))
- **editor:** number a numbered list again when its items move, with a setting to keep their numbers ([#472](https://github.com/olekslitus/lines/pull/472))
- **editor:** number lists inside numbered lists 1. a. i. as an outline, with a setting ([#462](https://github.com/olekslitus/lines/pull/462))
- **editor:** turn a bullet item numbered by typing 1. at its start, and back with - ([#461](https://github.com/olekslitus/lines/pull/461))
- **themes:** Geist and Geist Mono, to choose in Settings → Typography ([#460](https://github.com/olekslitus/lines/pull/460))

### Fixes

- **feeds:** keep a feed subscribed to while Lines reads what's kept at start ([#499](https://github.com/olekslitus/lines/pull/499))
- **themes:** switch and slider knobs take the theme's colors; one that's on reads in every theme ([#429](https://github.com/olekslitus/lines/pull/429))
- **editor:** Hidden Markdown hides fences, math's $, line marks and mentions' source on any line ([#489](https://github.com/olekslitus/lines/pull/489))
- **editor:** ⌥↑ or ⌥↓ on a heading just moved moves its section on a busy device, not its line alone ([#486](https://github.com/olekslitus/lines/pull/486))
- **editor:** a long numbered list is numbered again to its last item, past what's been read of it ([#483](https://github.com/olekslitus/lines/pull/483))
- **editor:** Hidden Markdown hides a link's brackets and address, edited with ⌘K or the bar under it ([#488](https://github.com/olekslitus/lines/pull/488))
- **editor:** a note's closing tags aren't part of its last section, so folding leaves them showing ([#487](https://github.com/olekslitus/lines/pull/487))
- **editor:** Enter puts a new list item right under the one before it, never a blank line away ([#485](https://github.com/olekslitus/lines/pull/485))
- **editor:** an empty item in a list with blank lines goes with its blank line, leaving no gap ([#479](https://github.com/olekslitus/lines/pull/479))
- **sidebar:** a row dragged goes where it's let go, not where the last move heard was ([#477](https://github.com/olekslitus/lines/pull/477))
- **editor:** selecting text on iPhone and iPad shows the system's handles, highlight and loupe ([#475](https://github.com/olekslitus/lines/pull/475))
- **editor:** Enter and Backspace read a list item typed just before them, even on a busy device ([#465](https://github.com/olekslitus/lines/pull/465))
- **native:** draw every app icon sharp on iOS 26, in its own colors, light, dark, tinted and clear ([#463](https://github.com/olekslitus/lines/pull/463))
- **spreadsheets:** a csv block's width after a bar is the most its grid is shown at ([#424](https://github.com/olekslitus/lines/pull/424))
- **editor:** Enter right after a #tag or @mention takes what its menu offers, before it's caught up ([#458](https://github.com/olekslitus/lines/pull/458))
- **spreadsheets:** deleting a range's first or last row or column narrows it, not #REF! ([#443](https://github.com/olekslitus/lines/pull/443))
- **notes:** exports past 65,535 files or 4 GB open, written with ZIP64 ([#423](https://github.com/olekslitus/lines/pull/423))
- **native:** let the sync folder commands into the folder chosen for sync only ([#428](https://github.com/olekslitus/lines/pull/428))
- **editor:** a tag at a line's end wraps whole, never its # on one line and its name on the next ([#427](https://github.com/olekslitus/lines/pull/427))
- **native:** draw the iPhone's and Mac's app icon sharp, with the knot's loop open ([#439](https://github.com/olekslitus/lines/pull/439))
- **notes:** importing an export's .zip brings its notes back with their pictures and files ([#437](https://github.com/olekslitus/lines/pull/437))
- **sync:** a note deleted here isn't deleted there over another device's edit made meanwhile ([#436](https://github.com/olekslitus/lines/pull/436))
- **spreadsheets:** keep the empty rows at the end of a one-column csv block ([#418](https://github.com/olekslitus/lines/pull/418))
- **editor:** on a phone, a Key: Value line's copy button at the end of a full line is never cut off ([#432](https://github.com/olekslitus/lines/pull/432))
- **editor:** Enter right after a slash command runs it, even before its menu has caught up ([#419](https://github.com/olekslitus/lines/pull/419))
- **feeds:** a post's picture in an enclosure shows in the reader, as NASA's Image of the Day's ([#430](https://github.com/olekslitus/lines/pull/430))
- **editor:** a sentence with a colon in it stays prose, without a Key: Value line's copy button ([#422](https://github.com/olekslitus/lines/pull/422))
- **editor:** a block made by a slash command after text leaves the text no space at its end ([#416](https://github.com/olekslitus/lines/pull/416))
- **sync:** keep locked notes' key when someone puts a bad copy of it among the synced notes ([#421](https://github.com/olekslitus/lines/pull/421))
- **plugins:** a book's description from Open Library reads as text, without its Markdown's asterisks ([#426](https://github.com/olekslitus/lines/pull/426))
- **sync:** a tab no longer syncs its older copy of a note another tab changed ([#435](https://github.com/olekslitus/lines/pull/435))
- **notes:** imported files the system dates before 1970 are dated when they're imported ([#415](https://github.com/olekslitus/lines/pull/415))
- **spreadsheets:** cells copied in one window paste into another with their formulas ([#433](https://github.com/olekslitus/lines/pull/433))
- **sync:** keep the bucket's secret key and the encryption key in the system's keychain ([#434](https://github.com/olekslitus/lines/pull/434))
- **a11y:** Lock Now from an open locked note's lock button puts focus in its password field ([#425](https://github.com/olekslitus/lines/pull/425))
- **settings:** two windows changing different settings at the same moment keep both ([#420](https://github.com/olekslitus/lines/pull/420))
- tags' and types' icons and colors chosen in one window show in the others at once ([#417](https://github.com/olekslitus/lines/pull/417))
- **native:** the Mac's Dock shows Lines' own icon dark in dark mode, as it does the others ([#412](https://github.com/olekslitus/lines/pull/412))

### Performance

- **editor:** color a code block as soon as its language loads, not half a second later in WebKit ([#466](https://github.com/olekslitus/lines/pull/466))

## [0.8.0](https://github.com/olekslitus/lines/compare/v0.7.0...v0.8.0) (2026-11-21)

### Breaking changes

- **native:** Windows' publisher is olekslitus, and the old identifier's move is gone ([#373](https://github.com/olekslitus/lines/pull/373))

### Features

- **native:** the Mac app's icon goes dark, tinted or clear with macOS, in Liquid Glass ([#409](https://github.com/olekslitus/lines/pull/409))
- choose Lines' app icon from twenty-one in Settings → Theme, wherever the system lets it change ([#405](https://github.com/olekslitus/lines/pull/405))
- Lines' new icon, three lines: a knot, a bullet and a full stop, plum on lilac ([#402](https://github.com/olekslitus/lines/pull/402))
- **themes:** Lines turns plum on lilac, like its icon, and teal stays as Teal ([#404](https://github.com/olekslitus/lines/pull/404))
- a privacy policy, on the website at /lines/privacy/ and linked from Settings → About ([#401](https://github.com/olekslitus/lines/pull/401))
- the app is called Lines, with a capital L, everywhere its name is shown ([#392](https://github.com/olekslitus/lines/pull/392))
- slides spring on from the finger, lists scroll at the first touch, and phones tuck search away ([#396](https://github.com/olekslitus/lines/pull/396))
- links open over Lines on phones, in Safari's view or a Custom Tab, or in your browser ([#394](https://github.com/olekslitus/lines/pull/394))
- swipe from the edge to go back, and pull down to search, find or refresh ([#389](https://github.com/olekslitus/lines/pull/389))
- **list:** a round + at the bottom of the note list on phones, to add where you are ([#387](https://github.com/olekslitus/lines/pull/387))
- **release:** a signed Android APK with each release, offered on the website ([#385](https://github.com/olekslitus/lines/pull/385))

### Fixes

- **release:** leave a change reverted before its release out of the notes, with its revert ([#408](https://github.com/olekslitus/lines/pull/408))
- press and hold opens menus at 0.4 s, sinking as it's held, with a tap felt as it opens ([#395](https://github.com/olekslitus/lines/pull/395))
- **list:** the phone's + is dimmed under the sidebar's overlay, and a tap there closes the sidebar ([#391](https://github.com/olekslitus/lines/pull/391))
- **import:** an Obsidian vault imports the same however its folder is listed ([#390](https://github.com/olekslitus/lines/pull/390))
- **native:** phones don't zoom, lists bounce, text is iOS's size, the status bar is in lines' colors ([#388](https://github.com/olekslitus/lines/pull/388))
- **player:** saying again that nothing's playing isn't cut short by the first time's timer ([#383](https://github.com/olekslitus/lines/pull/383))

## [0.7.0](https://github.com/olekslitus/lines/compare/v0.6.0...v0.7.0) (2026-11-17)

### Features

- **native:** lines is com.olekslitus.lines, and brings its notes along from its old identifier ([#369](https://github.com/olekslitus/lines/pull/369))

### Fixes

- **native:** the iPhone and iPad app has lines' icon, not Tauri's ([#366](https://github.com/olekslitus/lines/pull/366))

## [0.6.0](https://github.com/olekslitus/lines/compare/v0.5.0...v0.6.0) (2026-11-16)

### Features

- **native:** build and run lines on Android phones and tablets ([#365](https://github.com/olekslitus/lines/pull/365))
- **native:** build and run lines on iPhone and iPad ([#363](https://github.com/olekslitus/lines/pull/363))
- **library:** import a YouTube playlist, or Watch Later from Google Takeout ([#361](https://github.com/olekslitus/lines/pull/361))
- **import:** bring notes over from Evernote's .enex export ([#360](https://github.com/olekslitus/lines/pull/360))

## [0.5.0](https://github.com/olekslitus/lines/compare/v0.4.2...v0.5.0) (2026-11-16)

### Features

- **library:** keep ratings and progress in step with AniList and MyAnimeList ([#359](https://github.com/olekslitus/lines/pull/359))
- **feeds:** filters that keep or hide posts by their words ([#345](https://github.com/olekslitus/lines/pull/345))
- **library:** anime, looked up on AniList and MyAnimeList ([#351](https://github.com/olekslitus/lines/pull/351))
- **feeds:** streams, to group feeds by topic or priority ([#344](https://github.com/olekslitus/lines/pull/344))
- **feeds:** dismiss posts, to read feeds as an inbox kept at zero ([#342](https://github.com/olekslitus/lines/pull/342))
- **library:** comics, told from books, and found on AniList ([#355](https://github.com/olekslitus/lines/pull/355))
- **import:** bring notes over from Notion's export, each database a type with a table of its rows ([#357](https://github.com/olekslitus/lines/pull/357))
- **import:** bring notes over from a Logseq graph, outlines as lists and prose as paragraphs ([#354](https://github.com/olekslitus/lines/pull/354))
- **import:** bring notes over from Bear, from its backup or its Markdown export ([#350](https://github.com/olekslitus/lines/pull/350))
- **import:** bring notes over from an Obsidian vault, with their folders, links, pictures and files ([#349](https://github.com/olekslitus/lines/pull/349))
- **library:** subscribe to YouTube channels, and watch their videos in lines ([#352](https://github.com/olekslitus/lines/pull/352))
- **library:** rate what's in the Library, on scales of your own ([#348](https://github.com/olekslitus/lines/pull/348))
- **feeds:** read JSON Feed, and subscribe to one a site's page names ([#353](https://github.com/olekslitus/lines/pull/353))
- **editor:** show a note's properties on the left, right or bottom (Settings → Layout) ([#341](https://github.com/olekslitus/lines/pull/341))
- **feeds:** an RSS or Atom feed shows its site's icon, as a podcast shows its artwork ([#338](https://github.com/olekslitus/lines/pull/338))
- **player:** take notes while listening, with times that play the episode from there ([#327](https://github.com/olekslitus/lines/pull/327))
- **library:** keep a book's PDF or EPUB with its note, read it there, and keep quotes from it ([#329](https://github.com/olekslitus/lines/pull/329))
- **library:** move from Readwise: highlights and what was saved in Reader, as library notes ([#323](https://github.com/olekslitus/lines/pull/323))
- **plugins:** play Spotify and SoundCloud links in notes, and look SoundCloud up for the Library ([#324](https://github.com/olekslitus/lines/pull/324))
- **feeds:** read a Hacker News story's discussion under its post, threaded ([#326](https://github.com/olekslitus/lines/pull/326))
- **library:** import bookmarks from any browser as resources in the Library ([#325](https://github.com/olekslitus/lines/pull/325))
- **feeds:** RSS, Atom and podcast feeds each a row of the Library, or together as you choose ([#322](https://github.com/olekslitus/lines/pull/322))
- **feeds:** a blog's or podcast's site becomes a subscription to its feed ([#320](https://github.com/olekslitus/lines/pull/320))
- **player:** play podcast episodes in lines, each from where you stopped it ([#317](https://github.com/olekslitus/lines/pull/317))
- **feeds:** subscribe to blogs and podcasts, and read their posts in the Library ([#315](https://github.com/olekslitus/lines/pull/315))
- **library:** add to the Library by searching the catalogs, or from a link in any note ([#314](https://github.com/olekslitus/lines/pull/314))
- **library:** books, movies and music as notes, filled in from a link and kept in a Library ([#312](https://github.com/olekslitus/lines/pull/312))
- **settings:** a font of its own for headings, bold, italics, code and other formatting ([#316](https://github.com/olekslitus/lines/pull/316))
- **settings:** choose any font installed on your device, and font size in a group of its own ([#313](https://github.com/olekslitus/lines/pull/313))
- **settings:** symbols are font ligatures, under Typography ([#311](https://github.com/olekslitus/lines/pull/311))
- **themes:** palettes of your own, and choosing which color each part of lines is drawn in ([#309](https://github.com/olekslitus/lines/pull/309))
- **themes:** a color for each heading level, bold, italics, links and other formatting ([#308](https://github.com/olekslitus/lines/pull/308))
- **themes:** themes are a palette of colors and what each is used for ([#307](https://github.com/olekslitus/lines/pull/307))
- **settings:** a color picker of lines' own, showing the theme's colors ([#305](https://github.com/olekslitus/lines/pull/305))

### Fixes

- **library:** nothing the web gives leads the apps onto this computer or its network ([#356](https://github.com/olekslitus/lines/pull/356))
- **library:** a page added on purpose is kept as a resource to read, whatever it is ([#343](https://github.com/olekslitus/lines/pull/343))
- **library:** one note of each thing, however it's added, and covers that always show ([#339](https://github.com/olekslitus/lines/pull/339))
- **editor:** opening a note, its text isn't pushed down by its pictures or sideways by a scroll bar ([#340](https://github.com/olekslitus/lines/pull/340))
- **editor:** Hidden Markdown hides a note's properties' --- lines and colons too ([#336](https://github.com/olekslitus/lines/pull/336))
- **feeds:** a discussion's comments can be selected and copied ([#337](https://github.com/olekslitus/lines/pull/337))
- **editor:** a time like 4:47:43 isn't colored as an emoji shortcode ([#335](https://github.com/olekslitus/lines/pull/335))
- **calendar:** dragging one of a note's two times under one key moves that one, not the other ([#331](https://github.com/olekslitus/lines/pull/331))
- **sync:** a large attachment syncs through a bucket in the apps without running out of memory ([#333](https://github.com/olekslitus/lines/pull/333))
- **tests:** the browser tests and QA pictures make no sound ([#334](https://github.com/olekslitus/lines/pull/334))
- **settings:** search results for your own themes' settings lead to Make a Copy, not nowhere ([#332](https://github.com/olekslitus/lines/pull/332))
- **sync:** a code note's conflicted copy is marked in a comment, never on a line of its code ([#330](https://github.com/olekslitus/lines/pull/330))
- **feeds:** a post that says only "Comments" has no excerpt in the list ([#328](https://github.com/olekslitus/lines/pull/328))
- **feeds:** a post links to its source and comments, and says what a bare link's page says ([#321](https://github.com/olekslitus/lines/pull/321))
- **settings:** the font pickers open and scroll without stalling ([#319](https://github.com/olekslitus/lines/pull/319))
- **editor:** tags, mentions and short links sit alike in every font ([#318](https://github.com/olekslitus/lines/pull/318))

## [0.4.2](https://github.com/olekslitus/lines/compare/v0.4.1...v0.4.2) (2026-11-12)

### Fixes

- **themes:** borders with Increased contrast reach 3:1 in every theme, as the docs promise ([#301](https://github.com/olekslitus/lines/pull/301))
- **calendar:** screen readers hear "repeats" on a repeating event for the whole day too ([#296](https://github.com/olekslitus/lines/pull/296))
- **themes:** aero's colored buttons keep their text readable, with no shine under it ([#290](https://github.com/olekslitus/lines/pull/290))
- **calendar:** on the days the clocks change, the week's hours and event times aren't an hour off ([#287](https://github.com/olekslitus/lines/pull/287))
- **themes:** constructivist's focus ring on the chosen row follows its slant, not cut off by it ([#300](https://github.com/olekslitus/lines/pull/300))
- **settings:** search lists only settings, not messages shown once something's done ([#299](https://github.com/olekslitus/lines/pull/299))
- **editor:** marking and unmarking a line keeps the line break at its end ([#279](https://github.com/olekslitus/lines/pull/279))
- **themes:** void's field and switch lines darken with increased contrast ([#294](https://github.com/olekslitus/lines/pull/294))
- **themes:** orange, yellow and grey tags read on the sidebars of classic and other themes ([#291](https://github.com/olekslitus/lines/pull/291))
- **settings:** presets' undo goes back to your look after trying several in a row ([#286](https://github.com/olekslitus/lines/pull/286))
- **themes:** text on the accent stays readable when increased contrast darkens the accent ([#282](https://github.com/olekslitus/lines/pull/282))
- **themes:** increased contrast darkens puddle's and lightbulb's grey text and accent ([#278](https://github.com/olekslitus/lines/pull/278))
- **notes:** a tag in a double-backtick span, indented code or an HTML comment isn't listed ([#295](https://github.com/olekslitus/lines/pull/295))
- **calendar:** after renaming an event by keyboard, focus is back on the event rather than lost ([#293](https://github.com/olekslitus/lines/pull/293))
- **calendar:** renaming an event to a name with $& or $$ in it keeps the name as typed ([#292](https://github.com/olekslitus/lines/pull/292))
- **calendar:** an event stretched or moved to end at midnight keeps that end, rather than losing it ([#289](https://github.com/olekslitus/lines/pull/289))
- **calendar:** ⌘Z after moving an event doesn't undo what was done to the note since ([#285](https://github.com/olekslitus/lines/pull/285))
- **calendar:** the week and day show a note at two times on one day, instead of nothing at all ([#283](https://github.com/olekslitus/lines/pull/283))
- **editor:** a line dragged below a list stays apart from it, and leaves no blank line at the top ([#288](https://github.com/olekslitus/lines/pull/288))
- **editor:** ===x=== stays text instead of highlighting part of it ([#277](https://github.com/olekslitus/lines/pull/277))

### Performance

- **calendar:** counting the notes on a day with thousands of them doesn't slow to a crawl ([#298](https://github.com/olekslitus/lines/pull/298))

## [0.4.1](https://github.com/olekslitus/lines/compare/v0.4.0...v0.4.1) (2026-11-12)

### Fixes

- **sync:** an edit synced in while a floating note is typed in is kept as a conflicted copy ([#281](https://github.com/olekslitus/lines/pull/281))
- **settings:** Settings and a note's info fit a phone's width, in Spanish and French too ([#280](https://github.com/olekslitus/lines/pull/280))
- **editor:** a slash command on a quoted line keeps it in the quote, with no space left at its end ([#276](https://github.com/olekslitus/lines/pull/276))
- **list:** Esc in the search field puts focus on the open note's row, not on the page ([#274](https://github.com/olekslitus/lines/pull/274))
- **editor:** ⌘↵ leaves code, table rows and headings alone, and ⌘⇧M marks a todo ([#272](https://github.com/olekslitus/lines/pull/272))
- **editor:** ⌘D isn't listed as selecting the next match, which notes with one selection can't do ([#270](https://github.com/olekslitus/lines/pull/270))
- **notes:** keep what's typed just before closing the tab, reloading or quitting the Mac app ([#273](https://github.com/olekslitus/lines/pull/273))
- **sync:** a cloud drive's own conflicted copy of a note comes in as a conflicted copy, not lost ([#271](https://github.com/olekslitus/lines/pull/271))

## [0.4.0](https://github.com/olekslitus/lines/compare/v0.3.3...v0.4.0) (2026-11-12)

### Features

- **themes:** give every theme its own highlight, mark, callout and status colors ([#269](https://github.com/olekslitus/lines/pull/269))
- theme tools, Green World, Miku and Teto, five styles, and settings to hide toolbars and icons ([#268](https://github.com/olekslitus/lines/pull/268))
- inbox, calendar, notes side by side, presets and styles, fonts, and plugin settings pages ([#264](https://github.com/olekslitus/lines/pull/264))

## [0.3.3](https://github.com/olekslitus/lines/compare/v0.3.2...v0.3.3) (2026-11-10)

### Fixes

- **sync:** with every synced note deleted elsewhere, Settings asks what to do instead of stopping ([#255](https://github.com/olekslitus/lines/pull/255))
- **sync:** read note files another app saved with a byte order mark, or not in UTF-8, as notes ([#260](https://github.com/olekslitus/lines/pull/260))
- **editor:** find shows the match it's on in a table, a link's address, a diagram or a mark ([#263](https://github.com/olekslitus/lines/pull/263))
- **sync:** keep a pin, icon, trash or lock made while the note is edited elsewhere, with no copy ([#244](https://github.com/olekslitus/lines/pull/244))
- **import:** a note's file from a sync folder comes back as that note, without lines' header as text ([#262](https://github.com/olekslitus/lines/pull/262))
- **themes:** the Dot pointer and Comet trail follow your theme's accent as it changes, and contrast ([#261](https://github.com/olekslitus/lines/pull/261))
- **latex:** a #include in a code listing or verbatim no longer tags the note ([#235](https://github.com/olekslitus/lines/pull/235))
- **notes:** a note that fails to save is tried again, and a message says so until it's saved ([#252](https://github.com/olekslitus/lines/pull/252))
- **i18n:** French says vous everywhere, as in the rest of lines, not tu in a few new messages ([#258](https://github.com/olekslitus/lines/pull/258))
- **a11y:** closing the sidebar drawer with a click beside it gives focus back to what had it ([#257](https://github.com/olekslitus/lines/pull/257))
- **notes:** tags and mentions in Hindi, Thai or Vietnamese are read whole, not cut at an accent ([#256](https://github.com/olekslitus/lines/pull/256))
- **sync:** keep an edit another device saves while this one syncs, rather than write over it ([#232](https://github.com/olekslitus/lines/pull/232))
- **editor:** tab and shift-tab on a numbered item number it and the items around it again ([#253](https://github.com/olekslitus/lines/pull/253))
- **list:** ⌘⇧F puts focus in the search field from focus mode, and from an open note on a phone ([#251](https://github.com/olekslitus/lines/pull/251))
- **sync:** a conflicted copy of a LaTeX document is titled in its \title, its preamble left intact ([#250](https://github.com/olekslitus/lines/pull/250))

## [0.3.2](https://github.com/olekslitus/lines/compare/v0.3.1...v0.3.2) (2026-11-09)

### Fixes

- **editor:** enter at the start of a list item adds an empty item above, not a heading ([#248](https://github.com/olekslitus/lines/pull/248))
- **a11y:** F6 leaves the note while the sidebar is hidden, going through only the panes showing ([#247](https://github.com/olekslitus/lines/pull/247))
- **spreadsheets:** a CSV from Excel on Windows imports with its accents and euro signs ([#246](https://github.com/olekslitus/lines/pull/246))
- **settings:** under Invert, a custom page color starts as the page was, not white under light text ([#245](https://github.com/olekslitus/lines/pull/245))
- **notes:** a code note's #include or 'use strict' first line is its title as written ([#243](https://github.com/olekslitus/lines/pull/243))
- **editor:** enter on an empty second item ends the list instead of spacing it out ([#241](https://github.com/olekslitus/lines/pull/241))
- **requests:** a Hurl note made under a tag no longer shows the tag as its first entry's title ([#242](https://github.com/olekslitus/lines/pull/242))
- **sync:** choose any cloud drive folder on Windows and Linux, and find OneDrive and iCloud there ([#238](https://github.com/olekslitus/lines/pull/238))
- **requests:** an XML or text body stops before the comments after it, the next Hurl entry's title ([#239](https://github.com/olekslitus/lines/pull/239))
- **settings:** opened on a section in a narrow window, focus is in Settings, not in the note behind ([#237](https://github.com/olekslitus/lines/pull/237))
- **requests:** a pasted curl command reads -XPUT, -H'Accept: …' and --data-urlencode as curl does ([#236](https://github.com/olekslitus/lines/pull/236))
- **editor:** a code block in a list item or a quote copies, formats and prints all its lines ([#234](https://github.com/olekslitus/lines/pull/234))
- **requests:** a curl command copied from Chrome or Firefox keeps its !, accents and control codes ([#233](https://github.com/olekslitus/lines/pull/233))
- **spreadsheets:** a cell with a ``` line no longer ends its spreadsheet block early ([#231](https://github.com/olekslitus/lines/pull/231))
- **requests:** keep 64-bit ids as written in responses, the requests that use them, and pasted curl ([#230](https://github.com/olekslitus/lines/pull/230))

## [0.3.1](https://github.com/olekslitus/lines/compare/v0.3.0...v0.3.1) (2026-11-09)

### Fixes

- **attachments:** resized images and odd or long names open, and one failed open no longer sticks ([#227](https://github.com/olekslitus/lines/pull/227))
- **native:** turning Update automatically off stops a downloaded version installing at quit ([#229](https://github.com/olekslitus/lines/pull/229))
- **notes:** save a note its format can't read, such as a Hurl note with an unclosed body ([#228](https://github.com/olekslitus/lines/pull/228))
- **latex:** a half-typed \end no longer freezes the app ([#226](https://github.com/olekslitus/lines/pull/226))
- **native:** Windows and Linux laptops with a touch screen get updates, floating notes and printing ([#225](https://github.com/olekslitus/lines/pull/225))
- **editor:** links to a whole drive open, and one that can't be opened doesn't say it's missing ([#223](https://github.com/olekslitus/lines/pull/223))
- **native:** show programs in Finder rather than run them when an attachment or link opens ([#222](https://github.com/olekslitus/lines/pull/222))
- **notes:** keep images whose link has a title, which were deleted at the next launch ([#221](https://github.com/olekslitus/lines/pull/221))
- **native:** a picture of an SF Symbol sized NaN no longer closes the Mac app ([#220](https://github.com/olekslitus/lines/pull/220))

## [0.3.0](https://github.com/olekslitus/lines/compare/v0.2.0...v0.3.0) (2026-11-09)

### Features

- **plugins:** Wallhaven, its wallpapers in notes and as themes and the backdrop ([#219](https://github.com/olekslitus/lines/pull/219))
- **editor:** links to folders on your computer, made by dropping a folder from Finder or /folder ([#218](https://github.com/olekslitus/lines/pull/218))
- **typing:** a plugin to practice typing, on any text in a note, timed, with speed and accuracy ([#216](https://github.com/olekslitus/lines/pull/216))
- **themes:** dark panes, a sidebar and note list in the theme's dark colors beside a light note ([#215](https://github.com/olekslitus/lines/pull/215))
- **editor:** copy what you select with the mouse, as a terminal does ([#214](https://github.com/olekslitus/lines/pull/214))
- **settings:** a mascot, in pixel art, that keeps you company as you write ([#213](https://github.com/olekslitus/lines/pull/213))
- **settings:** cursors of your own, a text cursor that glides, trails or sparks, and pointers ([#212](https://github.com/olekslitus/lines/pull/212))
- **editor:** typing sounds, from built-in keyboards or any Mechvibes sound pack ([#211](https://github.com/olekslitus/lines/pull/211))
- **themes:** make a theme from a picture's colors, a wallpaper or a photo ([#210](https://github.com/olekslitus/lines/pull/210))
- **themes:** styles, whole looks beyond the colors: Classic, Pixel and Neon ([#209](https://github.com/olekslitus/lines/pull/209))
- **themes:** Ink, Indigo, Plum, Moss, Amber and Mono ([#208](https://github.com/olekslitus/lines/pull/208))
- **settings:** headings in the accent or a color of your own ([#207](https://github.com/olekslitus/lines/pull/207))
- **settings:** turn spell checking in notes on or off ([#206](https://github.com/olekslitus/lines/pull/206))
- **settings:** make only the sidebar, or the sidebar and note list, see-through ([#205](https://github.com/olekslitus/lines/pull/205))
- **editor:** page breaks, which split the page over a backdrop and start a new page in the PDF ([#204](https://github.com/olekslitus/lines/pull/204))
- **editor:** show Markdown as written, all in sight, live or never, and turn dragging off ([#203](https://github.com/olekslitus/lines/pull/203))
- **code:** code notes with line numbers, a fixed-width font and highlighting, in 124 languages ([#202](https://github.com/olekslitus/lines/pull/202))
- **editor:** mark lines in the margin, by a comment in the note or from plugins, and see changes ([#201](https://github.com/olekslitus/lines/pull/201))
- **settings:** turn scroll bars off everywhere in lines ([#200](https://github.com/olekslitus/lines/pull/200))
- **paper:** grids follow the text, a row of cells for each line, or take a size of your own ([#199](https://github.com/olekslitus/lines/pull/199))
- **paper:** a backdrop behind notes, which sit on it as pages, solid or frosted ([#198](https://github.com/olekslitus/lines/pull/198))
- **paper:** write on ruled lines, dots, squares, graph or isometric paper, with a paper texture ([#197](https://github.com/olekslitus/lines/pull/197))
- **site:** a home page with downloads, the docs as pages, and the web app at app/ ([#196](https://github.com/olekslitus/lines/pull/196))
- **native:** lines updates itself, once a new version has been out a week ([#195](https://github.com/olekslitus/lines/pull/195))
- **themes:** Monochrome and Invert show any theme in greys or turned light for dark ([#193](https://github.com/olekslitus/lines/pull/193))
- **themes:** make and share your own themes, and import them from VS Code, Zed, Base16 or terminals ([#194](https://github.com/olekslitus/lines/pull/194))
- **settings:** group Appearance and Data, each over its sections, and give Layout its own ([#191](https://github.com/olekslitus/lines/pull/191))
- **editor:** play audio and video in notes, and resize videos by their corner ([#190](https://github.com/olekslitus/lines/pull/190))
- **diagrams:** timing diagrams, register bit fields and logic circuits from WaveDrom code ([#189](https://github.com/olekslitus/lines/pull/189))
- **pdf:** print a note from the share menu ([#186](https://github.com/olekslitus/lines/pull/186))
- **papers:** arXiv links read short, and /paper searches arXiv ([#185](https://github.com/olekslitus/lines/pull/185))
- **asciinema:** play terminal recordings in notes, from asciinema.org or attached .cast files ([#184](https://github.com/olekslitus/lines/pull/184))
- **spreadsheets:** turn a CSV file in a note into a spreadsheet with its button ([#182](https://github.com/olekslitus/lines/pull/182))
- **drawings:** turn Mermaid diagrams into drawings with Pele, not Mermaid 11 ([#181](https://github.com/olekslitus/lines/pull/181))
- **models:** 3D models in notes, from OpenSCAD code or attached STL, 3MF, glTF, STEP and IGES files ([#180](https://github.com/olekslitus/lines/pull/180))
- **diagrams:** draw Mermaid diagrams with Pele by default, with Mermaid as the alternative ([#171](https://github.com/olekslitus/lines/pull/171))

### Fixes

- what reviewing the new features found, now covered by unit and browser tests, and QA pictures ([#217](https://github.com/olekslitus/lines/pull/217))
- show the hand cursor over menu items, as over buttons ([#188](https://github.com/olekslitus/lines/pull/188))
- **pdf:** keep the Mac window's buttons off the PDF preview's title ([#187](https://github.com/olekslitus/lines/pull/187))
- **drawings:** keep the Mac window's buttons off Excalidraw's menu ([#172](https://github.com/olekslitus/lines/pull/172))

## [0.2.0](https://github.com/olekslitus/lines/compare/v0.1.0...v0.2.0) (2026-11-08)

### Features

- API requests in notes (.http and Hurl), and secrets kept in a locked note ([#169](https://github.com/olekslitus/lines/pull/169))

## [0.1.0](https://github.com/olekslitus/lines/releases/tag/v0.1.0) (2026-11-07)

### Features

- fast with thousands of notes, benchmarks, Bun and Oxlint, automated releases ([#157](https://github.com/olekslitus/lines/pull/157))

### Changes

- Spreadsheets: fill, move, point across notes, money formats; a note beside
- Spreadsheets, formulas, a Settings window, layout, outline and more
- Plugins: formats, engines, themes and icons on a small core
- README: easier to read, with a screenshot
- Select several notes, Settings window, tag icons, Alpha label
- Add LaTeX notes, objects and mentions, drawings, math and PDF
- lines: local-first Markdown notes
