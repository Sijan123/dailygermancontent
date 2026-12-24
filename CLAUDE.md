# Making a day

Read README.md, then `2026-12-24/` as the worked example. A day is finished when
its page has been played from start to end in a browser and looks right.

## The conversation

- 12 to 15 turns between Lena and Jonas, A2: Präsens, Perfekt, modals, simple
  weil/dass clauses, Akkusativ and Dativ. No Passiv, no Genitiv, Präteritum only
  for war/hatte, Konjunktiv II only in "hätte gern", "wäre", "könnten Sie".
- Something goes wrong or needs deciding, there is a turn nobody expects, and it
  ends properly. They react to each other ("Echt?", "Ach so!", "Doch!") instead of
  taking turns to state facts. No line is there only to teach a word.
- German a German would say. English a native speaker would say, not a gloss.
- du or Sie as the situation needs, and the same all the way through.
- Do not repeat an earlier day's situation or twist: read every story.json first.
- Invented people only. No real names, brands as characters, politics or illness
  played for laughs. The repo is public.
- Write numbers as words. No "…" in `de`: timings are matched to the letters.

## The scene

- The picture is 1280x720. Figures have their origin at the base of the neck and
  face right; `dir: -1` faces left. Seated neck height is about y 345, standing 215.
  Hands are measured from the neck, with +x towards the partner.
- Cue every movement off a word, `at(line, word)`, never off a number of seconds.
  Lines count from 1 and words from 0.
- They look at whoever speaks or at the thing being handled. The listener reacts.
- Put a new place in `engine/places/` so later days can use it again. The train is
  still inside its own scene.js. Keep the train's level of light, texture and depth.
- Gradient and clip ids must be unique on the page. No SVG filters on anything that
  moves: they make playback stutter.
- Three or four noun labels, placed so they cover no face and stay inside the shot.
- Give each story one visual that explains its misunderstanding, like the two tickets.

## Before publishing

Look at screenshots of at least one moment in every line, plus the front page and a
390 pixel wide phone. Look for: labels or cards over faces, hands that miss what
they hold, arms folded strangely, things floating, cropped signs. Then play it through:
no console errors, every clip heard, every word timed, it reaches the end.

If the voices cannot be made or a check fails, do not publish that day. A missing
day is better than a broken one. Never publish a page without sound.
