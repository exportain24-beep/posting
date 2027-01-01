# Graphics log (daily graphics engineer, newest first)

## 2027-01-02 Talking shot: two people waist up who really talk
- Safety check: 138-141 (built with the living cards) rendered fine and are delivered; the cards open line by line as planned, no line sticks out. Cancelled Instagram runs were
  followed by successful ones.
- Research: two people in a talk - camera stays on one side of the line between them, each looks toward the other, nofilmschool.com/actor-gaze-180-degree-rule
- Weakness (seen in the published 138-141): people only as small whole figures over an empty floor, mouths closed while they "talk"; in 140 a card covered the customer's head;
  deals, questions and answers were lists on a card.
- Change: `meet()` / `meetUpd()`: waist-up shot of two people (or one) at a table in any `place()`, speech bubbles on the spoken word, mouth and hand of the speaker move, the other one
  nods, slow push toward the speaker. `human()`: mouth moves in `talk`; new poses `explain`, `explainL`, `talkL`; option `nod`.
- Files: tools/cinema/ze_talk.js (new), za_people.js, apply.sh, DAILY_TASK.md (section Better graphics)
- Test: apply.sh, build, check_js, board_check, sheets, subtitles; full 9:16 render of 6 scenes with the real voice of 140 (no voice step): 215 s with five talking shots, 225 s with the
  same scenes as whole persons; 0 frozen stretches, -13.8 LUFS. Projects that do not use it: only the mouth in pose `talk` is new.
- Result: kept. Watch: is it used 1-2 times per video, do the bubbles only say what the voice says? Revert commit: none.
- Next idea: video-call close-up (the buyer's moving face on the laptop); walking shot from the side with the place passing by; covers with a big face.

## 2027-01-01 Living cards: a card opens line by line with the voice
- Safety check: 134-137 (built with the buyer's office, fair, food and craft places) rendered fine and are delivered; the buyer appears in all four, `factory` was not misused.
- Research: placeholders with a calm shine tell "content is coming", a large blank area looks broken, blog.logrocket.com/ux-design/skeleton-loading-screen-design
- Weakness (seen in the published 134, 135, 136): seven times a big white card, phone, laptop or a list with empty rows stood there for 1-3 s although the rule of
  29 Dec forbids it - the rule alone did not help, so the engine does it now.
- Change: `zd_cards.js`: plays each scene once unseen to learn when every line comes, then the card is as tall as the lines said so far and opens just before the next
  word; row backgrounds come with their text; phone, laptop and paper show placeholders. The finished card is exactly the old one.
- Files: tools/cinema/zd_cards.js (new), tools/cinema/apply.sh, DAILY_TASK.md (section Better graphics)
- Test: apply.sh, build, check_js, board_check, sheets; 6 scenes with the real voice of 135 (no voice step), full 9:16 render fine, 150 frames 17.0 s without and 17.1 s with (not
  slower), 0 frozen stretches, -13.8 LUFS; the 21 scenes of examples/assoc_9x16: every last picture identical with and without.
- Result: kept. Watch: does a line ever stick out below its card? Then `data-fixed`. Revert commit: none.
- Next idea: closer framing (waist up) of `place()` + `human()`; the pencil hand hides the line it writes; two people who talk to each other.

## 2026-12-31 The buyer's office, shop abroad, trade fair, food factory, craft yard
- Safety check: 126-129 posted fine, 130-133 (built with close-ups) rendered and are scheduled on all platforms; the cancelled Instagram runs were followed by successful ones.
- Research: no usable new source today (the pages on 2D background design had no concrete technique); worked from the published videos and the rules of 29 Dec.
- Weakness (seen in the published 130-133): coir mats, biscuits and silk scarves were all made in the same sewing hall; every script is about the buyer, but he was
  never seen; three of the four videos ended in the port; the dark green logo vanished on night scenes; Latin signs came out in a serif font.
- Change: `place()` has five more kinds: `buyer` (four types of town in the window), `shop`, `fair`, `food`, `craft`; option `goods` puts the video's own product on shelf,
  stand, belt or desk; soft light behind the logo in night places and night close-ups; signs in the brand font. Rules: which place for which sentence, the buyer is seen.
- Files: tools/cinema/zb_places.js, zc_closeups.js, DAILY_TASK.md (section Better graphics)
- Test: apply.sh, build, check_js, board_check, sheets of all new places by day, evening and night, full 9:16 render of 6 scenes with the real voice of 133 (no voice step):
  old places 200 s, new ones 188 s; 0 frozen stretches; projects that do not use them are unchanged.
- Result: kept. Watch: does the buyer appear, is `factory` used for clothes only? Revert commit: none.
- Next idea: two people in one frame who talk to each other (split call: Bangladesh below, buyer above); closer framing of `place()` + `human()` (waist up).

## 2026-12-30 Close-ups: laptop, phone, paper, product in the hands
- Safety check: 126-129 (built with people and places) rendered and posted fine; the cancelled Instagram runs were followed by successful ones.
- Research: start wide for the setting, go close when something must be read or handled, magichour.ai/blog/camera-shot-sizes
- Weakness (seen in the published 128 and 129): seven times the same shot, a whole person with a card above the head; Google, a website and a spreadsheet
  floated in a farm, a sewing hall and a warehouse; texts on these cards were small; some cards stood empty for a second.
- Change: `closeup()` / `closeUpd()`: four close shots with hands in the person's sleeve and skin colour; fingers type, a cursor, thumb or pen lands on the
  spoken word; soft room behind. Copied into each project by apply.sh; projects that do not use it are unchanged.
- Files: tools/cinema/zc_closeups.js (new), tools/cinema/apply.sh, DAILY_TASK.md (section Better graphics)
- Test: apply.sh, build, check_js, board_check, QA sheets, full 9:16 render of 7 scenes with the real voice of 128 (no voice step): 226 s with wide shots,
  224 s with close-ups; 0 frozen stretches, -13.7 LUFS.
- Result: kept. Watch: 2-3 close-ups per video, not in every scene; headings below the logo. Revert commit: none.
- Next idea: shop / supermarket abroad and trade-fair hall as further places; the logo is hard to see on night scenes.

## 2026-12-29 Ready-made real places
- Safety check: 122-125 (built with the people rig) rendered and posted fine; all four used the rig as intended.
- Research: depth by overlap, paler and less detailed distance, dark warm foreground, masterclass.com/articles/depth-in-art-explained
- Weakness (seen in the published 122, 124, 125): behind the good person stood a flat wall or a few green circles, so port, bank and customs were only
  named; large empty areas; every run drew its settings anew. 124 and 125 had the same-looking man; some cards stood empty for a second.
- Change: `place()`: eight 9:16 settings (port, warehouse, factory, office, bank, customs, farm, road) in day, evening and night light, with parallax, haze and
  their own motion (crane, forklift, belt, truck, trees, sewing line). Copied into each project by apply.sh; projects that do not use it are unchanged.
- Files: tools/cinema/zb_places.js (new), tools/cinema/apply.sh, DAILY_TASK.md (section Better graphics)
- Test: apply.sh, build, check_js, QA sheets of all eight places in different light with a person and a card; full render of 5 scenes with simple
  settings 160 s, with places 163 s; 0 frozen stretches, loudness fine; no voice step used.
- Result: kept. Watch: does the task use the places, and not the same ones every day? Revert commit: none.
- Next idea: shop / supermarket abroad and trade-fair hall as further places; hands holding the real product in close-up.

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
