import MiniPlayer from "../../lib/components/MiniPlayer.svelte";
import { t } from "../../lib/i18n/index.svelte";
import { noteEpisode } from "../../lib/player/episodes";
import { playerKey } from "../../lib/player/keys";
import { PLAY, playAsked, player } from "../../lib/player/player.svelte";
import type { Docked, Keys, MainWindow, NoteMenu } from "../../lib/plugins/types";

/*
 * The podcast player (lib/player/), Feeds': the mini player docked at the foot of the sidebar or the
 * note list, its keys anywhere in the main window, an episode note's Play in its row's menu, and
 * the main window, which alone plays, putting back the episode that was in it. Turned off, it pauses.
 */

export const miniPlayer: Docked = { id: "player", shown: () => !!player.episode, component: MiniPlayer };

export const playerKeys: Keys = { press: playerKey };

/** An episode note's sound, played or paused. */
export const episodeMenu: NoteMenu = {
  items(entry) {
    const episode = noteEpisode(entry);
    if (!episode) return [];
    return [
      player.isPlaying(episode.key)
        ? { label: t("player.pauseEpisode"), icon: "pause", run: () => player.pause() }
        : { label: t("player.playEpisode"), icon: "play", run: () => player.play(episode) },
    ];
  },
};

export const playing: MainWindow = {
  start: () => player.load(),
  stop: () => player.pause(),
  asked: { [PLAY]: playAsked },
};
