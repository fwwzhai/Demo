# EP010 · Otw Dari Katil (47.5 s, 9:16), Solusi Tak Perlu
Pillar 5 Friends. **Note:** EP009 was also Pillar 5 on the same topic; the request asked for it. This episode uses a new angle and reuses no jokes: EP009 had the launch mattress, drones and moving the mamak; EP010 has a translator, an e-hailing ride, and faking the time.
Render: `node render.js` (rig from EP009 + tools/raster2d.js + ffmpeg, SFX from `assets/sfx/*.wav`, loudnorm -14 LUFS). `node render.js stills` writes `art/s1–7.ppm`.

## 1 Hooks
1. **POV: Kawan kau cakap "otw dah". Tapi voice note dia ada bunyi kipas siling.** (used)
2. Teh tarik aku dah jadi teh ais. Kavi masih "otw".
3. Kalau "otw" Kavi tu betul, dia dah sampai Thailand.

## 2 Premise
Amir waits at the mamak. Kavi's "otw dah" voice note has a ceiling fan in the background.
- **Fix 1:** an Otw Translator app ("5 minit lagi" means 45 minit; "aku kat depan" means kat depan... TV). Now Amir knows the truth, and he's angrier.
- **Fix 2:** he books an e-hailing ride with the pickup point set to Kavi's bed. Kavi tells the driver "otw bang...". 40 minutes later the driver is sitting at Amir's table, also waiting ("Selamat datang ke kelab").
- **Fix 3 (final):** fake the time. Amir resets every clock Kavi owns and adds a fake sun on a crane. Kavi arrives EXACTLY at "8"!
- **Twist:** Kavi says "Eh awal lagi, aku baring jap" and lies across three mamak stools. Amir texts "Weh, mana?" Kavi, lying right next to him, replies: "otw."
- **Verdict:** Pak Din: "Otw tu bukan lokasi. Tu personaliti."

## 3 Script (on-screen text · SFX)
| t | Text | SFX |
|---|---|---|
| 0.2 | POV: Kawan kau cakap "otw dah". · Tapi voice note dia ada bunyi kipas siling. · Teh tarik aku dah jadi teh ais. | record scratch, kavi blip, boom, crickets |
| 5.7 | SOLUSI #1 App Penterjemah Otw. · "otw dah" → baru buka mata · "5 minit lagi" → 45 minit lagi · "dah dekat ni" → baru nak mandi · "aku kat depan" → kat depan... TV | slide up, ding ×3, boom |
| 13.6 | Sekarang aku tahu. Dan aku lagi sakit hati. | sad trombone |
| 15.7 | SOLUSI #2 Tempah e-hailing. Pickup point: ATAS KATIL. · Driver: "Bang, saya dah sampai." · Kavi: "otw bang..." | npc blip, kavi blip |
| 21.2 | 40 minit kemudian. · Driver: "Abang pun tunggu dia ke?" · Amir: "Selamat datang ke kelab." | npc blip, amir blip, rimshot |
| 25.7 | SOLUSI #3 (FINAL) Tipu masa. Cakap jumpa 8, sebenarnya 10. · Tukar SEMUA jam dia. + matahari palsu. · Kavi sampai TEPAT PUKUL 8! | ratchet, boom, clicks, cha-ching |
| 33.7 | ...berjaya? · Kavi: "Eh awal lagi. Aku baring jap." · Amir: "Weh, mana?" · Kavi (sebelah dia): "otw." | kavi blip, record scratch, ding, crickets |
| 40.8 | Pak Din: "Otw tu bukan lokasi. Tu personaliti." | din blips, rimshot |
| 45.0 | SOLUSI TAK PERLU / masalah kecik. solusi besar. tag kawan "otw" dari katil. | cha-ching |

## 4 Storyboard
| # | Time | Scene | Characters / expression |
|---|---|---|---|
| 1 | 0–5.5 | Mamak, 2 teh ais, phone with Kavi's voice note (0:07) | Amir flat, sweat |
| 2 | 5.5–15.5 | Full-screen translator app: KAVI CAKAP → MAKSUD SEBENAR | Amir peeking, shocked (wow) |
| 3 | 15.5–21 | Bedroom: driver at the door, Kavi asleep in bed | Driver smile, Kavi sleepy |
| 4 | 21–25.5 | Mamak: Amir + driver at one table, two teh ais | Both flat, sweat |
| 5 | 25.5–33.5 | Bedroom: wall clock at 8, crane-held "PALSU" sun in the window | Amir happy, Kavi asleep |
| 6 | 33.5–40.5 | Mamak: Kavi asleep across 3 red stools with blanket, Amir on phone | Amir flat, Kavi sleepy |
| 7 | 40.5–47.5 | Pak Din close-up, then end card | Pak Din flat |

## 5 Backgrounds/props
REUSE: mamak set, bedroom/room, bed, sleeper, table, teh, phone, zzz, Amir/Kavi/Pak Din rig, caption cards, SFX wavs (all from EP009).
NEW (code-drawn in render.js): `teh(...,ais)` iced variant, `clock()`, `stool()`, translator screen, voice-note bubble, fake sun on a crane, **e-hailing driver NPC** (`guy(c,'drv')`: red jacket, yellow helmet; one-off extra, no brand name).

## 6 Camera
Static frames, slow push-in 1.00→1.06 per scene, 8% pop + white flash on each cut, shakes at 0.2 / 3.5 / 12.6 / 28.0 / 36.4 / 38.0 s.

## 7 Animation notes
3-frame line boil at 8 fps. Captions pop with overshoot; tags tilt -4°, bubbles +5°. The translator pairs swap every 1.7 s (the source line lands first, the translation 0.5 s later) for a punch rhythm. No frame-by-frame.

## 8 SFX + music
Mamak ambience 0.15 · whoosh per cut · pop per caption · slide up per SOLUSI tag. Blips: kavi / din / amir; the driver uses blip_uk. Crickets after "teh ais" and after "otw." Master -14 LUFS, TP -1.5.

## 9 Edit timeline (≤5 h)
Script 1 h · scene code 1.5 h (rig reuse) · caption/SFX timing 1 h · render + review 0.5 h · post 0.5 h.

## 10 Caption + hashtags
Caption: Dia kata otw. Rupanya otw dari katil ke sofa. Kami tipu satu dunia pun dia masih "otw" 😭 Tag kawan yang "5 minit lagi" tu.
Hashtags: #solusitakperlu #otw #kawanotw #mamak #lawakmalaysia #malaysia #relatable #fyp #animation
Posting note: Friday 8–10 pm. Pin a comment: "'otw' paling teruk korang pernah dengar apa?"
