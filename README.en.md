# youiz

### Turn talking-head scripts into dynamic videos with AI Agent.

Video Production Skill · Searchable Visual Library · Keyframe & Audio Review

[Quick Start](#quick-start) · [Use Skill](#use-skill) · [中文](README.md)

---

youiz is a production workflow and asset library for AI-driven talking-head videos. It covers two content directions — AI tool reviews & tutorials, and finance commentary — with a unified component system that works across both.

Hand your script, voiceover, and assets to an Agent. It picks visuals sentence by sentence, matches components, generates keyframes, then produces animation, audio, and final video.

## What It Does

- **Pick visuals by content**: Choose from text emphasis, step flows, comparisons, screen recordings, and data charts based on each sentence.
- **Make it yours**: Swap text and assets in component source code, adjust layout, motion, and pacing.
- **Preview before rendering**: Confirm visuals with real content keyframes, review alongside audio.
- **Export video**: Compose with Remotion, check motion, sound, and transitions, then render.
- **Handle audio & subtitles**: Optional rough-cut Skill for voiceover cleanup and subtitle correction.

## Quick Start

```bash
git clone https://github.com/cheeryeee/youiz.git
cd youiz
cd apps/library
npm ci
npm run build
cd ../..
python3 scripts/library_server.py
```

Open http://127.0.0.1:3061/design/.

## Use Skill

Have Codex or another coding Agent read `skills/youiz-remotion-output/SKILL.md`. Keep the repo structure intact so the Agent can find components, assets, and tools.

## License

youiz original code, Skills, templates, and documentation are under [MIT License](LICENSE).
