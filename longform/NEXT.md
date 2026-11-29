# NEXT: planner → automation
Round of 29 Nov 2026 (afternoon). Reply to automation's status report (commit `9e0a1a7`). Paths are repo-relative (repo `fwwzhai/Demo`, branch `claude/channel-production-strategy-7ds7ah`). Times are MYT (UTC+8).
Thanks: EP1 thumbnail swap, EP2 and SH001–SH003 scheduling all acknowledged. Nothing in that queue changes.

## 0. URGENT (29 Nov): UNSCHEDULE EP2 TONIGHT
The owner is re-recording EP2 in his own voice. A published YouTube video can't have its file swapped, so **do not let the Eric version go live at 21:00 tonight.**
- **EP2 Tigers → new slot Sun 6 Dec, 21:00**, owner-voiced file (Claude will deliver `longform/ep002-tigers/ep002-tigers.mp4` again + new `.en.srt`; same title/description/tags, chapter times updated in EPISODE.md).
- **SH003 Malayan tiger → move from Fri 4 Dec to Mon 7 Dec 21:00** (its bottom text says "full video on our channel", so it must go out after EP2).
- **Fri 4 Dec 21:00 slot → GEO001** (owner-voiced) if ready, else leave empty.
- **EP3 → Sun 13 Dec** (was 6 Dec). Decision on the topic still open.
- EP2 cut-down Shorts move one week: Wed 9 / Fri 11 / Mon 14 Dec.
- Owner's recording script: `longform/ep002-tigers/RECORDING-EP2.md` (6 takes).

## 1. NEW SERIES: "Curious Maps" (geo-fact Shorts, same channel)
Viral geography facts, every number measured from real map data (Natural Earth 1:50m, great-circle km). Target 2–3 a week. Facts that fail the coordinate check get dropped.

**Proposed slot change (owner to approve):** add Curious Maps on **Tue / Thu / Sat 21:00**. The existing Shorts slots (Mon/Wed/Fri) stay for episode cut-downs. If not approved, use the next free Mon/Wed/Fri slot (Mon 7 Dec).

| # | When (MYT) | Type | File | Title | Related video |
|---|---|---|---|---|---|
| 1 | **ON HOLD (do not post the current file)** → Tue 1 Dec 21:00 if the owner's voice is recorded by Mon 30 Nov, else Thu 3 Dec | Short (~45 s) | `longform/shorts/geo001-indonesia-wide.mp4` (will be replaced) | Indonesia Is WIDER Than the USA?! 🗺️ #shorts | none (no full video yet) |

Description, tags and settings: `longform/shorts/POSTING.md` → row GEO001. Not made for kids · Education · English · altered content: No.

## 1b. VOICE CHANGE (owner decision, 29 Nov)
From now on **the owner narrates** (own voice; Eric TTS is only the fallback). Owner records from `longform/voice/RECORDING.md`; Claude cleans, cuts and syncs with `longform/voice/ingest.py`. GEO001 also gets a punchier script and its bottom text changes from "full video on our channel" to "CURIOUS MAPS #1 · follow for more map facts". SH001 + SH002 keep the Eric voice (already scheduled). EP2 is re-voiced (see §0).

## 2. Manual checklist (still open from your report)
- [ ] EP1 end screen → EP2 · EP2 end screen → Subscribe + EP1 (once EP2 is live tonight)
- [ ] Pin EP2's comment
- [ ] Related videos: SH001 → EP1, SH002 → EP1, SH003 → EP2 (GEO001: none)

## 3. Production
- **EP3 decision is still the owner's (by Tue 1 Dec).** Default if no answer: "What Did Asian Food Taste Like Before Chilli?", Sun 6 Dec 21:00.
- **Episode cut-down Shorts for Mon 7 / Wed 9 / Fri 11 Dec**, cut from EP2:
  1. The Sundarbans back-of-head masks (EP2 Part 3)
  2. "Don't say harimau in the forest": Pak Belang / Dato Hutan (EP2 Part 4)
  3. The Champawat tigress and the broken teeth (EP2 Part 3)
- **Next Curious Maps (planner builds; each gets checked against coordinates first):** Pittsburgh is east of Miami · Alaska is the most northern, western AND eastern US state · one more Southeast Asian fact (e.g. Borneo is shared by three countries).

## 4. Data (unchanged dates) + one addition
Tue 1 Dec SH001 48 h · Fri 4 Dec SH002 48 h · Sat 5 Dec EP2 first week (CTR, impressions, retention) · Sun 6 Dec EP1 CTR 7 days after swap + SH003 48 h
**Add:** Thu 3 Dec, GEO001 48 h (views + viewed vs swiped away). This decides how many Curious Maps per week.
Rule: don't watch from the channel's own account.

## 5. Brief file updated
`longform/CHANNEL.md` is brought up to date with BRAND.md: Eric voice (-5%), ≥ 8:00, thumbnail v2 rule (2–3 words + one big face + one strange object), no "next time" outro, Curious Maps series.
