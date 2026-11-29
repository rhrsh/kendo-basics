#!/usr/bin/env python3
"""Erzeugt die Zähl-Aufnahmen audio/count-<zahl>-k.mp3 mit Kokoro-82M (neuronale Sprachsynthese, Apache 2.0).

Die Aussprache steht direkt als Lautschrift (IPA) da. Kurzform wie im Dojo: Endvokal weggelassen
(„iʨ“ = itsch, „ɾok“ = rok, „haʨ“ = hatsch), kurze Zahlen gedehnt („niː“), Sieben als „ʨi“ (tschi).
Stimme: jm_kumo (männlich). Die weiblichen Stimmen hängten hörbare Laute an und wurden verworfen.

Vorbereitung (Ordner frei wählbar, Pfad in KOKORO angeben):
  python3 -m venv venv && venv/bin/pip install onnxruntime numpy
  B=https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main
  curl -L -o model.onnx $B/onnx/model.onnx; curl -L -o jm_kumo.bin $B/voices/jm_kumo.bin
  curl -L -o config.json https://huggingface.co/hexgrad/Kokoro-82M/resolve/main/config.json
Aufruf: KOKORO=/pfad venv/bin/python tools/make-count-audio-kokoro.py   (braucht ffmpeg)
"""
import json, os, subprocess, numpy as np, onnxruntime as ort
K = os.environ.get("KOKORO", ".")
VOCAB = json.load(open(os.path.join(K, "config.json")))["vocab"]
SESS = ort.InferenceSession(os.path.join(K, "model.onnx"))
VOICE = np.fromfile(os.path.join(K, "jm_kumo.bin"), dtype=np.float32).reshape(-1, 256)
KURZ = ["iʨ", "niː", "saɴ", "ɕiː", "ɡoː", "ɾok", "ʨi", "haʨ", "kɯː", "ʥɯː"]
OUT = os.path.join(os.path.dirname(__file__), "..", "audio")

def tts(ph, speed=0.9):
    ids = [VOCAB[c] for c in ph]
    return SESS.run(None, {"input_ids": np.array([[0] + ids + [0]], dtype=np.int64),
                           "style": VOICE[len(ids)][None], "speed": np.array([speed], dtype=np.float32)})[0][0]

def trim(w, thr=0.02):  # Stille vorne und hinten entfernen, 10 ms davor und 20 ms danach stehen lassen
    idx = np.where(np.abs(w) > thr * np.abs(w).max())[0]
    return w[max(0, idx[0] - 240): idx[-1] + 480]

for k, ph in enumerate(KURZ, 1):
    w = trim(tts(ph + "."))
    pcm = (np.clip(w, -1, 1) * 32767).astype(np.int16).tobytes()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-",
                    "-af", "afade=t=out:st=%.3f:d=0.03,loudnorm=I=-16:TP=-1.5,aresample=24000" % max(0, len(w) / 24000 - 0.03),
                    "-ac", "1", "-b:a", "48k", os.path.join(OUT, f"count-{k}-k.mp3")], input=pcm, check=True)
    print(k, ph, f"{len(w)/24000:.2f}s")
