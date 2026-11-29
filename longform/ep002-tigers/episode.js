// EP002: Why Ancient People Feared Tigers More Than Anything | Style B "kopi" | voice Eric | NO "next time" outro (channel rule)
(function (G) {
  const I = G.Ink, P = I.P, person = o => I.person({ ...o, s: (o.s || 1) * 1.55 }), text = I.text, line = I.line, shape = I.shape;
  const W = 1920, H = 1080, GY = 820;
  const HOST = { cloth: '#c8642a', pack: true }, VIL = { cloth: '#e0c9a0', hair: '#3a2a20' }, VIL2 = { cloth: '#7d8a4a', hair: '#2b1d14' }, YOU = { outfit: 'tee' };
  const cap = (t, y = 1040) => text(W / 2, y, t, { size: 54, fill: '#fffaf0', stroke: '#2b1d14', sw: 10, ls: 3 });
  const tag = (t, x, y, sz = 44, fill = '#fffaf0') => text(x, y, t, { size: sz, fill, stroke: '#2b1d14', sw: 8 });
  const part = (n, t) => () => P.sky(W, H, '#efe0c4') + text(W / 2, 400, 'PART ' + n, { size: 80, fill: '#c8642a', ls: 8 }) + text(W / 2, 560, t, { size: 130 }) + P.tiger(W / 2 - 120, 920, 1.3, false, { eyes: 'closed' });
  let CARDN = 0;
  const card = (title, who, extra = '') => { const k = CARDN++; return () => P.sky(W, H, '#c9a77c') + Array.from({ length: 6 }, (_, i) => line([[0, 160 + i * 170], [W, 170 + i * 170]], { w: 2, col: '#b08a5e', single: 1 })).join('') + P.paper(560, 110, 1180, 820, { title, who, tag: 'SOURCE' }) + extra
    + person({ x: 290, y: 1060, s: 1.05, pose: ['think', 'point', 'hold'][k % 3], face: { eyes: k % 2 ? 'wide' : 'oval', mouth: ['smirk', 'open', 'flat'][k % 3], brows: ['skeptic', 'up', 'flat'][k % 3], look: 10 }, ...HOST }); };
  const jungle = (o = {}) => P.forest(W, H, GY, o);
  const dusk = () => P.sky(W, H, '#e9b48a') + P.sun(1500, 620, 70) + P.jungle(W, 640).replace(/fill="#[0-9a-f]{6}"/g, 'fill="#4f6e48"') + P.ground(W, H, GY, '#8a7350');
  const night = () => P.sky(W, H, '#1f2a3a') + P.stars(W, 500) + P.jungle(W, 640).replace(/fill="#[0-9a-f]{6}"/g, 'fill="#22382e"') + P.ground(W, H, GY, '#3e3226');
  const sundarbans = () => P.sky(W, H, '#d6e4cf') + shape([[-20, 700], [W + 20, 690], [W + 20, H + 20], [-20, H + 20]], '#7f9fa8') + [120, 420, 1500, 1800].map(x => P.mangrove(x, 720, 1.4)).join('') + P.mist(W, 560);
  const kampung = () => dusk() + P.hut(560, GY + 10, .9) + P.hut(1350, GY + 10, .8) + Array.from({ length: 14 }, (_, i) => line([[60 + i * 130, GY + 40], [60 + i * 130, GY - 40]], { w: S().lw * 1.2, col: '#7a4e34' })).join('') + line([[40, GY - 20], [W - 40, GY - 20]], { w: S().lw, col: '#7a4e34' });
  function S() { return I.S; }

  const tiger = (x, y, s = 1, f, o) => P.tiger(x, y, s * 1.6, f, o);
  const ROWS = [
    // ---------- COLD OPEN ----------
    { vo: "Picture this. You're walking home through the forest. It's getting dark. You won't hear it. You won't see it. And the thing that gets you... comes from behind.",
      sc: () => dusk() + person({ x: 1200, y: 920, s: 1.1, pose: 'stand', face: { eyes: 'oval', mouth: 'flat', look: 10 }, ...HOST }) + tiger(420, 930, 1.2, false, { crouch: 1 }), cam: { f: [800, 620], z: [1, 1.12] } },
    { vo: "For most of human history, across Asia, that thing was the tiger. And people feared it more than almost anything else on Earth.",
      sc: () => night() + P.bush(1250, 760, 900, 460, '#22382e') + P.eyesInDark(1180, 560, 1.5) + P.fire(560, 900, 1) + person({ x: 380, y: 940, s: 1.15, pose: 'panic', face: { eyes: 'wide', mouth: 'open', brows: 'worried', look: 10 }, sweat: true, ...HOST }), sfx: 'boom' },
    { vo: "So what made tigers so terrifying? And how on earth did people live right next to them? Let's get into it.",
      sc: () => jungle() + P.mist(W, 300) + text(W / 2, 220, 'CURIOUS ANYWAY', { size: 56, font: 'Fredoka', fill: '#7a4e34', ls: 6 }) + text(W / 2, 360, 'WHY ANCIENT PEOPLE FEARED', { size: 84 }) + text(W / 2, 500, 'TIGERS', { size: 170, fill: '#f4c35e', stroke: '#2b1d14', sw: 8 }) + person({ x: 620, y: 980, s: .9, pose: 'think', face: { eyes: 'oval', mouth: 'flat', brows: 'up' }, ...HOST }) + tiger(1300, 980, .9, true, { eyes: 'closed' }), sfx: 'ding' },

    // ---------- PART 1 ----------
    { vo: "Part one. Tigers were everywhere.", sc: part(1, 'TIGERS WERE EVERYWHERE'), sfx: 'whoosh' },
    { vo: "Today, wild tigers hang on in scattered patches. But not that long ago, their range ran from eastern Turkey all the way to the Russian Far East, and south to Java and Bali.",
      sc: () => P.asiaStrip(W, H, { range: true }) + tag('WHERE TIGERS USED TO LIVE', 960, 110, 64) },
    { vo: "And here's a mystery for you. Borneo has no wild tigers today. Zero. But in Niah Cave, in Sarawak, archaeologists found tiger remains, including a bone dated somewhere between ten and a half thousand and three thousand years ago.",
      sc: () => P.cave(W, H, GY) + tiger(980, 900, 1.1, false, { stripes: true, eyes: 'closed', color: '#d8b48a' }) + text(980, 560, '?', { size: 200, fill: '#c4402c' }) + cap('NIAH CAVE, SARAWAK'), cam: { f: [980, 700], z: [1, 1.1] } },
    { vo: "So tigers once prowled Borneo too. Then they vanished. And nobody knows exactly why.",
      sc: card('Confirmation of the presence of the tiger Panthera tigris in Late Pleistocene and Holocene Borneo', 'Piper, Cranbrook & Rabett · Malayan Nature Journal · 2007'), sfx: 'pop' },
    { vo: "Borneo kept the biawak, though. So... not exactly a fair trade.",
      sc: () => jungle() + person({ x: 700, y: 900, s: 1.1, pose: 'shrug', face: { eyes: 'half', mouth: 'wobble', brows: 'skeptic' }, ...HOST }) + P.biawak(1300, 900, 1.6) + P.fish(1530, 860, 1.2), sfx: 'rimshot' },

    // ---------- PART 2 ----------
    { vo: "Part two. Why tigers were worse than lions.", sc: part(2, 'WORSE THAN LIONS?'), sfx: 'whoosh' },
    { vo: "Lions mostly live out in the open, in groups. You can usually see them coming. Tigers? They hunt alone, in thick forest and tall grass, where you can't see more than a few metres ahead.",
      sc: () => P.panel(40, 60, 900, 820, P.sky(W, H, '#f3d9a4') + P.ground(W, H, 640, '#e2c48a') + P.lion(380, 760, .9), { label: 'LION: OPEN COUNTRY' })
        + P.panel(980, 60, 900, 820, jungle() + P.jungle(W, 900) + P.eyesInDark(1380, 640, 1), { label: 'TIGER: THICK FOREST' }) },
    { vo: "And those stripes? In shadow and long grass, they break up the tiger's outline. A massive orange cat... becomes surprisingly hard to spot.",
      sc: () => jungle() + tiger(980, 900, 1.3, true) + Array.from({ length: 60 }, (_, i) => line([[i * 34 + 10, 940], [i * 34 + 18 + ((i * 7) % 11) - 5, 700 + ((i * 37) % 90)]], { w: 5, col: i % 2 ? '#8fae6a' : '#c8a060', single: 1 })).join('') + P.redCircle(960, 780, 330, 170), cam: { f: [960, 760], z: [1.15, 1] } },
    { vo: "Tigers are ambush hunters. They creep in close. Then they strike from behind, usually at the neck. By the time you know it's there... it's already too late.",
      sc: () => jungle() + person({ x: 1250, y: 900, s: 1.1, pose: 'stand', face: { eyes: 'oval', mouth: 'flat', look: 10 }, ...VIL }) + tiger(520, 920, 1.1, false, { crouch: 1 }) + P.arrow(760, 700, 1130, 520) + tag('FROM BEHIND', 940, 440, 60) },
    { vo: "A big male can weigh well over two hundred kilos. Now picture yourself with a spear. Yeah. Very bad odds.",
      sc: () => P.sky(W, H, '#efe0c4') + P.ground(W, H, GY, '#e2c48a') + tiger(1120, 900, 1.5) + person({ x: 420, y: 900, s: 1, pose: 'spear', prop: 'spear', face: { eyes: 'wide', mouth: 'wobble', brows: 'worried', look: 10 }, ...HOST }) + text(1200, 300, '200+ KG', { size: 110, fill: '#c4402c' }) + text(420, 300, '~60 KG', { size: 80 }) },
    { vo: "Tigers are the biggest cats alive today. Bigger than lions.",
      sc: () => P.sky(W, H, '#efe0c4') + P.ground(W, H, GY, '#e2c48a') + tiger(1050, 900, 1.25) + P.lion(380, 900, 1.15) + tag('BIGGEST CAT ON EARTH', 960, 200, 70) },
    { vo: "And no. You cannot outrun one.",
      sc: () => jungle() + person({ x: 1300, y: 900, s: 1.1, pose: 'run', flip: true, face: { eyes: 'wide', mouth: 'open', brows: 'worried' }, sweat: true, ...HOST }) + tiger(560, 920, 1, false) + text(960, 300, 'NOPE.', { size: 150, fill: '#c4402c' }), sfx: 'boing' },

    // ---------- PART 3 ----------
    { vo: "Part three. The man-eaters.", sc: part(3, 'THE MAN-EATERS'), sfx: 'whoosh' },
    { vo: "Now, most tigers avoid people. We're not their normal food. But every so often, a tiger starts hunting humans. And history remembers those ones.",
      sc: () => P.sky(W, H, '#d6e4cf') + P.ground(W, H, GY, '#b99a62') + P.hut(1350, GY, .8) + person({ x: 600, y: 900, s: 1.05, pose: 'stand', face: { eyes: 'half', mouth: 'frown', brows: 'worried', look: 8 }, ...VIL }) + person({ x: 860, y: 900, s: 1, pose: 'think', face: { eyes: 'oval', mouth: 'wobble', brows: 'worried', look: -8 }, ...VIL2 }) },
    { vo: "The most infamous? The Champawat tigress, in Nepal and northern India. She's blamed for around four hundred and thirty-six deaths, the most ever pinned on a single tiger. Though, to be fair, early counts like that are hard to check.",
      sc: card('Tiger attack: most fatalities (the Champawat tigress, est. 436)', 'Guinness World Records'), sfx: 'pop' },
    { vo: "In 1907, a hunter named Jim Corbett finally tracked her down. And what he found... explained a lot.",
      sc: () => P.sky(W, H, '#e8d8b8') + P.ground(W, H, GY, '#b99a62') + P.bigtree(1600, GY, 700, 50, .8) + person({ x: 800, y: 900, s: 1.15, pose: 'hold', face: { eyes: 'half', mouth: 'flat', brows: 'angry', look: 10 }, cloth: '#c9b79a', outfit: 'tee', shorts: '#7a5a3a', hair: '#3a2a20' }) + P.helmet(800, 900 - 1.15 * 1.55 * 262, 1.15) + P.rifle(900, 600, 1.1, -25) + cap('NORTHERN INDIA · 1907') },
    { vo: "Her teeth were broken. Corbett came to believe many man-eaters were injured or old. Tigers that just couldn't catch fast, strong prey like deer and wild pigs anymore.",
      sc: () => P.sky(W, H, '#efe0c4') + P.tigerFace(960, 520, 2.4) + P.redCircle(960, 650, 260, 120) + tag('BROKEN TEETH', 960, 960, 70), cam: { f: [960, 600], z: [1, 1.15] } },
    { vo: "And a human? Slow. No claws. No horns. Sadly... the easiest meal in the forest.",
      sc: () => jungle() + tiger(560, 920, 1.1) + P.bubble(250, 200, 620, 230, '', 600, 560) + P.deer(420, 400, .5) + line([[340, 260], [560, 420]], { w: 8, col: '#c4402c', single: 1 }) + line([[560, 260], [340, 420]], { w: 8, col: '#c4402c', single: 1 }) + person({ x: 720, y: 420, s: .3, pose: 'stand', face: { eyes: 'oval', mouth: 'smile' }, ...YOU }) + person({ x: 1400, y: 900, s: 1.1, pose: 'stand', face: { eyes: 'oval', mouth: 'smile', look: -6 }, ...YOU }), sfx: 'sad' },
    { vo: "Over in the Sundarbans, the huge mangrove forest between India and Bangladesh, attacks on people have been a problem for centuries. Fishermen, woodcutters, honey collectors... all working right inside tiger territory.",
      sc: () => sundarbans() + P.boat(960, 760, 1.4) + person({ x: 880, y: 760, s: .7, pose: 'hold', face: { eyes: 'oval', mouth: 'flat' }, ...VIL }) + person({ x: 1060, y: 760, s: .7, pose: 'stand', face: { eyes: 'half', mouth: 'flat', look: -8 }, ...VIL2 }) + P.eyesInDark(1650, 600, .8) + cap('THE SUNDARBANS, INDIA & BANGLADESH') },
    { vo: "So in the late 1980s, officials tried something clever. Tigers attack from behind, right? So workers wore face masks... on the backs of their heads.",
      sc: () => sundarbans() + person({ x: 900, y: 960, s: 1.3, pose: 'stand', face: { eyes: 'oval', mouth: 'smirk', brows: 'up', look: 10 }, ...VIL }) + P.mask(700, 960 - 1.3 * 1.55 * 235, 1.6) + P.arrow(560, 300, 660, 400) + tag('MASK ON THE BACK', 520, 260, 54) },
    { vo: "And early news reports were promising. For a while, nobody wearing a mask was reported killed. But later accounts say the attacks carried on. Some say the tigers simply figured out the trick.",
      sc: () => sundarbans() + tiger(600, 960, 1.2, false, { q: true }) + P.mask(1300, 640, 2) + text(1300, 880, '...SERIOUSLY?', { size: 60 }) },
    { vo: "Tigers, one. Humans, zero.",
      sc: () => P.sky(W, H, '#efe0c4') + text(560, 560, 'TIGERS 1', { size: 150, fill: '#e98a2c' }) + text(1400, 560, 'HUMANS 0', { size: 150, fill: '#7a4e34' }), sfx: 'rimshot' },

    // ---------- PART 4 ----------
    { vo: "Part four. Don't say its name.", sc: part(4, "DON'T SAY ITS NAME"), sfx: 'whoosh' },
    { vo: "So how did ordinary villagers live next to tigers for thousands of years? Partly... with rules.",
      sc: () => kampung() + person({ x: 960, y: 920, s: 1, pose: 'point', face: { eyes: 'oval', mouth: 'flat', brows: 'up' }, ...VIL2 }), cam: { f: [960, 600], z: [1, 1.08] } },
    { vo: "In many Malay communities, you did not say the word 'harimau' in the forest. The fear was, the tiger might hear its name... and come.",
      sc: () => jungle() + person({ x: 760, y: 900, s: 1.15, pose: 'hold', face: { eyes: 'wide', mouth: 'flat', brows: 'worried', look: 10 }, ...HOST }) + P.bubble(980, 260, 520, 120, 'HARI—', 900, 520) + line([[1000, 270], [1480, 370]], { w: 8, col: '#c4402c', single: 1 }) + P.eyesInDark(1600, 700, .8) },
    { vo: "Instead, people used respectful names. Pak Belang. Mister Stripes. Or Dato Hutan. The elder of the forest.",
      sc: () => jungle() + person({ x: 700, y: 900, s: 1.15, pose: 'think', face: { eyes: 'closed', mouth: 'smile', brows: 'up' }, ...HOST }) + P.bubble(960, 200, 560, 110, 'PAK BELANG...', 860, 480) + P.bubble(1040, 360, 560, 110, 'DATO HUTAN...', 900, 520) },
    { vo: "And similar naming taboos turn up elsewhere in the region too, including among the Iban of Sarawak.",
      sc: card('Animal-name taboos and euphemisms in Malay and Iban speech', 'Malaysian university journal studies (see description)'), sfx: 'pop' },
    { vo: "Then add a few simple village rules. Don't wander alone at dusk. Walk in groups. Keep the fire burning. Stuff that sounds like superstition often worked like a survival manual.",
      sc: () => kampung() + P.paper(1100, 160, 680, 560, { title: "1. NOT ALONE AT DUSK  2. WALK IN GROUPS  3. KEEP THE FIRE", who: 'Village survival manual', tag: 'RULES' }) + P.fire(500, 920, 1.2) + person({ x: 300, y: 940, s: .9, pose: 'sit', face: { eyes: 'oval', mouth: 'smile' }, ...VIL }) },
    { vo: "And of course, there were the weretigers. Harimau jadian. People said to turn into tigers at night. A story that may also have kept kids, and adults, close to home after dark.",
      sc: () => night() + person({ x: 760, y: 920, s: 1.15, pose: 'stand', face: { eyes: 'half', mouth: 'smirk', brows: 'angry' }, ...VIL2 }) + `<g opacity=".55">${tiger(1420, 920, 1.1, true, { color: '#2b1d14', stripes: false, eyes: 'glow' })}</g>` + cap('HARIMAU JADIAN (FOLKLORE)') },

    // ---------- PART 5 ----------
    { vo: "Part five. From monster, to god.", sc: part(5, 'FROM MONSTER TO GOD'), sfx: 'whoosh' },
    { vo: "In the Sundarbans, many forest workers pray at shrines to Bonbibi, a forest goddess believed to protect people from tigers, before they head into the forest.",
      sc: () => sundarbans() + P.shrine(960, 840, 1.6) + person({ x: 560, y: 940, s: .95, pose: 'hold', face: { eyes: 'closed', mouth: 'flat' }, ...VIL }) + person({ x: 1360, y: 940, s: .95, pose: 'hold', flip: true, face: { eyes: 'closed', mouth: 'flat' }, ...VIL2 }) },
    { vo: "In Korea's founding myth, a tiger and a bear both wanted to become human. The bear made it. The tiger... gave up. And tigers still show up everywhere in Korean folk art.",
      sc: () => P.cave(W, H, GY) + P.bear(560, 900, 1.1) + tiger(1420, 900, .95, true, { eyes: 'closed' }) + text(1300, 520, 'NOPE, I QUIT', { size: 56 }) + cap("KOREA'S FOUNDING MYTH") },
    { vo: "Back home, in Malay tradition, some tigers were believed to be keramat. Sacred guardians of a forest, or of a village.",
      sc: () => dusk() + P.hut(1500, GY + 10, .8) + `<circle cx="820" cy="700" r="300" fill="#f4c35e" opacity=".35"/>` + tiger(780, 900, .9, false, { eyes: 'closed' }) + cap('HARIMAU KERAMAT (FOLKLORE)') },
    { vo: "And the tiger is one of the twelve animals of the Chinese zodiac. A symbol of courage and power.",
      sc: () => P.sky(W, H, '#efe0c4') + P.zodiac(960, 540, 420, 2) + P.tigerFace(960, 560, .9) },
    { vo: "Across Asia, people did something very human. They took the thing they feared most... and turned it into something to respect. Even to worship.",
      sc: () => P.sky(W, H, '#e8d8b8') + P.ground(W, H, GY, '#c9b79a') + P.statue(1180, 900, 1.4) + person({ x: 560, y: 920, s: 1.1, pose: 'hold', face: { eyes: 'closed', mouth: 'smile', brows: 'up' }, ...HOST }) },

    // ---------- PART 6 ----------
    { vo: "Part six. Who's afraid now?", sc: part(6, "WHO'S AFRAID NOW?"), sfx: 'whoosh' },
    { vo: "Here's the twist. About a century ago, there were roughly a hundred thousand wild tigers across Asia. By 2010? Only around three thousand two hundred left.",
      sc: () => P.sky(W, H, '#efe0c4') + P.bars(560, 880, [{ label: '~1910', val: 100000, top: '~100,000', col: '#e98a2c' }, { label: '2010', val: 3200, top: '~3,200', col: '#c4402c' }], { bw: 300, gap: 300, h: 600 }) + text(W / 2, 130, 'WILD TIGERS', { size: 70 }) },
    { vo: "Conservation has helped. In 2023, the Global Tiger Forum estimated about five and a half thousand wild tigers. But that's still a tiny fraction of what there used to be.",
      sc: card('New tiger population estimate of 5,574 wild tigers announced by Global Tiger Forum', 'WWF · 2023'), sfx: 'pop' },
    { vo: "And some are gone for good. The Bali tiger, extinct. The Javan and Caspian tigers, officially listed as extinct too.",
      sc: () => P.asiaStrip(W, H) + [[260, 360], [1460, 930], [1600, 950]].map(([x, y]) => line([[x - 40, y - 40], [x + 40, y + 40]], { w: 10, col: '#c4402c', single: 1 }) + line([[x + 40, y - 40], [x - 40, y + 40]], { w: 10, col: '#c4402c', single: 1 })).join('') + tag('CASPIAN', 260, 460, 44) + tag('JAVAN · BALI', 1500, 1050, 44) },
    { vo: "And here in Malaysia? Around three thousand tigers in the 1950s. Our National Tiger Survey estimated fewer than one hundred and fifty left in the wild.",
      sc: () => P.sky(W, H, '#efe0c4') + text(520, 140, '1950s: ~3,000', { size: 64 }) + P.dots(130, 200, 3000, 75, 10.4, '#e98a2c', 3.8) + text(1460, 140, 'TODAY: <150', { size: 64, fill: '#c4402c' }) + P.dots(1340, 200, 150, 15, 16, '#c4402c', 5.5) + cap('MALAYAN TIGERS IN THE WILD'), sfx: 'sad' },
    { vo: "And that one hurts. Because the tiger is our national animal. Two tigers stand on our coat of arms. Our football team is literally called Harimau Malaya.",
      sc: () => P.sky(W, H, '#efe0c4') + shape([[760, 260], [1160, 260], [1150, 640], [960, 760], [770, 640]], '#f4c35e') + tiger(560, 820, .55, false) + tiger(1360, 820, .55, true) + text(960, 900, 'NATIONAL ANIMAL', { size: 70 }) + I.circle(1660, 300, 70, 70, '#fffaf0') + text(1660, 430, 'HARIMAU MALAYA', { size: 44, fill: '#c8642a' }) + text(960, 1010, '(SKETCH, NOT THE OFFICIAL CREST)', { size: 32 }) },
    { vo: "The biggest threats? Snares. Poaching. And forests being cleared.",
      sc: () => jungle() + P.snare(960, 900, 2.2) + P.bigtree(400, GY, 300, 50, 0) + shape([[300, GY], [520, GY], [500, GY - 60], [320, GY - 60]], '#a07a50') + tag('SNARES · POACHING · LOST FOREST', 960, 220, 64) },
    { vo: "For most of history, people feared the tiger in the dark. Today... the tiger is the one that should be afraid of us.",
      sc: () => night() + `<g opacity=".7">${person({ x: 1250, y: 1300, s: 3.4, pose: 'stand', face: { eyes: 'oval', mouth: 'flat' }, ...YOU }).replace(/fill="#[0-9a-f]{6}"/g, 'fill="#0e121a"')}</g>` + tiger(520, 920, .9, false, { crouch: 1, eyes: 'open' }), cam: { f: [700, 700], z: [1, 1.12] } },
    { vo: "So why did ancient people fear tigers more than anything? Because they were silent, invisible and powerful, and sometimes, they hunted us. But the people who lived beside them also learned respect, rules and stories. And that's how humans and tigers shared the forest for thousands of years.",
      sc: () => dusk() + P.fire(960, 900, 1.2) + person({ x: 620, y: 940, s: 1, pose: 'sit', face: { eyes: 'closed', mouth: 'smile' }, ...HOST }) + tiger(1380, 930, .9, true, { eyes: 'closed' }) },
    { vo: "All the sources are in the description. Stay curious... and ask anyway.",
      sc: () => jungle() + P.mist(W, 300) + text(W / 2, 420, 'Curious Anyway', { size: 130, font: 'Fredoka', fill: '#2b1d14' }) + text(W / 2, 520, 'Stay curious. Ask anyway.', { size: 64, fill: '#c8642a' }) + person({ x: 960, y: 1000, s: .9, pose: 'wave', face: { eyes: 'oval', mouth: 'smile' }, ...HOST }), sfx: 'ding' },
  ];

  const THUMB = () => {   // brand style: stacked caps + tiger face in the bushes + panicking host
    let s = `<g transform="scale(.6667)">${night()}</g>`;
    s += P.bush(1050, 560, 560, 380, '#22382e') + P.tigerFace(1040, 400, 1.15, { glow: true });
    s += person({ x: 760, y: 720, s: .8, pose: 'panic', face: { eyes: 'wide', mouth: 'open', brows: 'worried', look: 10 }, sweat: true, ...HOST });
    const T = (t, y, sz, fill) => text(50, y, t, { size: sz, fill, stroke: '#2b1d14', sw: 14, anchor: 'start', font: 'Luckiest Guy', ls: 2, rot: -3 });
    s += T('WHY THEY', 140, 92, '#fffdf8') + T('FEARED', 258, 124, '#f4c35e') + T('TIGERS', 376, 124, '#f4c35e') + T('THE MOST', 480, 92, '#fffdf8');
    return s;
  };
  G.EP = { ROWS, THUMB, W, H, title: 'Why Ancient People Feared Tigers More Than Anything' };
})(typeof window !== 'undefined' ? window : globalThis);
