/**
 * Focus back on the note list once it's redrawn (a note or post done with, nothing opened in its
 * place): its row that takes focus, or else what an empty list offers to do, or else its search field.
 */
export function focusList() {
  requestAnimationFrame(() => {
    const row = document.querySelector<HTMLElement>('.note-list .item[tabindex="0"], .note-list [data-list-empty] button');
    (row ?? document.querySelector<HTMLInputElement>('.note-list input[type="search"]'))?.focus({ preventScroll: !row });
  });
}
