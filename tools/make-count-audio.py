#!/usr/bin/env python3
"""Erzeugt die Zähl-Aufnahmen in audio/ mit Open JTalk (freie japanische Sprachsynthese).

Kurz-Variante: Bei ichi, roku, hachi wird der letzte Vokal abgeschnitten (wie die
Entstimmung im Dojo: „itsch“, „rok“). Einsilbige Zahlen werden gedehnt („nii“, „goo“).
Sieben spricht der Verein „tschi“ (ohne „shi“), deshalb nur „チ“.
Lang-Variante: unverändert zum Vergleich.

Braucht: apt-get install open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001 ffmpeg
Aufruf: python3 tools/make-count-audio.py
"""
import os, re, subprocess, tempfile, wave, struct
DIC = "/var/lib/mecab/dic/open-jtalk/naist-jdic"
VOICE = "/usr/share/hts-voice/nitech-jp-atr503-m001/nitech_jp_atr503_m001.htsvoice"
# (Datei, Lehrbuch-Text, Kurz-Text, letzten Vokal abschneiden)
NUMS = [("1","イチ","イチ",True),("2","ニ","ニー",False),("3","サン","サン",False),("4","シ","シイ",False),("5","ゴ","ゴー",False),
        ("6","ロク","ロク",True),("7","シチ","チ",False),("8","ハチ","ハチ",True),("9","ク","クー",False),("10","ジュウ","ジュウ",False)]
OUT = os.path.join(os.path.dirname(__file__), "..", "audio")

def synth(text, wav):
    tr = wav + ".txt"
    subprocess.run(["open_jtalk","-x",DIC,"-m",VOICE,"-r","1.05","-ow",wav,"-ot",tr], input=text.encode(), check=True)
    # Abschnitt „Output label“: Startzeit Endzeit Kontext (Zeiten in 100 ns, Phonem zwischen „-“ und „+“)
    segs = []
    for line in open(tr, encoding="utf-8", errors="ignore").read().split("[Output label]")[1].split("\n\n")[0].strip().splitlines():
        a, b, ctx = line.split(" ", 2)
        segs.append((re.search(r"-([^+]+)\+", ctx).group(1), int(a) / 1e7, int(b) / 1e7))
    return segs

def make(text, cut, out):
    with tempfile.TemporaryDirectory() as d:
        wav = os.path.join(d, "a.wav"); segs = synth(text, wav)
        speech = [x for x in segs if x[0] not in ("sil", "pau")]
        start = speech[0][1]
        if cut:  # letzten Vokal bis auf 15 ms entfernen, kurz ausblenden
            end = speech[-1][1] + 0.015
        else:
            end = speech[-1][2]
        fade = 0.03 if cut else 0.05
        s0 = max(0, start - 0.02); L = end - s0
        subprocess.run(["ffmpeg","-v","error","-y","-i",wav,
                        "-af",f"atrim={s0:.3f}:{end:.3f},asetpts=PTS-STARTPTS,afade=t=out:st={max(0,L-fade):.3f}:d={fade},loudnorm=I=-16:TP=-1.5,aresample=24000",
                        "-ac","1","-b:a","48k",out], check=True)
        return [(p, round(a, 3), round(b, 3)) for p, a, b in speech]

os.makedirs(OUT, exist_ok=True)
for f, lang, kurz, cut in NUMS:
    a = make(lang, False, os.path.join(OUT, f"count-{f}-lang.mp3"))
    b = make(kurz, cut, os.path.join(OUT, f"count-{f}-kurz.mp3"))
    print(f, " ".join(p for p, *_ in a), "|", " ".join(p for p, *_ in b), "| Schnitt" if cut else "")
