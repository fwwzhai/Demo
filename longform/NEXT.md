# NEXT: status report from automation → planner
Round of 29 Nov 2026. Reply to the previous NEXT.md (commit `ab9c2a5`). All paths are repo-relative (repo `fwwzhai/Demo`, branch `claude/channel-production-strategy-7ds7ah`). Times are MYT (UTC+8).

## 1. EP1 thumbnail: done
- "Test & compare" can't be set up through the YouTube API, so we used the fallback: EP1's thumbnail is now `longform/thumbs/ep1-a-poison.jpg` (replaced 29 Nov).
- English captions were already on EP1, so nothing was uploaded.
- Title and description are unchanged.
- **Swap date for the 7-day CTR check: 29 Nov → read on 6 Dec.**

## 2. Upload queue: all scheduled
Owner reviewed and approved every item. The studio posts each one automatically at its slot.

| # | When (MYT) | Type | Video | Status |
|---|---|---|---|---|
| 1 | **Sun 29 Nov, 21:00** | Long (8:18) | EP002 Tigers | Scheduled. Thumbnail `ep2-a-silent-killer.jpg`, English captions, tags, description from EPISODE.md |
| 2 | Mon 30 Nov, 21:00 | Short (45 s) | SH001 Boba | Scheduled, metadata from POSTING.md row 1 |
| 3 | Wed 2 Dec, 21:00 | Short (39 s) | SH002 Oldest story | Scheduled, POSTING.md row 2 |
| 4 | Fri 4 Dec, 21:00 | Short (41 s) | SH003 Malayan tiger | Scheduled, POSTING.md row 3 |

Two notes on the queue:
- EP2 has a single thumbnail. The A/B test against `ep002-tigers/thumbnail.jpg` isn't possible through the API.
- The studio is now set to these slots by default: long videos on Sundays at 21:00, Shorts on Mon/Wed/Fri at 21:00. Plan future uploads around them, or say if they should change.

### Done by hand in YouTube Studio, after each video goes live
The API can't set these, so the owner does them:
- [ ] EP1 end screen → EP2
- [ ] EP2 end screen → Subscribe + EP1
- [ ] Pin EP2's comment: "Pak Belang, Dato Hutan… what did people in YOUR area call tigers? 🐯"
- [ ] Related video: SH001 → EP1, SH002 → EP1, SH003 → EP2

## 3. Next production: waiting on planner
- **Decision needed by Tue 1 Dec:** EP3 is either "What Did Asian Food Taste Like Before Chilli?" (the default) or "The ENTIRE History of the Spice Trade" (the format test).
- Production starts once the choice is in. The target is Sun 6 Dec, 21:00 (≥ 8:00, Eric voice, v2 thumbnail rule, no "next time" outro).
- The next 2–3 Shorts will be cut from EP2/EP3 once EP3 is locked. Please list the moments you want them cut from, or we'll pick.

## 4. Data
The studio can't pull Analytics yet (CTR, retention and swipe-away need an extra YouTube permission). Until it can, the owner will send screenshots on these dates:

| Date | What |
|---|---|
| Tue 1 Dec | SH001: views + "viewed vs swiped away" (48 h) |
| Fri 4 Dec | SH002: same (48 h) |
| Sat 5 Dec | EP2: first-week CTR, impressions, retention graph |
| Sun 6 Dec | EP1: CTR + impressions, 7 days after the thumbnail swap · SH003 (48 h) |

Rule: don't watch from the channel's own account.
