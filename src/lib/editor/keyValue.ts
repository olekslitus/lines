import { WidgetType } from "@codemirror/view";
import { mount, unmount } from "svelte";
import Icon from "../icons/Icon.svelte";
import type { IconName } from "../icons/icons";
import { speak } from "../a11y";
import { t } from "../i18n/index.svelte";
import { TAG_NAME } from "../notes/tags";
import { copyText } from "../platform";

/*
 * "Key: Value" lines, like `**Plate:** 3WBZ56` or `Driver License: SA4550143`. Hovering the
 * value shows a copy button after it. Code blocks and table cells use the same button.
 */

/**
 * A short key (optionally bold), a colon and a space, then the value. The space keeps out
 * times (10:30) and links (https://…).
 */
const KEY_VALUE = /^(?:\*\*|__)?[\p{L}\p{N}][^:*_`\n]{0,39}?(?:\*\*|__)?:(?:\*\*|__)?[ \t]+(\S.*?)\s*$/du;

/** A word of prose, with what can be around it in a sentence: not a number, code or link. */
const WORD = /^[("“‘*_]*\p{L}[\p{L}\p{M}'’-]*[)"”’*_,;:.!?…]*$/u;

/** Tags after the rest of a line, which follow a sentence rather than end it: `… corner place. #food`. */
const TRAILING_TAGS = new RegExp(`(?:\\s+#${TAG_NAME})+$`, "u");

/**
 * Whether a value reads as the rest of a sentence (`Three slow days: walk everywhere, eat late.`)
 * rather than something to copy: more than six words, or four and it ends as a sentence does,
 * tags after it or not. Numbers and codes aren't words, so a phone number or an IBAN is still a value.
 */
function prose(value: string) {
  const words = value.split(/\s+/).filter((token) => WORD.test(token)).length;
  return words > 6 || (words >= 4 && /[.!?…]["”’)]?$/u.test(value.replace(TRAILING_TAGS, "")));
}

/** Where the value is in `text`, if it's a "Key: Value" line. */
export function keyValue(text: string): { from: number; to: number } | null {
  const match = KEY_VALUE.exec(text);
  if (!match?.indices?.[1] || prose(match[1])) return null;
  const [from, to] = match.indices[1];
  return { from, to };
}

const mounted = new WeakMap<HTMLElement, Record<string, unknown>[]>();

/** A copy button, with `icon` (a check for a moment once it's copied). `text` gives what it copies, when it's clicked. */
export function copyButton(text: () => string, label: string, className = "cm-lp-copy", icon: IconName = "copy") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.title = t("editor.copy");
  button.setAttribute("aria-label", label);
  // Both icons stay mounted; a copy swaps which one shows for a moment.
  const icons = ([icon, "check"] as const).map((name, index) => {
    const target = document.createElement("span");
    target.className = index ? "cm-lp-copy-check" : "cm-lp-copy-copy";
    button.append(target);
    return mount(Icon, { target, props: { name, size: 14, strokeWidth: 2 } });
  });
  let done: ReturnType<typeof setTimeout> | undefined;
  // Keep the click from moving the cursor (and the editor from taking focus).
  button.addEventListener("mousedown", (event) => event.preventDefault());
  button.addEventListener("click", () => {
    void copyText(text());
    speak(t("editor.copied"));
    button.classList.add("is-copied");
    clearTimeout(done);
    done = setTimeout(() => button.classList.remove("is-copied"), 1200);
  });
  mounted.set(button, icons);
  return button;
}

/** Unmounts a `copyButton`'s icons. */
export function destroyCopyButton(button: HTMLElement) {
  for (const icon of mounted.get(button) ?? []) void unmount(icon);
  mounted.delete(button);
}

/** What each CopyWidget's button copies; updated in place as the text is edited. */
const copies = new WeakMap<HTMLElement, string>();

/** A button that copies `text` exactly. */
export class CopyWidget extends WidgetType {
  constructor(
    readonly text: string,
    readonly label: string,
    readonly className = "cm-lp-copy",
  ) {
    super();
  }
  eq(other: CopyWidget) {
    return other.text === this.text && other.label === this.label && other.className === this.className;
  }
  toDOM() {
    const button = copyButton(() => copies.get(button) ?? "", this.label, this.className);
    copies.set(button, this.text);
    return button;
  }
  // Typing in the code or value keeps the same button, rather than remounting it each keystroke.
  updateDOM(dom: HTMLElement) {
    if (!this.className.split(" ").every((name) => dom.classList.contains(name))) return false;
    copies.set(dom, this.text);
    dom.setAttribute("aria-label", this.label);
    return true;
  }
  destroy(dom: HTMLElement) {
    destroyCopyButton(dom);
  }
  ignoreEvent() {
    return true;
  }
}
