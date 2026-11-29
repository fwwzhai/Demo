# CURIOUS ANYWAY: animator brief (long-form YouTube, 16:9). Be token-efficient.
This overrides the SOLUSI TAK PERLU short-form rules in CLAUDE.md. Never mention any other channel.

Read first, briefly: `longform/BRAND.md` (look, host, palette, fonts, thumbnails), `longform/ideas.md` (idea bank and
format tags), and the reference episode `longform/ep001-rainforest/` (EPISODE.md, episode.js, build pipeline).

## Format
- English VO: the owner's own voice (see `voice/RECORDING.md`); fallback edge-tts `en-US-EricNeural`, rate -5%, via `tts_all.py`; EP1 was Brian), at least 8:00 (mid-roll threshold), 8–12 min, Style B Kopi Paper stills with Ken Burns
  and crossfades, a gag every ~20 s, running gags (biawak, capybara, modern "YOU"), sign-off "Stay curious. Ask anyway."
- Southeast Asia / Nusantara angle versus the rest of the world. Chapters = the description chapter list.
- Logo mark watermark bottom-right on every render.

## Accuracy (non-negotiable)
Every factual line ties to a real, citable study (author, year, journal) and is listed under "RESEARCH & SOURCES" in the
description. Present-day peoples are "clues, not time machines". Label reconstructions and folklore as such. Never
invent dates, numbers or quotes.

## Pipeline (copy, don't rewrite)
New episode = `longform/epNNN-<slug>/`. Copy ep001's episode.js / frames.html / tts_all.py / build.js / mix.py and
change only the rows. The art kit (`longform/ink.js`) is shared; extend it, don't fork it.
Deliverables: final mp4 (1920x1080, H.264+AAC), `<slug>.en.srt`, `thumbnail.jpg` (1280x720, v2 rule: 2–3 words, one huge face, one strange object,
Luckiest Guy), and EPISODE.md with title, description (chapters + sources), and tags.

## Titles
Curiosity question with "actually"/"you"/danger framing, ≤70 chars. The video must pay off the title.

## Rules added since EP2
- No "next time" teaser in outros; end on recap + "Stay curious. Ask anyway."
- Shorts: `longform/shorts/` (episode cut-downs) and the **Curious Maps** geo series (`longform/geo/`, numbers computed from Natural Earth 1:50m via `geo.js`). A geo fact that fails the coordinate check is dropped.
