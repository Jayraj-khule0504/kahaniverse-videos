# fake_data.py EP -> build/cuteNN/data.json with proportional caption timings (layout previews only)
import sys, os, re, json
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ep8-style'))
from scripts import S
EP = int(sys.argv[1]); txt = S[EP]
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
POST = {'को','में','से','की','का','के','ne','पर','तक','हो','है','था','थे','थी','दिया','गया','गए'}
caps = []
for pi, t in merged:
    w = t.split()
    if len(t) > 34 and len(w) >= 4:
        cl = np.cumsum([len(x) + 1 for x in w]); cand = [h for h in range(1, len(w)) if w[h] not in POST]
        h = min(cand, key=lambda h: abs(cl[h-1] - cl[-1]/2)) if cand else len(w)//2
        caps += [[pi, ' '.join(w[:h])], [pi, ' '.join(w[h:])]]
    else: caps.append([pi, t])
L = np.array([len(c[1]) for c in caps], float); speech = 52.0; t = 0.55; out = []
for (pi, tx), l in zip(caps, L):
    d = speech * l / L.sum(); out.append({'p': pi, 'text': tx, 't0': round(t, 3), 't1': round(t + d, 3)}); t += d
pspan = []
for pi in range(len(paras)):
    cc = [c for c in out if c['p'] == pi]; pspan.append([cc[0]['t0'], cc[-1]['t1']])
pspan[0][0] = 0.0
for i in range(len(pspan) - 1): pspan[i][1] = pspan[i + 1][0]
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'build', f'cute{EP}'); os.makedirs(D, exist_ok=True)
json.dump({'ep': EP, 'dur': round(t + 3, 2), 'paras': pspan, 'caps': out, 'speech_end': round(t, 3)}, open(os.path.join(D, 'data.json'), 'w'), ensure_ascii=False, indent=1)
print(len(out), 'caps', len(paras), 'paras')
