# python3 align.py <recording> <lines.json> --out <dir> [--prefix p] [--digits 3] [--start 0]
# Owner's natural read (no long pauses needed) -> one clean file per script line.
# 1) pocketsphinx forced alignment of the script words  2) cut between lines, snapped to the nearest real pause
# 3) same clean-up chain as ingest.py. Small rewording by the reader is tolerated (cuts snap to pauses).
import sys, os, re, json, subprocess, argparse
from pocketsphinx import Decoder
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split()
def card(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ('' if n % 10 == 0 else ' ' + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' and ' + card(n % 100))
    return card(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else ' ' + card(n % 1000))
def year(n):
    if 2000 <= n < 2010: return 'two thousand' + ('' if n == 2000 else ' ' + ONES[n - 2000])
    h, t = divmod(n, 100); return card(h) + ' ' + ('hundred' if t == 0 else ('oh ' + ONES[t] if t < 10 else card(t)))
def num2words(n, to='cardinal'): return year(n) if to == 'year' else card(n)
a = argparse.ArgumentParser(); a.add_argument('rec'); a.add_argument('lines'); a.add_argument('--out', required=True)
a.add_argument('--prefix', default=''); a.add_argument('--digits', type=int, default=3); a.add_argument('--start', type=int, default=0)
A = a.parse_args(); os.makedirs(A.out, exist_ok=True)
CLEAN = 'highpass=f=90,arnndn=m=' + os.path.join(os.path.dirname(os.path.abspath(__file__)), 'models', 'sh.rnnn') + ':mix=0.95,afftdn=nf=-30:nr=12,agate=threshold=0.02:ratio=3:attack=5:release=120,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-1.5:LRA=9'  # RNNoise (fan/aircon) + gate
lines = json.load(open(A.lines))
# words the US dictionary lacks -> phonetic stand-ins (only used for alignment, never shown)
SUBS = {'niah': 'nee ah', 'sarawak': 'sa ra wack', 'champawat': 'champ a what', 'sundarbans': 'sun der bans', 'bonbibi': 'bon bee bee', 'harimau': 'harry mow',
        'belang': 'bell ang', 'dato': 'dah toe', 'hutan': 'hoo tan', 'keramat': 'ker ah mat', 'biawak': 'bee ah walk', 'iban': 'ee bahn', 'jadian': 'jah dee an',
        'corbett': 'cor bet', 'sumatra': 'sue mah tra', 'papua': 'pa poo ah', 'mercator': 'mer kay tor', 'prowled': 'prowl', "tiger's": 'tigers', 'kinda': 'kind of', 'kilos': 'key lows'}
def words(t):
    t = t.lower().replace('-', ' ')
    t = re.sub(r"(\d+)s\b", lambda m: re.sub(r'y$', 'ie', num2words(int(m.group(1)), to='year')) + 's', t)
    t = re.sub(r"\d+", lambda m: num2words(int(m.group(0)), to='year' if 1000 < int(m.group(0)) < 2100 else 'cardinal'), t)
    out = []
    for w in re.findall(r"[a-z']+", t.replace(',', ' ')):
        out += SUBS.get(w, w).split()
    return out
pcm = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', A.rec, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
dec = Decoder(samprate=16000, loglevel='ERROR')
per_line = [[w for w in words(l) if dec.lookup_word(w)] for l in lines]
text = ' '.join(w for ws in per_line for w in ws)
dec.set_align_text(text); dec.start_utt(); dec.process_raw(pcm, full_utt=True); dec.end_utt()
dec.set_alignment(); dec.start_utt(); dec.process_raw(pcm, full_utt=True); dec.end_utt()
al = [(w.name, w.start / 100, (w.start + w.duration) / 100) for w in dec.get_alignment() if w.name not in ('<s>', '</s>', '<sil>', '[NOISE]')]
al = [x for x in al if not x[0].startswith('+')]
total = len(pcm) / 32000
# pauses for snapping
log = subprocess.run(['ffmpeg', '-i', A.rec, '-af', 'silencedetect=noise=-30dB:d=0.25', '-f', 'null', '-'], capture_output=True, text=True).stderr
S = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]; E = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
mids = [((s + e) / 2, s, e) for s, e in zip(S, E)]
k = 0; spans = []
for ws in per_line:
    n = len(ws); seg = al[k:k + n]; k += n
    spans.append((seg[0][1], seg[-1][2]) if seg else None)
assert len(al) >= k - 2, f'alignment returned {len(al)} words for {k}'
cuts = []
for i in range(len(spans) - 1):
    end_i, start_n = spans[i][1], spans[i + 1][0]; guess = (end_i + start_n) / 2
    near = [m for m in mids if abs(m[0] - guess) < 0.9]
    cuts.append(min(near, key=lambda m: abs(m[0] - guess))[0] if near else guess)
bounds = list(zip([0.0] + cuts, cuts + [total]))
for i, (s, e) in enumerate(bounds):
    out = f'{A.out}/{A.prefix}{i + A.start:0{A.digits}d}.mp3'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{max(0, s - .02):.3f}', '-to', f'{e:.3f}', '-i', A.rec, '-af', CLEAN + ',silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.02', '-ar', '48000', '-ac', '1', '-b:a', '160k', out], check=True)
    sp = spans[i]; print(f'{i + A.start:3d} cut {s:7.2f}-{e:7.2f} | words {sp[0]:7.2f}-{sp[1]:7.2f}  {lines[i][:50]}' if sp else f'{i + A.start:3d} {s:7.2f}-{e:7.2f} (no words aligned)')
