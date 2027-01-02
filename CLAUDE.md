# Making a day

Read README.md, then `2026-12-24/` as the worked example. A day is finished when
its page has been played from start to end in a browser and looks right.

## Every day has two parts

The daily run starts early in the morning and makes the day that is just beginning, by the
date in Germany (`TZ=Europe/Berlin date +%F`).

1. **The cartoon**, in `<date>/cartoon/`: a small tale told by a narrator.
2. **The conversation** between Lena and Jonas, in `<date>/`. (`<date>/second/` may hold
   another one; 2026-12-24 has it, other days do not need it.)

## The cartoon

- Any story you like: be inventive. A quiet wonder (a fox comes a little closer every
  day), an adventure, something funny. New people and a new world every time. Nobody
  from another day's cartoon and not Lena or Jonas, and no link to the conversation.
- A bit longer, told part by part: three to five parts, 24 to 32 short lines, two and a half
  to three and a half minutes, for all ages. Every part has its own small goal and stops at
  a moment that makes you want the next one. The whole story ends the same day.
- `"parts": [{ "from": 1, "de": "…", "en": "…" }, …]` in story.json gives the title cards and
  the buttons under the picture. Leave 2.6 in `gaps` before the first line of each part.
  The fox has parts, but is shorter than new stories should be.
- "Erzähler" tells it; the people say little, but what they say matters. Give each a voice
  in "voices".
- One idea that repeats and grows (days, dots, doors), then a turn, then the pay-off comes
  from what we have already seen. Repetition is also what teaches: "Jeden Tag ein bisschen
  näher". The same level of German as the conversation, main clauses first.
- Three to five places, about one for each part, and a camera that cuts between them. `engine/toons.js` draws whole
  people from a look you pass in, and a fox: add other animals there. A place goes in
  `engine/places/`. `cabin.js` has an autumn and winter outside, night woods, a warm room;
  `nightbus.js` a town at night, a bus stop, playground, station, pond and the inside of a
  bus. `lighthouse.js` the sea in calm and storm, a lamp room, stairs, rocks and the
  sea floor. `tallhouse.js` five flats cut open above each other, a roof, a landing with a door, and a tree of
  any height (the picture is higher than the screen, the camera moves). `windmill.js` a village with a mill by day, by night and at a party, the
  inside of the mill, a bedroom at night, and a night run through a wood up a mountain. `dreams.js` a bedroom with a bed, a night meadow with a fence, a street with three big windows, and a meadow of
  clouds. `southward.js` a snowy village, thawing hills, a spring meadow, a beach, the inside of an ice cream van and
  the whole way from above. `lake.js` a lake shore in autumn with jetty, fence and boathouse (2400 wide, so the camera can follow), a hill with a
  track, the inside of the boathouse, and the lake at night, whose water turns into a mirror full of stars. `bakery.js` a bakery inside, the view out of its oven, the street in front of it (day and evening) and a
  stage with an audience. `museum.js` a hall with four pictures people can climb in and out of (move their nodes between its
  groups), a ballroom the camera can enter without a cut, and the street in front by day and night. `loaf()` in toons.js is bread with a face (big, roll, small); it can sing: the `bread…` cues with
  `BREADSONGS` and `speedAt` give the notes, so that mouths move with them. The animals so far are a fox, a hedgehog, a whale (it can carry something in its
  mouth), a dog, numbered sheep, a mole, a stork, a cow (it can sit up, dance and wear `CROWN`) and a duck with a stopwatch; there is a snowman too, and a boat
  with a face that carries people in its `seat`, with wings, wheels and `balloons()`. `asleep: 1` in a toon's pose closes its eyes properly; to lay somebody down, turn a
  `<g>` around the toon (2026-12-29). A look can have a `cap` and a `moustache`; `fringe: false` keeps hair off the eyes. `hip: -76`
  hides the top of trousers that have another colour than the coat. A figure without a head is in 2026-12-28.
- A white beard with a red coat is Santa Claus, whatever he wears on his head.
- A near hand higher than about [50, 0] covers the face: wave, point and hold things up with
  the far one.
- Show it, do not only say it: things leave prints, breath steams, hands do the work.
- Sound: export `sounds(T)`; see `engine/sounds.js` and add makers there. Beds at .05 to .4,
  cues at .2 to .5, each on the word or movement it belongs to. Every place has its own bed.
- A waving hand is the far one, so it does not cross the face. Nobody stands on anybody.

## The conversation

- 12 to 15 turns between Lena and Jonas.
- The level starts at A2.2 and rises to B1 over the days; put it in "level".
  A2.2: Präsens, Perfekt, modals, reflexive verbs, weil/dass/wenn clauses,
  Akkusativ and Dativ, Präteritum of sein, haben and modals, polite Konjunktiv II.
  Then bring in, one or two a day: obwohl, damit, um zu, indirect questions,
  relative clauses, würde/könnte/sollte. No Passiv and no Genitiv before B1.
- Take the day's situation and structure from `TOPICS.md`, and follow its six rules.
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
- Hands and elbows are the first thing people notice. Give two hands air between them:
  resting about [66, 226] and [140, 200], talking about [56, 104] and [210, 90]. Never
  bring both to the same spot. An object is held at the fingertips; a hand inside
  something gets the grip "none". The checker measures elbows and hands, but look at
  both close up in every line as well: four separate fingers, thumb from the wrist.
- Cue every movement off a word, `at(line, word)`, never off a number of seconds.
  Lines count from 1 and words from 0.
- They look at whoever speaks or at the thing being handled. The listener reacts.
- Put a new place in `engine/places/` so later days can use it again: `livingroom.js`
  is there, with its tree and snow, and with `LAID` instead of `TABLE` the table is set for
  a meal. `kitchen.js` is for people standing at a worktop, with a fridge that opens and a flat door with
  a bell. `cinema.js` is a foyer with a long bar, a wall clock that can be set, a popcorn stand and `dial`/`setHands`
  for clock cards. `practice.js` is a doctor's reception with the pharmacy in the window. `clothesshop.js` is a shop with a mirror and a table.
  `bikeshop.js` is a bicycle workshop with a desk telephone.
  `party.js` is a room at night with a buffet, a window with fireworks (`burst`, `spark`) and a clock. Leave the
  tabletop free where hands rest (x 420 to 560 and 740 to 850), or they lie in the food.
  `officeblock.js` is two office blocks across a street: lobby, lift, two halls, and both houses cut open for whole toons.
  For a phone call or a split screen give each picture its own clip and camera (2026-12-30); `fig.dir` may change while the scene runs.
  `dress(svg, name, { top, print, hat })` in cast.js changes what Lena or Jonas wears during the scene.
  One scene can cut to a second place at the end: draw both and hide one (2026-12-28). A third person can be a voice behind that door, with a speech bubble (2026-12-26). The train is still inside its own scene.js. Something on a face (sugar on a nose) goes into the `nose` group, so that it moves along (2027-01-01). A receiver at the far ear goes behind the head, with its arm: move both nodes between two groups (2027-01-02). Keep the train's level of light, texture and depth.
- Gradient and clip ids must be unique on the page. No SVG filters on anything that
  moves: they make playback stutter.
- Three or four noun labels, placed so they cover no face and stay inside the shot.
- `ambience` only knows the train rumble and plays it for any value: leave it unset
  elsewhere. A pose returns each hand as [x, y, forearm angle].
- Give each story one visual that explains its misunderstanding, like the two tickets.

## Before publishing

`node tools/check.mjs <date>` takes the pictures and plays the day; it must say "All
checks passed". `--part cartoon` or `--part
scene` does one half, `--at 4:6,9:2` pictures single words. `--silent` works without voices,
for drawing only. Without `--at` it plays the day in real time (about three minutes), so use `--at` while drawing. The voices need `speech.platform.bing.com` to be allowed in the
environment's network settings.

Look at screenshots of at least one moment in every line, plus the front page and a
390 pixel wide phone. Look for: labels or cards over faces, hands that miss what
they hold, arms folded strangely, things floating, cropped signs. Then play it through:
no console errors, every clip heard, every word timed, it reaches the end.

The `edge-tts` command itself fails here with a certificate error, because it does not use
the proxy; that says nothing about the service. `python tools/voices.py --test` shows which speech service answers. If the free one fails,
voices.py uses Azure by itself when AZURE_SPEECH_KEY and AZURE_SPEECH_REGION are set
(`pip install azure-cognitiveservices-speech`, host `<region>.tts.speech.microsoft.com`). Never
print the key or write it into a file.

Voices must be German ones (`de-DE-…`, not multilingual). They spell
nothing out; the multilingual ones read "Ach so!" as single letters.

Run `python tools/pages.py` last, after any change to any file, engine included: it puts
a version code on every address, so that browsers do not show an old copy.

If the voices cannot be made or a check fails, do not publish that day. A missing
day is better than a broken one. Never publish a page without sound.
