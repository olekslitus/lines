<script lang="ts">
  // An `episode` note's Play button, before its `audio` link (notePlay.ts): plays it in
  // the mini player from where it was stopped, or pauses it.
  import { t } from "../../../lib/i18n/index.svelte";
  import Icon from "../../../lib/icons/Icon.svelte";
  import { notes } from "../../../lib/notes/store.svelte";
  import { noteEpisode } from "./episodes";
  import { player } from "./player.svelte";

  let { note }: { note: string } = $props();

  const episode = $derived.by(() => {
    const entry = notes.get(note);
    return entry ? noteEpisode(entry) : null;
  });
  const playing = $derived(!!episode && player.isPlaying(episode.key));
  const label = $derived(playing ? t("player.pauseEpisode") : t("player.playEpisode"));
</script>

{#if episode}
  <!-- Pressed without taking the cursor from the text. -->
  <button
    type="button"
    class="cm-episode-play"
    aria-label={label}
    title={label}
    onmousedown={(event) => event.preventDefault()}
    onclick={() => player.toggle(episode)}
  >
    <Icon name={playing ? "pause" : "play"} size={13} strokeWidth={2.25} />
  </button>
{/if}
