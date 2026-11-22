# EP001: What Did Ancient Rainforest People Actually Do All Day? (Borneo vs Amazon)
Style B Kopi Paper · 16:9 · 9:25 · VO en-US-BrianNeural (edge-tts, free) · 66 stills, Ken Burns + 0.16 s crossfades

**Structure:** one "day" as chapters (6 AM → 8 PM), Borneo/Southeast Asia vs Amazon each chapter, the same idea found on both sides of the planet.
**Running gags:** biawak fish thief (Asia) · capybara doing nothing (Amazon) · modern "YOU" in a yellow tee (snooze, tapioca pearls, overtime, 2 AM scrolling).
**Accuracy:** every factual line is tied to one of the studies on screen. Present-day groups (Agta, Tsimane, San) are framed as "clues, not time machines". The cave-art frame is labelled "our sketch, not the real panel".

## Files
`episode.js` script + scenes (one row = VO line + still) · `frames.html` → `frames/` (via `../shoot.js`, 1.5x) · `tts_all.py` → `vo/` · `build.js` → `timeline.json` + `ep001-video.mp4` · `mix.py` → `soundtrack.m4a` · final `ep001-rainforest.mp4` · thumbnail `frames/thumb.png`
Rebuild: `node ../shoot.js frames.html frames 1.5 && python3 tts_all.py && node build.js && python3 mix.py && ffmpeg -i ep001-video.mp4 -i soundtrack.m4a -c:v libx264 -tune stillimage -crf 28 -c:a copy -shortest ep001-rainforest.mp4` (crf 28 keeps it ~70 MB, under the GitHub limit)
(To change one line: edit the row, delete `vo/NNN.mp3`, rerun.)

## YouTube
**Title:** What Did Ancient Rainforest People Actually Do All Day? (Borneo vs Amazon)
**Thumbnail:** `frames/thumb.png`: "ALL DAY?" · poison-nut guy + blowpipe guy + biawak stealing a fish.

**Description:**
Scientists once doubted humans could even survive in a rainforest. Here's a full day with ancient rainforest people, in Borneo and the Amazon: poisonous breakfasts, monkey hunting, the world's oldest story painting, gardens disguised as jungle, and more.

0:00 Can humans even live in a rainforest?
0:56 6 AM: Wake up (Niah Cave, Pedra Pintada)
1:52 7 AM: A poisonous breakfast
3:14 9 AM: Hunting in the treetops
4:45 12 PM: How hard did they work?
5:34 2 PM: Gardening a jungle
6:59 4 PM: The oldest story painting
7:46 8 PM: Twelve hours of darkness
8:42 So what did they actually do?

RESEARCH & SOURCES
▸ Bailey et al. (1989). Hunting and gathering in tropical rain forest: is it possible? American Anthropologist 91(1).
▸ Barker et al. (2007). The 'human revolution' in lowland tropical Southeast Asia: the antiquity and behavior of anatomically modern humans at Niah Cave (Sarawak, Borneo). Journal of Human Evolution 52(3), 243–261.
▸ Roosevelt et al. (1996). Paleoindian cave dwellers in the Amazon: the peopling of the Americas. Science 272.
▸ Lombardo et al. (2020). Early Holocene crop cultivation and landscape modification in Amazonia. Nature 581, 190–193.
▸ Olsen & Schaal (1999). Evidence on the origin of cassava. PNAS 96(10).
▸ Wedage et al. (2019). Specialized rainforest hunting by Homo sapiens ~45,000 years ago. Nature Communications 10. doi:10.1038/s41467-019-08623-1
▸ Langley et al. (2020). Bows and arrows and complex symbolic displays 48,000 years ago in the South Asian tropics. Science Advances 6(24).
▸ Dyble et al. (2019). Engagement in agricultural work is associated with reduced leisure time among Agta hunter-gatherers. Nature Human Behaviour 3, 792–796.
▸ University of Cambridge (2019). Farmers have less leisure time than hunter-gatherers, study suggests (press summary of Dyble et al.).
▸ Levis et al. (2017). Persistent effects of pre-Columbian plant domestication on Amazonian forest composition. Science 355.
▸ Schmidt et al. (2023). Intentional creation of carbon-rich dark earth soils in the Amazon. Science Advances 9.
▸ Zarrillo et al. (2018). The use and domestication of Theobroma cacao during the mid-Holocene in the upper Amazon. Nature Ecology & Evolution 2.
▸ Oktaviana et al. (2024). Narrative cave art in Indonesia by 51,200 years ago. Nature 631, 814–818.
▸ Yetish et al. (2015). Natural sleep and its seasonal variations in three pre-industrial societies. Current Biology 25(21), 2862–2868.
▸ Roberts et al. (2017). The deep human prehistory of global tropical forests and its relevance for modern conservation. Nature Plants 3.

**Tags:** ancient humans, rainforest, Borneo, Amazon, Niah Cave, prehistory, hunter gatherers, Southeast Asia history, animated explainer
**Pinned comment:** "Borneo had the biawak. The Amazon had the capybara. Which rainforest would you survive in?"

## Before publishing (creator check, ~20 min)
- [ ] Watch once at 1.25x and note any frame where a claim and the picture don't match.
- [x] Agta "~20 vs ~30 h": the VO says "according to the researchers", which matches the Cambridge summary (now in the sources).
- [ ] The point opposite the Amazon on the globe: roughly 3°N 120°E, which is the Celebes Sea area. Fine at "roughly".

## Upload settings (YouTube Studio)
- **File:** `ep001-rainforest.mp4` · **Thumbnail:** `thumbnail.jpg` (1280x720, under 2 MB) · **Subtitles:** upload `ep001-rainforest.en.srt` (English)
- **Audience:** No, not made for kids · **Category:** Education · **Video language:** English
- **Altered or synthetic content:** No. The narration is a generic TTS voice and the visuals are obviously cartoon; neither imitates a real person or a real event.
- **Chapters:** included via the timestamps in the description (first one is 0:00).
- **End screen (last 20 s):** 1 "subscribe" element + 1 "best for viewer" video (once EP2 exists, point it there).
- **Publish time:** Saturday 9 pm MYT (Saturday 9 am US Eastern), when the English-speaking audience is waking up.
- **First hour:** pin the comment, reply to the first 10 comments, then share once in 1–2 relevant communities (r/AskAnthropology-style spaces have self-promo rules: read them first).
