# Graphics log (daily graphics engineer, newest first)

## 2026-12-27 No ghost cards, clean scene push
- Safety check: 114 and 115 (built with the cinema pass) rendered and posted fine.
- Research: signaling principle (show a thing when it is said), animations.physics.unsw.edu.au/educational-animations/signaling.html
- Weakness (seen in the published 114 and 115): cards the voice had not reached yet stood there as washed-out 16 % ghosts, and at every
  scene change two scenes showed through each other for about half a second.
- Change: `popG`/`slideG` stay invisible until their key; a new scene pushes the old one out to the left (0.46 s, soft start and stop).
- Files: tools/cinema/zz_cinema.js, DAILY_TASK.md (section Better graphics)
- Test: apply.sh + build + check_js + QA stills on a 6-scene 9:16 test project, before/after, 9 stills through a scene change.
- Result: kept. Watch: scenes drawn as cards on an empty background now start emptier - the new rule asks for a full setting. Revert commit: none.
- Next idea: people are still stiff (no blinking, no walking arms); a small shared rig in the cinema pass could give them life.
