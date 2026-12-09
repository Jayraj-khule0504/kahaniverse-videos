# prep.py EP  -> build/epNN/{mix.m4a,data.json}
# Speeds narration up like EP9, caps long pauses, aligns script phrases to speech,
# synthesizes a tanpura/pad/drum bed + transition whooshes, mixes and loudness-normalizes.
import sys, re, json, subprocess, os
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from scripts import S

EP = int(sys.argv[1])
FILES = {9: 'New tts node.mp3', 10: 'New tts node (1).mp3', 11: 'New tts node (2).mp3', 12: 'New tts node (3).mp3',
         13: 'New tts node (4).mp3', 14: 'New tts node (5).mp3', 15: 'New tts node (6).mp3'}
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'build', f'ep{EP}'); os.makedirs(OUT, exist_ok=True)
SR = 44100; TEMPO = 1.12; LEAD = 0.55; GAP = 0.30; ENDCARD = 2.4

def load(f):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
                                        capture_output=True).stdout, np.int16).astype(np.float32) / 32768

raw = load(os.path.join(HERE, 'zip', FILES.get(EP, f'ep{EP}.mp3')))
# --- speech segments via RMS (10ms frames)
fr = SR // 100; n = len(raw) // fr
rms = np.sqrt((raw[:n * fr].reshape(n, fr) ** 2).mean(1)) + 1e-9
db = 20 * np.log10(rms)
voiced = db > -38
# silences >= 0.3s
segs = []; i = 0
while i < n:
    if voiced[i]:
        j = i
        while j < n and (voiced[j] or (j + 30 < n and voiced[j:j + 30].any())): j += 1
        segs.append([i, j]); i = j
    else: i += 1
segs = [s for s in segs if s[1] - s[0] > 8]
# --- rebuild with capped gaps
pieces = []; mapping = []  # (src_start, src_end, dst_start) in seconds before tempo
cur = 0.0; pad = int(0.04 * SR)
for k, (a, b) in enumerate(segs):
    s0 = max(0, a * fr - pad); s1 = min(len(raw), b * fr + pad)
    chunk = raw[s0:s1]
    mapping.append((s0 / SR, s1 / SR, cur))
    pieces.append(chunk); cur += len(chunk) / SR
    if k < len(segs) - 1:
        gsrc = (segs[k + 1][0] - b) / 100
        g = min(GAP, gsrc); pieces.append(np.zeros(int(g * SR), np.float32)); cur += g
voice = np.concatenate(pieces)
tmp = os.path.join(OUT, 'v_tight.wav')
import wave
def wwav(p, x):
    x = np.clip(x, -1, 1); w = wave.open(p, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()
wwav(tmp, voice)
vfast = os.path.join(OUT, 'v_fast.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', f'atempo={TEMPO}', '-ar', str(SR), '-ac', '1', vfast], check=True)
vf = load(vfast)
# segment times in output timeline
seg_out = [(m[2] / TEMPO + LEAD, (m[2] + (m[1] - m[0])) / TEMPO + LEAD) for m in mapping]
seg_out = [(a + 0.04 / TEMPO, b - 0.04 / TEMPO) for a, b in seg_out]
# finer units for alignment: gaps >= 0.08s in the sped-up voice
nf = len(vf) // fr; r2 = 20 * np.log10(np.sqrt((vf[:nf * fr].reshape(nf, fr) ** 2).mean(1)) + 1e-9)
thr = np.percentile(r2[r2 > -60], 30) if (r2 > -60).any() else -40
vo = r2 > max(-42, thr - 6)
units = []; i = 0
while i < nf:
    if vo[i]:
        j = i
        while j < nf and (vo[j] or (j + 8 < nf and vo[j:j + 8].any())): j += 1
        if j - i > 4: units.append((i / 100 + LEAD, j / 100 + LEAD))
        i = j
    else: i += 1
seg_out = units

# --- script phrases
txt = S[EP]
paras = [p.strip() for p in re.split(r'\n\s*\n', txt) if p.strip()]
if EP == 9: paras = [txt]
phrases = []  # (para_idx, text)
for pi, p in enumerate(paras):
    parts = re.findall(r'[^…।?!,—]+[…।?!,—]*', p)
    buf = ''
    for part in parts:
        part = part.strip()
        if not part: continue
        if part.endswith('—') and len(buf + part) < 14: buf += part + ' '; continue
        phrases.append([pi, (buf + part).strip()]); buf = ''
    if buf: phrases[-1][1] += ' ' + buf.strip()
# merge very short phrases into next within paragraph
merged = []
for pi, t in phrases:
    if merged and merged[-1][0] == pi and len(re.sub(r'\W', '', merged[-1][1])) < 7:
        merged[-1][1] += ' ' + t
    else: merged.append([pi, t])
phrases = merged
L = np.array([len(re.sub(r'[\s…।?!,—]', '', t)) for _, t in phrases], float)
# --- DP: assign phrase boundaries to gaps between speech segments
G = len(seg_out) - 1; P = len(phrases)
spd = np.array([b - a for a, b in seg_out]); cs = np.concatenate([[0], np.cumsum(spd)]); tot = cs[-1]
cl = np.concatenate([[0], np.cumsum(L)]) / L.sum()
# boundary k (after phrase k, k=0..P-2) -> gap index g (after segment g): fraction cs[g+1]/tot
INF = 1e18
rate = tot / L.sum()
def cost(k, s0, e0):  # phrase k spans segments s0..e0
    d = cs[e0 + 1] - cs[s0]; exp = L[k] * rate
    return (d - exp) ** 2 / exp
# dp[k][e] = best cost with phrase k ending at segment e
dp = np.full((P, G + 1), INF); bk = np.zeros((P, G + 1), int)
for e in range(G + 1): dp[0, e] = cost(0, 0, e)
for k in range(1, P):
    for e in range(k, G + 1):
        best = INF; arg = 0
        for pe in range(k - 1, e):
            v = dp[k - 1, pe] + cost(k, pe + 1, e)
            if v < best: best, arg = v, pe
        dp[k, e] = best; bk[k, e] = arg
ends = [G]
for k in range(P - 1, 0, -1): ends.append(bk[k, ends[-1]])
ends = ends[::-1]; starts = [0] + [e + 1 for e in ends[:-1]]
ph = []
for k in range(P):
    a = seg_out[starts[k]][0]; b = seg_out[ends[k]][1]
    ph.append({'p': phrases[k][0], 'text': phrases[k][1], 't0': round(a, 3), 't1': round(b, 3)})
# --- captions: split long phrases
caps = []
for k, x in enumerate(ph):
    nxt = ph[k + 1]['t0'] if k + 1 < len(ph) else x['t1'] + 0.6
    words = x['text'].split()
    if len(x['text']) > 34 and len(words) >= 4:
        cl2 = np.cumsum([len(w) + 1 for w in words])
        POST = {'को','में','से','की','का','के','ने','पर','तक','हो','है','था','थे','थी','दिया','गया','गए'}
        cand = [h for h in range(1, len(words)) if words[h] not in POST]
        half = min(cand, key=lambda h: abs(cl2[h - 1] - cl2[-1] / 2)) if cand else len(words) // 2
        w1, w2 = ' '.join(words[:half]), ' '.join(words[half:])
        tm = x['t0'] + (x['t1'] - x['t0']) * len(w1) / len(x['text'])
        caps.append({'p': x['p'], 'text': w1, 't0': x['t0'], 't1': tm})
        caps.append({'p': x['p'], 'text': w2, 't0': tm, 't1': nxt})
    else:
        caps.append({'p': x['p'], 'text': x['text'], 't0': x['t0'], 't1': nxt})
for k in range(len(caps) - 1): caps[k]['t1'] = caps[k + 1]['t0']
speech_end = ph[-1]['t1']; DUR = round(speech_end + 0.5 + ENDCARD, 2)
caps[-1]['t1'] = round(speech_end + 0.5, 3)
# paragraph spans (scene times): start at first caption of paragraph; first scene starts at 0
pspan = []
for pi in range(len(paras)):
    cc = [c for c in caps if c['p'] == pi]
    pspan.append([cc[0]['t0'], cc[-1]['t1']])
pspan[0][0] = 0.0
for i in range(len(pspan) - 1): pspan[i][1] = pspan[i + 1][0]
pspan[-1][1] = round(speech_end + 0.5, 3)

# --- music bed
T = int(DUR * SR); t = np.arange(T) / SR
rng = np.random.default_rng(EP)
music = np.zeros(T, np.float32)
base = 138.6  # C#3 (Sa)
def pluck(f0, at, dur=2.6, amp=0.16):
    i0 = int(at * SR); m = min(T - i0, int(dur * SR))
    if m <= 0: return
    tt = np.arange(m) / SR; y = np.zeros(m)
    for h in range(1, 14):
        y += (1 / h) * np.sin(2 * np.pi * f0 * h * tt * (1 + 0.0004 * h)) * np.exp(-tt * (0.9 + 0.35 * h))
    y *= (1 - np.exp(-tt * 200)) * amp
    music[i0:i0 + m] += y.astype(np.float32)
cyc = 2.4; seq = [base * 0.75, base, base, base * 0.5]  # Pa Sa Sa Sa(low)
k = 0; tm = 0.2
while tm < DUR:
    pluck(seq[k % 4], tm); tm += cyc / 4; k += 1
# pad (minor-ish chord, slow swell)
pad_ = np.zeros(T)
for f, a in [(base / 2, 0.05), (base * 0.75, 0.03), (base * 1.2, 0.02), (base, 0.03)]:
    pad_ += a * np.sin(2 * np.pi * f * t + rng.random() * 6) * (0.75 + 0.25 * np.sin(2 * np.pi * t / 7 + rng.random() * 6))
music += pad_.astype(np.float32)
# soft drum pulse (dhum) every 1.2s after hook
def thump(at, amp=0.35, f=62):
    i0 = int(at * SR); m = min(T - i0, int(0.6 * SR))
    if m <= 0: return
    tt = np.arange(m) / SR
    y = np.sin(2 * np.pi * (f * tt + 25 * (1 - np.exp(-tt * 18)) / 18)) * np.exp(-tt * 7) * amp
    music[i0:i0 + m] += y.astype(np.float32)
for pi in range(1, len(paras) - 1):
    a, b = pspan[pi]; x = a
    while x < b - 0.2: thump(x, 0.22); thump(x + 0.6, 0.12, 75); x += 1.2
# whoosh + boom at scene changes, swell at end card
def whoosh(at, amp=0.12, d=0.7):
    i0 = int(max(0, at - d * 0.7) * SR); m = min(T - i0, int(d * SR))
    if m <= 0: return
    nz = rng.standard_normal(m); tt = np.arange(m) / m
    # crude band sweep: moving average with shrinking window
    y = np.convolve(nz, np.ones(12) / 12, 'same') - np.convolve(nz, np.ones(60) / 60, 'same')
    y *= np.sin(np.pi * tt) ** 2 * amp
    music[i0:i0 + m] += y.astype(np.float32)
for pi in range(1, len(paras)):
    whoosh(pspan[pi][0]); thump(pspan[pi][0], 0.3, 48)
# end swell + bell
endt = speech_end + 0.5
sw = np.clip((t - endt + 0.3) / 0.6, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
music += (0.08 * sw * (np.sin(2 * np.pi * base * t) + 0.6 * np.sin(2 * np.pi * base * 1.5 * t))).astype(np.float32)
pluck(base * 2, endt, 3, 0.25); pluck(base * 3, endt + 0.05, 3, 0.12)
# fade in/out
music *= np.clip(t / 1.0, 0, 1) * np.clip((DUR - t) / 0.6, 0, 1)
# --- place voice, duck music
V = np.zeros(T, np.float32); i0 = int(LEAD * SR); m = min(len(vf), T - i0); V[i0:i0 + m] = vf[:m]
V /= (np.sqrt(np.mean(V[V != 0] ** 2)) + 1e-9); V *= 0.12
env = np.convolve(np.abs(V), np.ones(int(0.25 * SR)) / int(0.25 * SR), 'same')
duck = 1 - 0.55 * np.clip(env / (env.max() * 0.35), 0, 1)
music /= (np.abs(music).max() + 1e-9); music *= 0.32 * duck
mix = V + music
mixwav = os.path.join(OUT, 'mix.wav'); wwav(mixwav, mix / max(1, np.abs(mix).max() * 1.02))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mixwav, '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-ar', '48000',
                '-c:a', 'aac', '-b:a', '192k', os.path.join(OUT, 'mix.m4a')], check=True)
json.dump({'ep': EP, 'dur': DUR, 'paras': pspan, 'caps': caps, 'phrases': ph, 'speech_end': speech_end},
          open(os.path.join(OUT, 'data.json'), 'w'), ensure_ascii=False, indent=1)
print(f'EP{EP}: raw {len(raw)/SR:.1f}s -> dur {DUR}s, {len(segs)} segs, {len(ph)} phrases, {len(caps)} caps')
for c in caps: print(f"  {c['p']:2d} {c['t0']:6.2f}-{c['t1']:6.2f} {c['text']}")
