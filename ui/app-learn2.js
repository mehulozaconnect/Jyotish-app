/* Trikaal Learn, version 2: a course anyone can follow.
   Each lesson: why it matters, the simple idea (an everyday picture), the steps, a memory trick,
   the same rule worked on the open person's chart, a check question and a one-line takeaway.
   The live examples and check questions come from LRN (app-learn.js); the teaching text is here. */
var L2_MODS = [
  ['1', 'The alphabet of astrology', 'Read any kundli and say what is where: signs, planets, stars, houses and aspects.'],
  ['2', 'Reading a chart', 'Describe a person\'s strengths and weak areas from their chart, and check them in the Navamsha and D-charts.'],
  ['3', 'Timing with Vedic astrology', 'Say which areas of life are active now and roughly when, from the dasha and transits.'],
  ['4', 'The KP system', 'Judge a yes-or-no question with the four-step method and time it with the dasha lords.'],
  ['5', 'Remedies', 'Choose one remedy for one problem, with a clear reason.']
];
var L2 = {
  signs: { m: '1', why: 'Every planet sits in a sign. The sign decides how the planet behaves.',
    idea: 'Picture the sky as a round cake cut into 12 equal slices. Each slice is a sign with its own mood, and each slice has a landlord, the planet that owns it.',
    steps: ['The 12 signs in order: Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius, Pisces. Each is 30° wide.', 'Four moods (elements): fire signs are energetic, earth signs practical, air signs social and full of ideas, water signs emotional.', 'Three styles: movable signs start things, fixed signs hold on, dual signs adapt.', 'Owners: Sun owns Leo, Moon owns Cancer; Mercury owns Gemini and Virgo; Venus owns Taurus and Libra; Mars owns Aries and Scorpio; Jupiter owns Sagittarius and Pisces; Saturn owns Capricorn and Aquarius.'],
    mem: 'Start at Cancer and Leo (Moon and Sun) and walk outwards on both sides: Mercury, Venus, Mars, Jupiter, Saturn. That is the order of the planets from the Sun! Leo → Virgo (Mercury) → Libra (Venus) → Scorpio (Mars) → Sagittarius (Jupiter) → Capricorn (Saturn), and the same backwards from Cancer: Gemini, Taurus, Aries, Pisces, Aquarius.',
    take: 'Sign = the room. Owner = the landlord.' },
  planets: { m: '1', why: 'Planets are the ones who act. Every result in life comes through a planet.',
    idea: 'Think of the planets as a royal court. Each has a role, and each looks after certain parts of your life.',
    steps: ['Sun is the king: you, your father, authority, government.', 'Moon is the queen: the mind, the mother, feelings.', 'Mars is the army chief: energy, courage, brothers, land.', 'Mercury is the prince: speech, study, business, calculation.', 'Jupiter is the guru: wisdom, children, wealth, blessings.', 'Venus is the minister of pleasure: marriage, love, comforts, vehicles.', 'Saturn is the servant and judge: hard work, discipline, delays, long life.', 'Rahu is desire (foreign things, sudden rise); Ketu is detachment (spirituality, sudden loss).'],
    mem: 'King, Queen, Commander, Prince, Guru, Minister, Servant, plus two shadows: Desire (Rahu) and Detachment (Ketu).',
    take: 'Ask "who in the court looks after this?" to find the planet for any matter.' },
  nak: { m: '1', why: 'The birth star decides the first life chapter (dasha) and colours the mind.',
    idea: 'If signs are 12 big rooms, nakshatras are 27 smaller beds. The bed the Moon was lying in at birth is your birth star.',
    steps: ['27 nakshatras of 13°20′ each, from Ashwini to Revati. Each has 4 parts called padas.', 'Each nakshatra has a lord. The lords repeat in one fixed order three times.', 'The Moon\'s nakshatra at birth gives the birth star; its lord runs your first dasha.', 'Every planet gives results coloured by the lord of the nakshatra it sits in. This idea is the base of KP.'],
    mem: 'Chant the lords: Ketu, Venus, Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury. Three rounds of this chant cover all 27 stars. It is also the order of the dashas.',
    take: 'Moon\'s star = birth star = where your life chapters begin.' },
  chart: { m: '1', why: 'You cannot read anything until you can find the houses on the chart.',
    idea: 'The North Indian chart is like the seats in a car: the driver\'s seat is always in the same place, whoever sits in it. The top middle diamond is always house 1 (you).',
    steps: ['Top middle diamond = 1st house (you). Bottom middle diamond = 7th house (partner).', 'Left middle diamond = 4th house (home). Right middle diamond = 10th house (career).', 'Move anticlockwise from the top: top-left triangle is the 2nd, then the 3rd, the 4th (left diamond), and so on round to the 12th at the top right.', 'The small number in each box is the sign (1 Aries … 12 Pisces). The planets are written inside with their degree.'],
    mem: 'Top = Me, Bottom = Spouse, Left = Home, Right = Career. Count anticlockwise.',
    take: 'Houses stay fixed; the sign numbers change from chart to chart.' },
  aspects: { m: '1', why: 'A planet affects the houses it looks at, not only the house it sits in.',
    idea: 'A planet is like a lamp. It lights its own room and also shines straight across into the room opposite. Three planets carry extra torches.',
    steps: ['Every planet looks at the 7th house from itself (count its own house as 1).', 'Mars also looks at the 4th and 8th.', 'Jupiter also looks at the 5th and 9th.', 'Saturn also looks at the 3rd and 10th.', 'A gentle planet\'s look protects a house; a harsh planet\'s look puts pressure on it.'],
    mem: 'Everyone looks 7. Mars 4-8, Jupiter 5-9, Saturn 3-10. On Home, tap any planet in the chart and the app shades the houses it looks at.',
    take: 'Look at where a planet sits AND where it shines.' },
  dignity: { m: '1', why: 'The same planet can be very strong or very weak depending on its sign.',
    idea: 'Exalted is a player on home ground in peak form. Own sign is being at home. Debilitated is a fish out of water.',
    steps: ['Exalted (strongest): Sun in Aries, Moon in Taurus, Mars in Capricorn, Mercury in Virgo, Jupiter in Cancer, Venus in Pisces, Saturn in Libra.', 'Debilitated (weakest): always the opposite sign, 6 signs away. Sun in Libra, Moon in Scorpio, and so on.', 'Own sign: strong and comfortable. Friend\'s sign: comfortable. Enemy\'s sign: uneasy.', 'A debilitated planet can recover (neecha bhanga) when the owner of its sign is strong.'],
    mem: 'Learn only the exalted signs; debilitation is just the opposite sign. A story helps: the Sun rises in spring (Aries), Saturn judges with the scales (Libra), Venus dreams in the ocean (Pisces).',
    take: 'In the charts, bold planets marked ↑ or ◆ are at their strongest.' },
  order: { m: '2', why: 'A fixed order stops you from missing something important.',
    idea: 'Reading a chart is like a doctor\'s check-up: general health first, then the mind, then energy, then the current phase, and only then the specific complaint.',
    steps: ['Lagna and its owner (general health and direction).', 'Moon (mind) and Sun (vitality).', 'Strongest and weakest planets.', 'Yogas and doshas.', 'The running dasha (life chapter).', 'Transits of Saturn and Jupiter (today\'s weather).', 'Only then the question\'s own house.'],
    mem: 'L-M-S-S-Y-D-T-Q: Lagna, Moon, Sun, Strength, Yogas, Dasha, Transit, Question.',
    take: 'Big picture first, the question last.' },
  houses: { m: '2', why: 'Each house is one department of life. Reading houses tells you what happens where.',
    idea: 'Think of life as a company with 12 departments. The owner planet of each house is the head of that department, and it takes the department wherever it goes.',
    steps: ['1 me, 2 money and family, 3 courage, 4 home and mother, 5 children and studies, 6 work, illness and fights, 7 spouse, 8 secrets and sudden events, 9 luck and father, 10 career, 11 gains, 12 expenses and far lands.', 'Pillars 1-4-7-10 hold life up. Luck houses 1-5-9 bring blessings. Trouble houses 6-8-12 bring struggle. Growth houses 3-6-10-11 improve with time.', 'Judge a house by three things: its owner (where it sits, how strong), the planets in it, and the planets looking at it.', 'The owner carries its house into the house where it sits. 10th owner in the 11th: career brings income.'],
    mem: '1 Me · 2 Money · 3 Courage · 4 Home · 5 Kids · 6 Fights · 7 Spouse · 8 Secrets · 9 Luck · 10 Career · 11 Gains · 12 Loss.',
    take: 'Empty house? Read its owner.' },
  func: { m: '2', why: 'A planet that is "good" by nature can still give trouble in your chart, and the other way round.',
    idea: 'A planet\'s job title in your chart depends on which departments it heads. The same Jupiter is a blessing when it heads luck and a mixed bag when it heads trouble.',
    steps: ['Owner of the 1st, 5th or 9th: a friend.', 'Owner of the 6th, 8th or 12th: brings struggle in its period. Owners of the 3rd and 11th are counted as mixed.', 'Owner of both a pillar (4, 7, 10) and a luck house (5, 9): the best friend, called yogakaraka.', 'Then check where it sits and how strong it is: a mixed planet sitting well still gives good results.'],
    mem: 'Luck owners help, trouble owners test, pillar + luck owner = best friend.',
    take: 'Judge a planet by its job in YOUR chart, not by its reputation.' },
  d9: { m: '2', why: 'The birth chart shows the promise; the Navamsha shows whether it is delivered.',
    idea: 'The birth chart is the shop window; the Navamsha is the stock in the godown. A beautiful window with an empty godown disappoints.',
    steps: ['Each sign is cut into 9 parts and the chart is drawn again from those parts.', 'A planet in the same sign in both charts (vargottama) is extra reliable.', 'A planet strong in D1 but weak in D9 promises more than it gives; weak in D1 but strong in D9 improves with age.', 'For marriage, read the D9 lagna, its 7th house and Venus (Jupiter in a woman\'s chart).'],
    mem: 'Window (D1) and godown (D9). Same sign in both = "what you see is what you get".',
    take: 'Always confirm a promise in the Navamsha.' },
  vargas: { m: '2', why: 'Each area of life has its own zoomed-in chart.',
    idea: 'D-charts are zoom lenses. The birth chart is the wide photo; a D-chart zooms in on one subject.',
    steps: ['D2 money, D3 siblings, D4 property, D7 children, D9 marriage, D10 career, D12 parents, D16 vehicles, D20 spiritual life, D24 education, D30 illness, D60 past karma.', 'First see the promise in the birth chart, then confirm it in the matching D-chart.', 'Example: for career, read the 10th house in D1, then the lagna and 10th house of D10.'],
    mem: 'Most numbers match their house: D4 = 4th (home), D10 = 10th (career). D9 = marriage and inner strength, D7 = children.',
    take: 'D1 says yes; the D-chart says how much.' },
  sb: { m: '2', why: 'Strength decides whether a planet can actually deliver what it promises.',
    idea: 'Shadbala is a marks sheet across six subjects (position, direction, time, motion, nature, aspects). Each planet has its own pass mark.',
    steps: ['The six scores are added into one number.', 'It is compared with what that planet needs. 1.00 means exactly the pass mark.', 'Above 1: the planet delivers easily. Below 1: results come late or with effort.', 'Strength is not goodness: a strong troublemaker can trouble more.'],
    mem: 'Above 1 = can deliver. Below 1 = needs help.',
    take: 'When two planets claim the same result, the stronger one wins.' },
  av: { m: '2', why: 'It shows which areas of life flow easily and which need effort, and how transits will feel.',
    idea: 'Each planet keeps its own table. In that table 8 voters (the 7 planets and the lagna) each give a house 1 point or 0, so a planet can give a house 0 to 8. Add the 7 planets\' tables and you get the house\'s total score.',
    steps: ['The total of all houses is always 337; 28 per house is average.', '30 or more: that area flows easily. Under 25: it needs effort.', 'A planet passing a house where it gave 4 or more of its own points gives good results there.', 'If the 11th (gains) has more points than the 12th (loss), savings come naturally.'],
    mem: '28 is average · 30+ strong · under 25 weak · 4+ own points = smooth transit.',
    take: 'High score = smooth road.' },
  yogas: { m: '2', why: 'Yogas explain why some people rise suddenly or have a special gift.',
    idea: 'Yogas are recipes: certain ingredients together make a special dish.',
    steps: ['Raja yoga (success): owner of a pillar house (1, 4, 7, 10) meets owner of a luck house (1, 5, 9).', 'Dhana yoga (wealth): owners of money houses (2, 11) connect with luck houses (5, 9).', 'Gajakesari: Jupiter in a pillar from the Moon: respect and protection.', 'Mahapurusha: Mars, Mercury, Jupiter, Venus or Saturn strong in a pillar house: an outstanding quality.', 'A yoga gives its result mainly in the dasha of the planets that make it.'],
    mem: 'Pillar + Luck = Raja. Money + Luck = Dhana. Jupiter + Moon in pillars = Gajakesari.',
    take: 'A yoga waits for its planet\'s dasha.' },
  dosha: { m: '2', why: 'Clients ask about doshas first. You must know what they are and when they are cancelled.',
    idea: 'A dosha is like a slightly high reading in a blood test: note it, check whether it is cancelled, take care. It is not a curse.',
    steps: ['Manglik: Mars in the 1st, 2nd, 4th, 7th, 8th or 12th from lagna, Moon or Venus. Reduced in Mars\'s own or exalted sign, after age 28, or when both partners have it.', 'Kaal Sarp: all seven planets on one side of the Rahu–Ketu line. Cancelled if even one is outside.', 'Sade Sati: Saturn passing the 12th, 1st and 2nd from the Moon, about 7½ years.'],
    mem: 'Manglik: 1-2-4-7-8-12. Kaal Sarp: all between Rahu and Ketu. Sade Sati: 12-1-2 from Moon.',
    take: 'Always state the cancellation along with the dosha.' },
  dasha: { m: '3', why: 'The dasha tells you which planet is in charge now, so you know which promises can come true now.',
    idea: 'Life is a book of chapters. Each chapter is run by one planet, always in the same order and for a fixed number of years. Chapters split into sub-chapters, and those into smaller parts.',
    steps: ['The first chapter is decided by the Moon\'s birth star.', 'Order and years: Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17 (120 in all).', 'Mahadasha (years) → Antardasha (months to years) → Pratyantar (weeks to months) → Sookshma (days).', 'A chapter brings the houses its planet owns and sits in, coloured by its strength.'],
    mem: 'Same chant as the nakshatras: Ke-Ve-Su-Mo-Ma-Ra-Ju-Sa-Me. Venus is the longest chapter (20), the Sun the shortest (6).',
    take: 'Chart = what is promised. Dasha = when it opens.' },
  gochar: { m: '3', why: 'Transits are the trigger that makes an open chapter actually deliver.',
    idea: 'The dasha is the season of your life; the transit is today\'s weather. You need both: even in summer it can rain on one day.',
    steps: ['Read transits from the Moon sign first, then from the lagna.', 'Slow planets matter most: Saturn about 2½ years in a sign, Rahu and Ketu about 1½, Jupiter about 1 year.', 'For Saturn, Mars, Rahu and Ketu the good houses from the Moon are 3, 6 and 11.', 'Jupiter is good in the 2nd, 5th, 7th, 9th and 11th from the Moon.'],
    mem: 'Season (dasha) + weather (transit). Harsh planets are happy in 3-6-11.',
    take: 'A transit only triggers what the dasha has opened.' },
  predict: { m: '3', why: 'This is how the pieces come together to answer a real question.',
    idea: 'Three keys must turn together to open a lock: the promise (chart), the period (dasha) and the push (transit).',
    steps: ['Find the house of the question (7 marriage, 10 career, 5 children, 4 property).', 'Check the promise: the house, its owner and the natural significator (karaka). Two of three strong = supported.', 'Confirm in the matching D-chart.', 'Find the period: dasha lords linked to the house or its owner.', 'Find the push: Jupiter and Saturn both touching the house or its owner.', 'Give the answer as a likely window, never as fate.'],
    mem: 'Promise + Period + Push. No promise: no event. Promise without period: waiting. Period without push: not yet.',
    take: 'All three keys, or no lock opens.' },
  kpbase: { m: '4', why: 'KP gives sharper yes-or-no answers by going deeper than signs.',
    idea: 'KP reads the sky like a postal address: the sign is the state, the star is the city, the sub is the street. Two people in the same city can live on very different streets.',
    steps: ['KP uses exact house starting points (cusps), not whole signs.', 'Every degree has three lords: sign lord, star lord and sub lord.', 'A planet gives the results of its star lord (WHAT will happen).', 'Its sub lord decides whether that is good or bad for the question (YES or NO).', 'A planet signifies a house if it sits there, owns it, or sits in the star of a planet that does.'],
    mem: 'Sign-Star-Sub. The star tells WHAT. The sub tells YES or NO.',
    take: 'In KP the sub lord is the judge.' },
  kp4: { m: '4', why: 'This one method answers most client questions in KP.',
    idea: 'Think of a chain of four people. The first is the judge of your question. You check whom he works for, who his deputy is, and whom the deputy works for. If the last person in the chain works for the right houses, the answer is yes.',
    steps: ['Pick the house of the question: 10 for a job, 7 for marriage, 5 for children, 4 for property, 6 for recovery from illness.', 'Find the sub lord of that house\'s cusp. This planet is the judge (link 1).', 'Link 2: the judge\'s star lord. Its houses show what the matter turns into.', 'Link 3: the judge\'s sub lord (its deputy).', 'Link 4: the star lord of that deputy. Its houses decide whether it really happens.', 'Compare with the right houses: job 2, 6, 10, 11 · marriage 2, 7, 11 · children 2, 5, 11 · property 4, 11, 12.', 'Right houses at links 2 and 4: yes. Wrong houses at link 4: no now, or only with struggle.'],
    mem: 'Judge → his boss → his deputy → the deputy\'s boss. Link 2 says WHAT, link 4 says IF. House groups: Job 2-6-10-11, Marriage 2-7-11, Kids 2-5-11, Property 4-11-12.',
    take: 'The last link decides.' },
  kptime: { m: '4', why: 'After "will it happen?", the client asks "when?".',
    idea: 'An event happens when the right people are on duty. The three running period lords must all work for the right houses, and the ruling planets at the moment you judge act as a confirmation stamp.',
    steps: ['List the planets that signify the question\'s houses more than the opposite houses: these can deliver.', 'The event comes in a Dasha, Bhukti and Antara (DBA) when all three lords are among them.', 'The Sookshma narrows it down to days.', 'Ruling planets (lords of the lagna and Moon at the moment of judgement, and the day lord) confirm which period fires.'],
    mem: 'DBA all on duty + ruling-planet stamp = the date.',
    take: 'Right planets on duty, stamped by the ruling planets.' },
  prashna: { m: '4', why: 'When the birth time is unknown, or for a single burning question, Prashna answers from the moment of asking.',
    idea: 'The number the client gives is a key. It opens the chart of that exact moment, made for that one question.',
    steps: ['The client holds one sincere question and says a number from 1 to 249.', 'The number fixes the rising point of the Prashna chart.', 'Judge it with the same four links as in a birth chart.', 'In Prashna, a wrong last link means "not now".', 'Only one question per number.'],
    mem: 'One question, one number, same four links.',
    take: 'Try it in the Customer tab: pick the topic, enter the number.' },
  remedy: { m: '5', why: 'A client wants one clear thing to do, with a reason.',
    idea: 'A good doctor gives one medicine for one complaint, not twenty tablets.',
    steps: ['Find which planet decides the problem now: the running Antardasha lord, then Pratyantar, then Mahadasha.', 'If that planet works against the matter, calm it (mantra, daan, prayer).', 'If the periods support the matter, strengthen the weak owner of the house.', 'Never give the gemstone of a troublemaker or of a planet sitting with Rahu or Ketu.', 'One mala daily for 40 days, then review.'],
    mem: 'Blocker now → calm it. Supporter weak → strengthen it. One remedy, 40 days.',
    take: 'One problem, one planet, one remedy.' }
};
function L2Screen(sub) {
  var p = curP(); if (!p) return noPerson();
  var c = calcP(p), done = DB.learn || {}, nm = esc(String(p.name).split(' ')[0]), h = '';
  if (sub === 'ask') return KpAskScreen(p, c);
  var L = LRN.filter(function (x) { return x.id === sub; })[0];
  if (!L) {
    var n = LRN.filter(function (x) { return done[x.id]; }).length;
    h += '<section class="l2hero"><h2>What you will learn</h2><p>A step-by-step course in Vedic astrology and KP. Every rule is shown on ' + nm + '\'s real chart, so you see it working, not just read it. About 5 minutes a lesson. Short on time? Part 4 teaches KP from the start.</p><div class="l2prog"><i style="width:' + Math.round(100 * n / LRN.length) + '%"></i></div><small>' + n + ' of ' + LRN.length + ' lessons done</small></section>';
    h += '<button class="fshero" style="background:#7A4F00" data-go="learn/ask"><b>Ask KP: will it happen, and when?</b><span>30 questions: car, bike, home, travel, visa, job, marriage and more. You get the outcome, the best period and the likely days.</span></button>';
    if (L2.k6 && L2.k6.screen) h += '<button class="fshero" data-go="learn/k6"><b>Learn the four step method</b><span>Every step shown on the chart: find the planet, see its houses, help or spoil. Then you try.</span></button>';
    L2_MODS.forEach(function (m) {
      var ls = LRN.filter(function (x) { return (L2[x.id] || {}).m === m[0]; }), dn = ls.filter(function (x) { return done[x.id]; }).length;
      h += '<section class="l2mod"><div class="l2mh"><span>' + m[0] + '</span><div><b>' + m[1] + '</b><p>After this you can ' + m[2].charAt(0).toLowerCase() + m[2].slice(1) + '</p></div><em>' + dn + '/' + ls.length + '</em></div>' +
        ls.map(function (x) { return '<button class="l2row' + (done[x.id] ? ' done' : '') + '" data-go="learn/' + x.id + '"><i>' + (done[x.id] ? '✓' : LRN.indexOf(x) + 1) + '</i><span><b>' + esc(x.t) + '</b><small>' + esc((L2[x.id] || {}).take || '') + '</small></span></button>'; }).join('') + '</section>';
    });
    return h;
  }
  var T = L2[L.id] || { steps: L.steps }, i = LRN.indexOf(L), live = [], q = null;
  try { live = L.live(p, c); } catch (e) { live = []; }
  try { q = L.quiz ? L.quiz(p, c) : null; } catch (e) { q = null; }
  var mod = L2_MODS.filter(function (m) { return m[0] === T.m; })[0];
  h += '<button class="l2back" data-go="learn">‹ All lessons</button>';
  if (T.screen) return h + T.screen(p, c);
  h += '<section class="l2card"><small>' + (mod ? 'Part ' + mod[0] + ' · ' + mod[1] : '') + ' · Lesson ' + (i + 1) + ' of ' + LRN.length + '</small><h2>' + esc(L.t) + '</h2>' + (T.why ? '<p class="l2why">' + esc(T.why) + '</p>' : '') + '</section>';
  if (T.idea) h += '<section class="l2idea"><b>The simple idea</b><p>' + esc(T.idea) + '</p></section>';
  h += '<section class="l2card"><b class="l2h">Step by step</b><ol class="l2steps">' + (T.steps || L.steps).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></section>';
  if (T.mem) h += '<section class="l2mem"><b>Remember it</b><p>' + esc(T.mem) + '</p></section>';
  if (T.work) { var wk; try { wk = T.work(p, c); } catch (e) { wk = '<p>Could not compute: ' + esc(e.message) + '</p>'; } if (wk) h += '<section class="l2card l2live"><b class="l2h">' + (L.id === 'k14' ? 'Your score sheet' : 'Work it out on ' + nm + '\'s chart') + '</b>' + wk + '</section>'; }
  if (live.length) h += '<section class="l2card l2live"><b class="l2h">See it in ' + nm + '\'s chart</b><ul>' + live.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></section>';
  if (q) { var a = (U.lrnA || {})[L.id + p.id]; h += '<section class="l2card"><b class="l2h">Check yourself</b><p class="l2q">' + esc(q.q) + '</p><div class="l2opts">' + q.opts.map(function (o) { return '<button data-act="lrnA" data-k="' + L.id + p.id + '" data-v="' + esc(o) + '" class="' + (a ? (o === q.ans ? 'ok' : o === a ? 'no' : '') : '') + '">' + esc(o) + '</button>'; }).join('') + '</div>' + (a ? '<p class="l2fb">' + (a === q.ans ? 'Correct. ' : 'Not quite: the answer is ' + esc(q.ans) + '. ') + esc(q.why) + '</p>' : '') + '</section>'; }
  if (T.take) h += '<section class="l2take"><b>Key takeaway</b><p>' + esc(T.take) + '</p></section>';
  h += '<div class="h10chat"><input class="inp" id="asQ" data-ctx="lesson ' + esc(L.t) + ', using the chart of ' + esc(p.name) + ', in simple words with examples" placeholder="Ask anything about this lesson" autocomplete="off"><button data-act="asAsk" aria-label="Ask">➤</button></div>';
  h += '<div class="h10nav2">' + (i > 0 ? '<button data-go="learn/' + LRN[i - 1].id + '">‹ Previous</button>' : '<span></span>') + '<button class="pri" data-act="lrnDone" data-v="' + L.id + '">' + (done[L.id] ? 'Done ✓' : 'I understood') + (i < LRN.length - 1 ? ', next ›' : '') + '</button></div>';
  return h;
}
(function () {
  var css = '.l2{--ink:#15233B;--mut:#5B6577;--line:#E3E6EC;--sf:#E08A00;background:#F4F5F8;color:var(--ink);font-family:Inter,var(--sans),sans-serif;min-height:100vh}.l2pad{padding:12px}' +
    '.l2hero,.l2mod,.l2card,.l2idea,.l2mem,.l2take{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;margin-bottom:12px}.l2hero h2,.l2card h2{font:500 22px/1.25 Fraunces,Georgia,serif;margin:2px 0 6px}.l2hero p{margin:0 0 10px;font-size:14px;line-height:1.5;color:#3A4558}.l2hero small,.l2card small{font-size:12px;color:var(--mut)}' +
    '.l2prog{height:8px;border-radius:4px;background:#E6E9EF;overflow:hidden;margin-bottom:4px}.l2prog i{display:block;height:100%;background:#1F7A4D}' +
    '.l2mh{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:start;margin-bottom:6px}.l2mh>span{width:34px;height:34px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-weight:700}.l2mh b{font:500 17px Fraunces,Georgia,serif}.l2mh p{margin:3px 0 0;font-size:12.5px;line-height:1.45;color:var(--mut)}.l2mh em{font-style:normal;font-size:12px;color:var(--mut);padding-top:4px}' +
    '.l2row{display:grid;grid-template-columns:28px 1fr;gap:10px;align-items:center;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:10px 2px;font-family:inherit;color:var(--ink)}.l2row i{font-style:normal;width:26px;height:26px;border-radius:50%;background:#EEF1F5;display:grid;place-items:center;font-size:12px;font-weight:700;color:var(--mut)}.l2row.done i{background:#E5F2EA;color:#1F7A4D}.l2row b{display:block;font-size:14.5px;font-weight:600}.l2row small{display:block;font-size:12.5px;color:var(--mut);margin-top:1px}' +
    '.l2back{background:none;border:0;color:#2B3D5C;font:600 14px Inter,sans-serif;padding:2px 2px 10px}.l2why{font-size:14.5px;line-height:1.5;color:#3A4558;margin:0}' +
    '.l2idea{background:#EEF3FB;border-color:#D5DFF0}.l2idea b,.l2mem b,.l2take b,.l2h{display:block;font-size:12px;font-weight:700;color:#3A5A9A;margin-bottom:5px}.l2idea p,.l2mem p,.l2take p{margin:0;font-size:15px;line-height:1.55}' +
    '.l2steps{margin:0;padding-left:20px;font-size:14.5px;line-height:1.55}.l2steps li{margin-bottom:8px}' +
    '.l2mem{background:#FDF6E7;border-color:#F1DDB0}.l2mem b{color:#9A6A00}.l2take{background:#E9F4EE;border-color:#C9E4D4}.l2take b{color:#1F7A4D}.l2take p{font-weight:600}' +
    '.l2live ul{margin:0;padding-left:18px;font-size:14px;line-height:1.5}.l2live li{margin-bottom:5px}.l2q{font-weight:600;font-size:15px;margin:0 0 10px}.l2opts{display:flex;flex-wrap:wrap;gap:8px}.l2opts button{border:1px solid var(--line);background:#F7F8FA;border-radius:10px;padding:10px 14px;font:600 14px Inter,sans-serif;color:var(--ink)}.l2opts button.ok{background:#E5F2EA;border-color:#1F7A4D;color:#1F7A4D}.l2opts button.no{background:#FBE8E6;color:#B42318}.l2fb{font-size:13.5px;color:var(--mut);margin:10px 0 0}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();
