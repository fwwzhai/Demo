// EP001: What Did Ancient Rainforest People Actually Do All Day? (Borneo vs Amazon) | Style B "kopi"
// One row = one VO line + one still (sc). cam: {f:[x,y] focus, z:[from,to]} Ken Burns. sfx: cue on the cut.
(function (G) {
  const I = G.Ink, P = I.P, person = o => I.person({ ...o, s: (o.s || 1) * 1.55 }), text = I.text, line = I.line, shape = I.shape;
  const W = 1920, H = 1080, GY = 820;
  const BOR = { cloth: '#c8642a', pack: true }, AMZ = { cloth: '#7d8a4a', hair: '#3a2a20' }, YOU = { outfit: 'tee' };
  const cap = (t, y = 1040) => text(W / 2, y, t, { size: 54, fill: '#fffaf0', stroke: '#2a1c13', sw: 10, ls: 3 });
  const tag = (t, x, y, sz = 40) => text(x, y, t, { size: sz, fill: '#fffaf0', stroke: '#2a1c13', sw: 8 });
  const chapter = (hh, mm, t1, t2) => () => P.sky(W, H, '#efe0c4') + P.clock(560, 520, 210, hh, mm) + text(1240, 470, t1, { size: 150 }) + text(1240, 600, t2, { size: 70, fill: '#b5653f' });
  let CARDN = 0;
  const card = (title, who, extra = '') => { const k = CARDN++; return () => P.sky(W, H, '#c9a77c') + Array.from({ length: 6 }, (_, i) => line([[0, 160 + i * 170], [W, 170 + i * 170]], { w: 2, col: '#b08a5e', single: 1 })).join('') + P.paper(560, 110, 1180, 820, { title, who }) + extra
    + person({ x: 290, y: 1060, s: 1.05, pose: ['think', 'point', 'hold'][k % 3], face: { eyes: k % 2 ? 'wide' : 'half', mouth: ['smirk', 'open', 'flat'][k % 3], brows: ['skeptic', 'up', 'flat'][k % 3], look: 10 }, ...[BOR, AMZ, YOU][k % 3] }); };
  const youAt = (x, y, s, face, pose = 'stand', o = {}) => person({ x, y, s, pose, face, ...YOU, ...o });
  const forest = (o = {}) => P.forest(W, H, GY, o);
  const borneoDawn = () => forest() + P.mist(W, 520);
  const amazonRiver = () => forest({ sky: '#e3dcc0' }) + shape([[-20, 900], [700, 880], [1300, 920], [W + 20, 890], [W + 20, H + 20], [-20, H + 20]], '#9c8a5a');

  const ROWS = [
    // ---------- COLD OPEN ----------
    { vo: "For a long time, scientists believed something strange: that humans couldn't really survive in a rainforest. Too dark. Too wet. Not enough food.",
      sc: () => borneoDawn() + person({ x: 960, y: 900, s: 1.2, pose: 'shrug', face: { eyes: 'oval', mouth: 'wobble', brows: 'worried' }, ...BOR }) + P.rain(W, 700, 40), cam: { f: [960, 560], z: [1, 1.12] } },
    { vo: "In 1989, a famous paper even asked, quite seriously: is hunting and gathering in a tropical rainforest... possible?",
      sc: card('Hunting and gathering in tropical rain forest: is it possible?', 'Bailey et al. · American Anthropologist · 1989'), sfx: 'pop' },
    { vo: "Meanwhile, people had already been doing exactly that for tens of thousands of years.",
      sc: () => forest() + person({ x: 900, y: 900, s: 1.15, pose: 'hold', face: { eyes: 'half', mouth: 'smirk', brows: 'skeptic' }, prop: { svg: P.fruit(0, 0, 22), s: 1 }, ...BOR }) + P.fruit(1500, 860, 18) + P.fruit(1540, 870, 18) + P.fruit(1520, 840, 18) + P.bubble(1080, 380, 360, 96, '...POSSIBLE?', 960, 560), cam: { f: [960, 600], z: [1.04, 1.1] } },
    { vo: "So today, we're visiting rainforests on opposite sides of the planet. Borneo, in Southeast Asia... and the Amazon, in South America.",
      sc: () => P.globeStrip(W, H) + P.arrow(470, 360, 1480, 520) + tag('AMAZON', 300, 250, 50) + tag('BORNEO', 1580, 440, 50), sfx: 'whoosh' },
    { vo: "Fun fact: the point exactly opposite the middle of the Amazon on the globe is in the sea between Borneo and Sulawesi. They are about as far apart as two places on Earth can be.",
      sc: () => P.globeStrip(W, H) + P.redCircle(1600, 560, 160, 130) + tag('THE OTHER SIDE OF THE WORLD', 960, 160, 64) },
    { vo: "These people never met. They never could have. And yet, as you'll see, they kept coming up with the same ideas.",
      sc: () => P.panel(40, 60, 900, 820, borneoDawn() + person({ x: 480, y: 860, s: 1.1, face: { eyes: 'oval', mouth: 'flat', brows: 'up', look: 6 }, ...BOR }), { label: 'BORNEO' })
        + P.panel(980, 60, 900, 820, amazonRiver().replace(/translate\(/, 'translate(') + person({ x: 1420, y: 860, s: 1.1, flip: true, face: { eyes: 'oval', mouth: 'flat', brows: 'up', look: 6 }, ...AMZ }), { label: 'AMAZON' }) },
    { vo: "This is what ancient rainforest people actually did all day.",
      sc: () => forest() + P.mist(W, 300) + text(W / 2, 220, 'CURIOUS ANYWAY', { size: 56, font: 'Fredoka', fill: '#7a4e34', ls: 6 }) + text(W / 2, 360, 'A DAY IN THE', { size: 90 }) + text(W / 2, 500, 'ANCIENT RAINFOREST', { size: 150, fill: '#f4c35e', stroke: '#2a1c13', sw: 6 }) + person({ x: 700, y: 960, s: .9, pose: 'wave', face: { eyes: 'oval', mouth: 'smile' }, ...BOR }) + person({ x: 1220, y: 960, s: .9, pose: 'wave', flip: true, face: { eyes: 'oval', mouth: 'smile' }, ...AMZ }), sfx: 'ding' },

    // ---------- 6 AM ----------
    { vo: "Six a.m. Wake up.", sc: chapter(6, 0, '6:00 AM', 'WAKE UP'), sfx: 'whoosh' },
    { vo: "Our first stop is Niah Cave, in Sarawak, on the island of Borneo. A human skull found here, nicknamed the Deep Skull, comes from a time when people were using this cave, somewhere between about forty-six and thirty-four thousand years ago.",
      sc: () => P.cave(W, H, GY) + person({ x: 960, y: 900, s: 1, pose: 'stretch', face: { eyes: 'closed', mouth: 'yawn', brows: 'flat' }, ...BOR }) + P.fire(1260, 900, .8) + cap('NIAH CAVE, BORNEO · ABOUT 40,000 YEARS AGO'), cam: { f: [960, 560], z: [1, 1.1] } },
    { vo: "That's according to a big re-investigation of the cave, published in 2007.",
      sc: card("The 'human revolution' in lowland tropical Southeast Asia: Niah Cave", 'Barker et al. · Journal of Human Evolution · 2007'), sfx: 'pop' },
    { vo: "Mornings started early. Sleep studies of present-day non-industrial communities found that people usually wake up around, or even before, sunrise. No alarm clock needed.",
      sc: () => P.cave(W, H, GY) + P.sun(960, 460, 50) + [[700, 300], [820, 240], [1100, 260], [1240, 330], [980, 200]].map(([x, y]) => P.bat(x, y, 1.2)).join('') + person({ x: 960, y: 900, s: 1, pose: 'stand', face: { eyes: 'oval', mouth: 'smile', brows: 'up' }, ...BOR }) },
    { vo: "Which is a skill most of us have completely lost.",
      sc: () => P.sky(W, H, '#e8dcc4') + P.bed(960, 860) + person({ x: 900, y: 760, s: .9, lie: true, face: { eyes: 'closed', mouth: 'frown', brows: 'angry' }, ...YOU }) + P.clock(1500, 360, 120, 7, 45) + text(1500, 560, 'SNOOZE x6', { size: 64, fill: '#c4402c' }), sfx: 'boing' },
    { vo: "Meanwhile, on the other side of the world, people in the Amazon were also using caves. At a site called Caverna da Pedra Pintada, in Brazil, people were camping about eleven thousand years ago.",
      sc: () => P.cave(W, H, GY).replace(/#8a7a66/g, '#a0705a') + person({ x: 860, y: 900, s: 1, pose: 'stretch', face: { eyes: 'closed', mouth: 'yawn' }, ...AMZ }) + P.capybara(1300, 900, .9) + cap('PEDRA PINTADA, AMAZON · ABOUT 11,000 YEARS AGO'), cam: { f: [1000, 600], z: [1, 1.1] } },
    { vo: "And they left their leftovers behind: fruit and nut remains... and lots and lots of fish bones.",
      sc: card('Paleoindian cave dwellers in the Amazon: the peopling of the Americas', 'Roosevelt et al. · Science · 1996', P.fish(1560, 960, 1.4) + P.nut(380, 960, 1.4)), sfx: 'pop' },

    // ---------- 7 AM ----------
    { vo: "Seven a.m. Breakfast.", sc: chapter(7, 0, '7:00 AM', 'BREAKFAST'), sfx: 'whoosh' },
    { vo: "Here's the first problem with rainforests. There's food everywhere... just not where you need it. A lot of the fruit hangs up in the canopy, dozens of metres above your head.",
      sc: () => forest() + [[1520, 160], [1600, 130], [1700, 170], [1570, 210], [200, 150], [300, 120]].map(([x, y]) => P.fruit(x, y, 16)).join('') + person({ x: 1640, y: 900, s: .7, pose: 'point', flip: true, face: { eyes: 'wide', mouth: 'frown', brows: 'worried', look: 0 }, ...BOR }) + P.arrow(1800, 820, 1800, 200, '#2a1c13') + tag('40 M', 1800, 520, 60),
      cam: { f: [1600, 300], z: [1.25, 1.0] } },
    { vo: "And a lot of what grows within reach is protected by thorns, bitterness... or straight-up poison.",
      sc: () => forest() + person({ x: 1640, y: 900, s: 1.1, pose: 'hug', face: { eyes: 'closed', mouth: 'wobble', brows: 'worried' }, sweat: true, ...BOR }) + P.yam(900, 900, 1.3) + P.skull(900, 820, 1.2) },
    { vo: "At Niah, researchers found evidence that people were collecting and preparing plants that are toxic if you eat them the wrong way.",
      sc: () => P.cave(W, H, GY) + person({ x: 960, y: 900, s: 1.2, pose: 'hold', face: { eyes: 'oval', mouth: 'flat', brows: 'skeptic', look: 8 }, prop: { svg: P.nut(0, 0, 1) + P.skull(0, -64, .8) }, ...BOR }), cam: { f: [1000, 620], z: [1, 1.15] } },
    { vo: "Which means somebody had to work out the recipe. Soak it. Cook it. Wash it. Wait. Then eat it.",
      sc: () => ['SOAK', 'COOK', 'WASH'].map((t, i) => P.panel(60 + i * 610, 120, 580, 700, P.sky(W, H, '#e2c48a') + (i === 0 ? P.river(W, 560, 900) : '') + (i === 1 ? P.fire(350 + i * 610, 760, 1.2) : '') + (i === 2 ? shape([[i * 610 + 160, 760], [i * 610 + 460, 760], [i * 610 + 420, 640], [i * 610 + 200, 640]], '#7fa9b8') : '') + person({ x: 250 + i * 610, y: 780, s: .85, pose: 'hold', face: { eyes: 'oval', mouth: i === 2 ? 'smile' : 'flat', brows: 'flat' }, prop: { svg: P.nut(0, 0, .8) }, ...BOR }), { label: t })).join('') },
    { vo: "And you have to wonder how the very first person found out which step was optional. Spoiler: none of them were.",
      sc: () => P.sky(W, H, '#e2c48a') + P.ground(W, H, GY) + person({ x: 960, y: 880, s: 1.1, lie: true, face: { eyes: 'closed', mouth: 'wobble', brows: 'worried' }, skin: '#cfe3b0', ...BOR }) + P.nut(1300, 880, 1) + P.skull(1300, 810, 1) + text(960, 300, 'SKIPPED "WASH"', { size: 90, fill: '#c4402c' }), sfx: 'sad' },
    { vo: "The Amazon had its own poison breakfast. Manioc, also called cassava. Many varieties contain compounds that release cyanide, unless the root is properly processed.",
      sc: () => amazonRiver() + P.manioc(1250, 760, 2) + P.skull(1250, 640, 1.2) + person({ x: 700, y: 900, s: 1.1, pose: 'point', face: { eyes: 'oval', mouth: 'frown', brows: 'skeptic', look: 8 }, ...AMZ }) },
    { vo: "On the southwestern edge of the Amazon, in Bolivia, people were growing manioc and squash around ten thousand years ago.",
      sc: card('Early Holocene crop cultivation and landscape modification in Amazonia', 'Lombardo et al. · Nature · 2020', P.manioc(400, 990, 1.2)), sfx: 'pop' },
    { vo: "And here's the twist. If you've ever eaten ubi kayu, tapioca, or the tapioca pearls in your bubble tea... that plant originally comes from South America. Traders carried it across the oceans many centuries later.",
      sc: () => P.sky(W, H, '#f0e2c8') + youAt(760, 960, 1.3, { eyes: 'wide', mouth: 'open', brows: 'up' }, 'hold', { prop: { svg: shape([[-40, -120], [40, -120], [30, 20], [-30, 20]], '#e8d2b0') + Array.from({ length: 8 }, (_, i) => `<circle cx="${-20 + (i % 4) * 13}" cy="${-10 - Math.floor(i / 4) * 16}" r="6" fill="#2a1c13"/>`).join('') + line([[10, -120], [24, -170]], { w: 6, single: 1 }) } }) + P.manioc(1400, 520, 1.5) + P.arrow(1320, 600, 1000, 700) + tag('FROM THE AMAZON', 1400, 400, 56), sfx: 'ding' },
    { vo: "Two rainforests. Two poisonous breakfasts. Two groups of people who looked at it and said: yeah, we can fix this.",
      sc: () => P.panel(40, 60, 900, 820, borneoDawn() + person({ x: 480, y: 860, s: 1.1, pose: 'hold', face: { eyes: 'closed', mouth: 'smile', brows: 'up' }, prop: { svg: P.nut(0, 0, .8) }, ...BOR }), { label: 'BORNEO' })
        + P.panel(980, 60, 900, 820, amazonRiver() + person({ x: 1420, y: 860, s: 1.1, pose: 'hold', flip: true, face: { eyes: 'closed', mouth: 'smile', brows: 'up' }, prop: { svg: P.manioc(0, 0, .6) }, ...AMZ }), { label: 'AMAZON' }) },

    // ---------- 9 AM ----------
    { vo: "Nine a.m. Time to find some protein.", sc: chapter(9, 0, '9:00 AM', 'HUNTING'), sfx: 'whoosh' },
    { vo: "And in a rainforest, a lot of the meat lives in the trees. In Fa-Hien Lena, a cave in Sri Lanka, people were hunting monkeys and tree squirrels about forty-five thousand years ago.",
      sc: () => forest() + P.monkey(1560, 330, 1.2) + P.monkey(1720, 260, 1, true) + P.squirrel(300, 300, 1.3) + person({ x: 900, y: 900, s: 1.05, pose: 'point', face: { eyes: 'oval', mouth: 'smirk', brows: 'angry', look: 8 }, ...BOR }) + cap('FA-HIEN LENA, SRI LANKA · ABOUT 45,000 YEARS AGO'), cam: { f: [1400, 400], z: [1, 1.12] } },
    { vo: "Monkeys and squirrels make up most of the animal bones identified at the site.",
      sc: card('Specialized rainforest hunting by Homo sapiens ~45,000 years ago', 'Wedage et al. · Nature Communications · 2019'), sfx: 'pop' },
    { vo: "But monkeys are fast, smart, and they live way up high. So how do you catch one?",
      sc: () => forest() + P.monkey(1500, 300, 1.6) + P.bubble(1100, 120, 300, 90, 'TRY LAH.', 1440, 220) + person({ x: 700, y: 900, s: 1.1, pose: 'think', face: { eyes: 'half', mouth: 'flat', brows: 'skeptic', look: 10 }, ...BOR }), sfx: 'crickets' },
    { vo: "The same cave contains small, carefully shaped bone points that researchers interpret as arrowheads, around forty-eight thousand years old. That's among the earliest evidence of bow-and-arrow hunting outside Africa.",
      sc: card('Bows and arrows and complex symbolic displays 48,000 years ago in the South Asian tropics', 'Langley et al. · Science Advances · 2020', P.arrowhead(330, 920, 1.4, -20) + P.arrowhead(1600, 930, 1.2, 25)), sfx: 'pop' },
    { vo: "Here's how that might have looked.",
      sc: () => forest() + P.monkey(1560, 300, 1.2) + person({ x: 760, y: 900, s: 1.2, pose: 'bow', prop: 'bow', face: { eyes: 'oval', mouth: 'flat', brows: 'angry', look: -8 }, flip: true, ...BOR }), cam: { f: [1100, 500], z: [1, 1.1] } },
    { vo: "Back in Borneo, the menu at Niah included bearded pigs, which wander through the forest looking for fallen fruit.",
      sc: () => forest() + P.pig(1200, 880, 1.6) + [[1450, 900], [1500, 910], [1420, 915]].map(([x, y]) => P.fruit(x, y, 14)).join('') + person({ x: 520, y: 900, s: 1.05, pose: 'spear', prop: 'spear', face: { eyes: 'oval', mouth: 'smirk', brows: 'up', look: 8 }, ...BOR }) },
    { vo: "And of course, river food: fish, shellfish... and every so often, a fish that mysteriously disappears.",
      sc: () => borneoDawn() + P.river(W, 860, 1060) + person({ x: 700, y: 900, s: 1, pose: 'shrug', face: { eyes: 'wide', mouth: 'open', brows: 'worried', look: 10 }, ...BOR }) + P.fish(1180, 890, 1) + P.biawak(1050, 890, 1.1) },
    { vo: "Every rainforest has a thief.",
      sc: () => borneoDawn() + P.biawak(960, 780, 2.4) + P.fish(1360, 720, 2) + tag('BIAWAK (MONITOR LIZARD)', 960, 1000, 60), cam: { f: [1200, 700], z: [1, 1.2] }, sfx: 'rimshot' },
    { vo: "Now here's one of the coolest coincidences in human history. Both Southeast Asia and the Amazon are famous for the blowpipe. A long tube, a tiny dart, and a poison.",
      sc: () => P.panel(40, 60, 900, 820, borneoDawn() + person({ x: 360, y: 860, s: 1.1, pose: 'blow', prop: 'blowpipe', face: { eyes: 'half', mouth: 'flat', brows: 'angry', look: 8 }, ...BOR }), { label: 'BORNEO & MALAYA' })
        + P.panel(980, 60, 900, 820, amazonRiver() + person({ x: 1560, y: 860, s: 1.1, pose: 'blow', prop: 'blowpipe', flip: true, face: { eyes: 'half', mouth: 'flat', brows: 'angry', look: 8 }, ...AMZ }), { label: 'AMAZON' }) },
    { vo: "In Borneo and Malaya, dart poison traditionally came from the sap of the ipoh tree. In the Amazon, it was curare, made from certain forest vines.",
      sc: () => P.panel(40, 60, 900, 820, forest() + shape([[300, 700], [380, 700], [380, 300], [300, 300]], '#9a6b44') + shape([[330, 520], [350, 520], [345, 580], [335, 580]], '#fffaf0', { w: 2 }) + tag('IPOH SAP', 480, 820, 56), { label: 'BORNEO & MALAYA' })
        + P.panel(980, 60, 900, 820, forest() + P.vine(1300, 80, 800) + P.vine(1420, 80, 760) + P.vine(1540, 80, 820) + tag('CURARE VINES', 1430, 820, 56), { label: 'AMAZON' }) },
    { vo: "Two continents, no contact, and the same quiet weapon. Nobody knows exactly when either blowpipe was first invented, but it shows how the forest itself can push people toward the same solution.",
      sc: () => P.globeStrip(W, H) + person({ x: 330, y: 700, s: .7, pose: 'blow', prop: 'blowpipe', face: { eyes: 'half', mouth: 'flat', brows: 'angry' }, ...AMZ }) + person({ x: 1560, y: 700, s: .7, pose: 'blow', prop: 'blowpipe', flip: true, face: { eyes: 'half', mouth: 'flat', brows: 'angry' }, ...BOR }) + tag('SAME IDEA?!', 960, 200, 90) },

    // ---------- 12 PM ----------
    { vo: "Noon. So how hard did these people actually work?", sc: chapter(12, 0, '12:00 PM', 'THE WORK DAY'), sfx: 'whoosh' },
    { vo: "We can't time travel. But researchers can study present-day foraging communities. Not as time machines, but as clues.",
      sc: () => forest() + P.shelter(960, GY + 40, 520, 300) + person({ x: 860, y: 900, s: .95, pose: 'sit', face: { eyes: 'closed', mouth: 'smile' }, outfit: 'tee', cloth: '#c9b79a', shorts: '#7a5230' }) + person({ x: 1080, y: 900, s: .95, pose: 'sit', face: { eyes: 'oval', mouth: 'smile', look: -6 }, outfit: 'tee', cloth: '#8fb0a0', shorts: '#5a3a22' }) },
    { vo: "In the Philippines, a 2019 study followed Agta communities, some of whom mostly forage, while others do more farming.",
      sc: card('Engagement in agricultural work is associated with reduced leisure time among Agta hunter-gatherers', 'Dyble et al. · Nature Human Behaviour · 2019'), sfx: 'pop' },
    { vo: "The more people farmed, the less free time they had. According to the researchers, Agta who mainly farmed spent around thirty hours a week working outside camp. Those who mainly foraged? About twenty.",
      sc: () => P.sky(W, H, '#efe0c4') + P.bars(620, 860, [{ label: 'MOSTLY FORAGING', val: 20, top: '~20 H', col: '#6f9a5a' }, { label: 'MOSTLY FARMING', val: 30, top: '~30 H', col: '#b5653f' }], { bw: 240, gap: 260, h: 520 }) + text(W / 2, 140, 'WORK OUTSIDE CAMP, PER WEEK', { size: 64 }) },
    { vo: "So yes. Roughly ten extra hours a week, just for choosing farming. That sounds... familiar.",
      sc: () => P.sky(W, H, '#e8dcc4') + P.desk(1000, 900) + youAt(820, 900, 1.2, { eyes: 'half', mouth: 'frown', brows: 'worried' }, 'stand') + P.clock(1500, 300, 100, 11, 55) + text(1500, 480, 'OVERTIME', { size: 60, fill: '#c4402c' }), sfx: 'sad' },
    { vo: "And in a rainforest, the afternoon often brings heavy rain anyway. Which is nature's way of saying: meeting cancelled.",
      sc: () => forest({ sky: '#aeb7b0' }) + P.shelter(960, GY + 40, 520, 300) + person({ x: 900, y: 900, s: 1, pose: 'sit', face: { eyes: 'closed', mouth: 'smile' }, ...BOR }) + person({ x: 1080, y: 900, s: 1, pose: 'sit', face: { eyes: 'oval', mouth: 'smirk', look: -6 }, ...BOR, cloth: '#e0c9a0' }) + P.rain(W, H, 220) },

    // ---------- 2 PM ----------
    { vo: "Two p.m. And this is the part that surprised scientists the most. The rainforest may not be as wild as it looks.", sc: chapter(14, 0, '2:00 PM', 'GARDENING A JUNGLE'), sfx: 'whoosh' },
    { vo: "In 2017, researchers found that in the Amazon, domesticated tree species, like Brazil nut, cacao and açaí palm, are more common near ancient settlements.",
      sc: card('Persistent effects of pre-Columbian plant domestication on Amazonian forest composition', 'Levis et al. · Science · 2017', P.cacao(1620, 960, 1.2)), sfx: 'pop' },
    { vo: "In other words, ancient people were planting and caring for useful trees for generations. Parts of the 'wild' jungle may be, basically, a very old orchard.",
      sc: () => amazonRiver() + P.palm(1500, 880, 520, -30) + person({ x: 800, y: 900, s: 1.1, pose: 'hold', face: { eyes: 'closed', mouth: 'smile', brows: 'up' }, prop: { svg: P.nut(0, 0, .7) }, ...AMZ }) + P.capybara(1180, 940, .8) + tag('ORCHARD?', 1500, 260, 80), cam: { f: [1000, 600], z: [1.1, 1] } },
    { vo: "They even made their own soil. Amazonian dark earth, also called terra preta. Black, fertile soil full of charcoal and broken pottery, in a region famous for poor soils.",
      sc: () => P.sky(W, H, '#e3dcc0') + P.soil(260, 360, 620, 600, false) + P.soil(1040, 360, 620, 600, true) + text(570, 300, 'NORMAL SOIL', { size: 56 }) + text(1350, 300, 'TERRA PRETA', { size: 56, fill: '#2a1c13' }) + P.arrow(1660, 160, 1500, 480) },
    { vo: "A 2023 study argued these dark earths were created on purpose, by people managing ash, food waste and fire over generations. Some Indigenous communities in the Amazon still make similar soils today.",
      sc: card('Intentional creation of carbon-rich dark earth soils in the Amazon', 'Schmidt et al. · Science Advances · 2023'), sfx: 'pop' },
    { vo: "And remember cacao? Evidence from Ecuador shows people in the upper Amazon were using cacao about five thousand three hundred years ago.",
      sc: card('The use and domestication of Theobroma cacao during the mid-Holocene in the upper Amazon', 'Zarrillo et al. · Nature Ecology & Evolution · 2018', P.cacao(330, 980, 1.3)), sfx: 'pop' },
    { vo: "So next time you eat chocolate... say thank you to the Amazon.",
      sc: () => P.sky(W, H, '#f0e2c8') + youAt(900, 960, 1.4, { eyes: 'closed', mouth: 'smile', brows: 'worried' }, 'hold', { prop: { svg: P.choc(0, -20, 1) } }) + text(1420, 420, 'TERIMA KASIH,', { size: 70 }) + text(1420, 520, 'AMAZON', { size: 110, fill: '#7d8a4a' }), sfx: 'ding' },
    { vo: "In Borneo, the Niah team also found hints that people may have used fire at forest edges. Burning can open up space for useful plants, and attract animals to fresh new growth.",
      sc: () => forest() + P.fire(1300, 880, 1.6) + P.fire(1500, 860, 1.1) + person({ x: 760, y: 900, s: 1.05, pose: 'point', face: { eyes: 'oval', mouth: 'smirk', brows: 'up', look: 8 }, ...BOR }) + P.fern(1100, 920, 1) },
    { vo: "So again: two rainforests, one idea. Don't just take from the forest. Shape it.",
      sc: () => P.panel(40, 60, 900, 820, borneoDawn() + P.fire(640, 840, 1) + person({ x: 380, y: 860, s: 1.1, pose: 'hips', face: { eyes: 'oval', mouth: 'grin', brows: 'up' }, ...BOR }), { label: 'BORNEO' })
        + P.panel(980, 60, 900, 820, amazonRiver() + P.soil(1500, 600, 300, 280, true) + person({ x: 1260, y: 860, s: 1.1, pose: 'hips', face: { eyes: 'oval', mouth: 'grin', brows: 'up' }, ...AMZ }), { label: 'AMAZON' }) },

    // ---------- 4 PM ----------
    { vo: "Four p.m. Let's talk about art.", sc: chapter(16, 0, '4:00 PM', 'ART CLASS'), sfx: 'whoosh' },
    { vo: "For a long time, the most famous ancient paintings in the world were in European caves. But in 2024, scientists dated a painting in Leang Karampuang, a cave on Sulawesi in Indonesia, to at least fifty-one thousand two hundred years ago.",
      sc: card('Narrative cave art in Indonesia by 51,200 years ago', 'Oktaviana et al. · Nature · 2024'), sfx: 'pop' },
    { vo: "It shows human-like figures interacting with a wild pig. It's currently the oldest known picture that tells a story.",
      sc: () => P.cave(W, H, 1200).replace('#d3e3d0', '#8a7a66') + `<rect width="${W}" height="${H}" fill="#8a7a66" opacity=".85"/>` + P.painting(960, 600, 2) + P.redCircle(960, 520, 640, 300) + text(960, 1000, '(OUR SKETCH, NOT THE REAL PANEL)', { size: 40, fill: '#fffaf0' }), cam: { f: [960, 520], z: [1, 1.1] } },
    { vo: "Which means some of the earliest storytellers we know of lived right here, in Southeast Asia. Drawing pigs. Honestly? Relatable.",
      sc: () => `<rect width="${W}" height="${H}" fill="#8a7a66"/>` + P.painting(1200, 520, 1.3) + P.ground(W, H, GY, '#9c8466') + person({ x: 600, y: 920, s: 1.1, pose: 'hold', face: { eyes: 'half', mouth: 'smirk', brows: 'up', look: 10 }, prop: { svg: shape([[-6, -40], [6, -40], [4, 20], [-4, 20]], '#b5482c', { w: 2 }) }, ...BOR }), sfx: 'rimshot' },
    { vo: "And Pedra Pintada in the Amazon literally means 'painted rock'. The cave has ancient wall paintings, and the researchers found lumps of red pigment in the early camp layers.",
      sc: () => `<rect width="${W}" height="${H}" fill="#a0705a"/>` + P.hand(700, 380, 1.4) + P.hand(900, 330, 1.2, '#c4602c') + P.hand(1300, 420, 1.3) + P.ground(W, H, GY, '#9c8466') + circle0() + person({ x: 1500, y: 920, s: 1, flip: true, pose: 'point', face: { eyes: 'wide', mouth: 'smile', brows: 'up' }, ...AMZ }) },

    // ---------- 8 PM ----------
    { vo: "Eight p.m. Near the equator, night lasts about twelve hours, all year round. And under a rainforest canopy, it gets very dark, very fast.", sc: chapter(20, 0, '8:00 PM', 'NIGHT'), sfx: 'whoosh' },
    { vo: "So what do you do with twelve hours of darkness? You sit by the fire. You eat. You talk. You tell stories... probably about pigs.",
      sc: () => P.sky(W, H, '#1f2a3a') + P.stars(W, 500) + P.jungle(W, 640).replace(/fill="#[0-9a-f]{6}"/g, 'fill="#22382e"') + P.ground(W, H, 700, '#3e3226') + P.fire(960, 900, 1.6) + person({ x: 620, y: 960, s: 1, pose: 'sit', face: { eyes: 'oval', mouth: 'open', brows: 'up', look: 8 }, ...BOR }) + person({ x: 1300, y: 960, s: 1, pose: 'sit', flip: true, face: { eyes: 'closed', mouth: 'grin' }, ...BOR, cloth: '#e0c9a0' }) + P.bubble(360, 260, 420, 100, 'SO THE PIG SAYS...', 600, 520), sfx: 'crickets' },
    { vo: "And when do you sleep? A 2015 study measured sleep in three pre-industrial societies, including the Tsimane, in the Bolivian Amazon.",
      sc: card('Natural sleep and its seasonal variations in three pre-industrial societies', 'Yetish et al. · Current Biology · 2015'), sfx: 'pop' },
    { vo: "Their sleep averaged between five point seven and seven point one hours a night. Pretty similar to people in industrial countries today. And they usually fell asleep several hours after sunset.",
      sc: () => P.sky(W, H, '#efe0c4') + P.bars(720, 860, [{ label: 'SHORTEST GROUP', val: 5.7, top: '5.7 H', col: '#7fa9b8' }, { label: 'LONGEST GROUP', val: 7.1, top: '7.1 H', col: '#6f9a5a' }], { bw: 220, gap: 220, h: 520, max: 8 }) + text(W / 2, 140, 'AVERAGE SLEEP PER NIGHT', { size: 64 }) },
    { vo: "So no, ancient people probably weren't sleeping twelve hours a night. But they also weren't doom-scrolling at two a.m.",
      sc: () => `<rect width="${W}" height="${H}" fill="#2b3446"/>` + P.bed(960, 900) + person({ x: 900, y: 800, s: .95, lie: true, prop: 'phone', face: { eyes: 'wide', mouth: 'flat', brows: 'flat', look: 8 }, ...YOU }) + text(1500, 300, '2:00 AM', { size: 110, fill: '#bfe6ff' }), sfx: 'crickets' },
    { vo: "Fun fact: the researchers reported that insomnia was so rare among the Tsimane and the San, they don't even have a word for it.",
      sc: () => P.sky(W, H, '#1f2a3a') + P.stars(W, 500) + P.ground(W, H, 760, '#3e3226') + P.fire(1400, 900, 1) + person({ x: 800, y: 900, s: 1, lie: true, face: { eyes: 'closed', mouth: 'smile' }, ...AMZ }) + text(800, 360, 'INSOMNIA = ???', { size: 90, fill: '#fffaf0' }) },

    // ---------- OUTRO ----------
    { vo: "So, what did ancient rainforest people actually do all day?",
      sc: () => P.sky(W, H, '#1f2a3a') + P.stars(W, 600, 80) + P.ground(W, H, 760, '#3e3226') + P.fire(960, 900, 1.3) + person({ x: 620, y: 950, s: .9, lie: true, face: { eyes: 'closed', mouth: 'smile' }, ...BOR }) + person({ x: 1300, y: 950, s: .9, lie: true, flip: true, face: { eyes: 'closed', mouth: 'smile' }, ...AMZ }) + P.biawak(1600, 1000, .8) + P.capybara(330, 1010, .7) },
    { vo: "They solved poison puzzles for breakfast. They hunted animals that live in the treetops. They probably worked fewer hours than you'd think. They planted orchards we still mistake for wild jungle. And they painted the oldest picture stories we know of.",
      sc: () => [
        [P.cave(W, H, GY) + P.nut(960, 700, 3) + P.skull(960, 520, 3), 'POISON PUZZLES'],
        [forest() + P.monkey(960, 600, 2.4), 'TREETOP HUNTING'],
        [amazonRiver() + P.palm(960, 900, 600, 20) + P.capybara(1300, 940, 1), 'ORCHARD JUNGLE'],
        [`<rect width="${W}" height="${H}" fill="#8a7a66"/>` + P.painting(960, 600, 2.2), 'OLDEST STORY ART'],
      ].map(([inner, lab], i) => P.panel(60 + (i % 2) * 920, 40 + Math.floor(i / 2) * 520, 880, 440, `<g transform="translate(${60 + (i % 2) * 920} ${40 + Math.floor(i / 2) * 520}) scale(.4583)">${inner}</g>`) + tag(lab, 500 + (i % 2) * 920, 440 + Math.floor(i / 2) * 520, 48)).join('') },
    { vo: "Scientists now argue that humans have been living in, and shaping, tropical forests for at least forty-five thousand years. Which matters today. Protecting these forests also means respecting the people who have always known how to live in them.",
      sc: card('The deep human prehistory of global tropical forests and its relevance for modern conservation', 'Roberts et al. · Nature Plants · 2017') },
    { vo: "Next time: why ancient people feared tigers more than anything. All sources are in the description. Stay curious... and ask anyway.",
      sc: () => P.sky(W, H, '#1f3350') + P.stars(W, 400) + P.bush(1300, 760, 900, 500, '#244c3c') + P.eyesInDark(1240, 560, 1.4) + P.ground(W, H, 820, '#6b5636') + P.fire(700, 900, 1) + person({ x: 420, y: 940, s: 1.2, pose: 'panic', face: { eyes: 'wide', mouth: 'open', brows: 'worried', look: 8 }, sweat: true, ...BOR }) + text(W - 80, 160, 'NEXT: TIGERS?!', { size: 110, anchor: 'end', fill: '#ffd23a', stroke: '#111', sw: 12, font: 'Permanent Marker' }), sfx: 'boom' },
  ];
  function circle0() { return ''; }

  // thumbnail (1280x720)
  const THUMB = () => {   // brand style: stacked caps, white + ochre, host on the right
    let s = `<g transform="scale(.6667)">${P.forest(1920, 1080, 900, { sky: '#f3d9a4' })}</g>` + P.sun(980, 120, 50);
    s += P.biawak(560, 690, .8) + P.fish(700, 672, .8);
    s += person({ x: 1060, y: 700, s: .95, pose: 'think', face: { eyes: 'oval', mouth: 'flat', brows: 'up', look: -6 }, ...BOR });
    s += P.nut(1180, 300, 1.1) + P.skull(1180, 230, 1);
    const T = (t, y, sz, fill) => text(50, y, t, { size: sz, fill, stroke: '#2b1d14', sw: 14, anchor: 'start', font: 'Luckiest Guy', ls: 2, rot: -3 });
    s += T('WHAT DID', 150, 92, '#fffdf8') + T('RAINFOREST', 268, 124, '#f4c35e') + T('PEOPLE DO', 374, 92, '#fffdf8') + T('ALL DAY?', 500, 132, '#f4c35e');
    return s;
  };
  G.EP = { ROWS, THUMB, W, H, title: 'What Did Ancient Rainforest People Actually Do All Day? (Borneo vs Amazon)' };
})(typeof window !== 'undefined' ? window : globalThis);
