# EP009 · Otw Baring (45 s, 9:16), Solusi Tak Perlu
Pillar 5 Friends (EP008 was Pillar 1). Same topic as EP002 "Otw Dah", but a new angle: EP002 was a reality-vs-text montage; this one is 3 over-engineered fixes. No jokes reused.
Render: `node render.js` (tools/raster2d.js + ffmpeg, SFX from `assets/sfx/*.wav`, loudnorm -14 LUFS). `node render.js stills` writes previews.

## 1 Hooks
1. **POV: Kawan kau cakap "otw dah bro". Live location: ATAS KATIL. Tak gerak 2 jam.** (used)
2. "Otw" dalam bahasa Kavi = baru buka sebelah mata.
3. Aku dah order teh tarik kedua. Dia masih "otw" dari bawah selimut.

## 2 Premise
Amir waits at Pak Din's mamak. Kavi texts "otw dah bro!!" but his live location hasn't moved off his bed in 2 hours. Fix 1: a smart mattress that launches you if you lie down after saying otw. Kavi gets launched and keeps sleeping on the floor ("Lokasi: lantai"). Fix 2: 4 drones airlift Kavi, bed and all. He arrives still asleep, and Pak Din asks: "Meja untuk dua... dengan satu katil?" Fix 3 (final): if Kavi won't go to the mamak, bring the mamak to Kavi. Pak Din, the sign and the TV all move into his bedroom. Twist: Kavi finally wakes up and actually goes, to the now-empty lot ("MAMAK DAH PINDAH"). For the first time ever he's there first, and he texts: "Lambat la korang. Otw ke tak ni?" Pak Din's verdict: "30 tahun meniaga. Budak tu tetap menang."

## 3 Script (on-screen text · SFX)
| t | Text | SFX |
|---|---|---|
| 0.2 | POV: Kawan kau cakap "otw dah". · Live location dia: · ATAS KATIL. Tak gerak 2 jam. | record scratch, ding, boom, crickets |
| 5.7 | SOLUSI #1 Tilam pintar. Baring lepas cakap otw = auto LANCAR. · Kavi kena lancar. · Notifikasi: "Status: masih baring. Lokasi: lantai." | slide up, kavi blip, ratchet, boing, boom, ding, sad trombone |
| 14.2 | SOLUSI #2 Sewa 4 drone. Angkat Kavi sekali dengan katil. · Kavi: "zzz... otw..." | glitch (rotor buzz), kavi blips |
| 18.7 | Sampai mamak. Masih tidur. · Pak Din: "Meja untuk dua... dengan satu katil?" | din blips, rimshot |
| 23.2 | SOLUSI #3 (FINAL) Kavi tak nak pergi mamak? Bawak mamak pergi Kavi. · Pak Din: "Roti canai satu. Delivery... satu kedai." · Kavi: "5 minit lagi bro..." | ratchet, din blips, kavi blips, sad trombone |
| 31.2 | ...eh jap. · Kavi: "Bro aku dah sampai mamak. Korang mana?" · Kali pertama dalam sejarah: KAVI SAMPAI DULU. · Kavi: "Lambat la korang. Otw ke tak ni?" | record scratch, ding, boom, crickets |
| 38.2 | Pak Din: "30 tahun meniaga. Budak tu tetap menang." | din blips, rimshot |
| 42.6 | SOLUSI TAK PERLU / masalah kecik. solusi besar. tag kawan "otw" kau. | cha-ching |

## 4 Storyboard
| # | Time | Scene | Characters / expression |
|---|---|---|---|
| 1 | 0–5.5 | Mamak, 2 teh tarik, giant phone: "otw dah bro!!" + map pin on house "KAVI" | Amir flat, sweating |
| 2 | 5.5–14 | Bedroom: bed tilted 32°, red LANCAR button, BOING!, Kavi asleep on the floor, Zzz | Kavi sleepy |
| 3 | 14–18.5 | Sky over city: 4 drones carrying the bed, speed lines | Kavi sleepy |
| 4 | 18.5–23 | Mamak: bed parked beside the table, Pak Din behind | Amir + Pak Din flat |
| 5 | 23–31 | Bedroom turned mamak: MAMAK PAK DIN sign, TV bola, menu; Pak Din serving teh + roti | Pak Din smile, Kavi asleep |
| 6 | 31–38 | Empty sand lot, dashed outline of the shop, sign "MAMAK DAH PINDAH", tumbleweed | Kavi big grin, phone "sampai!" |
| 7 | 38–45 | Bedroom-mamak: empty bed, blanket thrown aside | Amir flat (gloom lines), Pak Din flat |

## 5 Backgrounds/props
REUSE: Amir/Kavi rig, room template, phone, caption cards, SFX wavs, EP008 render loop.
NEW (code-drawn helpers in render.js): `guy(c,'din',…)` (Pak Din added to the shared rig, following his locked design: moustache, slick hair, white shirt, green apron, towel), `sleeper()` (Kavi lying down), `bed()`, `table()`, `teh()`, `roti()`, `mamak()` set, `drone()`, `zzz()`, city skyline, empty lot.

## 6 Camera
Static frames; slow push-in 1.00 to 1.06 per scene; 8% pop and white flash on each cut; shakes at 0.2 / 3.0 / 8.6 / 19.9 / 33.3 s.

## 7 Animation notes
3-frame line boil at 8 fps; captions pop in with overshoot; tag cards tilted -4°, bubbles +5° in red. The two Kavi bubbles in scene 6 swap to land the role reversal. No frame-by-frame.

## 8 SFX + music
Mamak ambience loop at 0.15; whoosh on every cut; pop on captions; slide up on each SOLUSI tag. Kavi = kavi blips, Pak Din = din blips. Boing on the launch; crickets after the "ATAS KATIL" reveal and after "Otw ke tak ni?". Master -14 LUFS, TP -1.5.

## 9 Edit timeline (≤5 h)
Script 1 h · scene code 1.5 h · caption/SFX timing 1 h · render + review 0.5 h · caption/post 0.5 h.

## 10 Caption + hashtags
Caption: Dia kata otw. Live location: katil. Kami pindahkan satu mamak... dan dia masih menang 😭 Tag kawan "otw" kau.
Hashtags: #solusitakperlu #otw #kawanotw #mamak #lawakmalaysia #malaysia #relatable #fyp #animation
Posting note: Friday 8–10 pm, when lepak plans actually happen. Pin a comment: "berapa lama paling lama korang tunggu kawan 'otw'?"
