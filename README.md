# Deutsch jeden Tag

One short conversation a day, upper A2 moving towards B1, played as a cartoon drawn live in the page. No
build step and no video files: GitHub Pages serves the repo as it is.

```
2026-12-24/     story.json (the text), scene.js (places, movements, camera),
                audio/ and timings.js (generated), index.html (generated)
engine/         player, characters, timeline and styles shared by every day
tools/          voices.py (audio and word timings), pages.py (all HTML pages)
```

## Adding a day

1. Write `<date>/story.json` and `<date>/scene.js`.
2. `pip install edge-tts`, then `python tools/voices.py <date>`
3. `python tools/pages.py`

Lena and Jonas are invented. Use no real people's names: the text is public and
is sent to Microsoft's speech service to make the audio.
