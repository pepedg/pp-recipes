#!/usr/bin/env python3
"""Turn a cooking video file into something to read: stills and a transcript.

    python3 -m venv /tmp/video && /tmp/video/bin/pip install sherpa-onnx numpy
    /tmp/video/bin/python video.py clip.mp4 /tmp/clip [--every 2] [--model small] [--no-speech]

Writes sheet-01.jpg, ... (12 stills each, in reading order, time in the output) and transcript.txt.
Needs ffmpeg. Speech is transcribed on this machine with Whisper; the model (about 200 MB for base)
comes from the sherpa-onnx releases on GitHub. Nothing is uploaded.
"""
import argparse, json, math, subprocess, sys, tarfile, urllib.request
from pathlib import Path

RATE = 16000
MODELS = "https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/"


def run(*cmd):
    return subprocess.run(cmd, check=True, capture_output=True).stdout


def sheets(video, out, every):
    vf = f"fps=1/{every},scale=480:-2,tile=4x3:padding=6"
    run("ffmpeg", "-loglevel", "error", "-y", "-i", str(video), "-vf", vf, "-fps_mode", "vfr", "-q:v", "3", str(out / "sheet-%02d.jpg"))
    for n, sheet in enumerate(sorted(out.glob("sheet-*.jpg"))):
        print(f"{sheet}: from {n * 12 * every:g} s, one still every {every:g} s")


def model(name):
    folder = Path.home() / ".cache" / "sherpa-onnx" / f"sherpa-onnx-whisper-{name}"
    if not folder.exists():
        folder.parent.mkdir(parents=True, exist_ok=True)
        archive = folder.parent / f"{name}.tar.bz2"
        print(f"Downloading the {name} speech model", file=sys.stderr)
        urllib.request.urlretrieve(f"{MODELS}{folder.name}.tar.bz2", archive)
        with tarfile.open(archive) as t:
            t.extractall(folder.parent, filter="data")
        archive.unlink()
    return folder


def transcript(video, name):
    import numpy as np
    import sherpa_onnx

    raw = run("ffmpeg", "-loglevel", "error", "-i", str(video), "-vn", "-ac", "1", "-ar", str(RATE), "-f", "f32le", "-")
    sound = np.frombuffer(raw, dtype=np.float32)
    m = model(name)
    whisper = sherpa_onnx.OfflineRecognizer.from_whisper(
        encoder=str(m / f"{name}-encoder.int8.onnx"), decoder=str(m / f"{name}-decoder.int8.onnx"),
        tokens=str(m / f"{name}-tokens.txt"), num_threads=4)
    start, lines = 0, []
    while start < len(sound):
        end = min(start + 28 * RATE, len(sound))
        if end < len(sound):  # Whisper hears 30 s at a time: cut at the quietest moment of the last 8 s
            step = RATE // 5
            quiet = [float(np.abs(sound[i:i + step]).mean()) for i in range(end - 8 * RATE, end, step)]
            end = end - 8 * RATE + quiet.index(min(quiet)) * step + step // 2
        stream = whisper.create_stream()
        stream.accept_waveform(RATE, sound[start:end])
        whisper.decode_stream(stream)
        s = start // RATE
        lines.append(f"[{s // 60}:{s % 60:02d}] {stream.result.text.strip()}")
        start = end
    return "\n".join(lines)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("video", type=Path)
    p.add_argument("out", type=Path)
    p.add_argument("--every", type=float, help="seconds between stills (default: about 48 stills in all, at least 1 s apart)")
    p.add_argument("--model", default="base", choices=["base", "small"], help="small is slower and better for Spanish and Norwegian")
    p.add_argument("--no-speech", action="store_true", help="stills only")
    a = p.parse_args()
    a.out.mkdir(parents=True, exist_ok=True)
    info = json.loads(run("ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type", "-of", "json", str(a.video)))
    seconds = float(info["format"]["duration"])
    kinds = {s["codec_type"] for s in info["streams"]}
    print(f"{seconds:.0f} s, {' and '.join(sorted(kinds))}")
    if "video" in kinds:
        sheets(a.video, a.out, a.every or max(1, math.ceil(seconds / 48)))
    if "audio" in kinds and not a.no_speech:
        text = transcript(a.video, a.model)
        (a.out / "transcript.txt").write_text(text + "\n")
        print(text)


main()
