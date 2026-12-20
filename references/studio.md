# Local animation production

## 1. Confirm inputs

Use this workflow after an explicit render request. For a sample, keep its output isolated and respect the requested duration. Read the approved Gemini guide, speaker list, corresponding recordings and series continuity. Confirm the required files exist, can be decoded and match the intended speaker and lines. Ask about the exact missing line or conflicting action. Do not create a fallback voice or change the story to fill time.

Keep originals outside the reusable skill. Use a new working folder for each revision. The studio supplies primitives, synchronization and verification tools. The agent authors the episode-specific scene and effects. No API keys are needed for local work.

## 2. Prepare a working copy

Use Node.js 20+, npm, Chrome or Chromium with WebGL, FFmpeg with libx264 and AAC, and FFprobe. Set `CHROME_PATH`, `FFMPEG_PATH` and `FFPROBE_PATH` if discovery fails. Replace the paths, episode number and seconds below with actual values. The frame count at 30 fps must be an integer.

```sh
node "/path/to/blok-cerita/scripts/proyek.cjs" "/path/to/series" 1 150
cd "/path/to/series/Part-01"
npm install
node studio.cjs doctor
node studio.cjs engine
```

The initializer copies the studio into a new part and creates `episode.json`. It refuses to overwrite an existing folder. Later parts require the series handoff file. Existing working copies retain their old tools. For a revision, port the current studio files into a separate working copy, preserving the earlier creative sources. For a new theme, begin with a clean asset inventory.

## 3. Build the speaking timeline

List screen time, story time, shot ID, source recording, speaker, action, expression, gesture, camera, caption, sound contact and silence. Compare the actual first words against Gemini's cue sheet. Listen before placing cuts. Silence detection alone cannot match dialogue or phonemes.

For multiple recordings, **remove the generated top-level `voice` and `cuts` fields** and add `voices` to `episode.json`. Keep the other settings. This example assumes a six-second narrator file with a safe pause at 3 seconds and a one-second character clip.

```json
{
  "voices": [
    {"speaker":"NARATOR","file":"narrator.wav","cuts":[[0,0.2,"N01"],[3,4.6,"N02"]]},
    {"speaker":"MIRA","file":"mira.wav","cuts":[[0,3.4,"M01"]]}
  ]
}
```

Each cut is `[sourceSeconds, screenSeconds, cueID]`. Source time starts at zero per file. The next source cut ends the previous segment. The last segment runs to the end of its file, including trailing silence. One file per line is also supported. Use distinct approved recordings per speaking role. If given one already edited master, keep the single-file mode and map the speakers in the cue sheet.

- Single-file mode uses `voice` and `cuts` as generated. Use `voice: null` only for an explicitly requested silent preview with no `voices`.
- Run `node studio.cjs silence`, check the actual words, then run `node studio.cjs sync`. The engine places decoded 48 kHz mono PCM samples at the supplied times. It checks order, range and overlap. It does not stretch voices, infer speakers or remove pauses. For an intended overlap request an approved premix. For conflicts, report the affected cues and timing difference before proceeding.
- Leave space for action, listening and sound effects. Never trim spoken material or alter speed to fit. Match visible lips to the recorded syllables of the actual speaker. Use open, rounded and closed mouth shapes, a relaxed rest and transitions at consonants. Keep the narrator off camera as a voice even if a character tells the story in first person.

## 4. Direct the scene

Write `scene.js` as a module in the part folder. Read the local `engine.js` API and call `mount({init,frame,overlay})` once. Use `init` to preload local assets, `frame(t)` for absolute-time scene updates, and `overlay(ctx,t)` for graphics. Seeking to a time must produce the same frame without playing from zero. Network requests are blocked during rendering. Bundle trusted local textures, fonts and geometry.

**Visual benchmark.** Give the lead a recognizable silhouette, layered sculpted hair, readable highlights and brows, costume seams, functional pockets and small accessories. Design distinct supporting characters and vary the faces, height, clothing, pace and gaze of extras. Match the approved character sheets within a series. A new theme gets new original designs. Reference frames illustrate techniques only.

**Staging.** Establish location scale with paths, landmarks, activity and depth across the foreground, middle distance and horizon. Use directional light, contact shadows, restrained rim light and atmospheric depth. Move between a wide view, subject, listener reaction, over-the-shoulder view, object insert or tracking shot when it reveals new information. Preserve eye lines and travel direction. Check occlusion by doors, roofs and walls throughout each move. Avoid an arbitrary cut interval.

**Acting.** Build anticipation, contact, follow-through and recovery. Coordinate brows, lids, pupil focus, mouth, shoulders, weight shifts, fingers, cloth and props with Gemini's guide. Let listeners react before they speak. Keep the planted foot stable. Show the consequences of world rules through motion. Preserve required emptiness and moments of silence.

**Engine notes.** `grp(parent,x,y,z)`, `box(parent,color,x,y,z,w,h,d,radius)`, `ball`, `mesh`, `paint`, `plane`, `sign`, `ground` and `T` build the geometry. Call `batch(group)` only for static geometry. Keep moving shutters or other animated parts outside a batched subtree. Aim the camera with `view(x,y,z,targetX,targetY,targetZ,fov,roll)`.

`rig({ink,eyeGap,brow,shoulder,hip,arm,leg})` supplies joints and a starting face. The head faces +Z, the face sits at local z 0.609 and y 0.54, and the character's left is +X. Build the body, hair, outfit and hands on the rig. Arms and legs extend downward from `upper`, `elbow`, `hand`, `thigh`, `knee` and `foot`. Start with `emote(0–11)` and add custom expression and dialogue shapes.

## 5. Named captions and story graphics

Create `captions.json` with one entry per short spoken phrase. Use the exact words, a consistent name and actual start and end seconds. Optional `marks` are absolute screen seconds for each word. The text stays readable without marks. Use a light, stable accent color per speaker and label the narrator even when the story is in first person.

```json
[
  {"start":0.2,"end":1.3,"speaker":"NARATOR","text":"I stopped.","marks":[0.2,0.54]},
  {"start":3.4,"end":4.4,"speaker":"MIRA","text":"Wait!","bubble":true,"x":260,"y":620}
]
```

Import the file and helper in `scene.js`. Call the helper inside your overlay after drawing other graphics.

```js
import cues from './captions.json'
import {drawCaption} from './captions.js'
function overlay(ctx,t) {
  drawCaption(ctx,t,cues,{NARATOR:'#ffda42',MIRA:'#91eff5'})
}
```

Use short chunks on a logical 540 × 960 canvas with a 720 × 1280 output. Move a cue with `x` and `y` to avoid eyes, hands, clues and platform controls. Inspect mobile readability. Use a named bubble instead of duplicating the same spoken line in two places. Keep phone messages, notices, warning panels, counters, signs and reaction marks visually distinct from captions. Introduce them only when relevant. Allow enough time to read them without revealing future knowledge.

For a separate subtitle file, run `node "/path/to/blok-cerita/scripts/subtitle.cjs" captions.json timing.srt`. SRT keeps the names and words. Colors, word emphasis and bubble styling belong to the overlay. The legacy exporter also accepts `scene.js` containing a literal `const cues=[` array of `[start,end,'text']` rows with a closing bracket on its own line.

## 6. Sound, inspection and export

Create `efek.cjs` exporting `module.exports=(fx,episode)=>{ /* schedule effects */ }`. Use `synth.cjs` for non-speech effects only. The time unit is seconds, pan runs from −1 to 1. Use `fx.tone(time,hz,amplitude,duration,decay,pan,bend,attack)`, `fx.hiss(time,duration,amplitude,lowHz,highHz,pan)` and `fx.sound(time,duration,amplitude,pan,(localSeconds,fraction)=>sample)`. Use `fx.rand()` for reproducible variations. Match footsteps, clocks, notifications and impacts to their visible events. Keep narrative clues clear between words and respect deliberate silence.

1. Run `node studio.cjs mix`. Inspect `Sinkronisasi.json`, `Narasi.flac` (all placed speech) and `Master.flac` (stereo mix). Adjust `gainVoice` and `gainFX` after listening. Check loudness and true peak with FFmpeg's `ebur128=peak=true`. A starting target is about −16 LUFS and −1 dBTP.
2. Set `test` in `episode.json` to seconds covering every camera change, extreme pose, mouth transition, caption, clue and ending. Set `lastFrame` before any fade to black. Run `node studio.cjs test`. Inspect `tes/cek-*.jpg` and individual frames. Fix occlusion, missing layers, overlaps, expression timing and text before full output.
3. Run `node studio.cjs render`, then `node studio.cjs export`. The studio writes `gambar.mp4`, combines it with the master, verifies H.264/AAC, dimensions, frame count and duration, decodes the whole file and saves `Sambungan.jpg`. Recheck with `node studio.cjs verify`. Keep prior versions separate.
4. Watch and listen to the delivered cut. Check lip sync, named subtitles, changes of speaker, camera geography, handoffs and last sound. Update the series record with actual results and deviations. Report the output path, length, resolution and any checks still pending. If the environment cannot render, state what is ready and what remains.
