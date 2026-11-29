# Recording guide (owner's voice)
You record, Claude does the rest (clean-up, levelling, cutting per line, syncing to the visuals).

## Setup (once)
- Phone **Voice Memos** (iPhone) or any recorder app. Highest quality setting.
- **Quiet small room with soft stuff**: a wardrobe full of clothes, or a bedroom with the curtains closed. No fan or aircon blowing on the phone.
- Phone **15–20 cm** from your mouth, slightly to the side (stops "p" pops). Same distance every time.

## How to record a script
- Read the numbered lines **in order, in ONE take**.
- **Pause ~2 seconds between lines** (count "one, two" in your head). That pause is how the tool cuts the lines.
- Messed up a line? Pause 2 seconds, then say **that same line again**, and tell Claude "line 4 has a retake".
- Or, if easier: record **one memo per line** (01, 02, 03 …). Also works.
- Delivery: **emcee energy, not newsreader.** Smile while talking, hit the key word in each line, and let the "…" pauses breathe.
- Send the file(s) here in chat. Claude runs `longform/voice/ingest.py` and re-renders.

## Script: GEO001 "Indonesia Is WIDER Than the USA?!" (8 lines, ~45 s)
1. Look at Indonesia on this map. Kinda small, right?
2. Now look at the USA. Huge. Except... your map is lying to you.
3. Measure Indonesia tip to tip. Sumatra to Papua. About five thousand three hundred kilometres.
4. The mainland US, coast to coast? About four thousand three hundred.
5. Same scale. Stack them. Indonesia wins, by a thousand kilometres.
6. Why? Most world maps use the Mercator projection. The further from the equator, the more it stretches.
7. So the US gets puffed up, while Indonesia, right on the equator, stays true size.
8. So next time someone says Indonesia is small... show them this.

## What happens next (Claude)
`python3 longform/voice/ingest.py <your file> --out longform/shorts/vo --prefix geo001-indonesia-wide_ --n 8`, then the normal geo-Short build (see `longform/shorts/POSTING.md`).
