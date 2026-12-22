/* Trikaal 10 · Home: complete insights of one chart, in plain words.
   Lagna (D1), Navamsha (D9), Moon chart, Chalit (bhava), Dasha and Ashtakavarga.
   Written so that someone who has never studied astrology can follow it: every term is explained where it first
   appears, and every section has an example taken from the person's own chart. No dated predictions. */
var H10_PN = { Su: 'Sun', Mo: 'Moon', Ma: 'Mars', Me: 'Mercury', Ju: 'Jupiter', Ve: 'Venus', Sa: 'Saturn', Ra: 'Rahu', Ke: 'Ketu', La: 'Lagna' };
var H10_HT = ['', 'self, body and health', 'family and savings', 'courage, effort, siblings', 'home, mother, property, peace', 'children, studies, ideas', 'daily work, illness, loans, rivals', 'marriage and partners', 'sudden events and hidden matters', 'luck, father, guru, long travel', 'career and status', 'income and gains', 'expenses, sleep, foreign'];
var H10_SECS = [['lagna', 'Lagna'], ['d9', 'Navamsha'], ['moon', 'Moon'], ['chalit', 'Chalit'], ['dasha', 'Dasha'], ['av', 'Ashtakavarga']];
function h10n(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
function h10sg(s) { return J.SIGNS[s]; }
function h10ht(h) { return H10_HT[h]; }
function h10vb(list, one, many) { return list.length > 1 ? many : one; }
function h10good(d) { return /Exalted|Own|Moolatrikona/.test(d || ''); }
function h10bad(d) { return /Debilitated/.test(d || ''); }
function h10dg(d) { return !d ? 'an ordinary sign' : /Exalted/.test(d) ? 'exalted (at its very best)' : /Moolatrikona/.test(d) ? 'in its favourite sign (very strong)' : /Own/.test(d) ? 'in its own sign (strong, like being at home)' : /Debilitated/.test(d) ? 'debilitated (at its weakest)' : /Enemy/.test(d) ? 'in an enemy\'s sign (uncomfortable)' : /Friend/.test(d) ? 'in a friend\'s sign (comfortable)' : 'in a neutral sign'; }
function h10dgs(d) { return h10dg(d).replace(/ \(.*\)$/, ''); }
function h10str(r) { return r >= 1.25 ? 'very strong' : r >= 1.1 ? 'strong' : r >= 0.99 ? 'just strong enough' : r >= 0.85 ? 'slightly weak' : 'weak'; }
function h10li(cls, head, body) { return '<li class="h10' + cls + '"><b>' + head + '</b>' + (body ? '<span>' + body + '</span>' : '') + '</li>'; }
/* yoga explanations come from the engine in astrologer's terms; say them in plain words */
function h10plain(t) { return String(t || '').replace(/\bkendra\b/gi, 'pillar house (1, 4, 7 or 10)').replace(/\btrikona\b/gi, 'luck house (1, 5 or 9)').replace(/\bdusthana\b/gi, 'difficult house (6, 8 or 12)').replace(/\blord of (\d+)/gi, 'owner of house $1').replace(/(\d+)(th|st|nd|rd) lord (\w+)/gi, '$3 (owner of house $1)').replace(/\bin conjunction\b/gi, 'sit together').replace(/\bconjunction\b/gi, 'sitting together').replace(/the (\d+) from/gi, 'the $1th house from'); }
/* show the first few points; the rest open on a tap, so the page is never a wall of text */
function h10list(ins) { var n = 4; return '<ul class="h10ins">' + ins.slice(0, n).join('') + '</ul>' + (ins.length > n ? '<details class="h10more"><summary>' + (ins.length - n) + ' more point' + (ins.length - n > 1 ? 's' : '') + '</summary><ul class="h10ins">' + ins.slice(n).join('') + '</ul></details>' : ''); }
function h10first(p) { return esc(String(p.name || '').split(' ')[0]); }
function h10sec(id, kicker, title, what, ex, body, ask) {
  return '<section class="h10s" id="h10-' + id + '"><div class="h10sh"><span class="h10k">' + kicker + '</span><h2>' + title + '</h2><p>' + what + '</p></div>' +
    (ex ? '<div class="h10ex"><b>Example</b>' + ex + '</div>' : '') + body +
    (ask ? '<button class="h10ask" data-act="h10ask" data-q="' + esc(ask) + '">Ask AI to explain more</button>' : '') + '</section>';
}
var H10_NOCHART = false;
function h10chart(c, tab, cap) {
  if (H10_NOCHART) return '';
  var m = asModel(c, tab);
  return '<div class="h10chart">' + Charts.north(m.rows, m.signs, {}) + '<div class="h10deg">' + (m.deg || []).map(function (d) { return '<span class="pc-' + d[0] + '"><b>' + d[0] + '</b> ' + esc(d[1]) + '</span>'; }).join('') + '</div>' +
    '<p class="h10cap">Short names: Su Sun · Mo Moon · Ma Mars · Me Mercury · Ju Jupiter · Ve Venus · Sa Saturn · Ra Rahu · Ke Ketu · La Lagna. The small number is the planet\'s degree. ↑ exalted, ↓ debilitated, * retrograde (moving backwards), ^ combust (hidden by the Sun).' + (cap ? ' ' + cap : '') + '</p></div>';
}
function h10chain(c, now) { var md = J.find(c.maha, now), ad = md && J.find(J.subPeriods(md), now), pd = ad && J.find(J.subPeriods(ad), now), sk = pd && J.find(J.subPeriods(pd), now); return [md, ad, pd, sk].filter(Boolean); }
function h10lordOf(c, h) { return J.RULER[(c.k.ascSign + h - 1) % 12]; }
function h10role(c, x) { if (x === 'Ra' || x === 'Ke') return 'a shadow planet (it acts for the owner of the sign it sits in)'; var L1 = J.RULER[c.k.ascSign], f = c.func[x].kind; return x === L1 ? 'your lagna lord (the captain of your chart)' : f === 'yogakaraka' ? 'the best planet for this lagna (yogakaraka)' : f === 'benefic' ? 'a helpful planet for this lagna' : f === 'malefic' || f === 'mixed' ? 'a mixed planet for this lagna (it owns houses that give both good results and some tests)' : 'a neutral planet for this lagna'; }
function h10who(c, list) { return list.map(function (x) { return H10_PN[x.code || x]; }).join(', '); }

/* ---------------- Lagna ---------------- */
function h10Lagna(p, c, sb) {
  var k = c.k, L = J.RULER[k.ascSign], q = k.P[L], ins = [], P7 = J.P7, nm = h10first(p);
  var ex = 'When ' + nm + ' was born, <b>' + h10sg(k.ascSign) + '</b> was rising in the east. So ' + h10sg(k.ascSign) + ' is the 1st house, the next sign is the 2nd house, and so on. ' + h10sg(k.ascSign) + ' is owned by <b>' + H10_PN[L] + '</b>, so ' + H10_PN[L] + ' is the "captain" of this chart. ' + H10_PN[L] + ' sits in the ' + h10n(q.house) + ' house, which is about ' + h10ht(q.house) + ', so this person\'s life energy flows strongly into ' + h10ht(q.house).split(',')[0] + '.';
  ins.push(h10li('n', 'Rising sign: ' + h10sg(k.ascSign), 'Nature it gives: ' + KB.SIGN_TRAIT[k.ascSign] + '.'));
  var lw = sb.P[L] ? sb.P[L].ratio : 1, lcls = h10good(q.dignity) || lw >= 1.2 ? 'g' : h10bad(q.dignity) || [6, 8, 12].indexOf(q.house) >= 0 || lw < 0.97 ? 'r' : 'y';
  ins.push(h10li(lcls, 'Captain ' + H10_PN[L] + ': ' + (lcls === 'g' ? 'strong' : lcls === 'r' ? 'under pressure' : 'steady'), H10_PN[L] + ' is ' + h10dg(q.dignity) + ' and ' + h10str(lw) + ' (strength score ' + lw.toFixed(2) + ', where 1.00 is enough)' + (q.retro ? ', and moving backwards (retrograde)' : '') + (q.combust ? ', and hidden by the Sun (combust)' : '') + '. ' + (lcls === 'g' ? 'A strong captain means good health, confidence and a clear direction in life.' : lcls === 'r' ? 'A captain under pressure means health and confidence need care and effort.' : 'A steady captain: life runs on an even keel.')));
  var inL = k.planets.filter(function (x) { return x.house === 1; }), onL = k.planets.filter(function (x) { return x.house !== 1 && J.aspectedHouses(x.code, x.house).indexOf(1) >= 0; });
  ins.push(h10li('n', 'Planets touching "you" (the 1st house)', (inL.length ? h10who(c, inL) + h10vb(inL, ' sits in the 1st house and shapes', ' sit in the 1st house and shape') + ' the personality. ' : 'No planet sits in the 1st house. ') + (onL.length ? h10who(c, onL) + h10vb(onL, ' looks', ' look') + ' at it from across the chart (an aspect, like someone watching you), and ' + h10vb(onL, 'colours', 'colour') + ' the nature too.' : 'No planet looks at it.')));
  var occ = function (h) { var o = k.planets.filter(function (x) { return x.house === h; }); return o.length ? h10who(c, o) : 'empty'; };
  ins.push(h10li('n', 'The four pillars of life', 'Houses 1, 4, 7 and 10 hold life up like pillars: you, home, marriage and career. Here: 1st ' + occ(1) + ' · 4th ' + occ(4) + ' · 7th ' + occ(7) + ' · 10th ' + occ(10) + '. An empty house is fine; it works through its owner planet.'));
  ins.push(h10li('n', 'The luck houses', 'Houses 5 and 9 bring luck, children and blessings. Here: 5th ' + occ(5) + ' · 9th ' + occ(9) + '.'));
  var strong = k.planets.filter(function (x) { return h10good(x.dignity); }), weak = k.planets.filter(function (x) { return h10bad(x.dignity) || x.combust; });
  if (strong.length) ins.push(h10li('g', 'Planets at their best', strong.map(function (x) { return H10_PN[x.code] + ' (' + h10n(x.house) + ' house, ' + h10ht(x.house).split(',')[0] + ')'; }).join(', ') + '. A planet at its best is like a player on home ground: the areas it touches go well.'));
  if (weak.length) ins.push(h10li('r', 'Planets that are weak', weak.map(function (x) { return H10_PN[x.code] + ' (' + (h10bad(x.dignity) ? 'debilitated' : 'hidden by the Sun') + ', ' + h10n(x.house) + ' house)'; }).join(', ') + '. Their areas of life need extra effort.'));
  var fb = P7.filter(function (x) { return ['benefic', 'yogakaraka'].indexOf(c.func[x].kind) >= 0 || x === L; }), fm = P7.filter(function (x) { return c.func[x].kind === 'malefic' && x !== L; });
  ins.push(h10li('n', 'Which planets help most', 'Most helpful: ' + (fb.map(function (x) { return H10_PN[x]; }).join(', ') || 'none') + '. Mixed planets: ' + (fm.map(function (x) { return H10_PN[x]; }).join(', ') || 'none') + '. This depends on which houses a planet owns for this lagna, not on whether it is "good" in general. A mixed planet is not bad: placed well, it still gives good results, just with some conditions. Each planet\'s full picture is in the Planets tab.'));
  var ys = (c.yogas || []);
  ys.filter(function (y) { return ['raja', 'dhana', 'good'].indexOf(y.kind) >= 0; }).forEach(function (y) { ins.push(h10li('g', y.name + (y.kind === 'raja' ? ' (a success combination)' : y.kind === 'dhana' ? ' (a wealth combination)' : ''), esc(h10plain(y.why)))); });
  ys.filter(function (y) { return ['dosha', 'mild', 'bad'].indexOf(y.kind) >= 0; }).forEach(function (y) { ins.push(h10li(/cancel/i.test(y.name) ? 'n' : y.kind === 'dosha' ? 'r' : 'y', y.name.replace(/\s*\((cancelled|reduced)\)/i, '') + (/cancel/i.test(y.name) ? ': cancelled, not active' : /reduced/i.test(y.name) ? ': reduced, not serious' : ''), esc(h10plain(y.why)))); });
  if (!ys.some(function (y) { return /Mangal/.test(y.name); })) ins.push(h10li('g', 'Not manglik', 'Mars is not in the houses that make a person manglik.'));
  var rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (h) { var L2 = h10lordOf(c, h), oc = k.planets.filter(function (x) { return x.house === h; }).map(function (x) { return '<i class="pc-' + x.code + '">' + x.code + '</i>'; }).join(' '); return '<tr><td><b>' + h + '</b><small>' + h10ht(h) + '</small></td><td>' + J.SG3[(k.ascSign + h - 1) % 12] + '</td><td>' + H10_PN[L2] + ' → ' + h10n(k.P[L2].house) + '</td><td>' + (oc || '–') + '</td></tr>'; }).join('');
  var tab = '<details class="h10more"><summary>See all 12 houses</summary><p class="h10cap" style="text-align:left">Each house is an area of life. Its owner planet carries that area to where it sits. Example: if the 10th owner (career) sits in the 11th (income), career brings income.</p><div class="tw"><table class="h10tab"><tr><th>House</th><th>Sign</th><th>Owner goes to</th><th>Planets in it</th></tr>' + rows + '</table></div></details>';
  return h10sec('lagna', 'Lagna kundli · D1', 'Your birth chart', 'A photo of the sky at the moment of birth, cut into 12 boxes called houses. Each house is one area of life (1st = you, 7th = marriage, 10th = career). The sign rising in the east at birth is the <b>lagna</b>; it becomes the 1st house.', ex, h10chart(c, 'lagna') + h10list(ins) + tab, 'birth chart (lagna kundli) of ' + p.name + ' in very simple words');
}

/* ---------------- Navamsha ---------------- */
function h10D9(p, c) {
  var k = c.k, la = J.varga(k.asc, 9), L = J.RULER[la.sign], ins = [], d9 = {}, nm = h10first(p);
  k.planets.forEach(function (q) { d9[q.code] = J.varga(q.lon, 9).sign; });
  var Ve = k.P.Ve, dVe = J.dignity('Ve', d9.Ve * 30 + 15) || '';
  var ex = 'In the birth chart ' + nm + '\'s Venus is in ' + h10sg(Ve.sign) + ' (' + h10dgs(Ve.dignity) + '). In the Navamsha it falls in ' + h10sg(d9.Ve) + ' (' + h10dgs(dVe) + '). ' + (h10good(dVe) && !h10good(Ve.dignity) ? 'So Venus is stronger than it looks: love, comforts and marriage improve with time.' : h10bad(dVe) && !h10bad(Ve.dignity) ? 'So Venus is weaker than it looks: comforts and marriage need more care than the birth chart suggests.' : 'So Venus is about as strong as it looks in the birth chart.');
  ins.push(h10li('n', 'Navamsha rising sign: ' + h10sg(la.sign), 'Its owner ' + H10_PN[L] + ' sits in the ' + h10n(J.houseFrom(la.sign, d9[L])) + ' house of this chart.'));
  var vg = k.planets.filter(function (q) { return d9[q.code] === q.sign; });
  ins.push(h10li(vg.length ? 'g' : 'n', vg.length ? 'Extra reliable planets: ' + h10who(c, vg) : 'No planet in the same sign in both charts', vg.length ? 'These are in the same sign in both charts (called vargottama). Like a person who is the same at home and at work: steady and dependable.' : 'When a planet sits in the same sign in both charts it is extra reliable. There is no such planet here, which is common.'));
  var up = [], down = [];
  k.planets.forEach(function (q) { if (q.code === 'Ra' || q.code === 'Ke') return; var dn = J.dignity(q.code, d9[q.code] * 30 + 15) || '';
    if (h10good(dn) && !h10good(q.dignity)) up.push(H10_PN[q.code]); if (h10bad(dn) && !h10bad(q.dignity)) down.push(H10_PN[q.code]); });
  if (up.length) ins.push(h10li('g', 'Stronger inside than outside: ' + up.join(', '), up.length > 1 ? 'They look ordinary in the birth chart but are at their best here. Their results grow better with age.' : 'It looks ordinary in the birth chart but is at its best here. Its results grow better with age.'));
  if (down.length) ins.push(h10li('r', 'Weaker inside than outside: ' + down.join(', '), down.length > 1 ? 'They look fine in the birth chart but are weak here. They promise more than they finally give.' : 'It looks fine in the birth chart but is weak here. It promises more than it finally gives.'));
  if (!up.length && !down.length) ins.push(h10li('n', 'No big surprises', 'The planets are roughly as strong here as in the birth chart.'));
  var s7 = (la.sign + 6) % 12, L7 = J.RULER[s7], in7 = k.planets.filter(function (q) { return d9[q.code] === s7; });
  ins.push(h10li('n', 'Marriage house of this chart: ' + h10sg(s7), 'Its owner ' + H10_PN[L7] + ' sits in the ' + h10n(J.houseFrom(la.sign, d9[L7])) + ' house. ' + (in7.length ? h10who(c, in7) + h10vb(in7, ' sits in it and colours', ' sit in it and colour') + ' the partner\'s nature.' : 'No planet sits in it.')));
  ['Ve', 'Ju'].forEach(function (x) { var dn = J.dignity(x, d9[x] * 30 + 15) || ''; ins.push(h10li(h10good(dn) ? 'g' : h10bad(dn) ? 'r' : 'n', H10_PN[x] + ' here: ' + h10dg(dn), x === 'Ve' ? 'Venus shows love, marriage and comforts.' : 'Jupiter shows wisdom, guidance and blessings (and, in a woman\'s chart, the husband).')); });
  return h10sec('d9', 'Navamsha · D9', 'The inner-strength chart', 'Each sign is split into 9 small parts and the chart is drawn again from those parts: a zoomed-in view. The birth chart shows what is promised; the Navamsha shows whether it is really delivered, especially in marriage and later in life.', ex, h10chart(c, 'navamsha', '□ marks a planet in the same sign in both charts.') + h10list(ins), 'Navamsha (D9) chart of ' + p.name + ' in very simple words');
}

/* ---------------- Moon chart ---------------- */
function h10Moon(p, c, sb, now) {
  var k = c.k, mo = k.P.Mo, ms = mo.sign, ins = [], el = ((mo.lon - k.P.Su.lon) % 360 + 360) % 360, nm = h10first(p), ss = N.sadeSati(c, now);
  var ex = nm + '\'s Moon is in <b>' + h10sg(ms) + '</b>, so in this chart ' + h10sg(ms) + ' becomes the 1st house. Saturn is now moving through ' + h10sg((ms + ss.house - 1) % 12) + ', the ' + h10n(ss.house) + ' sign from the Moon, which is why the app shows "' + esc(ss.label) + '". Rashi predictions in Indian newspapers and panchangs are read from this Moon sign. (Western newspaper horoscopes use the Sun sign.)';
  ins.push(h10li('n', 'Moon sign (rashi): ' + h10sg(ms) + ' · birth star (nakshatra): ' + mo.nak.name, 'The rashi is the sign the Moon was in at birth. The nakshatra is the smaller star group it was in; its nature: ' + ((KB.NAK_TRAIT || [])[mo.nak.index] || '') + '. The nakshatra\'s owner, ' + H10_PN[mo.nak.lord] + ', decides which planet\'s period (dasha) started at birth.'));
  var mr = sb.P.Mo.ratio, bright = el > 72 && el < 288;
  ins.push(h10li(h10good(mo.dignity) || mr >= 1.1 ? 'g' : h10bad(mo.dignity) || mr < 0.97 ? 'r' : 'y', 'How steady is the mind?', 'The Moon is the mind. It was ' + (el < 180 ? 'growing (waxing)' : 'shrinking (waning)') + ' at birth and ' + (bright ? 'fairly bright' : 'still close to the Sun, so not very bright') + '. It is ' + h10dg(mo.dignity) + ' and ' + h10str(mr) + ' overall (score ' + mr.toFixed(2) + '). ' + (mr >= 1.1 ? 'A strong Moon handles stress well.' : mr < 0.97 ? 'A weak Moon worries easily; rest and routine help.' : 'A fairly steady mind.')));
  var jh = J.houseFrom(ms, k.P.Ju.sign), gk = [1, 4, 7, 10].indexOf(jh) >= 0;
  ins.push(h10li(gk ? 'g' : 'n', gk ? 'Gajakesari yoga is present' : 'No Gajakesari yoga', 'Gajakesari ("elephant and lion") forms when Jupiter is in the 1st, 4th, 7th or 10th from the Moon: respect and protection in hard times. Here Jupiter is ' + h10n(jh) + ' from the Moon' + (gk ? ', so it is present.' : ', so it does not form.')));
  var exn = function (x) { return ['Su', 'Ra', 'Ke', 'Mo'].indexOf(x.code) < 0; }, s2 = k.planets.filter(function (x) { return exn(x) && J.houseFrom(ms, x.sign) === 2; }), s12 = k.planets.filter(function (x) { return exn(x) && J.houseFrom(ms, x.sign) === 12; });
  ins.push(h10li(s2.length || s12.length ? 'g' : 'y', s2.length || s12.length ? 'The Moon has company' : 'The Moon stands alone', s2.length || s12.length ? h10who(c, s2.concat(s12)) + h10vb(s2.concat(s12), ' sits', ' sit') + ' right next to the Moon (one sign before or after). Like friends beside you: emotional support and help with earning.' : 'No planet sits right next to the Moon. This can feel lonely at times (called Kemadruma); planets in the pillar houses reduce it.'));
  ins.push(h10li(ss.q === 'bad' ? 'r' : 'g', 'Saturn right now: ' + esc(ss.label.replace(' (light)', ', light effect')), 'Saturn is the slowest planet; it spends about 2½ years in each sign. Its passage near the Moon is felt as pressure: the 12th, 1st and 2nd signs from the Moon make the famous 7½-year Sade Sati; the 4th and 8th are 2½-year phases (Dhaiya). Now Saturn is ' + h10n(ss.house) + ' from the Moon' + (ss.until ? ', until ' + N.dmy(ss.until) : '') + '.'));
  return h10sec('moon', 'Chandra kundli', 'The Moon chart', 'The same planets, but counted from the Moon instead of the lagna. The Moon is the mind, so this chart shows how a person feels and experiences life. Daily and yearly planet movements (transits) are read from here.', ex, h10chart(c, 'moon') + h10list(ins), 'Moon chart (Chandra kundli) of ' + p.name + ' in very simple words');
}

/* ---------------- Chalit ---------------- */
/* Traditional bhava chalit (Sripati): each quadrant between lagna, IC, descendant and MC is split in three; those points are
   the middles of the houses, and a house runs from the midpoint before its middle to the midpoint after it. */
function h10Bhava(c) {
  var k = c.k, nrm = function (x) { return ((x % 360) + 360) % 360; }, A = k.asc, M = k.cusps[9].lon, mid = [];
  var d1 = nrm(A - M), d2 = nrm(M + 180 - A);
  mid[1] = A; mid[2] = nrm(A + d2 / 3); mid[3] = nrm(A + 2 * d2 / 3); mid[4] = nrm(M + 180); mid[10] = M; mid[11] = nrm(M + d1 / 3); mid[12] = nrm(M + 2 * d1 / 3);
  [5, 6, 7, 8, 9].forEach(function (h) { mid[h] = nrm(mid[h - 6 < 1 ? h + 6 : h - 6] + 180); });
  var start = []; for (var h = 1; h <= 12; h++) { var pv = mid[h === 1 ? 12 : h - 1]; start[h] = nrm(pv + nrm(mid[h] - pv) / 2); }
  function of(lon) { for (var h = 1; h <= 12; h++) { var s0 = start[h], e0 = start[h === 12 ? 1 : h + 1]; if (nrm(lon - s0) < nrm(e0 - s0)) return h; } return 1; }
  var bh = {}; k.planets.forEach(function (q) { bh[q.code] = of(q.lon); });
  return { mid: mid, start: start, bh: bh };
}
function h10Chalit(p, c) {
  var k = c.k, B = h10Bhava(c), ins = [], nm = h10first(p);
  var rows = [{ h: 1, code: 'La', deg: String(Math.floor(k.asc % 30)), cls: 'pc-La' }].concat(k.planets.map(function (q) { return { h: B.bh[q.code], code: q.code, deg: String(Math.floor(q.lon % 30)), mark: asMarks(q.code, q.sign, q.lon % 30, -1, 0, q.retro, q.combust), cls: 'pc-' + q.code }; }));
  var signs = []; for (var h = 1; h <= 12; h++) signs.push(Math.floor(B.mid[h] / 30));
  var chart = H10_NOCHART ? '' : '<div class="h10chart">' + Charts.north(rows, signs, {}) + '<p class="h10cap">Same short names as above. Each box shows the sign at the middle of that house.</p></div>';
  var mv = k.planets.filter(function (q) { return B.bh[q.code] !== q.house; });
  var ex = mv.length ? 'In ' + nm + '\'s birth chart ' + H10_PN[mv[0].code] + ' is in the ' + h10n(mv[0].house) + ' house. But it sits near the edge, so in the Chalit chart it falls into the ' + h10n(B.bh[mv[0].code]) + ' house. So ' + H10_PN[mv[0].code] + ' works more for ' + h10ht(B.bh[mv[0].code]).split(',')[0] + ' than for ' + h10ht(mv[0].house).split(',')[0] + '. It is like a house on the border of two towns that actually gets its water from the neighbouring town.'
    : 'In ' + nm + '\'s chart no planet sits near a house edge, so every planet works for the same house in both charts.';
  if (mv.length) mv.forEach(function (q) { ins.push(h10li('y', H10_PN[q.code] + ': ' + h10n(q.house) + ' → ' + h10n(B.bh[q.code]) + ' house', 'Read it for ' + h10ht(B.bh[q.code]) + ' rather than for ' + h10ht(q.house) + '.')); });
  else ins.push(h10li('g', 'No planet changes house', 'Read every planet in the same house as in the birth chart.'));
  var stay = k.planets.filter(function (q) { return B.bh[q.code] === q.house; });
  if (mv.length && stay.length) ins.push(h10li('n', 'No change', h10who(c, stay) + ' stay in the same house.'));
  return h10sec('chalit', 'Bhava chalit', 'The Chalit chart', 'In the birth chart each house is one whole sign. In real sky, houses start and end at in-between points. The Chalit chart redraws the houses by the exact degree of the lagna, so a planet sitting near the edge of a house can move into the next one.', ex, chart + h10list(ins), 'Chalit chart of ' + p.name + ' in very simple words');
}

/* ---------------- one planet's full picture, in plain words ----------------
   Ownership says which areas a planet brings; where it sits and how strong it is say how well it delivers them.
   A planet that owns some testing houses but sits well (own or exalted sign, or a house of gains or support) is
   described by what it actually gives, with the caution stated once, never as "bad". */
function h10pv(c, x, sb) {
  var k = c.k, q = k.P[x], node = x === 'Ra' || x === 'Ke', own = node ? [] : c.func[x].houses, f = node ? 'node' : c.func[x].kind, L1 = J.RULER[k.ascSign], r = node ? null : sb.P[x].ratio;
  var asp = J.aspectedHouses(x, q.house), tough = own.filter(function (h) { return [6, 8, 12].indexOf(h) >= 0; }), plus = [], minus = [];
  if (x === L1) plus.push('it is the owner of the lagna'); else if (f === 'yogakaraka') plus.push('it is the best planet for this lagna'); else if (f === 'benefic') plus.push('it is a helpful planet for this lagna');
  if (!node && h10good(q.dignity)) plus.push('it is ' + h10dgs(q.dignity)); if (r != null && r >= 1.2) plus.push('it has high strength (' + r.toFixed(2) + ')');
  if ([1, 4, 5, 7, 9, 10, 11].indexOf(q.house) >= 0) plus.push('it sits in a good house (' + h10n(q.house) + ')');
  if (f === 'malefic') minus.push('it owns the ' + own.map(h10n).join(' and ') + ', which the classics count as mixed for this lagna'); else if (tough.length && x !== L1) minus.push('it also owns the ' + tough.map(h10n).join(' and ') + ', a house of struggle');
  if (h10bad(q.dignity)) minus.push('it is debilitated'); else if (/Enemy/.test(q.dignity || '') && !node) minus.push('it sits in an enemy\'s sign'); if (q.combust) minus.push('it is hidden by the Sun'); if (r != null && r < 0.97) minus.push('its strength is below what it needs (' + r.toFixed(2) + ')');
  if ([6, 8, 12].indexOf(q.house) >= 0) minus.push('it sits in the ' + h10n(q.house) + ', a house of effort');
  if (node && q.house === 4) minus.push('a shadow planet in the home house brings changes of place');
  var d = plus.length - minus.length, cls = d >= 1 ? 'g' : d === 0 ? 'y' : 'r', word = d >= 3 ? 'strong support' : d >= 1 ? 'favourable' : d === 0 ? 'mixed' : 'needs care';
  var t = (own.length ? H10_PN[x] + ' owns the ' + own.map(function (o) { return h10n(o) + ' (' + h10ht(o) + ')'; }).join(' and ') + '. ' : H10_PN[x] + ' is a shadow planet; it acts for ' + H10_PN[J.RULER[q.sign]] + ', the owner of its sign. ') +
    'It sits in the ' + h10n(q.house) + ' (' + h10ht(q.house) + ')' + (node ? '' : ', ' + h10dg(q.dignity)) + ', and looks at the ' + asp.map(function (a) { return h10n(a) + ' (' + h10ht(a).split(',')[0] + ')'; }).join(', ') + '. ' +
    (plus.length ? '<br><b class="h10pm g">For it:</b> ' + plus.join('; ') + '. ' : '') + (minus.length ? '<br><b class="h10pm r">Against it:</b> ' + minus.join('; ') + '.' : '');
  return { cls: cls, word: word, text: t, plus: plus, minus: minus, d: d };
}

/* ---------------- Dasha ---------------- */
function h10Dasha(p, c, sb, now) {
  var k = c.k, ch = h10chain(c, now), LV = ['Mahadasha', 'Antardasha', 'Pratyantar', 'Sookshma'], LVs = ['the big chapter (years)', 'the sub-chapter (months to years)', 'the smaller part (weeks to months)', 'the smallest part (days to weeks)'], nm = h10first(p), h = '';
  var md = ch[0], ad = ch[1];
  var ex = 'Life is like a book with chapters, and each chapter is run by one planet. ' + nm + ' is now in the <b>' + H10_PN[md.lord] + '</b> chapter (' + md.start.getFullYear() + '–' + md.end.getFullYear() + '), and inside it in the <b>' + H10_PN[ad.lord] + '</b> sub-chapter (till ' + N.dmy(ad.end) + '). During this time, the houses that ' + H10_PN[md.lord] + ' and ' + H10_PN[ad.lord] + ' own and sit in come into focus in real life.';
  h += '<div class="h10chainv">' + ch.map(function (d, i) { var pc = Math.max(0, Math.min(100, (now - d.start) / (d.end - d.start) * 100)); return '<div><span>' + LV[i] + '<small>' + LVs[i] + '</small></span><b class="pc-' + d.lord + '">' + H10_PN[d.lord] + '</b><em>' + N.dmy(d.start) + ' – ' + N.dmy(d.end) + '</em><i><u style="width:' + pc.toFixed(0) + '%"></u></i></div>'; }).join('') + '</div>';
  var ins = [];
  ch.slice(0, 2).forEach(function (d, i) { var x = d.lord, q = k.P[x], own = x === 'Ra' || x === 'Ke' ? [] : c.func[x].houses, r = sb.P[x] ? sb.P[x].ratio : null, f = (c.func[x] || {}).kind;
    var pv = h10pv(c, x, sb);
    ins.push(h10li(pv.cls, 'What the ' + H10_PN[x] + ' ' + (i ? 'sub-chapter' : 'chapter') + ' brings: ' + pv.word, pv.text)); });
  if (ad) { var rel = J.houseFrom(k.P[md.lord].sign, k.P[ad.lord].sign), bad = [6, 8, 12].indexOf(rel) >= 0; ins.push(h10li(bad ? 'r' : 'g', bad ? 'The two planets do not get along' : 'The two planets work together', H10_PN[ad.lord] + ' sits ' + h10n(rel) + ' from ' + H10_PN[md.lord] + '. ' + (bad ? '6th, 8th or 12th from each other means they pull in different directions, so this sub-chapter feels mixed.' : 'They are placed well from each other, so the sub-chapter supports the main chapter.'))); }
  var ads = J.subPeriods(md);
  var list = '<div class="h10ads">' + ads.map(function (a) { var cur = now >= a.start && now < a.end, past = a.end <= now; return '<div class="' + (cur ? 'cur' : past ? 'past' : '') + '"><b class="pc-' + a.lord + '">' + H10_PN[a.lord] + (cur ? ' · now' : '') + '</b><span>' + N.dmy(a.start) + ' – ' + N.dmy(a.end) + '</span></div>'; }).join('') + '</div>';
  var t0 = c.birth.getTime(), t1 = t0 + 120 * 365.25 * 864e5, life = c.maha.filter(function (m) { return m.end > c.birth && m.start < t1; });
  var bar = '<div class="h10life">' + life.map(function (m) { var a = Math.max(m.start.getTime(), t0), z = Math.min(m.end.getTime(), t1); return '<div style="flex:' + ((z - a) / 864e5).toFixed(0) + '" class="' + (now >= m.start && now < m.end ? 'cur' : '') + '"><b>' + m.lord + '</b></div>'; }).join('') + '</div><div class="h10lifeax"><span>Birth</span><span>Age 120</span></div>';
  return h10sec('dasha', 'Vimshottari dasha', 'Life chapters (Dasha)', 'Each planet rules a fixed number of years, always in the same order (Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17). Each chapter is split into smaller and smaller parts, down to a few days.', ex, h + h10list(ins) + '<h3 class="h10sub">Sub-chapters inside ' + H10_PN[md.lord] + '</h3>' + list + '<h3 class="h10sub">All chapters of life</h3>' + bar, 'running dasha of ' + p.name + ' in very simple words');
}

/* ---------------- Ashtakavarga ---------------- */
function h10AV(p, c, now) {
  var k = c.k, sav = c.av.sav, bav = c.av.bav, A = k.ascSign, hs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], v = function (h) { return sav[(A + h - 1) % 12]; }, ins = [], nm = h10first(p);
  var mx = Math.max.apply(null, sav), srt = hs.slice().sort(function (a, b) { return v(b) - v(a); }), top = srt[0], low = srt[11];
  var ex = 'Think of it as marks in an exam. The average is 28 points per house. ' + nm + '\'s ' + h10n(top) + ' house (' + h10ht(top) + ') has ' + v(top) + ' points: a top score, so this area tends to go smoothly. The ' + h10n(low) + ' house (' + h10ht(low) + ') has only ' + v(low) + ' points: that area needs more effort.';
  var bars = '<div class="h10sav">' + hs.map(function (h) { var x = v(h); return '<div><i style="height:' + (x / mx * 100).toFixed(0) + '%" class="' + (x >= 30 ? 'g' : x >= 25 ? 'y' : 'r') + '"></i><b>' + x + '</b><span>' + h + '</span></div>'; }).join('') + '</div><p class="h10cap">Points for each house (1 to 12). Green 30 or more = strong · orange 25–29 = average · red under 25 = weak.</p>';
  ins.push(h10li('g', 'Easiest areas of life', srt.slice(0, 3).map(function (h) { return h10ht(h).split(',')[0] + ' (' + h10n(h) + ', ' + v(h) + ')'; }).join(' · ')));
  ins.push(h10li('r', 'Areas that need effort', srt.slice(-3).reverse().map(function (h) { return h10ht(h).split(',')[0] + ' (' + h10n(h) + ', ' + v(h) + ')'; }).join(' · ')));
  ins.push(h10li(v(12) < v(11) ? 'g' : 'r', v(12) < v(11) ? (v(2) < 25 ? 'Earns well, but saving takes effort' : 'Earns more than spends') : 'Spends as much as earns', 'Income house (11th) ' + v(11) + ' points, expense house (12th) ' + v(12) + '. ' + (v(12) < v(11) ? (v(2) < 25 ? 'Income is stronger than expense, but the savings house (2nd) has only ' + v(2) + ': money comes in, and keeping it needs a plan.' : 'More points on income than expense: saving money comes naturally.') : 'Expense is as strong as income: saving needs discipline.')));
  ['Sa', 'Ju'].forEach(function (x) { var s = J.signOf(C.sidereal(x, now)), b = bav[x][s], hh = J.houseFrom(A, s); ins.push(h10li(b >= 4 ? 'g' : 'r', H10_PN[x] + ' is now passing your ' + h10n(hh) + ' house', 'It gets ' + b + ' out of 8 points there. ' + (b >= 4 ? '4 or more is good: its stay in this house (' + h10ht(hh) + ') helps.' : 'Under 4 is weak: while it stays in this house, ' + h10ht(hh).split(',')[0] + ' feels some pressure.'))); });
  var grid = '<div class="tw"><table class="h10bav"><tr><th></th>' + hs.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + J.P7.map(function (x) { return '<tr><th class="pc-' + x + '">' + x + '</th>' + hs.map(function (h) { var n = bav[x][(A + h - 1) % 12]; return '<td class="b' + n + '">' + n + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  return h10sec('av', 'Ashtakavarga', 'House score card', 'Every planet gives each house 0 to 8 points. Adding them up gives each house a score. A high score means that area of life works smoothly, and planets passing through it give better results.', ex, bars + h10list(ins) + '<details class="h10more"><summary>Points from each planet</summary>' + grid + '<p class="h10cap" style="text-align:left">Row = planet, column = house. When a planet passes a house where it has 4 or more points, that period goes well for that house.</p></details>', 'Ashtakavarga of ' + p.name + ' in very simple words');
}

/* ---------------- page ---------------- */
/* Home shows one short card per chart; tapping a card opens that chart alone. */
function h10Sum(p, c, sb, now) {
  var k = c.k, L = J.RULER[k.ascSign], q = k.P[L], lw = sb.P[L] ? sb.P[L].ratio : 1, ch = h10chain(c, now), ss = N.sadeSati(c, now), out = {};
  var cap = h10good(q.dignity) || lw >= 1.2 ? 'strong' : h10bad(q.dignity) || [6, 8, 12].indexOf(q.house) >= 0 || lw < 0.97 ? 'under pressure' : 'steady';
  out.lagna = h10sg(k.ascSign) + ' rising. Its owner ' + H10_PN[L] + ', the captain of the chart, is ' + cap + ' in the ' + h10n(q.house) + ' house (' + h10ht(q.house).split(',')[0] + ').';
  var d9 = {}, up = [], dn = []; k.planets.forEach(function (x) { if (x.code === 'Ra' || x.code === 'Ke') return; var s9 = J.varga(x.lon, 9).sign, g = J.dignity(x.code, s9 * 30 + 15) || ''; if (h10good(g) && !h10good(x.dignity)) up.push(H10_PN[x.code]); if (h10bad(g) && !h10bad(x.dignity)) dn.push(H10_PN[x.code]); });
  out.d9 = (up.length ? up.join(', ') + (up.length > 1 ? ' grow' : ' grows') + ' stronger with time. ' : '') + (dn.length ? dn.join(', ') + (dn.length > 1 ? ' are' : ' is') + ' weaker than ' + (dn.length > 1 ? 'they look' : 'it looks') + '. ' : '') + (!up.length && !dn.length ? 'Planets are about as strong here as in the birth chart.' : '');
  var mr = sb.P.Mo.ratio;
  out.moon = 'Moon in ' + h10sg(k.P.Mo.sign) + ', birth star ' + k.P.Mo.nak.name + '. Mind ' + (mr >= 1.1 ? 'strong' : mr < 0.97 ? 'sensitive' : 'fairly steady') + '. Saturn now: ' + ss.label + '.';
  var B = h10Bhava(c), mv = k.planets.filter(function (x) { return B.bh[x.code] !== x.house; });
  out.chalit = mv.length ? mv.map(function (x) { return H10_PN[x.code] + ' ' + h10n(x.house) + '→' + h10n(B.bh[x.code]); }).join(', ') + ': ' + (mv.length > 1 ? 'these work' : 'it works') + ' for the next house.' : 'No planet changes house.';
  out.dasha = H10_PN[ch[0].lord] + ' chapter till ' + ch[0].end.getFullYear() + ', ' + H10_PN[ch[1].lord] + ' sub-chapter till ' + N.dmy(ch[1].end) + ': ' + h10pv(c, ch[1].lord, sb).word + '.';
  var hs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], v = function (h) { return c.av.sav[(k.ascSign + h - 1) % 12]; }, srt = hs.slice().sort(function (a, b) { return v(b) - v(a); });
  out.av = 'Easiest: ' + h10ht(srt[0]).split(',')[0] + ' (' + v(srt[0]) + '). Needs effort: ' + h10ht(srt[11]).split(',')[0] + ' (' + v(srt[11]) + ').';
  return out;
}
var H10_CARD = { lagna: ['Your birth chart', 'Lagna kundli'], d9: ['Inner strength', 'Navamsha'], moon: ['Mind and feelings', 'Moon chart'], chalit: ['Planets near house borders', 'Chalit'], dasha: ['Life chapters', 'Dasha'], av: ['House score card', 'Ashtakavarga'] };
/* ---------------- tab workspace: one chart per tab, big chart first, plain-words reading below ---------------- */
var H10_TABS = [['look', 'One look'], ['life', 'My life'], ['self', 'Know yourself'], ['basic', 'Basic'], ['lagna', 'Lagna'], ['d9', 'Navamsha'], ['moon', 'Moon'], ['chalit', 'Chalit'], ['planets', 'Planets'], ['dasha', 'Dasha'], ['av', 'Ashtakavarga'], ['kk', 'Karakamsha'], ['sw', 'Swamsa'], ['transit', 'Transit'], ['sb', 'Shadbala']];
function h10ak(c) { var k = c.k, best = null; J.P7.forEach(function (x) { var d = k.P[x].lon % 30; if (!best || d > best.d) best = { x: x, d: d }; }); return best.x; }
function h10degs(list) { return '<div class="h10dg">' + list.map(function (d) { return '<span class="pc-' + d[0] + '"><b>' + d[0] + '</b> ' + esc(d[1]) + '</span>'; }).join('') + '</div>'; }
var H10_LEG = '<div class="h10leg"><span>* Retrograde</span><span>^ Combust</span><span>□ Vargottama</span><span><b>↑ Exalted</b></span><span><b>◆ Own sign</b></span><span>↓ Debilitated</span></div><p class="h10key" style="margin-top:6px">Planets in <b>bold</b> are exalted or in their own sign: at their strongest.</p><p class="h10key">Numbers in the chart are signs: 1 Aries, 2 Taurus, 3 Gemini, 4 Cancer, 5 Leo, 6 Virgo, 7 Libra, 8 Scorpio, 9 Sagittarius, 10 Capricorn, 11 Aquarius, 12 Pisces. The top middle box is the 1st house.</p>';
function h10draw(rows, signs, lagnaBased) {
  rows.forEach(function (r) { if (/[↑◆]/.test(r.mark || '')) r.cls = (r.cls || '') + ' dgs'; });
  var sel = U.h10sel, row = sel && rows.filter(function (r) { return r.code === sel; })[0], opts = { big: 1 }, info = '';
  if (row) { var asp = J.aspectedHouses(sel, row.h); opts.hl = [row.h].concat(asp);
    info = '<div class="h10sel"><b class="pc-' + sel + '">' + H10_PN[sel] + '</b> sits in house ' + row.h + (lagnaBased ? ' (' + h10ht(row.h).split(',')[0] + ')' : '') + ' and looks at house' + (asp.length > 1 ? 's ' : ' ') + asp.join(', ') + (lagnaBased ? ' (' + asp.map(function (a) { return h10ht(a).split(',')[0]; }).join('; ') + ')' : '') + '. Its own house is shaded gold, the houses it looks at are shaded blue.<button data-act="h10sel" data-v="">Clear</button></div>'; }
  return Charts.north(rows, signs, opts) + (info || '<p class="h10tip">Tap a planet in the chart to see the houses it looks at.</p>');
}
function h10big(c, id, now) {
  var k = c.k, rows, signs = [], deg, m, i, pl = function (q, h, lonInSign, sign) { return { h: h, code: q.code, deg: String(Math.floor(lonInSign)), mark: asMarks(q.code, sign, lonInSign, q.sign, 0, q.retro, q.combust), cls: 'pc-' + q.code }; };
  var d1deg = [['La', J.dms(k.asc % 30, true)]].concat(k.planets.map(function (q) { return [q.code, J.dms(q.lon % 30, true)]; }));
  if (id === 'lagna' || id === 'd9' || id === 'moon') { m = asModel(c, id === 'd9' ? 'navamsha' : id); return h10draw(m.rows, m.signs, id === 'lagna') + H10_LEG + h10degs(m.deg || d1deg); }
  if (id === 'transit') { m = asModel(c, 'transit', U.h10tr || 'lagna'); return '<div class="h10tog">' + [['moon', 'From Moon'], ['lagna', 'From Lagna']].map(function (t) { return '<button data-act="h10tr" data-v="' + t[0] + '" class="' + ((U.h10tr || 'lagna') === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>' + h10draw(m.rows, m.signs, (U.h10tr || 'lagna') === 'lagna') + H10_LEG + h10degs(m.deg); }
  if (id === 'chalit') { var B = h10Bhava(c); rows = [{ h: 1, code: 'La', deg: String(Math.floor(k.asc % 30)), cls: 'pc-La' }].concat(k.planets.map(function (q) { return pl(q, B.bh[q.code], q.lon % 30, q.sign); })); for (i = 1; i <= 12; i++) signs.push(Math.floor(B.mid[i] / 30)); return h10draw(rows, signs, true) + H10_LEG + h10degs(d1deg); }
  if (id === 'kk' || id === 'sw') { var ak = h10ak(c), ks = J.varga(k.P[ak].lon, 9).sign; for (i = 0; i < 12; i++) signs.push((ks + i) % 12);
    if (id === 'kk') rows = [{ h: J.houseFrom(ks, k.ascSign), code: 'La', deg: String(Math.floor(k.asc % 30)), cls: 'pc-La' }].concat(k.planets.map(function (q) { return pl(q, J.houseFrom(ks, q.sign), q.lon % 30, q.sign); }));
    else { var la9 = J.varga(k.asc, 9); rows = [{ h: J.houseFrom(ks, la9.sign), code: 'La', deg: String(Math.floor(la9.deg)), cls: 'pc-La' }].concat(k.planets.map(function (q) { var v = J.varga(q.lon, 9); return pl(q, J.houseFrom(ks, v.sign), v.deg, v.sign); })); }
    return h10draw(rows, signs, false) + H10_LEG + h10degs(d1deg); }
  if (id === 'av') { for (i = 0; i < 12; i++) signs.push((k.ascSign + i) % 12); var nums = signs.map(function (sg) { return c.av.sav[sg]; }); return Charts.north([], signs, { big: 1, nums: nums, numCls: function (v) { return v >= 30 ? 'g' : v >= 25 ? 'm' : 'b'; } }) + '<p class="h10key">Each box shows the total points of that house (sarvashtakavarga). 28 is average.</p>'; }
  return '';
}
function h10Basic(p, c, now) {
  var k = c.k, mo = k.P.Mo, el = ((mo.lon - k.P.Su.lon) % 360 + 360) % 360, t = Math.floor(el / 12) + 1, tn = t === 15 ? 'Purnima' : t === 30 ? 'Amavasya' : J.TITHIS[(t - 1) % 15], ch = h10chain(c, now);
  var rows = [['Name', esc(p.name)], ['Birth', esc(birthLine(p))], ['Place', Math.abs(+p.lat).toFixed(2) + (+p.lat < 0 ? '° S, ' : '° N, ') + Math.abs(+p.lon).toFixed(2) + (+p.lon < 0 ? '° W' : '° E')], ['Rising sign (lagna)', h10sg(k.ascSign) + ' ' + k.ascDeg + ' · owner ' + H10_PN[J.RULER[k.ascSign]]], ['Moon sign (rashi)', h10sg(mo.sign) + ' · owner ' + H10_PN[J.RULER[mo.sign]]], ['Birth star (nakshatra)', mo.nak.name + ', pada ' + mo.nak.pada + ' · owner ' + H10_PN[mo.nak.lord]], ['Sun sign', h10sg(k.P.Su.sign)], ['Lunar day (tithi)', (el < 180 ? 'Shukla' : 'Krishna') + ' ' + tn], ['Weekday of birth', ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date(p.date + 'T12:00:00Z').getUTCDay()]], ['Soul planet (atmakaraka)', H10_PN[h10ak(c)]], ['Life chapter now', ch.slice(0, 2).map(function (d) { return H10_PN[d.lord]; }).join(' › ') + ' (till ' + N.dmy(ch[1].end) + ')'], ['Saturn now', esc(N.sadeSati(c, now).label.replace(/ \(light\)/, ', light effect'))], ['Ayanamsa', 'Lahiri']];
  return '<section class="h10s"><div class="h10sh"><span class="h10k">Basic details</span><h2>' + esc(p.name) + '</h2><p>The key facts of this birth chart on one card. Tap the other tabs to see each chart.</p></div><table class="h10kv">' + rows.map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('') + '</table></section>';
}
function h10Planets(p, c, sb) {
  var k = c.k, tab = '<div class="tw"><table class="h10tab"><tr><th>Planet</th><th>Sign</th><th>Degree</th><th>Star (pada)</th><th>House</th></tr>' + k.planets.map(function (q) { return '<tr><td><b class="pc-' + q.code + '">' + H10_PN[q.code] + '</b>' + (q.retro && q.code !== 'Ra' && q.code !== 'Ke' ? ' <small>R</small>' : '') + '</td><td>' + J.SG3[q.sign] + '</td><td>' + q.deg + '</td><td>' + q.nak.name + ' (' + q.nak.pada + ')</td><td>' + q.house + '</td></tr>'; }).join('') + '</table></div>';
  var ins = k.planets.map(function (q) { var v = h10pv(c, q.code, sb), mean = (KB.IN_HOUSE[q.code] && KB.IN_HOUSE[q.code][q.house]) || ''; return h10li(v.cls, H10_PN[q.code] + ' in the ' + h10n(q.house) + ' house: ' + v.word, (mean ? mean.charAt(0).toUpperCase() + mean.slice(1) + '. ' : '') + v.text); });
  return h10sec('planets', 'Planets', 'Each planet, one by one', 'Where every planet sits, what it owns and how well it can deliver.', '', tab + h10list(ins), 'planets of ' + p.name + ' one by one in simple words');
}
function h10KK(p, c, sw) {
  var k = c.k, ak = h10ak(c), ks = J.varga(k.P[ak].lon, 9).sign, nm = h10first(p), ins = [];
  var inK = k.planets.filter(function (q) { return (sw ? J.varga(q.lon, 9).sign : q.sign) === ks; }), in12 = k.planets.filter(function (q) { return (sw ? J.varga(q.lon, 9).sign : q.sign) === (ks + 11) % 12; }), in10 = k.planets.filter(function (q) { return (sw ? J.varga(q.lon, 9).sign : q.sign) === (ks + 9) % 12; });
  ins.push(h10li('n', 'Soul planet: ' + H10_PN[ak], 'The planet with the highest degree in its sign (' + k.P[ak].deg + ') is the atmakaraka, the soul\'s main wish in this life.'));
  ins.push(h10li('n', 'Karakamsha sign: ' + h10sg(ks), 'The sign where ' + H10_PN[ak] + ' falls in the Navamsha. It is taken as the 1st house of this chart.'));
  ins.push(h10li(inK.length ? 'g' : 'n', 'In the 1st house of this chart', inK.length ? h10who(c, inK) + h10vb(inK, ' sits here and shapes', ' sit here and shape') + ' the person\'s talents and calling.' : 'No planet: read it by its owner, ' + H10_PN[J.RULER[ks]] + '.'));
  ins.push(h10li('n', '10th from it (work and calling)', in10.length ? h10who(c, in10) + h10vb(in10, ' sits here.', ' sit here.') : 'Empty; its owner ' + H10_PN[J.RULER[(ks + 9) % 12]] + ' guides the line of work.'));
  ins.push(h10li('n', '12th from it (spiritual side)', in12.length ? h10who(c, in12) + h10vb(in12, ' sits here and shows', ' sit here and show') + ' the spiritual leaning.' : 'Empty.'));
  var ex = nm + '\'s soul planet is ' + H10_PN[ak] + '. In the Navamsha it falls in ' + h10sg(ks) + ', so ' + h10sg(ks) + ' is the starting point of this chart. Astrologers read it for the person\'s deeper calling: which work gives satisfaction, not only money.';
  return sw ? h10sec('sw', 'Swamsa', 'The soul chart in Navamsha', 'The Navamsha chart turned so that the Karakamsha sign is the 1st house. It shows inner talents and the path that feels right.', ex, h10list(ins), 'Swamsa chart of ' + p.name + ' in simple words')
    : h10sec('kk', 'Karakamsha', 'The soul chart', 'The birth chart turned so that the sign of the soul planet (atmakaraka) in the Navamsha becomes the 1st house. It shows the deeper purpose and the calling.', ex, h10list(ins), 'Karakamsha chart of ' + p.name + ' in simple words');
}
function h10Transit(p, c, now) {
  var k = c.k, base = (U.h10tr || 'lagna') === 'moon' ? k.P.Mo.sign : k.ascSign, ins = [];
  C.BODIES.forEach(function (x) { var lon = ((C.sidereal(x, now) % 360) + 360) % 360, s = Math.floor(lon / 30), hm = J.houseFrom(k.P.Mo.sign, s), hl = J.houseFrom(k.ascSign, s), good = (AS_GOOD_MOON[x] || []).indexOf(hm) >= 0, rt = x !== 'Ra' && x !== 'Ke' && C.speed(x, now) < 0;
    ins.push(h10li(good ? 'g' : 'y', H10_PN[x] + ' in ' + h10sg(s) + (rt ? ' (moving backwards)' : ''), h10n(hl) + ' from the lagna (' + h10ht(hl).split(',')[0] + '), ' + h10n(hm) + ' from the Moon: ' + (good ? 'a helpful position.' : 'a testing position.'))); });
  ins.sort(function (a, b) { return 0; });
  var ss = N.sadeSati(c, now);
  return h10sec('transit', 'Transit (gochar)', 'Where the planets are today', 'The planets keep moving. Their position today, laid over the birth chart, shows which areas are being pushed right now. Slow planets (Saturn, Jupiter, Rahu, Ketu) matter most; the Moon changes sign every 2–3 days.', 'Saturn today is ' + h10n(ss.house) + ' from ' + h10first(p) + '\'s Moon: ' + esc(ss.label) + '. Saturn stays about 2½ years in one sign, so this mood lasts' + (ss.until ? ' until ' + N.dmy(ss.until) : '') + '.', h10list(ins), 'today\'s transits for ' + p.name + ' in simple words');
}
function h10SB(p, c, sb) {
  var rows = J.P7.map(function (x) { return [x, sb.P[x]]; }).sort(function (a, b) { return b[1].ratio - a[1].ratio; });
  var bars = '<div class="h10sb">' + rows.map(function (r) { var w = Math.min(100, r[1].ratio / 2 * 100); return '<div><b class="pc-' + r[0] + '">' + H10_PN[r[0]] + '</b><i><u class="' + (r[1].ratio >= 0.99 ? 'g' : 'r') + '" style="width:' + w.toFixed(0) + '%"></u><em></em></i><span>' + r[1].ratio.toFixed(2) + '</span></div>'; }).join('') + '</div><p class="h10key">The line marks 1.00: the strength a planet needs. Longer bar = stronger.</p>';
  var ins = rows.map(function (r) { return h10li(r[1].ratio >= 1.1 ? 'g' : r[1].ratio >= 0.99 ? 'n' : 'r', H10_PN[r[0]] + ': ' + h10str(r[1].ratio), r[1].rupa.toFixed(2) + ' points of the ' + r[1].req + ' it needs.'); });
  return h10sec('sb', 'Shadbala', 'Planet strength score', 'Six kinds of strength (position, direction, time, motion, nature, aspects) added into one score for each planet. A strong planet delivers its results easily; a weak one needs support.', 'The strongest planet here is ' + H10_PN[rows[0][0]] + ' (' + rows[0][1].ratio.toFixed(2) + '); the least strong is ' + H10_PN[rows[6][0]] + ' (' + rows[6][1].ratio.toFixed(2) + '). Like marks out of what is needed to pass: 1.00 is a pass.', bars + h10list(ins), 'Shadbala of ' + p.name + ' in simple words');
}
/* ---------------- Know yourself: the person read as a whole, with the meaning of each factor ---------------- */
var H10_AK = {
  Su: ['the Sun', 'Your soul is here to learn about the self: leadership, self-respect and standing on your own feet. Life gives you chances to lead, and tests you on pride and ego.', 'Lead without dominating; let your work speak for you.'],
  Mo: ['the Moon', 'Your soul learns through feelings and people: caring, belonging, home and emotional security. You feel others deeply and life teaches you to keep your mind steady.', 'Care for others without losing your own calm; do not let moods decide.'],
  Ma: ['Mars', 'Your soul learns through action and courage: fighting for what is right, protecting others, building things. Life tests your patience and temper.', 'Turn anger into determined effort; choose your battles.'],
  Me: ['Mercury', 'Your soul learns through the mind and speech: learning, trading, explaining. Life tests your honesty in words and deals.', 'Keep your word; use cleverness for good.'],
  Ju: ['Jupiter', 'Your soul learns through wisdom and guidance: teaching, advising, living by values. Life tests whether you practise what you preach.', 'Stay humble in knowledge; guide by example.'],
  Ve: ['Venus', 'Your soul learns through love, beauty and relationships. Life tests you on attachment, comfort and sincerity in love.', 'Enjoy life without excess; love sincerely.'],
  Sa: ['Saturn', 'Your soul learns through duty, patience and hard work. Success comes late but lasts. Life tests endurance and fairness.', 'Accept delays calmly; keep serving and keep going.'] };
var H10_ELM = ['fire: leading, acting, inspiring', 'earth: building, managing, creating wealth', 'air: ideas, communication, connecting people', 'water: caring, healing, understanding feelings'];
function h10Self(p, c, sb, now) {
  var k = c.k, nm = h10first(p), kar = J.P7.slice().sort(function (a, b) { return (k.P[b].lon % 30) - (k.P[a].lon % 30); }), AK = kar[0], AmK = kar[1], DK = kar[6], ks = J.varga(k.P[AK].lon, 9).sign;
  var out = '', sec = function (title, html) { out += '<section class="h10s h10self"><h2>' + title + '</h2>' + html + '</section>'; };
  var para = function (t) { return '<p>' + t + '</p>'; };
  var ak = H10_AK[AK];
  /* soul */
  sec('Your soul planet: ' + H10_PN[AK], para('<b>What it is.</b> Each person has one atmakaraka ("soul indicator"): the planet with the highest degree in its sign. Here it is ' + H10_PN[AK] + ' at ' + k.P[AK].deg + ' in ' + h10sg(k.P[AK].sign) + '. It shows what your soul came to learn in this life.') + para('<b>What it means for you.</b> ' + ak[1]) + para('<b>How strong it is.</b> ' + H10_PN[AK] + ' sits in your ' + h10n(k.P[AK].house) + ' house (' + h10ht(k.P[AK].house) + '), ' + h10dg(k.P[AK].dignity) + ', ' + h10str(sb.P[AK].ratio) + '. So this lesson plays out mostly through ' + h10ht(k.P[AK].house).split(',')[0] + '.') + '<div class="h10ex"><b>Life lesson</b>' + ak[2] + '</div>');
  /* purpose */
  var inK = k.planets.filter(function (q) { return J.varga(q.lon, 9).sign === ks; });
  sec('Your deeper calling', para('In the Navamsha, ' + H10_PN[AK] + ' falls in <b>' + h10sg(ks) + '</b>. This sign (Karakamsha) shows what truly satisfies you. ' + h10sg(ks) + ' is a ' + H10_ELM[ks % 4].split(':')[0] + ' sign: your calling lies in ' + H10_ELM[ks % 4].split(': ')[1] + '. Its owner ' + H10_PN[J.RULER[ks]] + ' (' + (KB.PLANET[J.RULER[ks]] || {}).karaka + ') guides this path.') + (inK.length ? para('Planets sitting there in the Navamsha (' + h10who(c, inK) + ') add their own talents: ' + inK.map(function (q) { return H10_PN[q.code] + ' – ' + ((KB.PLANET[q.code] || {}).karaka || '').split(',').slice(0, 2).join(','); }).join('; ') + '.') : ''));
  /* nature */
  var L = J.RULER[k.ascSign];
  sec('Your nature', '<ul class="h10ins">' + h10li('n', 'How others see you: ' + h10sg(k.ascSign) + ' rising', KB.SIGN_TRAIT[k.ascSign] + '. Birth-time star ' + k.ascNak.name + ': ' + ((KB.NAK_TRAIT || [])[k.ascNak.index] || '') + '.') + h10li('n', 'Your mind: Moon in ' + h10sg(k.P.Mo.sign), KB.SIGN_TRAIT[k.P.Mo.sign] + '. Birth star ' + k.P.Mo.nak.name + ': ' + ((KB.NAK_TRAIT || [])[k.P.Mo.nak.index] || '') + '. The Moon is ' + h10str(sb.P.Mo.ratio) + ', so the mind is ' + (sb.P.Mo.ratio >= 1.1 ? 'resilient.' : sb.P.Mo.ratio < 0.97 ? 'sensitive and needs rest and routine.' : 'fairly steady.')) + h10li('n', 'Your inner drive: Sun in ' + h10sg(k.P.Su.sign), KB.SIGN_TRAIT[k.P.Su.sign] + '.') + h10li(h10good(k.P[L].dignity) ? 'g' : 'n', 'Your captain: ' + H10_PN[L] + ' in the ' + h10n(k.P[L].house), 'Life energy flows into ' + h10ht(k.P[L].house) + '. ' + H10_PN[L] + ' is ' + h10dg(k.P[L].dignity) + ', ' + h10str(sb.P[L].ratio) + '.') + '</ul>');
  /* strengths and challenges */
  var rank = J.P7.slice().sort(function (a, b) { return sb.P[b].ratio - sb.P[a].ratio; }), hs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], v = function (h) { return c.av.sav[(k.ascSign + h - 1) % 12]; }, srt = hs.slice().sort(function (a, b) { return v(b) - v(a); });
  sec('Strengths and challenges', '<ul class="h10ins">' + h10li('g', 'Natural strengths', rank.slice(0, 3).map(function (x) { return H10_PN[x] + ' (' + (KB.PLANET[x] || {}).karaka.split(',').slice(0, 2).join(',') + ')'; }).join('; ') + '. These are your strongest planets: their qualities come easily to you.') + h10li('g', 'Areas that flow', srt.slice(0, 3).map(function (h) { return h10ht(h).split(',')[0]; }).join(', ') + '.') + h10li('y', 'Areas that need effort', srt.slice(-3).reverse().map(function (h) { return h10ht(h).split(',')[0]; }).join(', ') + '. Effort here pays off more than anywhere else.') + h10li('y', 'Your least strong planet: ' + H10_PN[rank[6]], 'Its matters (' + (KB.PLANET[rank[6]] || {}).karaka.split(',').slice(0, 3).join(',') + ') need conscious attention.') + '</ul>');
  /* work */
  var L10 = h10lordOf(c, 10), d10 = J.varga(k.asc, 10).sign;
  sec('Work and money', '<ul class="h10ins">' + h10li('n', 'Career guide (amatyakaraka): ' + H10_PN[AmK], 'The planet with the second-highest degree guides your work. ' + H10_PN[AmK] + ' points to ' + (KB.PLANET[AmK] || {}).career + '.') + h10li('n', 'Career house: owner ' + H10_PN[L10] + ' in the ' + h10n(k.P[L10].house), 'Your career is tied to ' + h10ht(k.P[L10].house) + '. ' + (k.planets.filter(function (q) { return q.house === 10; }).length ? 'In the 10th: ' + h10who(c, k.planets.filter(function (q) { return q.house === 10; })) + '.' : '')) + h10li('n', 'Career chart (D10) rising: ' + h10sg(d10), 'Owned by ' + H10_PN[J.RULER[d10]] + ': ' + (KB.PLANET[J.RULER[d10]] || {}).career + '.') + h10li(v(11) > v(12) ? 'g' : 'y', 'Money', 'Gains house ' + v(11) + ' points, expense house ' + v(12) + ': ' + (v(11) > v(12) ? 'you can save naturally.' : 'saving needs discipline.') + ' Money owner ' + H10_PN[h10lordOf(c, 2)] + ' sits in the ' + h10n(k.P[h10lordOf(c, 2)].house) + '.') + '</ul>');
  /* family */
  var L4 = h10lordOf(c, 4), L9 = h10lordOf(c, 9), L7 = h10lordOf(c, 7), occ = function (h) { var o = k.planets.filter(function (q) { return q.house === h; }); return o.length ? h10who(c, o) : 'no planet'; };
  sec('Family and relationships', '<ul class="h10ins">' + h10li('n', 'Mother and home (4th house, ' + h10sg((k.ascSign + 3) % 12) + ')', 'Has ' + occ(4) + '; its owner ' + H10_PN[L4] + ' sits in the ' + h10n(k.P[L4].house) + '. The Moon (mother) is ' + h10str(sb.P.Mo.ratio) + '.') + h10li('n', 'Father and guidance (9th house, ' + h10sg((k.ascSign + 8) % 12) + ')', 'Has ' + occ(9) + '; its owner ' + H10_PN[L9] + ' sits in the ' + h10n(k.P[L9].house) + '. The Sun (father) is ' + h10str(sb.P.Su.ratio) + '.') + h10li('n', 'Siblings (3rd house)', 'Has ' + occ(3) + '; owner ' + H10_PN[h10lordOf(c, 3)] + ' in the ' + h10n(k.P[h10lordOf(c, 3)].house) + '.') + h10li('n', 'Spouse (7th house, ' + h10sg((k.ascSign + 6) % 12) + ')', 'Has ' + occ(7) + '; owner ' + H10_PN[L7] + ' in the ' + h10n(k.P[L7].house) + '. Spouse indicator (darakaraka, lowest degree) is ' + H10_PN[DK] + ': ' + (KB.PLANET[DK] || {}).karaka.split(',').slice(0, 3).join(',') + '.') + h10li('n', 'Children (5th house)', 'Has ' + occ(5) + '; owner ' + H10_PN[h10lordOf(c, 5)] + ' in the ' + h10n(k.P[h10lordOf(c, 5)].house) + '.') + '</ul>');
  /* life chapters */
  var age = function (d) { return Math.max(0, Math.round((d - c.birth) / 31557600000)); };
  var chap = c.maha.filter(function (m) { return m.end > c.birth && age(m.start) < 80; }).map(function (m) { var x = m.lord, q = k.P[x], own = x === 'Ra' || x === 'Ke' ? [] : c.func[x].houses, cur = now >= m.start && now < m.end, past = m.end <= now, pv = h10pv(c, x, sb);
    /* in childhood the same houses mean different things: the 7th is friends, the 10th is school, the 9th father and teachers */
    var CH = ['', 'health and growth', 'family life at home', 'courage and siblings', 'home and mother', 'learning and play', 'routine, studies and minor illness', 'friends and social life', 'sudden changes', 'father and teachers', 'school performance and discipline', 'friends and wishes', 'family expenses, sleep, travel'], kid = age(m.start) < 16;
    var themes = own.concat([q.house]).filter(function (h, i, a) { return a.indexOf(h) === i; }).map(function (h) { return kid ? CH[h] : h10ht(h).split(',')[0]; });
    return '<div class="h10chap' + (cur ? ' cur' : past ? ' past' : '') + '"><span>Age ' + age(m.start) + '–' + age(m.end) + '<small>' + m.start.getFullYear() + '–' + m.end.getFullYear() + '</small></span><div><b class="pc-' + x + '">' + H10_PN[x] + ' chapter' + (cur ? ' · now' : '') + '</b><p>Themes: ' + themes.join(', ') + '. ' + (KB.PLANET[x] ? 'Colour: ' + KB.PLANET[x].karaka.split(',').slice(0, 3).join(',') + '. ' : '') + 'Overall ' + pv.word + '.</p></div></div>'; }).join('');
  sec('Your life in chapters', para('The dasha divides life into chapters. Childhood is the first one or two; read the themes and see how they match what you lived.') + chap);
  out += '<p class="h10foot">This is how classical astrology reads the chart. Treat it as a mirror for reflection, not as certainty: keep what rings true for you.</p>';
  return out;
}
function HomeScreen(tab) {
  var p = curP(); if (!p) return noPerson();
  var ids = H10_TABS.map(function (t) { return t[0]; }); tab = ids.indexOf(tab) >= 0 ? tab : 'look';
  var c = calcP(p), sb = sbOf(c), now = new Date(), name = (H10_TABS.filter(function (t) { return t[0] === tab; })[0] || [])[1], big = '', body = '';
  try {
    H10_NOCHART = true;
    big = h10big(c, tab, now);
    body = { look: function () { return h10Look(p, c, sb, now); }, life: function () { return h10Life(p, c, sb, now); }, self: function () { return h10Self(p, c, sb, now); }, basic: function () { return h10Basic(p, c, now); }, lagna: function () { return h10Lagna(p, c, sb); }, d9: function () { return h10D9(p, c); }, moon: function () { return h10Moon(p, c, sb, now); }, chalit: function () { return h10Chalit(p, c); }, planets: function () { return h10Planets(p, c, sb); }, dasha: function () { return h10Dasha(p, c, sb, now); }, av: function () { return h10AV(p, c, now); }, kk: function () { return h10KK(p, c, false); }, sw: function () { return h10KK(p, c, true); }, transit: function () { return h10Transit(p, c, now); }, sb: function () { return h10SB(p, c, sb); } }[tab]();
  } catch (e) { body = '<div class="empty">Could not compute: ' + esc(e.message) + '</div>'; if (window.console) console.error(e); }
  H10_NOCHART = false;
  return '<div class="h10"><header class="h10hd"><div><b>' + esc(p.name) + '</b><span>' + esc(birthLine(p)) + '</span></div><button class="h10pick" data-act="pickPerson">Change</button></header>' +
    '<nav class="h10tabs" id="h10tabs">' + H10_TABS.map(function (t) { return '<button data-go="h/' + t[0] + '" class="' + (t[0] === tab ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</nav>' +
    '<main class="h10main">' + (tab === 'look' ? '' : '<div class="h10chat"><input class="inp" id="asQ" data-ctx="' + esc(name + ' chart of ' + p.name) + '" placeholder="' + (tab === 'look' || tab === 'self' || tab === 'life' ? 'Ask anything about ' + esc(h10first(p)) : 'Chat with the ' + esc(name) + ' chart') + '" autocomplete="off"><button data-act="asAsk" aria-label="Ask">➤</button></div>') +
    (big ? '<div class="h10bigc">' + big + '</div>' : '') + body + '</main><div style="height:84px"></div></div>';
}
ACT.h10tr = function (el) { U.h10tr = el.dataset.v; rerender(true); };
ACT.h10sel = function (el) { U.h10sel = el.dataset.v || null; rerender(true); };
/* tapping a planet inside the chart (or its degree chip) selects it */
document.addEventListener('click', function (e) {
  var t = e.target.closest && e.target.closest('.h10bigc text.kp, .h10bigc .h10dg span'); if (!t) return;
  var m = (t.getAttribute('class') || '').match(/pc-(\w\w)/); if (!m || m[1] === 'La') return;
  U.h10sel = U.h10sel === m[1] ? null : m[1]; U.keepY = window.scrollY; rerender(true);
});
ACT.h10jump = function (el) { var t = document.getElementById('h10-' + el.dataset.v); if (!t) return; var y = t.getBoundingClientRect().top + window.scrollY - 56; window.scrollTo({ top: y, behavior: 'smooth' }); };
ACT.h10ask = function (el) { var p = curP(); U.ltPend = 'Explain the ' + el.dataset.q + '. Use plain everyday language a non-astrologer understands, explain every term, and give 1-2 examples from this chart.'; go('ai'); };

(function () {
  var css = '.h10{--ink:#15233B;--ink2:#2B3D5C;--sf:#E08A00;--kum:#B42318;--leaf:#1F7A4D;--mut:#5B6577;--line:#E3E6EC;--bg:#F4F5F8;--gbg:#E5F2EA;--rbg:#FBE8E6;--ybg:#FDF2DC;background:var(--bg);color:var(--ink);font-family:Inter,var(--sans),sans-serif;min-height:100vh}' +
    '.h10top{background:var(--ink);color:#fff;padding:18px 16px 14px}.h10row{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}.h10top h1{font:500 26px/1.15 Fraunces,Georgia,serif;margin:0}.h10top p{margin:4px 0 0;font-size:12.5px;opacity:.75}' +
    '.h10pick{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:10px;padding:7px 12px;font:600 13px Inter,sans-serif;flex:none}' +
    '.h10gl{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px;margin:14px 0 0;padding-top:12px;border-top:1px solid rgba(255,255,255,.15)}.h10gl div:last-child{grid-column:1/-1}.h10gl dt{font-size:11px;opacity:.6;margin:0}.h10gl dd{margin:2px 0 0;font-size:14px;font-weight:600}' +
    '.h10idx{position:sticky;top:0;z-index:6;display:flex;gap:4px;overflow-x:auto;background:#fff;border-bottom:1px solid var(--line);padding:8px 10px;scrollbar-width:none}.h10idx::-webkit-scrollbar{display:none}.h10idx button{flex:none;background:none;border:0;border-bottom:2px solid transparent;padding:6px 10px;font:600 13px Inter,sans-serif;color:var(--mut)}.h10idx button:active{color:var(--ink);border-color:var(--sf)}' +
    '.h10main{padding:6px 12px 0}.h10s{background:#fff;border:1px solid var(--line);border-radius:14px;margin:12px 0;padding:16px 14px;scroll-margin-top:60px}' +
    '.h10sh{border-left:3px solid var(--sf);padding-left:10px;margin-bottom:12px}.h10k{font-size:11.5px;color:var(--mut);font-weight:600}.h10sh h2{font:500 22px/1.2 Fraunces,Georgia,serif;margin:2px 0 4px}.h10sh p{margin:0;font-size:13.5px;line-height:1.5;color:var(--mut)}' +
    '.h10chart svg{width:100%;max-width:420px;height:auto;display:block;margin:0 auto}.h10deg{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:11.5px;color:var(--mut);margin-top:8px;justify-content:center}.h10deg b{font-weight:700}.h10cap{font-size:12px;color:var(--mut);margin:6px 0 0;text-align:center}' +
    '.h10ins{list-style:none;margin:14px 0 0;padding:0}.h10ins li{position:relative;padding:10px 0 10px 18px;border-top:1px solid var(--line);font-size:14px;line-height:1.5}.h10ins li:before{content:"";position:absolute;left:2px;top:17px;width:8px;height:8px;border-radius:50%;background:#B9C0CC}.h10ins li.h10g:before{background:var(--leaf)}.h10ins li.h10r:before{background:var(--kum)}.h10ins li.h10y:before{background:var(--sf)}.h10ins b{display:block;font-weight:600;margin-bottom:1px}.h10ins span{color:#3A4558}' +
    '.h10more{margin-top:10px;border-top:1px solid var(--line);padding-top:10px}.h10more summary{font:600 13.5px Inter,sans-serif;color:var(--ink2);cursor:pointer}.h10tab{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:8px}.h10tab th{text-align:left;color:var(--mut);font-size:11px;padding:4px}.h10tab td{padding:6px 4px;border-top:1px solid var(--line);vertical-align:top}.h10tab td small{display:block;color:var(--mut);font-size:10.5px}.h10tab i{font-style:normal;font-weight:700}' +
    '.h10ask{margin-top:12px;width:100%;background:none;border:1px dashed #B9C0CC;border-radius:10px;padding:9px;font:600 13px Inter,sans-serif;color:var(--ink2)}' +
    '.h10chainv>div{display:grid;grid-template-columns:92px 1fr;gap:2px 10px;padding:8px 0;border-top:1px solid var(--line)}.h10chainv>div:first-child{border:0}.h10chainv span{font-size:11.5px;color:var(--mut);font-weight:600;grid-row:span 3;padding-top:3px}.h10chainv b{font:500 18px Fraunces,Georgia,serif}.h10chainv em{font-style:normal;font-size:12.5px;color:var(--mut)}.h10chainv i{display:block;height:4px;border-radius:2px;background:var(--line);margin-top:3px}.h10chainv u{display:block;height:100%;border-radius:2px;background:var(--sf)}' +
    '.h10sub{font:600 13.5px Inter,sans-serif;margin:16px 0 8px}.h10ads{display:grid;grid-template-columns:1fr 1fr;gap:6px}.h10ads div{border:1px solid var(--line);border-radius:9px;padding:7px 9px;font-size:12.5px}.h10ads div.past{opacity:.5}.h10ads div.cur{border:2px solid var(--sf);background:var(--ybg)}.h10ads b{display:block;font-size:13.5px}.h10ads span{color:var(--mut)}' +
    '.h10life{display:flex;height:30px;border-radius:8px;overflow:hidden;border:1px solid var(--line)}.h10life div{display:grid;place-items:center;font-size:10.5px;color:var(--mut);border-right:1px solid var(--line);min-width:0}.h10life div.cur{background:var(--sf);color:#fff}.h10lifeax{display:flex;justify-content:space-between;font-size:11px;color:var(--mut);margin-top:3px}' +
    '.h10sav{display:grid;grid-template-columns:repeat(12,1fr);gap:4px;align-items:end;height:130px;padding-top:6px}.h10sav div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:11px}.h10sav i{width:100%;border-radius:4px 4px 0 0}.h10sav i.g{background:var(--leaf)}.h10sav i.y{background:var(--sf)}.h10sav i.r{background:var(--kum)}.h10sav b{font-size:11.5px;margin-top:3px}.h10sav span{color:var(--mut);font-size:10.5px}' +
    '.h10bav{width:100%;border-collapse:collapse;font-size:12px;margin-top:8px;text-align:center}.h10bav th{font-size:11px;color:var(--mut);padding:3px}.h10bav td{padding:5px 0;border:1px solid #fff}.h10bav .b0,.h10bav .b1,.h10bav .b2{background:var(--rbg)}.h10bav .b3{background:#F6F0E4}.h10bav .b4{background:#EEF4EF}.h10bav .b5,.h10bav .b6{background:var(--gbg)}.h10bav .b7,.h10bav .b8{background:#CFE7D8;font-weight:700}' +
    '.h10ex{background:#FDF6E7;border:1px solid #F1DDB0;border-radius:12px;padding:11px 12px;margin:0 0 12px;font-size:14px;line-height:1.55;color:#3A3020}.h10ex>b:first-child{display:block;font-size:11.5px;color:#9A6A00;margin-bottom:3px}.h10chainv span small{display:block;font-weight:400;font-size:10.5px;margin-top:2px}.h10gl div:last-child{grid-column:auto}' +
    '.h10bar{position:sticky;top:0;z-index:6;display:flex;justify-content:space-between;align-items:center;background:var(--ink);color:#fff;padding:12px 14px}.h10bar button{background:none;border:0;color:#fff;font:600 15px Inter,sans-serif;padding:4px 0}.h10bar span{font-size:12.5px;opacity:.7}' +
    '.h10lead{font-size:14px;color:var(--mut);margin:14px 4px 4px}.h10card{display:grid;grid-template-columns:30px 1fr 14px;gap:12px;align-items:center;width:100%;text-align:left;background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px 12px;margin:10px 0;font-family:inherit;color:var(--ink)}.h10card small{display:block;font-size:11.5px;color:var(--mut);font-weight:600}.h10card b{display:block;font:500 18px/1.25 Fraunces,Georgia,serif;margin:1px 0 4px}.h10card p{margin:0;font-size:13.5px;line-height:1.45;color:#3A4558}.h10card i{font-style:normal;font-size:22px;color:var(--mut)}.h10num{width:30px;height:30px;border-radius:50%;background:var(--ybg);color:#9A6A00;display:grid;place-items:center;font-weight:700;font-size:14px}' +
    '.h10nav2{display:flex;justify-content:space-between;gap:10px;margin:6px 0 10px}.h10nav2 button{flex:1;border:1px solid var(--line);background:#fff;border-radius:12px;padding:12px;font:600 14px Inter,sans-serif;color:var(--ink)}.h10nav2 button.pri{background:var(--ink);color:#fff;border-color:var(--ink)}' +
    '.h10hd{display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--ink);color:#fff;padding:12px 14px}.h10hd b{display:block;font:500 19px Fraunces,Georgia,serif}.h10hd span{font-size:12px;opacity:.7}' +
    '.h10tabs{position:sticky;top:0;z-index:7;display:flex;overflow-x:auto;background:#fff;border-bottom:1px solid var(--line);scrollbar-width:none}.h10tabs::-webkit-scrollbar{display:none}.h10tabs button{flex:none;background:none;border:0;border-bottom:3px solid transparent;padding:13px 14px 11px;font:600 13.5px Inter,sans-serif;color:var(--mut);text-transform:uppercase;letter-spacing:.02em}.h10tabs button.on{color:var(--ink);border-color:var(--ink)}' +
    '.h10chat{display:flex;gap:8px;align-items:center;margin:12px 0}.h10chat .inp{flex:1;border:1.5px solid #C9CED8;border-radius:24px;padding:11px 16px;font-size:14.5px;background:#fff}.h10chat button{width:46px;height:46px;border-radius:50%;border:0;background:var(--sf);color:#fff;font-size:18px;flex:none}' +
    '.h10bigc{background:#fff;border:1px solid var(--line);border-radius:14px;padding:8px 8px 12px}.h10bigc .kchart{max-width:none}.h10bigc .kchart.big .sn{font-size:15px;fill:#6E7686}.h10bigc .kchart .num{font:700 20px Inter,sans-serif}.h10bigc .kchart .num.g{fill:#1F7A4D}.h10bigc .kchart .num.m{fill:#B57400}.h10bigc .kchart .num.b{fill:#B42318}' +
    '.h10leg{display:flex;flex-wrap:wrap;gap:4px 14px;background:#FCEBDD;border-radius:8px;padding:8px 10px;margin-top:8px;font-size:12.5px;font-weight:600;color:#5A3A1E}.h10key{font-size:12px;color:var(--mut);line-height:1.45;margin:8px 4px 0}' +
    '.h10dg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px 8px;margin:10px 4px 0;font-size:13px;font-variant-numeric:tabular-nums}.h10dg b{margin-right:4px}' +
    '.h10tog{display:flex;gap:6px;margin:2px 0 8px}.h10tog button{flex:1;border:0;border-radius:8px;padding:10px;font:600 14px Inter,sans-serif;background:#E9ECF1;color:var(--ink)}.h10tog button.on{background:var(--sf);color:#fff}' +
    '.h10kv{width:100%;border-collapse:collapse;font-size:14px}.h10kv th{text-align:left;font-weight:500;color:var(--mut);padding:9px 8px 9px 0;width:44%;vertical-align:top;border-top:1px solid var(--line)}.h10kv td{padding:9px 0;font-weight:600;border-top:1px solid var(--line)}' +
    '.h10sb div{display:grid;grid-template-columns:72px 1fr 40px;gap:8px;align-items:center;font-size:13px;margin:8px 0}.h10sb i{height:10px;border-radius:5px;background:#E6ECEA;position:relative;display:block}.h10sb u{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:var(--leaf)}.h10sb u.r{background:var(--kum)}.h10sb em{position:absolute;left:50%;top:-3px;bottom:-3px;width:2px;background:var(--ink)}.h10sb span{text-align:right}' +
    '.h10bigc text.kp{cursor:pointer}.h10dg span{cursor:pointer}.h10sel{background:#F2F5FB;border:1px solid #D5DDEE;border-radius:10px;padding:9px 11px;margin-top:8px;font-size:13.5px;line-height:1.45}.h10sel button{float:right;background:none;border:0;color:var(--ink2);font:600 12.5px Inter,sans-serif;text-decoration:underline;margin-left:8px}.h10tip{font-size:12px;color:var(--mut);text-align:center;margin:6px 0 0}.h10bigc .kchart .hlh{fill:rgba(58,90,170,.13)}.h10bigc .kchart .hlh.main{fill:rgba(224,138,0,.25)}' +
    '.h10bigc text.kp.dgs{font-weight:800;text-decoration:underline;text-decoration-thickness:2px}' +
    '.h10self h2{font:500 20px/1.25 Fraunces,Georgia,serif;margin:0 0 8px}.h10self>p{font-size:14.5px;line-height:1.6;margin:0 0 10px;color:#2A3446}.h10chap{display:grid;grid-template-columns:84px 1fr;gap:10px;padding:10px 0;border-top:1px solid var(--line)}.h10chap span{font-weight:700;font-size:13px}.h10chap small{display:block;font-weight:400;color:var(--mut);font-size:11.5px}.h10chap b{font-size:15px}.h10chap p{margin:3px 0 0;font-size:13.5px;line-height:1.5;color:#3A4558}.h10chap.cur{background:var(--ybg);border-radius:10px;padding:10px 8px}.h10chap.past{opacity:.75}' +
    '.h10ins b.h10pm{display:inline;font-size:13px}.h10ins b.h10pm.g{color:#1F7A4D}.h10ins b.h10pm.r{color:#B42318}' +
    '.h10kv{table-layout:fixed;width:100%!important;max-width:100%;box-sizing:border-box}.h10kv th{width:42%}.h10kv th,.h10kv td{overflow-wrap:anywhere}' +
    '.h10foot{font-size:12px;color:var(--mut);line-height:1.5;margin:14px 4px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();

/* routing: Home is the first page */
NAVS = [['h', 'Home'], ['q', 'Customer'], ['learn', 'Learn'], ['ai', 'Ask AI'], ['people', 'People']];
IC.h = IC.kundli; IC.learn = IC.star || IC.kundli;
ACT.lrnDone = function (el) { DB.learn = DB.learn || {}; DB.learn[el.dataset.v] = true; save(); var i = LRN.map(function (x) { return x.id; }).indexOf(el.dataset.v); U.keepY = 0; go('learn' + (i < LRN.length - 1 ? '/' + LRN[i + 1].id : '')); };
(function () {
  var r0 = render;
  render = function () {
    var pr = parts(), scr = pr[0];
    if (!pr.length || scr === 'c') { location.hash = me() || (DB.people || []).length ? '#/h' : '#/people'; return; }
    if (scr === 'learn') {
      applySettings(); var lh; try { var lp = curP(); lh = lp ? '<div class="l2"><header class="h10hd"><div><b>Learn astrology</b><span>Vedic and KP, step by step, on ' + esc(lp.name) + '\'s chart</span></div><button class="h10pick" data-act="pickPerson">Change</button></header><div class="l2pad">' + L2Screen(pr[1]) + '</div><div style="height:84px"></div></div>' : noPerson(); } catch (e) { lh = '<div class="empty">' + esc(e.message) + '</div>'; }
      $('#app').innerHTML = lh; $('#nav').innerHTML = NAVS.map(function (x) { return '<button data-go="' + x[0] + '" class="' + (x[0] === scr ? 'on' : '') + '">' + icon(x[0]) + x[1] + '</button>'; }).join('');
      document.body.setAttribute('data-scr', 'learn'); var fb2 = document.getElementById('askfab'); if (fb2) fb2.remove(); window.scrollTo(0, U.keepY || 0); return;
    }
    if (scr !== 'h') return r0();
    applySettings(); var html; try { html = HomeScreen(pr[1]); } catch (e) { html = '<div class="empty"><h2>Something went wrong</h2>' + esc(e.message) + '</div>'; if (window.console) console.error(e); }
    $('#app').innerHTML = html; $('#nav').innerHTML = NAVS.map(function (x) { return '<button data-go="' + x[0] + '" class="' + (x[0] === scr ? 'on' : '') + '">' + icon(x[0]) + x[1] + '</button>'; }).join('');
    document.body.setAttribute('data-scr', 'h'); var at = document.querySelector('.h10tabs .on'); if (at) { var nv = at.parentNode; nv.scrollLeft = at.offsetLeft - (nv.clientWidth - at.offsetWidth) / 2; } var fb = document.getElementById('askfab'); if (fb) fb.remove();
    window.scrollTo(0, U.keepY || 0);
  };
  var tb = window.trikaalBack; window.trikaalBack = function () { var p = parts(); if (p[0] === 'h' && p.length < 2 && !$('#scrim')) return 'false'; return tb(); };
})();
/* the app opens on Home (earlier screens redirect an empty route to their own page while loading) */
if (!window.__h10start) { window.__h10start = 1; if (/^#\/(astro|c)?$/.test(location.hash || '') || !location.hash) { try { history.replaceState(null, '', '#/h'); } catch (e) { location.hash = '#/h'; } } }
render();
