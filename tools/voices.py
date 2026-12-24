#!/usr/bin/env python3
"""
Voices and word timings for one day's story.

    pip install edge-tts
    python tools/voices.py 2026-12-24
    python tools/voices.py --test          does each speech service answer?

Reads <date>/story.json, writes <date>/audio/*.mp3 and <date>/timings.js, and
the same inside <date>/cartoon/ and <date>/second/ if they are there. The
text is sent to Microsoft's speech service through edge-tts, an unofficial
client, so keep real people's names out of the stories.
"""

import asyncio
import html
import json
import os
import sys
import urllib.parse

import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# German-only voices. The multilingual ones guess the language of every clip and
# spelled out short words such as "Ach so!" letter by letter.
VOICES = {
    "Lena": "de-DE-KatjaNeural",
    "Jonas": "de-DE-ConradNeural",
    "Durchsage": "de-DE-TanjaNeural",
    "Erzähler": "de-DE-KillianNeural",   # tells the cartoon
}
RATE = "-6%"            # a touch under natural pace, for A2 listeners

# 24 kHz, 48 kbit/s, constant rate: every MP3 frame is 144 bytes and 24 ms, so
# silence can be shortened by dropping whole frames, without decoding anything.
FRAME_BYTES, FRAME_SECONDS = 144, 0.024
LONGEST_PAUSE = 0.60    # the service leaves about a second between sentences,
KEEP_AFTER = 0.34       # which sounds read out rather than said


def tighten(marks, audio):
    """Shorten the pauses inside a line and the silence after it."""
    if len(audio) % FRAME_BYTES or audio[0] != 0xFF:
        raise RuntimeError("unexpected audio format from the speech service")
    frames = [audio[i:i + FRAME_BYTES] for i in range(0, len(audio), FRAME_BYTES)]
    kept, moved, dropped, at = [], [], 0, 0
    for n, (text, start, end) in enumerate(marks):
        moved.append((text, start - dropped * FRAME_SECONDS, end - dropped * FRAME_SECONDS))
        if n + 1 == len(marks):
            break
        extra = int((marks[n + 1][1] - end - LONGEST_PAUSE) / FRAME_SECONDS)
        if extra > 0:
            cut = int((end + KEEP_AFTER) / FRAME_SECONDS)
            kept += frames[at:cut]
            at = cut + extra
            dropped += extra
    kept += frames[at:int((marks[-1][2] + 0.45) / FRAME_SECONDS)]
    return moved, b"".join(kept)


def match_words(text, marks):
    """
    One [start, end] per printed word.

    The service reports words without punctuation and now and then runs two
    together, so give every letter a time and read the words back off those. A
    mismatch is an error here rather than drift on screen.
    """
    letters = []
    for spoken, start, end in marks:
        chars = [c for c in spoken if c.isalnum()]
        step = (end - start) / max(1, len(chars))
        letters += [(c, start + i * step, start + (i + 1) * step) for i, c in enumerate(chars)]
    if [c for c, _, _ in letters] != [c for c in text if c.isalnum()]:
        raise RuntimeError("timings do not match the text: " + text)
    words, i = [], 0
    for token in text.split():
        n = sum(c.isalnum() for c in token)
        words.append([round(letters[i][1], 3), round(letters[i + n - 1][2], 3)])
        i += n
    return words


def azure(text, voice, rate, pitch):
    """The same voices from an Azure account: AZURE_SPEECH_KEY and AZURE_SPEECH_REGION."""
    import azure.cognitiveservices.speech as sdk     # pip install azure-cognitiveservices-speech

    config = sdk.SpeechConfig(subscription=os.environ["AZURE_SPEECH_KEY"].strip(), region=os.environ["AZURE_SPEECH_REGION"].strip())
    config.set_speech_synthesis_output_format(sdk.SpeechSynthesisOutputFormat.Audio24Khz48KBitRateMonoMp3)
    proxy = urllib.parse.urlsplit(os.environ.get("HTTPS_PROXY", ""))
    if proxy.hostname:
        config.set_proxy(proxy.hostname, proxy.port or 80, proxy.username or "", proxy.password or "")
    marks = []

    def word(event):
        if event.boundary_type == sdk.SpeechSynthesisBoundaryType.Word:
            start = event.audio_offset / 1e7
            marks.append((event.text, start, start + event.duration.total_seconds()))

    speaker = sdk.SpeechSynthesizer(speech_config=config, audio_config=None)
    speaker.synthesis_word_boundary.connect(word)
    result = speaker.speak_ssml_async(
        '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="de-DE"><voice name="%s"><prosody rate="%s" pitch="%s">%s</prosody></voice></speak>'
        % (voice, rate, pitch, html.escape(text))).get()
    if result.reason != sdk.ResultReason.SynthesizingAudioCompleted:
        raise RuntimeError("Azure: " + str(result.cancellation_details.error_details))
    return result.audio_data, marks


async def edge(text, voice, rate, pitch):
    """Microsoft's free Read Aloud voices, through an unofficial client."""
    for attempt in range(4):
        audio, marks = b"", []
        try:
            stream = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, boundary="WordBoundary",
                                          proxy=os.environ.get("HTTPS_PROXY"))   # it does not look itself
            async for chunk in stream.stream():
                if chunk["type"] == "audio":
                    audio += chunk["data"]
                elif chunk["type"] == "WordBoundary":
                    start = chunk["offset"] / 1e7
                    marks.append((chunk["text"], start, start + chunk["duration"] / 1e7))
            break
        except edge_tts.exceptions.NoAudioReceived:
            if attempt == 3:        # now and then the service returns nothing
                raise
            await asyncio.sleep(1 + attempt)
    return audio, marks


async def speak(text, voice, rate, pitch):
    """The free service, and Azure when that fails and there is a key for it."""
    try:
        return await edge(text, voice, rate, pitch)
    except Exception as error:
        if not (os.environ.get("AZURE_SPEECH_KEY") and os.environ.get("AZURE_SPEECH_REGION")):
            raise
        print("free voices failed (%s), using Azure" % type(error).__name__)
        return await asyncio.to_thread(azure, text, voice, rate, pitch)


async def say(text, path, voice, rate=RATE, pitch="+0Hz"):
    """Write one clip and return [[start, end], ...], one per printed word."""
    audio, marks = await speak(text, voice, rate, pitch)
    marks, audio = tighten(marks, audio)
    words = match_words(text, marks)
    with open(path, "wb") as f:
        f.write(audio)
    return words


async def build(date):
    folder = os.path.join(ROOT, date)
    with open(os.path.join(folder, "story.json"), encoding="utf-8") as f:
        story = json.load(f)
    os.makedirs(os.path.join(folder, "audio"), exist_ok=True)
    how = story.get("delivery", {})
    clips = [("%02d" % n, x["s"], x["de"], str(n)) for n, x in enumerate(story["lines"], 1)]
    clips += [(name, x["who"], x["de"], name) for name, x in story.get("extras", {}).items()]
    # people who are only in this story: "voices": {"Ida": "Amala"}, one of Amala, Katja,
    # Tanja, Conrad, Killian; raise the pitch under "delivery" for a child
    voice_of = lambda who: "de-DE-%sNeural" % story["voices"][who] if who in story.get("voices", {}) else VOICES[who]
    gate = asyncio.Semaphore(5)

    async def one(name, who, text, key):
        async with gate:
            return await say(text, os.path.join(folder, "audio", name + ".mp3"), voice_of(who), **how.get(key, {}))

    timed = await asyncio.gather(*[one(*c) for c in clips])
    n = len(story["lines"])
    with open(os.path.join(folder, "timings.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write("/* Start and end of every word, in seconds. Written by tools/voices.py. */\n")
        f.write("export const LINES = [\n" + ",\n".join("  " + json.dumps(w) for w in timed[:n]) + "\n];\n")
        f.write("export const EXTRAS = " + json.dumps({c[0]: w for c, w in zip(clips[n:], timed[n:])}) + ";\n")
    print("%s: %d clips, %.1f s of speech" % (date, len(clips), sum(w[-1][1] for w in timed)))


async def test():
    """One sentence from each service, nothing written."""
    text = "Ach so! Komisch, das ist nur ein Test."
    bad = 0
    for name, there in (("free voices", True), ("Azure", os.environ.get("AZURE_SPEECH_KEY") and os.environ.get("AZURE_SPEECH_REGION"))):
        if not there:
            print("%s: not set up (AZURE_SPEECH_KEY and AZURE_SPEECH_REGION)" % name)
            continue
        try:
            if name == "Azure":
                audio, marks = await asyncio.to_thread(azure, text, VOICES["Lena"], RATE, "+0Hz")
            else:
                audio, marks = await edge(text, VOICES["Lena"], RATE, "+0Hz")
            marks, audio = tighten(marks, audio)
            print("%s: works, %d words, %d bytes" % (name, len(match_words(text, marks)), len(audio)))
        except Exception as error:
            bad = 1
            print("%s: FAILED, %s: %s" % (name, type(error).__name__, str(error)[:300]))
    return bad


if __name__ == "__main__":
    if sys.argv[1:] == ["--test"]:
        sys.exit(asyncio.run(test()))
    if len(sys.argv) != 2:
        sys.exit("Usage: python tools/voices.py 2026-12-24")
    asyncio.run(build(sys.argv[1]))
    for part in ("cartoon", "second"):
        if os.path.exists(os.path.join(ROOT, sys.argv[1], part, "story.json")):
            asyncio.run(build(sys.argv[1] + "/" + part))
