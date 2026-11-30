import { isMacApp } from "../platform";
import { plugins } from "../plugins/registry.svelte";
import { forgetKeys } from "../sync/keys";

/**
 * For a forgotten passphrase: deletes everything the app lock protects on this device (notes,
 * attachments, sync settings, and what plugins keep: feeds' posts and the words hidden in them, a
 * list's account) and the lock itself, then starts over. Preferences stay; the locked notes' password goes with the notes.
 */
export async function eraseThisDevice() {
  for (const name of ["lines", ...plugins.kept.flatMap((kept) => kept.databases ?? [])]) {
    await new Promise<void>((resolve, reject) => {
      const request = indexedDB.deleteDatabase(name);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
      // Another window still has it open; it goes once that one closes.
      request.onblocked = () => resolve();
    });
  }
  const kept = plugins.kept.flatMap((kept) => kept.keys ?? []);
  for (const key of ["lines.lock", "lines.sync", "lines.sync.leftovers", "lines.sync.shared", "lines.floating", "lines.lockedNotes", "lines.folds", ...kept]) localStorage.removeItem(key);
  await forgetKeys();
  if (isMacApp) {
    const { invoke } = await import("@tauri-apps/api/core");
    await invoke("touch_id_forget").catch(() => {});
    await invoke("touch_id_forget", { which: "notes" }).catch(() => {});
  }
  location.reload();
}
