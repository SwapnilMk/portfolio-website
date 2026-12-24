const COPY_SOUND_SRC = "/keyboard-click.mp3";
const UI_MUTED_STORAGE_KEY = "swapnil:ui-muted";

let copyAudio: HTMLAudioElement | null = null;

export function isUiSoundMuted(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(UI_MUTED_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setUiSoundMuted(muted: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(UI_MUTED_STORAGE_KEY, muted ? "1" : "0");
  } catch {
    // ignore storage errors
  }
}

export function playCopySound() {
  if (typeof window === "undefined" || isUiSoundMuted()) return;

  try {
    if (!copyAudio) {
      copyAudio = new Audio(COPY_SOUND_SRC);
      copyAudio.preload = "auto";
      copyAudio.volume = 0.35;
    }

    if (copyAudio.readyState > 0) {
      copyAudio.currentTime = 0;
    }
    void copyAudio.play().catch(() => {});
  } catch {
    // Audio is optional feedback; clipboard success must not depend on it.
  }
}
