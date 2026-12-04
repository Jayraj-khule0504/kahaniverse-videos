# timings_from_video.py EP VIDEO OUTDIR
# Rebuilds data.json (caption + paragraph timings) for an episode that was already
# rendered by the EP8 engine, by detecting when the white caption text changes in the
# video. Caption texts are re-derived from scripts.py exactly like prep.py does, so the
# new render can reuse the old narration/music track (no new TTS needed).
import sys, os, re, json, subprocess
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ep8-style'))
from scripts import S

EP, VIDEO, OUT = int(sys.argv[1]), sys.argv[2], sys.argv[3]
ENDCARD = 2.4
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', VIDEO],
                           capture_output=True, text=True).stdout)

# ---- caption texts (same rules as prep.py)
txt = S[EP]
paras = [p.strip() for p in re.split(r'\n\s*\n', txt) if p.strip()]
phrases = []
for pi, p in enumerate(paras):
    parts = re.findall(r'[^…।?!,—]+[…।?!,—]*', p); buf = ''
    for part in parts:
        part = part.strip()
        if not part: continue
        if part.endswith('—') and len(buf + part) < 14: buf += part + ' '; continue
        phrases.append([pi, (buf + part).strip()]); buf = ''
    if buf: phrases[-1][1] += ' ' + buf.strip()
merged = []
for pi, t in phrases:
    if merged and merged[-1][0] == pi and len(re.sub(r'\W', '', merged[-1][1])) < 7: merged[-1][1] += ' ' + t
    else: merged.append([pi, t])
POST = {'को', 'में', 'से', 'की', 'का', 'के', 'ने', 'पर', 'तक', 'हो', 'है', 'था', 'थे', 'थी', 'दिया', 'गया', 'गए'}
caps = []
for pi, t in merged:
    words = t.split()
    if len(t) > 34 and len(words) >= 4:
        cl2 = np.cumsum([len(w) + 1 for w in words])
        cand = [h for h in range(1, len(words)) if words[h] not in POST]
        half = min(cand, key=lambda h: abs(cl2[h - 1] - cl2[-1] / 2)) if cand else len(words) // 2
        caps.append([pi, ' '.join(words[:half])]); caps.append([pi, ' '.join(words[half:])])
    else: caps.append([pi, t])
N = len(caps)

# ---- detect caption changes: near-white pixel mask in the caption band
FPS = 25; Wd, Hd = 270, 130
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', VIDEO, '-vf', f'fps={FPS},crop=1080:520:0:200,scale={Wd}:{Hd}',
                      '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, Hd, Wd, 3).astype(int)
mask = (fr.min(axis=3) > 215)
on = mask.sum(axis=(1, 2))
diff = np.array([0] + [(mask[i] ^ mask[i - 1]).sum() for i in range(1, len(mask))])
# a caption change = big diff after a quiet stretch; choose the N-1 strongest separated peaks
end_t = dur - ENDCARD
cand = []
for i in range(2, len(diff) - 2):
    if diff[i] == diff[max(0, i - 3):i + 4].max() and diff[i] > 40 and 1.0 < i / FPS < end_t - 0.3:
        cand.append((diff[i], i))
cand.sort(reverse=True)
picked = []
for d, i in cand:
    if all(abs(i - j) > 0.45 * FPS for j in picked): picked.append(i)
    if len(picked) == N - 1: break
picked.sort()
if len(picked) != N - 1:
    sys.exit(f'found {len(picked)} changes, expected {N - 1}')
# first caption starts where text first appears
first = next(i for i in range(len(on)) if on[i] > 30) / FPS
starts = [round(first, 3)] + [round(i / FPS - 0.04, 3) for i in picked]
out_caps = []
for k, (pi, t) in enumerate(caps):
    t1 = starts[k + 1] if k + 1 < N else round(end_t, 3)
    out_caps.append({'p': pi, 'text': t, 't0': starts[k], 't1': t1})
pspan = []
for pi in range(len(paras)):
    cc = [c for c in out_caps if c['p'] == pi]; pspan.append([cc[0]['t0'], cc[-1]['t1']])
pspan[0][0] = 0.0
for i in range(len(pspan) - 1): pspan[i][1] = pspan[i + 1][0]
os.makedirs(OUT, exist_ok=True)
json.dump({'ep': EP, 'dur': round(dur, 2), 'paras': pspan, 'caps': out_caps, 'speech_end': round(end_t - 0.5, 3)},
          open(os.path.join(OUT, 'data.json'), 'w'), ensure_ascii=False, indent=1)
for c in out_caps: print(f"{c['p']:2d} {c['t0']:6.2f}-{c['t1']:6.2f} {c['text']}")
