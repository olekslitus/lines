<script lang="ts">
  import PostView from "../../lib/components/PostView.svelte";
  import { openPost } from "./pane";

  // The feed's post open in the note's place (pane.ts), read there.

  const row = $derived(openPost());
</script>

{#if row}
  <PostView {row} />
{/if}
