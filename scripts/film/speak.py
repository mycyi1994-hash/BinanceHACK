"""Speaks the lines of the film (lines.json) and notes when each word begins.

    python3 scripts/film/speak.py MODELS

Writes film/voice/<id>.wav and film/voice/times.json. MODELS is a folder with kokoro-v1.0.onnx and
voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx (release model-files-v1.0). The voice is
Kokoro 82M, Apache 2.0. Needs: pip install kokoro-onnx faster-whisper soundfile
The second program listens to the first one: a line it does not understand is printed, and a new
line can be judged that way without ears.
"""
import difflib
import json
import pathlib
import re
import sys

import numpy as np
import soundfile
from faster_whisper import WhisperModel
from kokoro_onnx import Kokoro

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent.parent / 'film/voice'
VOICE = 'af_heart'
SPELL = {'AnomaEASY': 'Anoma Easy', 'AnomaPay': 'Anoma Pay', 'USDT': 'U S D T', 'BNB': 'B N B'}

plain = lambda word: re.sub(r'[^a-z0-9]', '', word.lower())


def starts(text: str, heard: list, seconds: float) -> list[float]:
    """When each word of the text begins. Words that were heard differently get a time in between."""
    words = text.split()
    match = difflib.SequenceMatcher(None, [plain(w) for w in words], [plain(w.word) for w in heard], autojunk=False)
    at = {a + i: heard[b + i].start for a, b, n in match.get_matching_blocks() for i in range(n)}
    known = sorted(at) or [0]
    return [round(float(np.interp(i, [-1, *known, len(words)], [0, *(at.get(k, 0) for k in known), seconds])), 2) for i in range(len(words))]


def main() -> None:
    models = pathlib.Path(sys.argv[1])
    only = set(sys.argv[2:])
    OUT.mkdir(parents=True, exist_ok=True)
    voice = Kokoro(str(models / 'kokoro-v1.0.onnx'), str(models / 'voices-v1.0.bin'))
    ear = WhisperModel('base.en', device='cpu', compute_type='int8', download_root=str(models / 'whisper'))
    file = OUT / 'times.json'
    times = json.loads(file.read_text()) if file.exists() else {}
    for line in json.loads((HERE / 'lines.json').read_text(encoding='utf8')):
        if only and line['id'] not in only:
            continue
        text = line['say']
        for written, spoken in SPELL.items():
            text = text.replace(written, spoken)
        sounds = voice.tokenizer.phonemize(text, 'en-us').replace('ɐnˈɑːmə', 'ənˈoʊmə')
        samples, rate = voice.create(sounds, voice=VOICE, speed=1.0, is_phonemes=True)
        soundfile.write(OUT / f"{line['id']}.wav", samples, rate)
        seconds = len(samples) / rate
        heard, _ = ear.transcribe(np.interp(np.arange(0, len(samples), rate / 16000), np.arange(len(samples)), samples).astype('float32'), language='en', word_timestamps=True)
        words = [w for s in heard for w in s.words]
        times[line['id']] = {'seconds': round(seconds, 2), 'words': starts(line['say'], words, seconds)}
        got = ' '.join(w.word.strip() for w in words)
        same = [plain(w) for w in got.split()] == [plain(w) for w in text.split()]
        print(f"{line['id']:9} {seconds:4.1f} s{'' if same else '   heard: ' + got}", flush=True)
    file.write_text(json.dumps(times, indent=1))
    print(f"{sum(t['seconds'] for t in times.values()):.0f} seconds of speech")


if __name__ == '__main__':
    main()
