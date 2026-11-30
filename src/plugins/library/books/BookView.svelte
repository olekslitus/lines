<script lang="ts">
  import type { Entry } from "../../../lib/notes/store.svelte";
  import BookReader from "./BookReader.svelte";
  import { reading } from "./reading.svelte";

  /** The book a note keeps, read in its place (the Library's `noteViews`). */
  const { entry }: { entry: Entry } = $props();
  const book = $derived(reading.bookOf(entry));
</script>

{#if book}
  <BookReader {entry} {book} />
{/if}
