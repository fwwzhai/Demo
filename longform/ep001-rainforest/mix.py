# python3 mix.py : VO + sparse SFX + quiet forest/night ambience -> soundtrack.m4a (-14 LUFS)
import json, os, subprocess, sys
import numpy as np
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', '..', 'tools'))
import sfx as X
SR = X.SR; tl = json.load(open(f'{D}/timeline.json')); T = tl[-1]['start'] + tl[-1]['dur'] + .5
def load(p):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)
rng = np.random.default_rng(3)
def birds(d):                                      # sparse chirps over a soft leaf-noise bed
    out = X.bp(rng.standard_normal(int(d * SR)), 300, 2500) * .02; t = .5
    while t < d - 1:
        f = 2400 + rng.random() * 1800
        for k in range(rng.integers(2, 5)):
            ch = X.osc(X.glide(f, f * 1.25, .07)) * X.env(.07, .004, .03) * .12; i = int((t + k * .11) * SR); out[i:i + len(ch)] += ch[:len(out) - i]
        t += 2.5 + rng.random() * 5
    return out
SFX = dict(pop=X.pop(700) * .5, whoosh=X.whoosh(.5) * .5, ding=X.ding() * .4, boing=X.boing() * .6, sad=X.sad_trombone() * .5,
           crickets=X.crickets(2.0) * .5, rimshot=X.rimshot() * .6, boom=X.boom() * .7)
m = X.Mix(T)
night = next(r['start'] for r in tl if r['i'] == 56)       # 8 PM chapter
m.add('amb', birds(night), 0, .9); m.add('amb', X.crickets(T - night) * .25, night, 1)
for r in tl:
    m.add('talk', load(f"{D}/vo/{r['i']:03d}.mp3") * 1.8, r['start'] + .18)
    if r['sfx']: m.add('fx', SFX[r['sfx']], r['start'] + (.05 if r['sfx'] in ('pop', 'whoosh') else r['vo'] + .1), .8)
m.render(f'{D}/soundtrack.m4a'); print('soundtrack', round(T, 1), 's')
