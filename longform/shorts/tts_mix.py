# python3 tts_mix.py tts | mix   (Eric -5%; mix = VO + quiet forest bed + pop on the hook) -> <id>.mp4
import ssl, sys, json, os, asyncio, subprocess, edge_tts, edge_tts.communicate as c
c._SSL_CTX = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
D = os.path.dirname(os.path.abspath(__file__)); os.makedirs(f'{D}/vo', exist_ok=True)
lines = json.loads(subprocess.run(['node', '-e', "require('../ink.js');global.window=global;require('../ep001-rainforest/episode.js');global.EP1=EP;require('../ep002-tigers/episode.js');global.EP2=EP;require('../geo/world.js');require('../geo/geo.js');require('../geo/geoshorts.js');require('./shorts.js');console.log(JSON.stringify(SHORTS.map(s=>[s.id,s.rows.map(r=>r.vo)])))"], cwd=D, capture_output=True, text=True, check=True).stdout)
if sys.argv[1] == 'tts':
    async def one(f, t):
        if os.path.exists(f) and os.path.getsize(f) > 1000: return
        for k in range(4):
            try: await edge_tts.Communicate(t, 'en-US-EricNeural', rate='-5%').save(f); return
            except Exception: await asyncio.sleep(2 + 2 * k)
    async def main(): await asyncio.gather(*(one(f'{D}/vo/{sid}_{i:02d}.mp3', t) for sid, rows in lines for i, t in enumerate(rows)))
    asyncio.run(main()); print('tts ok')
else:
    sys.path.insert(0, os.path.join(D, '..', '..', 'tools')); import sfx as X, numpy as np
    def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(X.SR), '-'], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
    for sid, rows in lines:
        if os.environ.get('ONLY') and not sid.startswith(os.environ['ONLY']): continue
        tl = json.load(open(f'{D}/{sid}.timeline.json')); T = tl[-1]['start'] + tl[-1]['dur']; m = X.Mix(T)
        m.add('amb', X.bp(np.random.default_rng(1).standard_normal(int(T * X.SR)), 300, 2500) * .02, 0)
        m.add('fx', X.pop(700) * .4, .02)
        for r in tl: m.add('talk', load(f"{D}/vo/{sid}_{r['i']:02d}.mp3") * 1.8, r['start'] + .1)
        m.render(f'{D}/{sid}.m4a')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{D}/{sid}-video.mp4', '-i', f'{D}/{sid}.m4a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', f'{D}/{sid}.mp4'], check=True)
        print(sid, round(T, 1), 's')
