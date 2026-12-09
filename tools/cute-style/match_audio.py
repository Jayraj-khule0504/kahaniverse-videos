# match_audio.py FILE... — copies downloaded ElevenLabs MP3s to ../ep8-style/zip/epNN.mp3 by matching duration
import sys, subprocess, shutil, os
DUR = {16: 59.84, 17: 61.76, 18: 56.16, 19: 61.04, 20: 61.68, 21: 59.2, 22: 58.56, 23: 58.4, 24: 59.76, 25: 55.28, 26: 58.8, 27: 51.2, 28: 60.08, 29: 59.36}
Z = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ep8-style', 'zip'); os.makedirs(Z, exist_ok=True)
for f in sys.argv[1:]:
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
    ep, dd = min(DUR.items(), key=lambda kv: abs(kv[1] - d))
    if abs(dd - d) > 0.15: print('NO MATCH', f, d); continue
    shutil.copy(f, os.path.join(Z, f'ep{ep}.mp3')); print(f'{f} ({d:.2f}s) -> EP{ep}')
