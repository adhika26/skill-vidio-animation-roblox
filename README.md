# Blok Cerita — Skill Animasi Roblox buat Video (3D Block)

**Blok Cerita** adalah agent skill untuk membuat **animasi Roblox gaya 3D block** menjadi **video vertikal 9:16** (YouTube Shorts, TikTok, Reels). Rencanakan cerita bersambung, siapkan prompt Gemini per episode, lalu ubah naskah dan rekaman suara kamu sendiri jadi video jadi dengan coding agent — Claude, Claude Code, OpenCode, atau Codex.

![Agent skill](https://img.shields.io/badge/agent_skill-blok--cerita-3FB950?style=flat-square) ![Works with](https://img.shields.io/badge/works_with-Claude_Code_%C2%B7_OpenCode_%C2%B7_Codex-39C5CF?style=flat-square) ![Output](https://img.shields.io/badge/output-9%3A16_%C2%B7_720%C3%971280_%C2%B7_30fps-21262D?style=flat-square)

**English:** A creator-led agent skill for original Roblox-style 3D block animation. Plan a connected short series, prepare a Gemini brief for every episode, and turn your approved script and voice recordings into vertical videos with a coding agent.

[Download the skill ZIP](https://github.com/adhika26/skill-vidio-animation-roblox/raw/refs/heads/main/blok-cerita.zip) · [Skill instructions](SKILL.md) · [Production guide](references/studio.md)

## Preview · Kota Lima Menit

Six frames from a ten-second pilot. A wide view establishes the evacuation, a supporting character directs the crowd, and a falling coin draws attention to a change in gravity.

| Market evacuation | Named dialogue | First reaction |
| :---: | :---: | :---: |
| ![Wide shot of the market and evacuees](samples/market.jpg) | ![An officer speaks with a named speech bubble](samples/dialogue.jpg) | ![The lead watches a brass coin with highlighted narration](samples/coin.jpg) |
| **Workshop and gravity panel** | **The catch** | **A change in expression** |
| ![A wider view of the clock repair shop](samples/workshop.jpg) | ![A close-up of the hand catching the coin](samples/catch.jpg) | ![The lead turns toward the clocks](samples/reaction.jpg) |

These frames illustrate the visual standard. Each new story gets its own cast, setting, props and sound design. The preview images stay in this repository. The installable ZIP contains only the skill, guides and tools.

## Ringkasan (Bahasa Indonesia)

Blok Cerita cocok buat kamu yang mencari **skill animasi Roblox buat video** konten vertikal tanpa harus menganimasikan semuanya manual. Alurnya:

1. **Rencanakan seri** — pilih tema; agent memetakan ending, identitas visual, arc episode, dan handoff ke episode berikutnya.
2. **Prompt Gemini** — agent menulis brief produksi mandiri per episode: narasi, dialog, arah kamera, ekspresi, gestur, dan kontinuitas.
3. **Rekam suara** — kamu menyediakan rekaman narator dan tiap karakter (misalnya dari ElevenLabs); agent mempertahankan kata dan tempo aslinya.
4. **Render lokal** — agent menulis scene dan efek, menyinkronkan suara, menggambar named captions, memeriksa frame, lalu mengekspor cut yang diminta.

Format default: **9:16, 720 × 1280, 30 fps**. Bahasa materi default Bahasa Indonesia dan bisa diubah di brief. Semua proses render berjalan lokal di komputer kamu.

## FAQ

**Apakah Blok Cerita skill animasi Roblox buat video (vidio)?**
Ya. Blok Cerita adalah agent skill yang memandu coding agent membuat animasi 3D block gaya Roblox untuk video vertikal (Shorts, TikTok, Reels), dari perencanaan cerita sampai render. "Vidio" adalah ejaan populer untuk video yang sama. Karakter dan asetnya original, bukan aset resmi Roblox Corporation.

**Aplikasi apa saja yang didukung?**
Claude (upload ZIP di menu Skills), Claude Code, OpenCode, dan Codex.

**Perlu Blender atau Roblox Studio?**
Tidak. Studio render lokal memakai Three.js, Chrome/Chromium dengan WebGL, Playwright Core, dan FFmpeg.

**Perlu API key Gemini atau ElevenLabs?**
Skill ini tidak memanggil API Gemini maupun ElevenLabs, dan tidak butuh API key untuk perencanaan maupun penulisan prompt. Untuk produksi penuh, kamu memakai Gemini di luar skill untuk menyusun naskah dan arahan, lalu merekam suara narator dan karakter sendiri (misalnya lewat ElevenLabs).

**Apakah videonya bisa untuk TikTok, YouTube Shorts, dan Instagram Reels?**
Ya. Format default-nya vertikal 9:16 (720 × 1280, 30 fps) dengan suara tersinkron dan named captions.

## How it works

| Stage | Who does what |
| --- | --- |
| [Develop the series](references/cerita.md) | The creator chooses a theme. The agent maps the ending, visual identity, episode arcs and handoffs. |
| [Write the production brief](references/gemini.md) | The agent prepares standalone prompts. The creator uses Gemini for recording copy, dialogue, camera direction, facial expressions, gestures and continuity. |
| Record the voices | The creator supplies separate ElevenLabs recordings for the narrator and speaking characters. The agent preserves their words and pace. |
| [Animate and review](references/studio.md) | The agent writes local scenes and effects, synchronizes speech, draws named captions, checks frames and exports only the requested cut. The creator reviews it before publication. |

The default format is 9:16 at 720 × 1280 and 30 fps. The preferred spoken balance is about 80% narration and 20% dialogue. The cast size and pacing follow the story. English documentation is included. Audience-facing material defaults to Indonesian and can be changed in the brief.

## Install

The repository name is `skill-vidio-animation-roblox`. The installed skill name remains **`blok-cerita`**. Choose one installation method.

**Claude.ai** — Upload [blok-cerita.zip](blok-cerita.zip) through Skills. The archive has a single top-level folder named `blok-cerita`. [Claude upload guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

**Claude Code or OpenCode** — From the project root, install into the shared skills folder. See the [Claude Code](https://code.claude.com/docs/en/skills) and [OpenCode](https://opencode.ai/docs/skills/) guides.

```sh
git clone https://github.com/adhika26/skill-vidio-animation-roblox.git .claude/skills/blok-cerita
```

**Codex** — For a fresh user-level installation, run the following command.

```sh
git clone https://github.com/adhika26/skill-vidio-animation-roblox.git "$HOME/.codex/skills/blok-cerita"
```

For an existing Git installation, run these commands from its skill folder after checking for local edits.

```sh
git remote set-url origin https://github.com/adhika26/skill-vidio-animation-roblox.git
git pull --ff-only
```

For a ZIP installation, back up any custom edits and replace the old skill folder with the extracted folder. Update existing production copies separately.

## Try a request

> Use blok-cerita to propose three original series ideas for Indonesian teens. Compare opening visuals, location variety and endings. Stop after recommending one.

> Turn the chosen idea into seven connected episodes of around 150 seconds each. Prepare one Indonesian Gemini prompt per part with separate speaker blocks and detailed acting directions. Stop before rendering.

> Use the attached Gemini guide and my narrator and character recordings. Render a ten-second preview of episode one only. Include named captions, a location shot, a supporting reaction and a close-up of the important object. Ask me about any missing voice cue.

## Local requirements

Planning and prompt writing require no API keys. Rendering requires a coding agent with file and process access, Node.js 20+, npm, Chrome or Chromium with WebGL, FFmpeg and FFprobe. The studio uses Three.js, esbuild and Playwright Core. See [setup, multi-voice timing, captions and verification](references/studio.md).

Keep production files, credentials and recordings in a separate project folder. The skill does not call Gemini or ElevenLabs, ship voice files or publish videos. This independent project uses original block characters and is unaffiliated with Roblox.
