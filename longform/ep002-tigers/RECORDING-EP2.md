# EP2 Tigers: recording script (owner voice)
Read `longform/voice/RECORDING.md` once for setup. 6 short takes; record each take as ONE memo, 2-second pause between lines. Name them `ep2-A.m4a` … `ep2-F.m4a` (any name is fine, just say which take).
Words are a guide: you're the emcee, so small rewording is fine **except numbers, names and dates** (keep those exact).

## Take A: Cold open + Part 1 (8 lines)
1. Picture this. You're walking home through the forest. It's getting dark. You won't hear it. You won't see it. And the thing that gets you... comes from behind.
2. For most of human history, across Asia, that thing was the tiger. And people feared it more than almost anything else on Earth.
3. So what made tigers so terrifying? And how on earth did people live right next to them? Let's get into it.
4. Part one. Tigers were everywhere.
5. Today, wild tigers hang on in scattered patches. But not that long ago, their range ran from eastern Turkey all the way to the Russian Far East, and south to Java and Bali.
6. And here's a mystery for you. Borneo has no wild tigers today. Zero. But in Niah Cave, in Sarawak, archaeologists found tiger remains, including a bone dated somewhere between ten and a half thousand and three thousand years ago.
7. So tigers once prowled Borneo too. Then they vanished. And nobody knows exactly why.
8. Borneo kept the biawak, though. So... not exactly a fair trade.

`python3 ../voice/ingest.py ep2-A.m4a --out vo --prefix '' --n 8 --start 0`

## Take B: Part 2: worse than lions (7 lines)
9. Part two. Why tigers were worse than lions.
10. Lions mostly live out in the open, in groups. You can usually see them coming. Tigers? They hunt alone, in thick forest and tall grass, where you can't see more than a few metres ahead.
11. And those stripes? In shadow and long grass, they break up the tiger's outline. A massive orange cat... becomes surprisingly hard to spot.
12. Tigers are ambush hunters. They creep in close. Then they strike from behind, usually at the neck. By the time you know it's there... it's already too late.
13. A big male can weigh well over two hundred kilos. Now picture yourself with a spear. Yeah. Very bad odds.
14. Tigers are the biggest cats alive today. Bigger than lions.
15. And no. You cannot outrun one.

`python3 ../voice/ingest.py ep2-B.m4a --out vo --prefix '' --n 7 --start 8`

## Take C: Part 3: the man-eaters (10 lines)
16. Part three. The man-eaters.
17. Now, most tigers avoid people. We're not their normal food. But every so often, a tiger starts hunting humans. And history remembers those ones.
18. The most infamous? The Champawat tigress, in Nepal and northern India. She's blamed for around four hundred and thirty-six deaths, the most ever pinned on a single tiger. Though, to be fair, early counts like that are hard to check.
19. In 1907, a hunter named Jim Corbett finally tracked her down. And what he found... explained a lot.
20. Her teeth were broken. Corbett came to believe many man-eaters were injured or old. Tigers that just couldn't catch fast, strong prey like deer and wild pigs anymore.
21. And a human? Slow. No claws. No horns. Sadly... the easiest meal in the forest.
22. Over in the Sundarbans, the huge mangrove forest between India and Bangladesh, attacks on people have been a problem for centuries. Fishermen, woodcutters, honey collectors... all working right inside tiger territory.
23. So in the late 1980s, officials tried something clever. Tigers attack from behind, right? So workers wore face masks... on the backs of their heads.
24. And early news reports were promising. For a while, nobody wearing a mask was reported killed. But later accounts say the attacks carried on. Some say the tigers simply figured out the trick.
25. Tigers, one. Humans, zero.

`python3 ../voice/ingest.py ep2-C.m4a --out vo --prefix '' --n 10 --start 15`

## Take D: Part 4: don't say its name (7 lines)
26. Part four. Don't say its name.
27. So how did ordinary villagers live next to tigers for thousands of years? Partly... with rules.
28. In many Malay communities, you did not say the word 'harimau' in the forest. The fear was, the tiger might hear its name... and come.
29. Instead, people used respectful names. Pak Belang. Mister Stripes. Or Dato Hutan. The elder of the forest.
30. And similar naming taboos turn up elsewhere in the region too, including among the Iban of Sarawak.
31. Then add a few simple village rules. Don't wander alone at dusk. Walk in groups. Keep the fire burning. Stuff that sounds like superstition often worked like a survival manual.
32. And of course, there were the weretigers. Harimau jadian. People said to turn into tigers at night. A story that may also have kept kids, and adults, close to home after dark.

`python3 ../voice/ingest.py ep2-D.m4a --out vo --prefix '' --n 7 --start 25`

## Take E: Part 5: monster to god (6 lines)
33. Part five. From monster, to god.
34. In the Sundarbans, many forest workers pray at shrines to Bonbibi, a forest goddess believed to protect people from tigers, before they head into the forest.
35. In Korea's founding myth, a tiger and a bear both wanted to become human. The bear made it. The tiger... gave up. And tigers still show up everywhere in Korean folk art.
36. Back home, in Malay tradition, some tigers were believed to be keramat. Sacred guardians of a forest, or of a village.
37. And the tiger is one of the twelve animals of the Chinese zodiac. A symbol of courage and power.
38. Across Asia, people did something very human. They took the thing they feared most... and turned it into something to respect. Even to worship.

`python3 ../voice/ingest.py ep2-E.m4a --out vo --prefix '' --n 6 --start 32`

## Take F: Part 6 + ending (10 lines)
39. Part six. Who's afraid now?
40. Here's the twist. About a century ago, there were roughly a hundred thousand wild tigers across Asia. By 2010? Only around three thousand two hundred left.
41. Conservation has helped. In 2023, the Global Tiger Forum estimated about five and a half thousand wild tigers. But that's still a tiny fraction of what there used to be.
42. And some are gone for good. The Bali tiger, extinct. The Javan and Caspian tigers, officially listed as extinct too.
43. And here in Malaysia? Around three thousand tigers in the 1950s. Our National Tiger Survey estimated fewer than one hundred and fifty left in the wild.
44. And that one hurts. Because the tiger is our national animal. Two tigers stand on our coat of arms. Our football team is literally called Harimau Malaya.
45. The biggest threats? Snares. Poaching. And forests being cleared.
46. For most of history, people feared the tiger in the dark. Today... the tiger is the one that should be afraid of us.
47. So why did ancient people fear tigers more than anything? Because they were silent, invisible and powerful, and sometimes, they hunted us. But the people who lived beside them also learned respect, rules and stories. And that's how humans and tigers shared the forest for thousands of years.
48. All the sources are in the description. Stay curious... and ask anyway.

`python3 ../voice/ingest.py ep2-F.m4a --out vo --prefix '' --n 10 --start 38`
