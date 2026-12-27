# Graphics log (daily graphics engineer, newest first)

## 2026-12-28 Living people rig
- Safety check: 116-121 (built with the clean scene push) rendered and posted fine; one publish run of 27 Dec 10:29 UTC failed and its retry passed.
- Research: Adobe Character Animator's body behaviours (random blinks, breathing, walk with arm swing),
  helpx.adobe.com/adobe-character-animator/using/behaviors/body--auto-animating-.html
- Weakness (seen in the published 118, 120, 121): the main person stood like a cut-out in every scene, same pose, arms down, no blink;
  only a face change showed the story. Every video drew its people anew, in different quality.
- Change: `human()` / `humanUpd()`: jointed person with 12 poses keyed to the spoken words, blinking, breathing, weight shift, gaze, mood and a walk whose
  standing foot does not slide; 6 outfits, hair, hats, glasses, age. Copied into each project by apply.sh; projects that do not use it are unchanged.
- Files: tools/cinema/za_people.js (new), tools/cinema/apply.sh, DAILY_TASK.md (section Better graphics)
- Test: 12 looks and poses on one sheet; a 6-scene 9:16 project with the real narration and voice of 121 (no voice step): apply.sh, build, check_js,
  board_check, QA sheets, full render 3:05 min without and 3:24 min with people (+10 %); a scene file using the same names still builds.
- Result: kept. Watch: check in the next videos that the task uses it. Revert commit: none.
- Next idea: ready-made real settings (customs counter, port, bank, factory) in the same quality; cards that show empty white before their first word.

## 2026-12-27 No ghost cards, clean scene push
- Safety check: 114 and 115 (built with the cinema pass) rendered and posted fine.
- Research: signaling principle (show a thing when it is said), animations.physics.unsw.edu.au/educational-animations/signaling.html
- Weakness (seen in the published 114 and 115): cards the voice had not reached yet stood there as washed-out 16 % ghosts, and at every
  scene change two scenes showed through each other for about half a second.
- Change: `popG`/`slideG` stay invisible until their key; a new scene pushes the old one out to the left (0.46 s, soft start and stop).
- Files: tools/cinema/zz_cinema.js, DAILY_TASK.md (section Better graphics)
- Test: apply.sh + build + check_js + QA stills on a 6-scene 9:16 test project, before/after, 9 stills through a scene change.
- Result: kept. Watch: scenes drawn as cards on an empty background now start emptier - the new rule asks for a full setting. Revert commit: none.
