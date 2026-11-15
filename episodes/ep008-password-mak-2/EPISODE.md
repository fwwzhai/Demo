# EP008 · Password Mak 2 (58 s, 9:16), Solusi Tak Perlu
Sequel to EP007, as requested. Pillar 1 Family + parents is kept on purpose: it's a continuation, so it breaks the rotation rule this once. EP009 must switch pillar.
Render: `node render.js` (tools/raster2d.js + ffmpeg; SFX from `assets/sfx/*.wav`, loudnorm -14 LUFS). `node render.js stills` gives previews.
Mak stays off-screen (bubbles only) until the Mak design is approved.

## 1 Hooks
1. **POV: Password Mak dah jadi "AMIR". Seminggu kemudian...** (used)
2. POV: Kau settle password Mak, sekarang satu kampung pulak.
3. POV: Mak kau jadi influencer, kau jadi IT support percuma.

## 2 Premise
After EP007 the password is "AMIR", and Mak asks if it's capital letters. Amir goes bigger: a password jingle (Mak sings it at a kenduri, so the whole kampung knows it), a password manager (Mak: "password untuk app password tu apa?"), voice login (Mak shouts "BUKAK PESBUK!!" and the assistant orders 11 kg of bawang), Kavi hired as a 24-hour password bodyguard (he's "otw" for 3 days), and finally no password at all. The account gets hacked, and the hacker DMs Amir: "Bro... mak kau call aku tanya password." Twist: Mak has quit Facebook for TikTok, and her video "Anak mak reset password free" goes viral. Ending: 999+ DMs from makciks.

## 3 Script (on-screen text · SFX)
| t | Text | SFX |
|---|---|---|
| 0.2 | POV: Password Mak dah jadi "AMIR". · Seminggu kemudian: · Mak: "Amir, nama kamu tu huruf besar ke kecik?" | record scratch, makcik blips |
| 5.2 | SOLUSI #1 Cipta jingle password. "M-A-K satu dua tigaaa~" · Mak: "Sedap! Mak dah nyanyi kat kenduri tadi." · Satu kampung dah hafal. | slide up, amir blips, makcik blips, cha-ching, sad trombone |
| 12.2 | SOLUSI #2 Install password manager. · Mak: "Password untuk app password tu apa?" · Inception. | click, blips, glitch, boom |
| 19.7 | SOLUSI #3 Voice login. · Mak: "BUKAK PESBUK!!" · Asisten: "Memesan bawang besar 11 kg..." | ding, loud blips, glitch, cha-ching, rimshot |
| 27.2 | SOLUSI #4 Upah Kavi jadi bodyguard password 24 jam. · Kavi: "Otw!" · 3 hari kemudian: · Kavi: "Dah sampai. Password apa eh?" | kavi blips, crickets, fwip, sad trombone |
| 34.7 | SOLUSI #5 (FINAL) Buang password terus. · Esok: akaun Mak kena hack. · Hacker: "Bro... mak kau call aku tanya password." | click, glitch, blip_uk, rimshot |
| 42.7 | ...eh jap. · Mak: "Takpe Amir. Mak dah tak main Facebook." · Mak main TikTok sekarang. · Video Mak: "Anak mak reset password free." | record scratch, blips, boom, cha-ching |
| 50.2 | Esok pagi: · 999+ DM. Semua makcik. · Makcik Rosnah: "Amir, password makcik apa ye?" | ding, pop ×6, blips, sad trombone |
| 55.6 | SOLUSI TAK PERLU / masalah kecik. solusi besar. follow utk part 3. | cha-ching |

## 4 Storyboard
| # | Time | Scene | Characters / expression |
|---|---|---|---|
| 1 | 0–5 | Room, "PW: AMIR" note on the wall (EP007 callback), phone showing "MAK memanggil..." | Amir wow, sweating |
| 2 | 5–12 | Amir with a mic, music notes, kenduri khemah with 6 singing heads | Amir happy, crowd happy |
| 3 | 12–19.5 | Giant phone: padlock, MASTER PASSWORD, "? ? ? ?" | Amir wow, sweating |
| 4 | 19.5–27 | Smart speaker, sound waves, sack "BAWANG 11 KG", onions on the floor | Amir hands on head |
| 5 | 27–34.5 | NOV calendar with 3 days crossed out, Kavi in a BODYGUARD tag, phone "otw" | Kavi big grin |
| 6 | 34.5–42.5 | Dark room, hooded hacker, laptop "HACKED", phone "MAK" ringing | Hacker sweating |
| 7 | 42.5–50 | Pink TikTok-style video "IT SUPPORT PERCUMA · DM je ya", hearts, 2.1J | Amir arms up, shocked |
| 8 | 50–58 | Phone DM list (Mak Rosnah, Mak Jah, Kak Ton...), "999+" badge | Amir flat, dead inside |

## 5 Backgrounds/props
REUSE: Amir, room template, phone, caption cards, SFX wavs, EP007 render loop. NEW (code-drawn, reusable helpers in render.js): `guy()` (Amir/Kavi from one rig; Kavi = yellow hoodie, light-blue tee, curly hair, matches the locked design), music `note()`, `heart()`, `onion()`, crowd `head()`, khemah, smart speaker, sack, calendar, hacker + laptop, TikTok screen, DM list.

## 6 Camera
Static frames; slow push-in 1.00 to 1.06 per scene; 8% pop and white flash on each cut; shakes at 0.2 / 8.0 / 22.4 / 39.4 / 45.0 / 50.8 s.

## 7 Animation notes
3-frame line boil at 8 fps; captions pop in with overshoot; tag cards tilted -4°, bubbles +5° in red. "Otw!" bubble swaps out for "3 hari kemudian" to land the time jump. No frame-by-frame.

## 8 SFX + music
Kampung loop at 0.3; whoosh on every cut; pop on captions; slide up on each SOLUSI tag; key beats in §3. Mak = makcik blips, Kavi = kavi blips, hacker = blip_uk. Rapid pop ×6 for the DM flood. Master -14 LUFS, TP -1.5.

## 9 Edit timeline (≤5 h)
Script 1 h · scene code 1.5 h · caption/SFX timing 1 h · render + review 0.5 h · caption/post 0.5 h.

## 10 Caption + hashtags
Caption: Settle password Mak, sekarang jadi IT support satu kampung 😭 Part 2. Tag anak yang Mak dah "promote" kat TikTok.
Hashtags: #solusitakperlu #passwordmak #makaku #malaysia #fyp #lawakmalaysia #relatable #animation
Posting note: weekday evening (8–10 pm), a week after EP007. Pin a comment: "mak korang pernah 'promote' korang kat group WhatsApp tak?" Put "Part 1: EP007" in the first comment.
