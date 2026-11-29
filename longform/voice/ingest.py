# python3 ingest.py <recording(s)> --out <vo dir> --prefix <name_> --n <lines>
# Owner's own voice -> cleaned, levelled, split one file per script line (NN.mp3), ready for the build.
#  - ONE file with pauses (~2 s) between lines: split on the n-1 longest pauses.
#  - OR one file per line (01.m4a, 02.m4a, ...): each is cleaned and renumbered in order.
import sys, os, re, subprocess, argparse
a = argparse.ArgumentParser(); a.add_argument('files', nargs='+'); a.add_argument('--out', required=True); a.add_argument('--prefix', default=''); a.add_argument('--n', type=int, required=True); a.add_argument('--start', type=int, default=0)
A = a.parse_args(); os.makedirs(A.out, exist_ok=True)
CLEAN = 'highpass=f=90,arnndn=m=' + os.path.join(os.path.dirname(os.path.abspath(__file__)), 'models', 'sh.rnnn') + ':mix=0.95,afftdn=nf=-30:nr=12,agate=threshold=0.02:ratio=3:attack=5:release=120,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-1.5:LRA=9'  # RNNoise (fan/aircon) + gate
def run(*c): return subprocess.run(c, capture_output=True, text=True, check=True)
def dur(p): return float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p).stdout)
def export(src, ss, to, k):
    out = f'{A.out}/{A.prefix}{k + A.start:0{3 if A.prefix == "" else 2}d}.mp3'
    run('ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{ss:.3f}', '-to', f'{to:.3f}', '-i', src, '-af', CLEAN + ',afade=t=in:d=0.03', '-ar', '48000', '-ac', '1', '-b:a', '160k', out)
    return out
if len(A.files) == A.n:                                      # one file per line
    for k, f in enumerate(sorted(A.files)): print(export(f, 0, dur(f), k), round(dur(f), 2))
    sys.exit()
src = A.files[0]                                              # one continuous take: find pauses
log = subprocess.run(['ffmpeg', '-i', src, '-af', 'silencedetect=noise=-35dB:d=1.2', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
gaps = [(e - s, s, e) for s, e in zip(st, en) if s > 0.3 and e < dur(src) - 0.3]
if len(gaps) < A.n - 1: sys.exit(f'found only {len(gaps) + 1} lines (expected {A.n}). Leave a clear 1-second pause between lines and re-record, or send one file per line.')
cuts = sorted(sorted(gaps, reverse=True)[:A.n - 1], key=lambda g: g[1])
if len(gaps) > A.n - 1: print(f'note: {len(gaps) + 1} pauses found, used the {A.n - 1} longest. Check the lines if there were retakes.')
start = max(0, (st[0] if st and st[0] < 0.3 and en else 0)); bounds = []
t0 = en[0] if st and st[0] < 0.3 else 0
for g in cuts: bounds.append((t0, g[1] + .12)); t0 = g[2] - .12
bounds.append((t0, dur(src)))
for k, (s, e) in enumerate(bounds): print(export(src, max(0, s - .05), e, k), round(e - s, 2))
