# python3 tts_all.py : VO for every row -> vo/NNN.mp3 + vo/durations.json (edge-tts, en-US-BrianNeural)
import ssl, json, asyncio, subprocess, os, edge_tts, edge_tts.communicate as c
c._SSL_CTX = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
VOICE, RATE = os.environ.get('VOICE', 'en-US-EricNeural'), os.environ.get('RATE', '-3%')  # channel voice: Eric (EP1 used Brian +4%)
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'vo'); lines = json.load(open(f'{D}/lines.json')); sem = asyncio.Semaphore(4)
async def one(i, t):
    out = f'{D}/{i:03d}.mp3'
    if os.path.exists(out) and os.path.getsize(out) > 1000: return
    async with sem:
        for k in range(4):
            try: await edge_tts.Communicate(t, VOICE, rate=RATE).save(out); return
            except Exception as e: await asyncio.sleep(2 + k * 2)
        raise SystemExit(f'failed {i}')
async def main(): await asyncio.gather(*(one(i, t) for i, t in enumerate(lines)))
asyncio.run(main())
dur = [float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{D}/{i:03d}.mp3'], capture_output=True, text=True).stdout) for i in range(len(lines))]
json.dump(dur, open(f'{D}/durations.json', 'w')); print(len(dur), 'lines', round(sum(dur) / 60, 2), 'min of VO')
