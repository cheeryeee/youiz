# Approved card sound implementation plan

**Goal:** Add a landing sound at the Claude clone merge, retrofit the previously approved cards, and require sound for future cards.

**Architecture:** Keep existing pixels and animation timing. A shared `CardSfx` layer schedules locally prepared pop, swipe and merge samples. Publish source URLs, processing instructions and composed previews; keep standalone Mixkit samples out of public Git history.

**Tech stack:** React, Remotion 4, Python, PyAV, FFmpeg.

**Spec:** User request in this session, 2026-12-08: sound on the final merge, earlier approved cards, and all future cards.

## Constraints

- Preserve the approved backgrounds, MiSans fonts, layout, labels and motion.
- Every visible card entrance has one quiet pop; a group landing has one short confirmation.
- Follow actual animation cues, including dense 2.2-frame clone staggering. Do not impose an episode sound quota that drops required cues.
- One sound owner per scene. No BGM or subtitle/background sound.
- Audio must survive the final H.264/AAC export. Preview files must expose playback controls.

## Tasks

- [x] Add `components/ui-kit/CardSfx.tsx`, cue profiles and an online local setup script. Decode samples, align onsets, fade tails and cap gain.
- [x] Add sound to the current Claude instance, existing ready cards, and the previously approved branch components. Add cue profiles and sound previews for earlier local card variants without changing their visual status.
- [x] Update the library entry skill, design, card records, catalog and delivery checks. Verify TypeScript, real renders, final audio event timing and absence of clipping; publish the library change.


## Verification evidence

- TypeScript checks passed for all 12 modified UI components, the shared sound layer, and four approved project components.
- 14 approved previews contain 88 scheduled events; final decoded peaks range from -26.97 to -17.35 dBFS without clipping. See `docs/gallery/card-sound-validation.json`.
- All 13 archived previews retain identical compressed video payload and codec extradata. Claude was rendered from its actual updated component; frame 86 has the merge sound.
- Actual component audio renders: moving OptionSelectCard selection to 108 moves sounds to 108/157; moving the circle transition to 150 moves sounds to 150/220. Old trigger frames are silent.
- Nested CameraFlight + ChromeCard audio is sample-for-sample identical to one swipe, avoiding doubled child sound.
- The gallery exposes playback/audio controls for all 14 approved cards. No standalone audio samples are committed.
- System FFmpeg 9.1 stalled during native AAC encoding. The successful adapter used Remotion's bundled FFmpeg; PyAV decoded audio and checked video hashes. The script supports an explicit executable override and a 60-second process timeout.
