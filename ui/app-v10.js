/* Trikaal 10 · Page 1: complete insights of one chart.
   Lagna (D1), Navamsha (D9), Moon chart, Chalit (bhava), Dasha and Ashtakavarga.
   Everything here is computed from the chart and stated as a fact with its reason; no dated predictions. */
var H10_PN = { Su: 'Sun', Mo: 'Moon', Ma: 'Mars', Me: 'Mercury', Ju: 'Jupiter', Ve: 'Venus', Sa: 'Saturn', Ra: 'Rahu', Ke: 'Ketu', La: 'Lagna' };
var H10_HT = ['', 'self, body, health', 'family, money, speech', 'courage, effort, siblings', 'home, mother, property, peace', 'children, studies, ideas', 'work, illness, loans, rivals', 'marriage, partners, business deals', 'sudden events, longevity, hidden matters', 'luck, father, guru, long travel', 'career, status, authority', 'income, gains, friends, wishes', 'expenses, sleep, foreign, moksha'];
var H10_SECS = [['lagna', 'Lagna'], ['d9', 'Navamsha'], ['moon', 'Moon'], ['chalit', 'Chalit'], ['dasha', 'Dasha'], ['av', 'Ashtakavarga']];
function h10n(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
function h10sg(s) { return J.SIGNS[s]; }
function h10ht(h) { return H10_HT[h].split(',')[0]; }
function h10good(d) { return /Exalted|Own|Moolatrikona/.test(d || ''); }
function h10bad(d) { return /Debilitated/.test(d || ''); }
function h10li(cls, head, body) { return '<li class="h10' + cls + '"><b>' + head + '</b>' + (body ? '<span>' + body + '</span>' : '') + '</li>'; }
function h10sec(id, kicker, title, intro, body, ask) {
  return '<section class="h10s" id="h10-' + id + '"><div class="h10sh"><span class="h10k">' + kicker + '</span><h2>' + title + '</h2><p>' + intro + '</p></div>' + body +
    (ask ? '<button class="h10ask" data-act="h10ask" data-q="' + esc(ask) + '">Ask AI about this chart</button>' : '') + '</section>';
}
function h10chart(c, tab, cap) {
  var m = asModel(c, tab);
  return '<div class="h10chart">' + Charts.north(m.rows, m.signs, {}) + '<div class="h10deg">' + (m.deg || []).map(function (d) { return '<span class="pc-' + d[0] + '"><b>' + d[0] + '</b> ' + esc(d[1]) + '</span>'; }).join('') + '</div>' + (cap ? '<p class="h10cap">' + cap + '</p>' : '') + '</div>';
}
function h10chain(c, now) { var md = J.find(c.maha, now), ad = md && J.find(J.subPeriods(md), now), pd = ad && J.find(J.subPeriods(ad), now), sk = pd && J.find(J.subPeriods(pd), now); return [md, ad, pd, sk].filter(Boolean); }
function h10lordOf(c, h) { return J.RULER[(c.k.ascSign + h - 1) % 12]; }
function h10fn(c, x) { if (x === 'Ra' || x === 'Ke') return 'shadow planet'; var L1 = J.RULER[c.k.ascSign]; return x === L1 ? 'lagna lord' : 'functional ' + c.func[x].kind; }

/* ---------------- Lagna ---------------- */
function h10Lagna(p, c, sb) {
  var k = c.k, L = J.RULER[k.ascSign], q = k.P[L], ins = [], P7 = J.P7;
  ins.push(h10li('n', h10sg(k.ascSign) + ' lagna, ' + k.ascDeg + ', ' + k.ascNak.name + ' pada ' + k.ascNak.pada, 'Nature: ' + KB.SIGN_TRAIT[k.ascSign] + '. Nakshatra lord ' + H10_PN[k.ascNak.lord] + '.'));
  var lw = sb.P[L] ? sb.P[L].ratio : 1, lcls = h10good(q.dignity) || lw >= 1.2 ? 'g' : h10bad(q.dignity) || [6, 8, 12].indexOf(q.house) >= 0 || lw < 0.97 ? 'r' : 'y';
  ins.push(h10li(lcls, 'Lagna lord ' + H10_PN[L] + ' in the ' + h10n(q.house) + ' house (' + h10ht(q.house) + '), in ' + h10sg(q.sign), (q.dignity ? q.dignity + '. ' : '') + 'Shadbala ' + lw.toFixed(2) + ' of its need' + (q.retro ? '; retrograde' : '') + (q.combust ? '; combust' : '') + '. The lagna lord carries the whole chart: ' + (lcls === 'g' ? 'it is well placed, a strong base for health and direction.' : lcls === 'r' ? 'it is under strain, so health and direction need conscious effort.' : 'it is steady, neither a strong lift nor a burden.')));
  var inL = k.planets.filter(function (x) { return x.house === 1; }).map(function (x) { return H10_PN[x.code]; }), onL = k.planets.filter(function (x) { return x.house !== 1 && J.aspectedHouses(x.code, x.house).indexOf(1) >= 0; }).map(function (x) { return H10_PN[x.code]; });
  ins.push(h10li('n', 'On the lagna', (inL.length ? inL.join(', ') + ' sit in the 1st. ' : 'No planet in the 1st. ') + (onL.length ? 'Aspected by ' + onL.join(', ') + '.' : 'No planet aspects it.')));
  var ken = [1, 4, 7, 10].map(function (h) { var o = k.planets.filter(function (x) { return x.house === h; }).map(function (x) { return H10_PN[x.code]; }); return h10n(h) + ': ' + (o.join(', ') || 'empty'); });
  var tri = [5, 9].map(function (h) { var o = k.planets.filter(function (x) { return x.house === h; }).map(function (x) { return H10_PN[x.code]; }); return h10n(h) + ': ' + (o.join(', ') || 'empty'); });
  ins.push(h10li('n', 'Pillars (kendras) and luck houses (trikonas)', ken.join(' · ') + '<br>' + tri.join(' · ') + '. An empty house is judged by its lord.'));
  var strong = k.planets.filter(function (x) { return h10good(x.dignity); }), weak = k.planets.filter(function (x) { return h10bad(x.dignity) || x.combust; });
  if (strong.length) ins.push(h10li('g', 'Dignified planets', strong.map(function (x) { return H10_PN[x.code] + ' (' + x.dignity.toLowerCase() + ', ' + h10n(x.house) + ')'; }).join(', ') + ': these give their results fully.'));
  if (weak.length) ins.push(h10li('r', 'Planets under strain', weak.map(function (x) { return H10_PN[x.code] + ' (' + (h10bad(x.dignity) ? 'debilitated' : 'combust') + ', ' + h10n(x.house) + ')'; }).join(', ') + ': their matters need support.'));
  var fb = P7.filter(function (x) { return ['benefic', 'yogakaraka'].indexOf(c.func[x].kind) >= 0; }), fm = P7.filter(function (x) { return c.func[x].kind === 'malefic'; });
  ins.push(h10li('n', 'Functional nature for ' + h10sg(k.ascSign) + ' lagna', 'Helpful: ' + (fb.map(function (x) { return H10_PN[x] + (c.func[x].kind === 'yogakaraka' ? ' (yogakaraka)' : ''); }).join(', ') || 'none') + '. Difficult: ' + (fm.map(function (x) { return H10_PN[x]; }).join(', ') || 'none') + '. Lordship, not the planet\'s natural nature, decides how it behaves for this lagna.'));
  var ys = (c.yogas || []);
  ys.filter(function (y) { return ['raja', 'dhana', 'good'].indexOf(y.kind) >= 0; }).forEach(function (y) { ins.push(h10li('g', y.name, esc(y.why || ''))); });
  ys.filter(function (y) { return ['dosha', 'mild', 'bad'].indexOf(y.kind) >= 0; }).forEach(function (y) { ins.push(h10li(/cancel/i.test(y.name) ? 'n' : y.kind === 'dosha' ? 'r' : 'y', y.name, esc(y.why || ''))); });
  if (!ys.some(function (y) { return /Mangal/.test(y.name); })) ins.push(h10li('g', 'Not manglik', 'Mars is not in the 1st, 2nd, 4th, 7th, 8th or 12th from lagna, Moon or Venus.'));
  /* all 12 houses */
  var rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (h) { var L2 = h10lordOf(c, h), occ = k.planets.filter(function (x) { return x.house === h; }).map(function (x) { return '<i class="pc-' + x.code + '">' + x.code + '</i>'; }).join(' '); return '<tr><td><b>' + h + '</b><small>' + h10ht(h) + '</small></td><td>' + J.SG3[(k.ascSign + h - 1) % 12] + '</td><td>' + H10_PN[L2] + ' → ' + h10n(k.P[L2].house) + '</td><td>' + (occ || '–') + '</td><td>' + c.av.sav[(k.ascSign + h - 1) % 12] + '</td></tr>'; }).join('');
  var tab = '<details class="h10more"><summary>All 12 houses: sign, lord and where it sits</summary><div class="tw"><table class="h10tab"><tr><th>House</th><th>Sign</th><th>Lord goes to</th><th>In it</th><th>AV</th></tr>' + rows + '</table></div></details>';
  return h10sec('lagna', 'D1 · Rashi chart', 'Lagna kundli', 'The birth chart itself: the body, the nature, and every area of life. Read it first.', h10chart(c, 'lagna') + '<ul class="h10ins">' + ins.join('') + '</ul>' + tab, 'Lagna kundli of ' + p.name);
}

/* ---------------- Navamsha ---------------- */
function h10D9(p, c) {
  var k = c.k, la = J.varga(k.asc, 9), L = J.RULER[la.sign], ins = [], d9 = {};
  k.planets.forEach(function (q) { d9[q.code] = J.varga(q.lon, 9).sign; });
  var Lh = J.houseFrom(la.sign, d9[L]);
  ins.push(h10li('n', 'Navamsha lagna ' + h10sg(la.sign), 'Its lord ' + H10_PN[L] + ' sits in the ' + h10n(Lh) + ' of the D9 in ' + h10sg(d9[L]) + '. The D9 shows the strength behind the birth chart, the second half of life, and marriage.'));
  var vg = k.planets.filter(function (q) { return d9[q.code] === q.sign; });
  ins.push(h10li(vg.length ? 'g' : 'n', vg.length ? 'Vargottama: ' + vg.map(function (q) { return H10_PN[q.code]; }).join(', ') : 'No vargottama planet', vg.length ? 'Same sign in D1 and D9: these planets give steady, dependable results.' : 'No planet sits in the same sign in both charts.'));
  var up = [], down = [];
  k.planets.forEach(function (q) { if (q.code === 'Ra' || q.code === 'Ke') return; var dn = J.dignity(q.code, d9[q.code] * 30 + 15) || '', d1g = h10good(q.dignity), d1b = h10bad(q.dignity);
    if (h10good(dn) && !d1g) up.push(H10_PN[q.code] + ' (' + (q.dignity || 'ordinary').toLowerCase() + ' in D1 → ' + dn.toLowerCase() + ' in D9)');
    if (h10bad(dn) && !d1b) down.push(H10_PN[q.code] + ' (' + (q.dignity || 'ordinary').toLowerCase() + ' in D1 → debilitated in D9)');
    if (d1g && h10bad(dn)) down.push(H10_PN[q.code] + ' looks strong in D1 but is debilitated in D9: it promises more than it gives');
    if (d1b && h10good(dn)) up.push(H10_PN[q.code] + ' is debilitated in D1 but ' + dn.toLowerCase() + ' in D9: it improves with time'); });
  if (up.length) ins.push(h10li('g', 'Gain strength in D9', up.join('; ') + '.'));
  if (down.length) ins.push(h10li('r', 'Lose strength in D9', down.join('; ') + '.'));
  if (!up.length && !down.length) ins.push(h10li('n', 'No major change of dignity', 'Planets keep roughly the strength they show in the birth chart.'));
  var s7 = (la.sign + 6) % 12, L7 = J.RULER[s7], in7 = k.planets.filter(function (q) { return d9[q.code] === s7; }).map(function (q) { return H10_PN[q.code]; });
  ins.push(h10li('n', 'D9 7th house (spouse, partnership): ' + h10sg(s7), 'Lord ' + H10_PN[L7] + ' in the ' + h10n(J.houseFrom(la.sign, d9[L7])) + ' of D9. ' + (in7.length ? 'In it: ' + in7.join(', ') + '.' : 'No planet in it.')));
  ['Ve', 'Ju'].forEach(function (x) { var dn = J.dignity(x, d9[x] * 30 + 15) || 'neutral sign'; ins.push(h10li(h10good(dn) ? 'g' : h10bad(dn) ? 'r' : 'n', H10_PN[x] + ' in D9: ' + h10sg(d9[x]) + ', ' + h10n(J.houseFrom(la.sign, d9[x])) + ' house', dn + '. ' + (x === 'Ve' ? 'Venus in D9 shows the quality of marriage and comforts.' : 'Jupiter in D9 shows wisdom, guidance and, in a woman\'s chart, the husband.'))); });
  return h10sec('d9', 'D9 · Navamsha', 'Navamsha kundli', 'Each sign split into nine parts. It confirms or weakens what the birth chart promises.', h10chart(c, 'navamsha', '□ marks a vargottama planet.') + '<ul class="h10ins">' + ins.join('') + '</ul>', 'Navamsha (D9) chart of ' + p.name);
}

/* ---------------- Moon chart ---------------- */
function h10Moon(p, c, sb, now) {
  var k = c.k, mo = k.P.Mo, ms = mo.sign, ins = [], el = ((mo.lon - k.P.Su.lon) % 360 + 360) % 360, t = Math.floor(el / 12) + 1, tn = t === 15 ? 'Purnima' : t === 30 ? 'Amavasya' : J.TITHIS[(t - 1) % 15];
  ins.push(h10li('n', 'Moon in ' + h10sg(ms) + ', ' + mo.deg + ', ' + mo.nak.name + ' pada ' + mo.nak.pada, 'Rashi lord ' + H10_PN[J.RULER[ms]] + ', nakshatra lord ' + H10_PN[mo.nak.lord] + ' (it starts the dasha sequence). Nakshatra nature: ' + ((KB.NAK_TRAIT || [])[mo.nak.index] || '') + '.'));
  var mr = sb.P.Mo.ratio, bright = el > 72 && el < 288;
  ins.push(h10li(h10good(mo.dignity) || mr >= 1.1 ? 'g' : h10bad(mo.dignity) || mr < 0.97 ? 'r' : 'y', 'Strength of the mind', (el < 180 ? 'Shukla' : 'Krishna') + ' paksha, ' + tn + ' (' + (bright ? 'a bright Moon, good paksha strength' : 'the Moon is close to the Sun, so its paksha strength is low') + '). ' + (mo.dignity || '') + ', in the ' + h10n(mo.house) + ' from lagna, Shadbala ' + mr.toFixed(2) + '.'));
  var kM = [1, 4, 7, 10].map(function (h) { var s = (ms + h - 1) % 12, o = k.planets.filter(function (x) { return x.sign === s && x.code !== 'Mo'; }).map(function (x) { return H10_PN[x.code]; }); return h10n(h) + ': ' + (o.join(', ') || 'empty'); });
  ins.push(h10li('n', 'Kendras from the Moon', kM.join(' · ') + '.'));
  var jh = J.houseFrom(ms, k.P.Ju.sign);
  ins.push(h10li([1, 4, 7, 10].indexOf(jh) >= 0 ? 'g' : 'n', [1, 4, 7, 10].indexOf(jh) >= 0 ? 'Gajakesari yoga' : 'No Gajakesari yoga', 'Jupiter is ' + h10n(jh) + ' from the Moon' + ([1, 4, 7, 10].indexOf(jh) >= 0 ? ': respect, wisdom and protection in difficulty.' : '; it forms Gajakesari only in a kendra from the Moon.')));
  var ex = function (x) { return ['Su', 'Ra', 'Ke', 'Mo'].indexOf(x.code) < 0; }, s2 = k.planets.filter(function (x) { return ex(x) && J.houseFrom(ms, x.sign) === 2; }), s12 = k.planets.filter(function (x) { return ex(x) && J.houseFrom(ms, x.sign) === 12; });
  var nm = s2.length && s12.length ? 'Durdhara yoga' : s2.length ? 'Sunapha yoga' : s12.length ? 'Anapha yoga' : 'Kemadruma condition';
  ins.push(h10li(s2.length || s12.length ? 'g' : 'y', nm, s2.length || s12.length ? 'Planets on either side of the Moon (' + s2.concat(s12).map(function (x) { return H10_PN[x.code]; }).join(', ') + ') support the mind and earning.' : 'No planet in the 2nd or 12th from the Moon: the mind can feel unsupported; check for cancellation by planets in kendras from lagna or Moon.'));
  var ss = N.sadeSati(c, now);
  ins.push(h10li(ss.q === 'bad' ? 'r' : 'g', 'Saturn now: ' + ss.label, 'Transiting Saturn is ' + h10n(ss.house) + ' from your Moon' + (ss.until ? ', till ' + N.dmy(ss.until) : '') + '. Sade Sati is the 12th, 1st and 2nd from the Moon; Kantaka the 4th; Ashtama the 8th.'));
  return h10sec('moon', 'Chandra kundli', 'Moon chart', 'The same planets counted from the Moon instead of the lagna: the mind, feelings and how events are experienced. Transits are read from here.', h10chart(c, 'moon') + '<ul class="h10ins">' + ins.join('') + '</ul>', 'Chandra (Moon) chart of ' + p.name);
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
  var k = c.k, B = h10Bhava(c), ins = [];
  var rows = [{ h: 1, code: 'La', deg: String(Math.floor(k.asc % 30)), cls: 'pc-La' }].concat(k.planets.map(function (q) { return { h: B.bh[q.code], code: q.code, deg: String(Math.floor(q.lon % 30)), mark: asMarks(q.code, q.sign, q.lon % 30, -1, 0, q.retro, q.combust), cls: 'pc-' + q.code }; }));
  var signs = []; for (var h = 1; h <= 12; h++) signs.push(Math.floor(B.mid[h] / 30));
  var chart = '<div class="h10chart">' + Charts.north(rows, signs, {}) + '<p class="h10cap">Each house shows the sign of its middle point.</p></div>';
  var mv = k.planets.filter(function (q) { return B.bh[q.code] !== q.house; });
  if (mv.length) mv.forEach(function (q) { ins.push(h10li('y', H10_PN[q.code] + ': ' + h10n(q.house) + ' house by sign → ' + h10n(B.bh[q.code]) + ' by bhava', 'It sits across a house border (bhava sandhi), so it gives the results of the ' + h10n(B.bh[q.code]) + ' (' + h10ht(B.bh[q.code]) + ') more than the ' + h10n(q.house) + ' (' + h10ht(q.house) + ').')); });
  else ins.push(h10li('g', 'No planet changes house', 'Every planet gives the results of the same house in both charts.'));
  var stay = k.planets.filter(function (q) { return B.bh[q.code] === q.house; }).map(function (q) { return H10_PN[q.code]; });
  if (mv.length && stay.length) ins.push(h10li('n', 'Unchanged', stay.join(', ') + ' work for the same house as in the lagna chart.'));
  var sand = k.planets.filter(function (q) { var st = B.start[B.bh[q.code]], d = ((q.lon - st) % 360 + 360) % 360, nx = B.start[B.bh[q.code] === 12 ? 1 : B.bh[q.code] + 1], w = ((nx - st) % 360 + 360) % 360; return d < 2 || w - d < 2; });
  if (sand.length) ins.push(h10li('y', 'On a house border', sand.map(function (q) { return H10_PN[q.code]; }).join(', ') + ' within 2° of a border: their house results are mixed between the two houses.'));
  ins.push(h10li('n', 'House middles (bhava madhya)', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (h) { return h + ': ' + J.SG3[Math.floor(B.mid[h] / 30)] + ' ' + Math.floor(B.mid[h] % 30) + '°'; }).join(' · ') + '. Traditional Sripati method; KP uses its own Placidus cusps in the KP section.'));
  return h10sec('chalit', 'Bhava chalit', 'Chalit kundli', 'Houses measured from the degree of the lagna, not by whole signs. It shows which house a planet really works for.', chart + '<ul class="h10ins">' + ins.join('') + '</ul>', 'Chalit (bhava) chart of ' + p.name);
}

/* ---------------- Dasha ---------------- */
function h10Dasha(p, c, sb, now) {
  var k = c.k, ch = h10chain(c, now), LV = ['Mahadasha', 'Antardasha', 'Pratyantar', 'Sookshma'], h = '';
  h += '<div class="h10chainv">' + ch.map(function (d, i) { var pc = Math.max(0, Math.min(100, (now - d.start) / (d.end - d.start) * 100)); return '<div><span>' + LV[i] + '</span><b class="pc-' + d.lord + '">' + H10_PN[d.lord] + '</b><em>' + N.dmy(d.start) + ' – ' + N.dmy(d.end) + '</em><i><u style="width:' + pc.toFixed(0) + '%"></u></i></div>'; }).join('') + '</div>';
  var ins = [];
  ch.slice(0, 2).forEach(function (d, i) { var x = d.lord, q = k.P[x], own = x === 'Ra' || x === 'Ke' ? [] : c.func[x].houses, r = sb.P[x] ? sb.P[x].ratio : null;
    ins.push(h10li(['benefic', 'yogakaraka'].indexOf((c.func[x] || {}).kind) >= 0 || x === J.RULER[k.ascSign] ? 'g' : (c.func[x] || {}).kind === 'malefic' ? 'r' : 'y', LV[i] + ' lord ' + H10_PN[x] + ': ' + h10fn(c, x),
      (own.length ? 'Rules the ' + own.map(h10n).join(' and ') + ' (' + own.map(h10ht).join('; ') + '); ' : 'Acts for ' + H10_PN[J.RULER[q.sign]] + ', lord of its sign; ') + 'sits in the ' + h10n(q.house) + ' (' + h10ht(q.house) + ') in ' + h10sg(q.sign) + (q.dignity ? ', ' + q.dignity.toLowerCase() : '') + (r ? ', Shadbala ' + r.toFixed(2) : '') + '. Its period brings these houses forward.')); });
  if (ch[1]) { var rel = J.houseFrom(k.P[ch[0].lord].sign, k.P[ch[1].lord].sign); ins.push(h10li([6, 8, 12].indexOf(rel) >= 0 ? 'r' : [1, 5, 9, 4, 7, 10, 11].indexOf(rel) >= 0 ? 'g' : 'y', 'Antardasha lord is ' + h10n(rel) + ' from the Mahadasha lord', [6, 8, 12].indexOf(rel) >= 0 ? 'The 6th, 8th or 12th from each other: the two lords pull in different directions.' : 'A supportive relation between the two lords.')); }
  var md = ch[0], ads = J.subPeriods(md);
  var list = '<div class="h10ads">' + ads.map(function (a) { var cur = now >= a.start && now < a.end, past = a.end <= now; return '<div class="' + (cur ? 'cur' : past ? 'past' : '') + '"><b class="pc-' + a.lord + '">' + H10_PN[a.lord] + '</b><span>' + N.dmy(a.start) + ' – ' + N.dmy(a.end) + '</span></div>'; }).join('') + '</div>';
  var t0 = c.birth.getTime(), t1 = t0 + 120 * 365.25 * 864e5, life = c.maha.filter(function (m) { return m.end > c.birth && m.start < t1; });
  var bar = '<div class="h10life">' + life.map(function (m) { var a = Math.max(m.start.getTime(), t0), z = Math.min(m.end.getTime(), t1); return '<div style="flex:' + ((z - a) / 864e5).toFixed(0) + '" class="' + (now >= m.start && now < m.end ? 'cur' : '') + '"><b>' + m.lord + '</b></div>'; }).join('') + '</div><div class="h10lifeax"><span>Birth</span><span>' + new Date(t1).getFullYear() + '</span></div>';
  return h10sec('dasha', 'Vimshottari', 'Dasha', 'The planetary periods: which planet is giving results now, down to Sookshma, and the order of the coming periods.', h + '<ul class="h10ins">' + ins.join('') + '</ul><h3 class="h10sub">Antardashas of ' + H10_PN[md.lord] + ' Mahadasha</h3>' + list + '<h3 class="h10sub">Mahadashas across life</h3>' + bar, 'running dasha of ' + p.name);
}

/* ---------------- Ashtakavarga ---------------- */
function h10AV(p, c, now) {
  var k = c.k, sav = c.av.sav, bav = c.av.bav, A = k.ascSign, hs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], v = function (h) { return sav[(A + h - 1) % 12]; }, ins = [];
  var mx = Math.max.apply(null, sav), tot = sav.reduce(function (a, b) { return a + b; }, 0);
  var bars = '<div class="h10sav">' + hs.map(function (h) { var x = v(h); return '<div><i style="height:' + (x / mx * 100).toFixed(0) + '%" class="' + (x >= 30 ? 'g' : x >= 25 ? 'y' : 'r') + '"></i><b>' + x + '</b><span>' + h + '</span></div>'; }).join('') + '</div><p class="h10cap">Sarvashtakavarga by house. Total ' + tot + ' (always 337); 28 per house is average.</p>';
  var srt = hs.slice().sort(function (a, b) { return v(b) - v(a); });
  ins.push(h10li('g', 'Strongest houses', srt.slice(0, 3).map(function (h) { return h10n(h) + ' (' + h10ht(h) + ') ' + v(h); }).join(', ') + ': these areas come easily.'));
  ins.push(h10li('r', 'Weakest houses', srt.slice(-3).reverse().map(function (h) { return h10n(h) + ' (' + h10ht(h) + ') ' + v(h); }).join(', ') + ': these need effort.'));
  ins.push(h10li(v(11) > v(10) && v(10) > v(9) ? 'g' : 'y', '9th → 10th → 11th: ' + v(9) + ' → ' + v(10) + ' → ' + v(11), v(11) > v(10) && v(10) > v(9) ? 'Rising points: effort turns into status and income.' : 'Not rising steadily: income does not follow effort automatically.'));
  ins.push(h10li(v(12) < v(11) ? 'g' : 'r', '11th vs 12th: ' + v(11) + ' vs ' + v(12), v(12) < v(11) ? 'Gains exceed expenses: savings are possible.' : 'Expenses outweigh gains: watch spending.'));
  ['Sa', 'Ju'].forEach(function (x) { var s = J.signOf(C.sidereal(x, now)), b = bav[x][s]; ins.push(h10li(b >= 4 ? 'g' : 'r', H10_PN[x] + ' now in ' + h10sg(s) + ' (' + h10n(J.houseFrom(A, s)) + ' house)', b + ' of 8 points in its own table, ' + sav[s] + ' in the total. ' + (b >= 4 ? 'A good passage for this house.' : 'A weak passage: the house is tested while ' + H10_PN[x] + ' is here.'))); });
  var grid = '<div class="tw"><table class="h10bav"><tr><th></th>' + hs.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + J.P7.map(function (x) { return '<tr><th class="pc-' + x + '">' + x + '</th>' + hs.map(function (h) { var n = bav[x][(A + h - 1) % 12]; return '<td class="b' + n + '">' + n + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  return h10sec('av', 'Ashtakavarga', 'Ashtakavarga', 'Points each planet gives to every house. More points: that house gives results more easily, and transits through it go better.', bars + '<ul class="h10ins">' + ins.join('') + '</ul><details class="h10more"><summary>Planet-wise points (BAV) by house</summary>' + grid + '<p class="h10cap">Each planet gives 0 to 8 points per house; 4 or more is good for that planet\'s transit.</p></details>', 'Ashtakavarga of ' + p.name);
}

/* ---------------- page ---------------- */
function HomeScreen() {
  var p = curP(); if (!p) return noPerson();
  var c = calcP(p), k = c.k, sb = sbOf(c), now = new Date(), ch = h10chain(c, now), ss = N.sadeSati(c, now), body;
  try {
    body = h10Lagna(p, c, sb) + h10D9(p, c) + h10Moon(p, c, sb, now) + h10Chalit(p, c) + h10Dasha(p, c, sb, now) + h10AV(p, c, now);
  } catch (e) { body = '<div class="empty">Could not compute: ' + esc(e.message) + '</div>'; if (window.console) console.error(e); }
  var glance = [['Lagna', h10sg(k.ascSign) + ' ' + k.ascDeg], ['Moon', h10sg(k.P.Mo.sign) + ' · ' + k.P.Mo.nak.name], ['Sun', h10sg(k.P.Su.sign)], ['Dasha', ch.slice(0, 2).map(function (d) { return H10_PN[d.lord]; }).join(' › ')], ['Saturn', ss.label]];
  return '<div class="h10"><header class="h10top"><div class="h10row"><div><h1>' + esc(p.name) + '</h1><p>' + esc(birthLine(p)) + '</p></div><button class="h10pick" data-act="pickPerson">Change</button></div>' +
    '<dl class="h10gl">' + glance.map(function (g) { return '<div><dt>' + g[0] + '</dt><dd>' + esc(g[1]) + '</dd></div>'; }).join('') + '</dl></header>' +
    '<nav class="h10idx" id="h10idx">' + H10_SECS.map(function (s) { return '<button data-act="h10jump" data-v="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</nav>' +
    '<main class="h10main">' + body + '<p class="h10foot">Calculated with Lahiri ayanamsa (KP ayanamsa for cusps and Chalit). Every line above is a fact of the chart with its reason; timing predictions are not shown here.</p></main><div style="height:84px"></div></div>';
}
ACT.h10jump = function (el) { var t = document.getElementById('h10-' + el.dataset.v); if (!t) return; var y = t.getBoundingClientRect().top + window.scrollY - 56; window.scrollTo({ top: y, behavior: 'smooth' }); };
ACT.h10ask = function (el) { var p = curP(); U.ltPend = 'Explain the ' + el.dataset.q + ' in detail: what it shows, using the chart facts.'; go('ai'); };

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
    '.h10foot{font-size:12px;color:var(--mut);line-height:1.5;margin:14px 4px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();

/* routing: Home is the first page */
NAVS = [['h', 'Home'], ['q', 'Customer'], ['astro', 'All charts'], ['ai', 'Ask AI'], ['people', 'People']];
IC.h = IC.kundli;
(function () {
  var r0 = render;
  render = function () {
    var pr = parts(), scr = pr[0];
    if (!pr.length || scr === 'c') { location.hash = me() || (DB.people || []).length ? '#/h' : '#/people'; return; }
    if (scr !== 'h') return r0();
    applySettings(); var html; try { html = HomeScreen(); } catch (e) { html = '<div class="empty"><h2>Something went wrong</h2>' + esc(e.message) + '</div>'; if (window.console) console.error(e); }
    $('#app').innerHTML = html; $('#nav').innerHTML = NAVS.map(function (x) { return '<button data-go="' + x[0] + '" class="' + (x[0] === scr ? 'on' : '') + '">' + icon(x[0]) + x[1] + '</button>'; }).join('');
    document.body.setAttribute('data-scr', 'h'); var fb = document.getElementById('askfab'); if (fb) fb.remove();
    window.scrollTo(0, U.keepY || 0);
  };
  var tb = window.trikaalBack; window.trikaalBack = function () { var p = parts(); if (p[0] === 'h' && !$('#scrim')) return 'false'; return tb(); };
})();
/* the app opens on Home (earlier screens redirect an empty route to their own page while loading) */
if (!window.__h10start) { window.__h10start = 1; if (/^#\/(astro|c)?$/.test(location.hash || '') || !location.hash) { try { history.replaceState(null, '', '#/h'); } catch (e) { location.hash = '#/h'; } } }
render();
