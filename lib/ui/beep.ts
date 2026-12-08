// A short triple beep, made on the spot: no sound files to load.
export function beep(context: AudioContext | null, times = 3) {
  if (!context) return;

  try {
    for (let index = 0; index < times; index++) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const start = context.currentTime + index * 0.35;

      oscillator.frequency.value = 880;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.25, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.25);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.3);
    }
  } catch {
    // Sound is a nice extra; the screen already says it.
  }

  try {
    navigator.vibrate?.([200, 120, 200, 120, 200]);
  } catch {
    // Same.
  }
}

/** The sound has to be unlocked from a tap: call this in the click that starts a countdown. */
export function openAudio(current: AudioContext | null): AudioContext | null {
  const AudioCtor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  try {
    const context = current ?? (AudioCtor ? new AudioCtor() : null);

    void context?.resume();

    return context;
  } catch {
    return null;
  }
}
