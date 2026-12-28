/** The launch sound, made in the browser: nothing to download, and no recording that would need a licence. */

/** Ten notes going up, one per count; the chord at the end is the "home" they lead to. */
const COUNT_NOTES = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25, 739.99, 880, 987.77];
const CHORD = [146.83, 220, 293.66, 369.99, 440];
const ADDRESS_NOTES = [440, 587.33, 739.99, 880, 1174.66];
const CHIMES = [587.33, 739.99, 880, 1174.66, 1479.98, 1760, 2349.32];

/** Overtones of a small bell: how high, how loud, and how long compared with the main note. */
const OVERTONES = [
  [1, 1, 1],
  [2, 0.45, 0.7],
  [3.01, 0.22, 0.45],
  [4.17, 0.12, 0.3],
];

interface Times {
  /** All in seconds from the click. */
  second: number;
  alight: number;
  opening: number;
  doves: number;
}

/** A sound this late (in seconds) is still played, at once; after that it is left out. */
const LATE = 0.3;

/**
 * Plans the whole sound at once on the audio clock, so it cannot drift from the numbers.
 * `elapsed` is the time since the click: speakers can take a moment to start, and the sound then joins at the right place.
 */
export function playLaunchSound(ctx: BaseAudioContext, { second, alight, opening, doves }: Times, elapsed: number) {
  const clock = ctx.currentTime;
  const now = clock - elapsed;
  const out = ctx.createDynamicsCompressor();
  out.connect(ctx.destination);
  const dry = ctx.createGain();
  dry.gain.value = 0.8;
  dry.connect(out);

  // The echo of a hall: noise that dies away.
  const hall = ctx.createConvolver();
  const echo = ctx.createBuffer(2, ctx.sampleRate * 2.4, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = echo.getChannelData(c);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  }
  hall.buffer = echo;
  const wet = ctx.createGain();
  wet.gain.value = 0.3;
  dry.connect(hall).connect(wet).connect(out);

  /** One tone that starts at once and dies away. */
  function strike(when: number, from: number, to: number, volume: number, lasts: number) {
    if (when < clock - LATE) return;
    const at = Math.max(when, clock);
    const tone = ctx.createOscillator();
    const level = ctx.createGain();
    tone.frequency.setValueAtTime(from, at);
    if (to !== from) tone.frequency.exponentialRampToValueAtTime(to, at + 0.12);
    level.gain.setValueAtTime(0, at);
    level.gain.linearRampToValueAtTime(volume, at + 0.006);
    level.gain.exponentialRampToValueAtTime(0.0001, at + lasts);
    tone.connect(level).connect(dry);
    tone.start(at);
    tone.stop(at + lasts + 0.05);
  }
  const bell = (at: number, note: number, volume: number, lasts: number) =>
    OVERTONES.forEach(([high, loud, long]) => strike(at, note * high, note * high, volume * loud, lasts * long));
  const drum = (at: number, volume: number, lasts = 0.5) => strike(at, 150, 55, volume, lasts);

  COUNT_NOTES.forEach((note, i) => {
    const at = now + i * second;
    bell(at, note, 0.2, 1.5);
    drum(at, 0.35 + i * 0.03);
  });

  // The chord rises while the emblem is shown, is full when the wreath opens, then fades slowly.
  CHORD.forEach((note, i) => {
    [-4, 4].forEach((detune) => {
      const tone = ctx.createOscillator();
      const soft = ctx.createBiquadFilter();
      const level = ctx.createGain();
      tone.type = "sawtooth";
      tone.frequency.value = note;
      tone.detune.value = detune;
      soft.type = "lowpass";
      soft.frequency.setValueAtTime(300, now + alight);
      soft.frequency.exponentialRampToValueAtTime(2400, now + opening + 0.3);
      soft.frequency.exponentialRampToValueAtTime(500, now + opening + 5);
      level.gain.setValueAtTime(0, now + alight);
      level.gain.linearRampToValueAtTime(0.05 - i * 0.004, now + opening);
      level.gain.setValueAtTime(0.05 - i * 0.004, now + opening + 1.5);
      level.gain.linearRampToValueAtTime(0, now + opening + 5.5);
      tone.connect(soft).connect(level).connect(dry);
      tone.start(now + alight);
      tone.stop(now + opening + 5.6);
    });
  });
  bell(now + alight, 1174.66, 0.18, 2.2);
  // Small bells while the web address comes up.
  ADDRESS_NOTES.forEach((note, i) => bell(now + alight + 0.4 + i * 0.2, note, 0.1, 2));
  drum(now + opening, 0.8, 1.2);
  CHIMES.forEach((note, i) => bell(now + doves + i * 0.13, note, 0.11, 2.2));
}
