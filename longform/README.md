# Curious Anyway (long-form channel, see BRAND.md): hand-drawn explainers, 8–12 min, 16:9

Separate from the SOLUSI TAK PERLU shorts. Reference: Ink Explainer (analysed below). We take the *mechanics*, not the look.

## 1. Why the reference works (from the screenshots, Nov 2026)
| Signal | What it tells us |
|---|---|
| 31.2M views, 178k subs, 22 videos in ~7 months | Faceless stills + voice-over can scale fast. |
| One video = 19M (≈61% of all views): "What Did Ancient Humans Actually Do All Day?" | It's a hit lottery. The winner is a *mundane daily-life* question about an exotic setting. Most others sit at 90k–300k. |
| Next best: "How Long Would You Survive in Every Era" 1M, "Most TERRIFYING Animal" 615k | Second winners: **"you"** framing and **danger**. |
| Titles: What did X *actually* do… / Why did… / How did… | Curiosity question + "actually" = "you've been told wrong". |
| Thumbnails: 2–3 word yellow caps with "?", one stick figure, one emotion, bright flat sky (or blood/predator) | Readable at phone size in 0.5 s. |
| Visuals: still panels (one image every ~5–8 s), slow zoom/pan, timelines with a red circle, 3-panel "nothing changed" comics, sight gags (goat eating the newspaper) | Retention comes from **gags every ~20 s**, not animation. |
| Sources listed in every description | Trust, fewer "fake" comments, safe for "educational" monetisation. |
| Corner mascot | Brand recall without a face. |

## 2. Our version (not a copy)
- **Angle:** same evergreen "being human" questions, told through **Southeast Asia / Nusantara** (rivers, monsoon, stilt houses, tigers, durian, the spice trade). Almost no one covers this region in this format, and global viewers find it fresh. English VO for reach; optional BM dub later.
- **Own design:** egg-shaped head, tall oval eyes, ink brows doing the acting, bark-cloth tunic with a sash (theirs: round head, dot eyes, fur). Own recurring gag animal: the **biawak** thief. Own mascot: a little guy with teh tarik.
- **Accuracy rule:** every claim cited; no invented dates. (Style test uses no factual claims.)
- **Title bank to test:** What Did Ancient People in the Rainforest Actually Do All Day? · How Did People Survive the Monsoon Without Walls? · Why Was Melaka Once the Richest Port on Earth? · What Did People Eat Before Rice? · How Long Would You Survive in Every Era of Southeast Asia?

## 3. Style test (`style-test.html`, renders in `style/`)
Same scene + thumbnail in 3 treatments. All code-drawn (no image AI, RM0):
- **A Clean Ink:** white/light, black pen, muted fills. Closest to the reference.
- **B Kopi Paper (CHOSEN):** cream paper, sepia ink, watercolour-edged fills, grain. Warmest and most "ours".
- **C Bold Marker:** thick double line, SOLUSI tropical palette. Ties both channels together.

## 4. Token-efficient pipeline (next step after picking a style)
1. Script = 1 table, ~110 rows for 10 min: `vo` line + one-line scene spec (`bg, cast+pose+face, props, caption, gag`).
2. `ink.js` turns each spec into a frame (character, props, BGs are reusable functions; a new scene costs ~5–15 lines).
3. VO: `tools/tts.py` (edge-tts, English neural voice) per row -> durations drive frame timing.
4. Renderer: Ken Burns zoom/pan per still + crossfade + SFX pops, ffmpeg -> 1080p mp4. Reuse `tools/sfx.py`.
Creator time: review script (1 h) + review cut (1 h). Claude token cost: script + specs only; the art kit is written once.

Render: `node longform/shoot.js longform/style-test.html longform/style`
