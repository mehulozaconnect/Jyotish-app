/* Trikaal 9: one client view. Sections: Overview (where the chart stands), Planets, Medical, Ask, KP (four-step), Remedies.
   Every verdict shows its working. Engines: KP4 (src/kp4.js), CONSULT (Vedic + KP answers), MA (medical), R9 (remedies). */
var R9 = makeRemedy9(J, KB, N), V9_PN = CONSULT.PN, V9_SG = J.SIGNS;
var V9_SECS = [['ov', 'Overview'], ['pl', 'Planets'], ['med', 'Medical'], ['ask', 'Ask'], ['kp', 'KP'], ['rem', 'Remedies'], ['learn', 'Learn']];
var V9_HT = ['', 'self, body, confidence', 'family, money, speech', 'courage, effort, siblings', 'home, mother, vehicles, peace', 'children, study, creativity', 'work routine, health, rivals, loans', 'marriage, partners, deals', 'sudden events, chronic matters, research', 'luck, father, teachers, long travel', 'career, status, authority', 'income, gains, friends', 'expenses, sleep, foreign, moksha'];
function v9nth(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
function v9mon(d) { return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getFullYear(); }
function v9card(lbl, body, cls) { return '<section class="v9c' + (cls ? ' ' + cls : '') + '">' + (lbl ? '<h3>' + lbl + '</h3>' : '') + body + '</section>'; }
function v9chain(c, now) { var md = J.find(c.maha, now), ad = md && J.find(J.subPeriods(md), now), pd = ad && J.find(J.subPeriods(ad), now), sk = pd && J.find(J.subPeriods(pd), now); return [md, ad, pd, sk].filter(Boolean); }
function v9fn(c, x) { if (x === 'Ra' || x === 'Ke') return ['node', 'n']; var f = c.func[x].kind, L1 = J.RULER[c.k.ascSign]; if (x === L1) return ['lagna lord', 'g']; return [f, f === 'benefic' || f === 'yogakaraka' ? 'g' : f === 'malefic' ? 'r' : f === 'mixed' ? 'y' : 'n']; }
function v9tr(now) { return C.BODIES.map(function (x) { var lon = ((C.sidereal(x, now) % 360) + 360) % 360; return { code: x, lon: lon, sign: Math.floor(lon / 30), retro: x !== 'Ra' && x !== 'Ke' && C.speed(x, now) < 0 }; }); }

/* ---------- header ---------- */
function v9head(p, c, sec) {
  var k = c.k;
  return '<header class="v9top"><div class="v9row"><div><h1>' + esc(p.name) + '</h1><small>' + esc(birthLine(p)) + '</small><small>' + V9_SG[k.ascSign] + ' lagna ' + k.ascDeg + ' · ' + V9_SG[k.P.Mo.sign] + ' Moon · ' + esc(k.P.Mo.nak.name) + '</small></div><button class="v9pick" data-act="pickPerson">Change</button></div>' +
    '<nav class="v9sec" id="v9sec">' + V9_SECS.map(function (s) { return '<button data-go="c/' + s[0] + '" class="' + (s[0] === sec ? 'on' : '') + '">' + s[1] + '</button>'; }).join('') + '</nav></header>';
}
function ClientScreen(sec, sub) {
  var p = curP(); if (!p) return noPerson();
  sec = V9_SECS.some(function (s) { return s[0] === sec; }) ? sec : 'ov';
  var c = calcP(p), now = new Date(), body;
  body = { ov: v9Overview, pl: v9Planets, med: v9Medical, ask: v9Ask, kp: v9KP, rem: v9Rem, learn: v9Learn }[sec](p, c, now, sub);
  return '<div class="v9">' + v9head(p, c, sec) + '<div class="v9pad">' + body + '</div><div style="height:84px"></div></div>';
}

/* ---------- Overview ---------- */
function v9Overview(p, c, now) {
  var k = c.k, sb = sbOf(c), ch = U.v9ch || 'lagna', h = '';
  h += '<div class="v9ask"><input class="inp" id="asQ" data-ctx="full chart of ' + esc(p.name) + '" placeholder="Ask about this person: any question" autocomplete="off"><button data-act="asAsk">Ask AI</button></div>';
  h += '<div class="v9seg">' + [['lagna', 'Lagna'], ['navamsha', 'Navamsha'], ['chalit', 'Chalit'], ['moon', 'Moon'], ['transit', 'Transit']].map(function (t) { return '<button data-act="v9ch" data-v="' + t[0] + '" class="' + (t[0] === ch ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>';
  var m = asModel(c, ch, ch === 'transit' ? 'lagna' : undefined);
  h += v9card('', '<div class="v9chart">' + Charts.north(m.rows, m.signs, {}) + '</div><div class="v9cap">' + esc(m.title) + ' · <span>* retro</span> <span>^ combust</span> <span>↑ exalted</span> <span>↓ debilitated</span> <button class="v9lnk" data-go="astro/varga">All 16 divisional charts ›</button></div>');
  h += v9Stand(p, c, now, sb);
  h += v9Doshas(c, now);
  /* functional nature */
  h += v9card('Functional nature for ' + V9_SG[k.ascSign] + ' lagna', '<div class="v9chips">' + J.P7.concat(['Ra', 'Ke']).map(function (x) { var f = v9fn(c, x); return '<span class="' + f[1] + '"><b>' + V9_PN[x] + '</b> ' + f[0] + (x !== 'Ra' && x !== 'Ke' ? ' · ' + c.func[x].houses.join(', ') : '') + '</span>'; }).join('') + '</div><p class="v9note">Benefics give good results in their periods; malefics bring the matters of the 6th, 8th or 12th. Badhaka (obstruction) lord: ' + V9_PN[c.func.badhaka.lord] + ' (' + v9nth(c.func.badhaka.house) + ').</p>');
  /* Shadbala */
  var rows = J.P7.map(function (x) { return [x, sb.P[x].ratio]; }).sort(function (a, b) { return b[1] - a[1]; });
  h += v9card('Shadbala: strength against what each planet needs', '<div class="v9bars">' + rows.map(function (r) { var w = Math.min(100, r[1] / 2 * 100); return '<div><b>' + V9_PN[r[0]] + '</b><i><u class="' + (r[1] >= 0.995 ? 'g' : 'r') + '" style="width:' + w.toFixed(0) + '%"></u><em></em></i><span>' + r[1].toFixed(2) + '</span></div>'; }).join('') + '</div><p class="v9note">The line marks 1.00, the required strength. Above it a planet can deliver its results; below it, results come with effort. <button class="v9lnk" data-go="astro/shadbala">Full table ›</button></p>');
  /* Ashtakavarga */
  var sav = c.av.sav;
  h += v9card('Ashtakavarga: points in each house (28 is average)', '<div class="v9sav">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (hh) { var v = sav[(k.ascSign + hh - 1) % 12]; return '<div><b class="' + (v >= 30 ? 'g' : v >= 25 ? 'y' : 'r') + '">' + v + '</b>' + hh + '</div>'; }).join('') + '</div><p class="v9note">Strong houses (30+) give results easily; weak ones (under 25) need effort. Transits through strong houses go better. <button class="v9lnk" data-go="astro/av">Planet-wise points ›</button></p>');
  /* Dasha */
  var dc = v9chain(c, now), LV = ['Mahadasha', 'Antardasha', 'Pratyantar', 'Sookshma'];
  h += v9card('Dasha running now', '<div class="v9dash">' + dc.map(function (d, i) { var f = v9fn(c, d.lord), q = k.P[d.lord]; return '<div><span>' + LV[i] + '</span><b class="' + f[1] + '">' + V9_PN[d.lord] + '</b><em>' + N.dmy(d.start) + ' – ' + N.dmy(d.end) + '</em><small>' + f[0] + '; in the ' + v9nth(q.house) + (d.lord !== 'Ra' && d.lord !== 'Ke' ? ', rules ' + c.func[d.lord].houses.join(' & ') : ', acts for ' + V9_PN[J.RULER[q.sign]]) + '</small></div>'; }).join('') + '</div>' + '<p class="v9note">' + v9DashaRead(c, dc) + ' <button class="v9lnk" data-go="astro/dasha">Full dasha table ›</button></p>');
  /* Transit */
  var tr = v9tr(now);
  h += v9card('Transit today: house from lagna (from Moon)', '<div class="v9tr">' + tr.map(function (t) { var hl = J.houseFrom(k.ascSign, t.sign), hm = J.houseFrom(k.P.Mo.sign, t.sign), good = (AS_GOOD_MOON[t.code] || []).indexOf(hm) >= 0; return '<div class="' + (good ? 'g' : 'r') + '"><b>' + V9_PN[t.code] + (t.retro ? ' (R)' : '') + '</b>' + v9nth(hl) + ' (' + v9nth(hm) + ')<small>' + V9_SG[t.sign] + '</small></div>'; }).join('') + '</div><p class="v9note">Green: a good house from the Moon by classical gochar; red: a testing one. Slow planets (Saturn, Jupiter, Rahu, Ketu) matter most. <button class="v9lnk" data-go="c/pl">Each planet in its house ›</button></p>');
  return h;
}
ACT.v9ch = function (el) { U.v9ch = el.dataset.v; rerender(true); };
function v9DashaRead(c, dc) {
  var ok = function (x) { var f = v9fn(c, x)[1]; return f === 'g' ? 1 : f === 'r' ? -1 : 0; }, s = dc.slice(0, 2).reduce(function (a, d) { return a + ok(d.lord); }, 0);
  var md = dc[0], ad = dc[1], hs = function (x) { var q = c.k.P[x], o = x === 'Ra' || x === 'Ke' ? [] : c.func[x].houses; return o.concat([q.house]).filter(function (v, i, a) { return a.indexOf(v) === i; }); };
  return V9_PN[md.lord] + ' Mahadasha with ' + V9_PN[ad.lord] + ' Antardasha brings the themes of houses ' + hs(md.lord).concat(hs(ad.lord)).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return a - b; }).join(', ') + ' (' + hs(ad.lord).map(function (x) { return V9_HT[x].split(',')[0]; }).join(', ') + '). ' + (s >= 2 ? 'Both lords are favourable for this lagna: a supportive period.' : s <= -1 ? 'The lords lean malefic for this lagna: a testing period that rewards patience.' : 'A mixed period: gains in some areas, effort in others.');
}
function v9Stand(p, c, now, sb) {
  var k = c.k, L1 = J.RULER[k.ascSign], s1 = R9.state(c, L1, sb), q = k.P[L1], mo = k.P.Mo, sm = R9.state(c, 'Mo', sb), ss = N.sadeSati(c, now), dc = v9chain(c, now);
  var rank = J.P7.slice().sort(function (a, b) { return sb.P[b].ratio - sb.P[a].ratio; }), lines = [];
  lines.push([s1.weak <= 0 ? 'g' : s1.weak < 1.5 ? 'y' : 'r', 'Lagna lord ' + V9_PN[L1] + ' in the ' + v9nth(q.house) + ' in ' + V9_SG[q.sign] + (q.dignity ? ' (' + q.dignity.toLowerCase() + ')' : '') + ': ' + (s1.weak <= 0 ? 'strong base for health and direction.' : s1.weak < 1.5 ? 'a steady base.' : 'needs support (' + s1.why.join(', ') + ').')]);
  lines.push([sm.weak <= 0 ? 'g' : sm.weak < 1.5 ? 'y' : 'r', 'Moon in ' + V9_SG[mo.sign] + ', ' + v9nth(mo.house) + ' house, ' + mo.nak.name + ': ' + (sm.weak <= 0 ? 'a stable mind.' : sm.weak < 1.5 ? 'a mind that is mostly steady.' : 'the mind needs care (' + sm.why.join(', ') + ').')]);
  lines.push([ss.q === 'bad' ? 'r' : 'g', ss.label + (ss.until ? ' till ' + N.dmy(ss.until) : '') + '.']);
  lines.push(['n', 'Strongest planet ' + V9_PN[rank[0]] + ', weakest ' + V9_PN[rank[6]] + ' (by Shadbala).']);
  var yg = (c.yogas || []).filter(function (y) { return ['raja', 'dhana', 'good'].indexOf(y.kind) >= 0; });
  if (yg.length) lines.push(['g', 'Yogas: ' + yg.map(function (y) { return y.name; }).join(', ') + '.']);
  return v9card('Where this chart stands', '<ul class="v9list">' + lines.map(function (l) { return '<li class="' + l[0] + '">' + esc(l[1]) + '</li>'; }).join('') + '</ul>');
}
function v9Doshas(c, now) {
  var k = c.k, P = k.P, ys = c.yogas || [], out = [];
  var mg = ys.filter(function (y) { return /Mangal/.test(y.name); })[0];
  out.push(mg ? [mg.kind === 'dosha' ? 'r' : 'y', mg.kind === 'dosha' ? 'Manglik' : 'Manglik: reduced', mg.why] : ['g', 'Not manglik', 'Mars is not in the 1st, 2nd, 4th, 7th, 8th or 12th from lagna, Moon or Venus.']);
  var ks = ys.filter(function (y) { return /Kaal Sarp/.test(y.name); })[0];
  out.push(ks ? [ks.kind === 'dosha' ? 'r' : /cancel/i.test(ks.name) ? 'g' : 'y', ks.kind === 'dosha' ? 'Kaal Sarp dosha' : ks.name, ks.why] : ['g', 'No Kaal Sarp', 'Planets lie on both sides of the Rahu–Ketu axis.']);
  var ss = N.sadeSati(c, now); out.push([ss.q === 'bad' ? 'r' : 'g', ss.label, ss.q === 'bad' ? 'Saturn is ' + v9nth(ss.house) + ' from the Moon' + (ss.until ? ' till ' + N.dmy(ss.until) : '') + '.' : 'Saturn is ' + v9nth(ss.house) + ' from the Moon.']);
  var same = function (a, b) { return P[a].sign === P[b].sign; };
  if (same('Su', 'Ra') || same('Su', 'Ke') || same('Mo', 'Ra') || same('Mo', 'Ke')) out.push(['y', 'Grahan yoga', ['Su', 'Mo'].filter(function (x) { return same(x, 'Ra') || same(x, 'Ke'); }).map(function (x) { return V9_PN[x] + ' with ' + (same(x, 'Ra') ? 'Rahu' : 'Ketu'); }).join('; ') + ' in the same sign.']);
  if (same('Ju', 'Ra')) out.push(['y', 'Guru Chandal yoga', 'Jupiter with Rahu in ' + V9_SG[P.Ju.sign] + '.']);
  if (same('Ma', 'Ra')) out.push(['y', 'Angarak yoga', 'Mars with Rahu in ' + V9_SG[P.Ma.sign] + ': temper and accidents need care.']);
  ys.filter(function (y) { return y.kind === 'dosha' && !/Mangal|Kaal Sarp/.test(y.name); }).forEach(function (y) { out.push(['r', y.name, y.why]); });
  ys.filter(function (y) { return y.kind === 'mild' && /Kemadruma|Shakata/.test(y.name); }).forEach(function (y) { out.push(['y', y.name, y.why]); });
  return v9card('Doshas and yogas to note', '<div class="v9dos">' + out.map(function (d) { return '<div class="' + d[0] + '"><b>' + esc(d[1]) + '</b>' + esc(d[2] || '') + '</div>'; }).join('') + '</div><p class="v9note">A dosha is an area that needs attention, not a curse; its cancellations are stated. Remedies are in the Remedies section.</p>');
}

/* ---------- Planets ---------- */
function v9Planets(p, c, now) {
  var k = c.k, sb = sbOf(c), h = '<p class="v9intro">Each planet: where it sits, what it rules, whom it aspects and what that means in this chart.</p>';
  var L = J.RULER[k.ascSign];
  h += v9card('Lagna: ' + V9_SG[k.ascSign] + ' ' + k.ascDeg, '<p>' + esc((KB.SIGN_TRAIT && KB.SIGN_TRAIT[k.ascSign]) || '') + '</p><div class="v9facts"><span>Lord ' + V9_PN[L] + ' in the ' + v9nth(k.P[L].house) + '</span><span>Nakshatra ' + esc(k.ascNak ? k.ascNak.name : '') + '</span><span>Aspected by ' + (['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra', 'Ke'].filter(function (x) { return J.aspectedHouses(x, k.P[x].house).indexOf(1) >= 0; }).map(function (x) { return V9_PN[x]; }).join(', ') || 'none') + '</span></div>');
  k.planets.forEach(function (q) {
    var x = q.code, f = v9fn(c, x), asp = J.aspectedHouses(x, q.house), with_ = k.planets.filter(function (o) { return o.code !== x && o.house === q.house; }).map(function (o) { return V9_PN[o.code]; }), nv = J.varga(q.lon, 9).sign;
    var rules = x === 'Ra' || x === 'Ke' ? [] : c.func[x].houses, st = R9.state(c, x, sb);
    var dg = x === 'Ra' || x === 'Ke' ? '' : (q.dignity || '');
    var mean = (KB.IN_HOUSE[x] && KB.IN_HOUSE[x][q.house]) || '';
    var t = '<p class="v9mean">' + esc(mean.charAt(0).toUpperCase() + mean.slice(1)) + '.</p>';
    if (rules.length) t += '<p>As lord of the ' + rules.map(v9nth).join(' and ') + ' (' + rules.map(function (r) { return V9_HT[r].split(',')[0]; }).join('; ') + '), it carries those matters into the ' + v9nth(q.house) + ' (' + V9_HT[q.house] + ').</p>';
    else t += '<p>' + V9_PN[x] + ' acts for ' + V9_PN[J.RULER[q.sign]] + ', lord of its sign, and for the planets it joins.</p>';
    t += '<p>Aspects ' + asp.map(function (a) { return 'the ' + v9nth(a) + ' (' + V9_HT[a].split(',')[0] + ')'; }).join(', ') + (with_.length ? '; sits with ' + with_.join(', ') : '') + '.' + (st.why.length ? ' Note: ' + st.why.join(', ') + '.' : '') + '</p>';
    var sbr = sb.P[x] ? sb.P[x].ratio : null;
    h += v9card('<span class="pc-' + x + '">' + V9_PN[x] + '</span> in the ' + v9nth(q.house) + (dg ? ' <i class="v9tag ' + (/Exalted|Own|Moolatrikona/.test(dg) ? 'g' : /Debil|Enemy/.test(dg) ? 'r' : 'n') + '">' + esc(dg) + '</i>' : ''),
      '<div class="v9facts"><span>' + V9_SG[q.sign] + ' ' + q.deg + '</span><span>' + esc(q.nak.name) + ' ' + q.nak.pada + '</span><span class="' + f[1] + '">' + f[0] + '</span>' + (rules.length ? '<span>Lord of ' + rules.join(', ') + '</span>' : '') + '<span>D9: ' + V9_SG[nv] + (nv === q.sign ? ' (vargottama)' : '') + '</span>' + (q.retro && x !== 'Ra' && x !== 'Ke' ? '<span>Retrograde</span>' : '') + (q.combust ? '<span class="r">Combust</span>' : '') + (sbr ? '<span>Shadbala ' + sbr.toFixed(2) + '</span>' : '') + '</div>' + t, 'v9pl');
  });
  return h;
}

/* ---------- Medical ---------- */
function v9Medical(p, c, now) {
  var k = c.k, age = ltAge(p), kid = age != null && age < 14, R = maOf(p), h = '';
  h += '<p class="v9intro">Medical astrology only: what the chart shows about the body and when care is needed. A doctor diagnoses and treats; this guides timing and prevention.</p>';
  h += v9card('Vitality: lagna, Sun and Moon', '<p><b>' + esc(R.lagna.word) + '.</b></p><ul class="v9list">' + R.lagna.tests.map(function (t) { return '<li class="' + (t.ok ? 'g' : 'r') + '">' + esc(t.t) + ' (' + esc(t.ok ? t.good : t.bad) + ')</li>'; }).join('') + '</ul>' + (R.lights && R.lights.text ? '<p class="v9note">' + esc(R.lights.text) + '</p>' : ''));
  /* the same engine as the customer health answer */
  try { var oi = v9OutlookOf(p, c, now).filter(function (x) { return x.id === 'ill'; })[0];
    if (oi) h += v9card('Illness houses now (KP + Vedic)', '<p><span class="v9tag ' + { high: 'r', medium: 'y', low: 'g' }[oi.now.level] + '">' + { high: 'Active now: care needed', medium: 'Partly active: keep routine', low: 'Calm now' }[oi.now.level] + '</span></p><p class="v9note">Running ' + oi.now.lords.map(function (l) { return V9_PN[l]; }).join(' › ') + '. ' + (oi.wins.length ? 'Care windows: ' + oi.wins.slice(0, 3).map(function (w) { return N.dmy(w.start) + ' – ' + N.dmy(w.end); }).join('; ') + '.' : 'No high-risk window in the next 3 years.') + ' Measured against this person\'s own lifetime: active means the top 20% of their periods for illness houses 6, 8 and 12.</p>');
  } catch (e) { }
  /* disease houses */
  var rows = [1, 6, 8, 12].map(function (hh) { var lord = J.RULER[(k.ascSign + hh - 1) % 12], occ = k.planets.filter(function (q) { return q.house === hh; }).map(function (q) { return V9_PN[q.code]; }), asp = k.planets.filter(function (q) { return J.aspectedHouses(q.code, q.house).indexOf(hh) >= 0; }).map(function (q) { return V9_PN[q.code]; }); return '<tr><td><b>' + v9nth(hh) + '</b><small>' + ['', 'body', '', '', '', '', 'illness', '', 'chronic, surgery', '', '', '', 'hospital, sleep'][hh] + '</small></td><td>' + V9_PN[lord] + ' in ' + v9nth(k.P[lord].house) + '</td><td>' + (occ.join(', ') || '–') + '</td><td>' + (asp.join(', ') || '–') + '</td></tr>'; }).join('');
  h += v9card('Health houses', '<div class="tw"><table class="v9tab"><tr><th>House</th><th>Lord</th><th>In it</th><th>Aspected by</th></tr>' + rows + '</table></div><p class="v9note">The 6th shows illness, the 8th long or sudden problems and surgery, the 12th hospital stays and sleep. Malefics there, or their lords in each other\'s houses, mark the areas to watch.</p>');
  /* periods now */
  var dc = v9chain(c, now).slice(0, 3), LV = ['Mahadasha', 'Antardasha', 'Pratyantar'];
  h += v9card('Health in the running period', '<ul class="v9list">' + (R.dasha || []).map(function (d, i) { var t = kid ? V9_PN[d.code] + ' ' + LV[d.lvl] + ' (' + N.dmy(d.start) + ' – ' + N.dmy(d.end) + '): ' + (d.bad ? 'a period for extra care with routine, food and sleep.' : 'a supportive period for health.') : d.text; return '<li class="' + (d.bad ? 'r' : 'g') + '">' + esc(t) + '</li>'; }).join('') + '</ul>' + ((R.transits || []).length ? '<p class="v9note">' + R.transits.slice(0, 2).map(function (t) { return esc(t.t); }).join(' ') + '</p>' : ''));
  if (kid) h += v9card('For a child', '<p>For children the app does not name adult illnesses. It shows only when routine care needs extra attention. Follow the paediatrician for anything specific.</p>');
  else {
    var ar = (R.areas || []).filter(function (a) { return a.level >= 2.5 && a.layers >= 3; }).slice(0, 3);
    h += v9card('Body areas the chart marks', ar.length ? ar.map(function (a) { return '<div class="v9area"><b>' + esc(a.n) + '</b><span class="v9tag y">' + esc(a.word) + '</span><ul>' + a.why.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + (a.prot.length ? '<li class="g">Protection: ' + esc(a.prot.join('; ')) + '</li>' : '') + '</ul></div>'; }).join('') + '<p class="v9note">Only areas where sign, house and planet all agree are shown. This is a tendency to prevent, not a diagnosis.</p>' : '<p>No body area is marked by all three layers (sign, house and planet) together. General care is enough.</p>');
    var al = []; try { al = alertsOf(p, 45); } catch (e) { }
    h += v9card('Care windows, next 45 days', al.length ? al.slice(0, 4).map(function (w) { return '<div class="v9area"><b>' + esc(alRange(w)) + '</b><span class="v9tag ' + (w.level === 'high' ? 'r' : 'y') + '">' + (w.level === 'high' ? 'High care' : 'Watch') + '</span><p>' + esc(alProbs(w)) + '</p></div>'; }).join('') : '<p>No high-care window in the next 45 days.</p>');
  }
  if ((R.upcoming || []).length) h += v9card('Next periods that need care', '<ul class="v9list">' + R.upcoming.slice(0, 2).map(function (u) { return '<li class="y">' + esc(kid ? V9_PN[u.md] + '–' + V9_PN[u.lord] + ' from ' + N.dmy(u.start) + ': keep routine check-ups and sleep regular.' : u.text) + '</li>'; }).join('') + '</ul>');
  h += '<button class="v9btn sec" data-go="med">Open the full medical case file ›</button>';
  return h;
}

/* ---------- Ask ---------- */
function v9Ask(p, c, now) {
  var age = ltAge(p) || 30, h = '<p class="v9intro">Pick the client\'s question. The app judges it with Vedic (house, lord, karaka, divisional chart, dasha, transit) and KP (cusp sub lord) together, shows every step, gives the timing and the remedies.</p>';
  h += v9card('Choose the question', '<div class="v9topics">' + CONSULT.topicsFor(age).map(function (t) { return '<button data-act="v9Q" data-v="' + t.id + '">' + esc(t.l) + '</button>'; }).join('') + '</div>');
  h += v9card('Or ask in your own words', '<div class="v9ask" style="margin:0"><input class="inp" id="asQ" data-ctx="full chart of ' + esc(p.name) + '" placeholder="e.g. Will the shop do well after Diwali?" autocomplete="off"><button data-act="asAsk">Ask AI</button></div><p class="v9note">The AI receives all the computed charts (D1 to D60, dasha to Sookshma, KP, transits) and answers with reasons.</p>');
  var rec = (DB.cases || []).filter(function (x) { return x.pid === p.id; }).slice(-6).reverse();
  if (rec.length) h += v9card('Earlier questions for ' + esc(p.name.split(' ')[0]), rec.map(function (x) { var T = CONSULT.topic(x.topic); return '<button class="v9rowb" data-go="q/' + x.id + '"><b>' + esc(T ? T.l : x.topic) + '</b><span>' + N.dmy(new Date(x.at)) + (x.n ? ' · Prashna ' + x.n : '') + '</span></button>'; }).join(''));
  return h;
}
ACT.v9Q = function (el) { var p = curP(); var cs = { id: 'q' + Date.now().toString(36), pid: p.id, topic: el.dataset.v, words: '', at: Date.now() }; cases().push(cs); while (DB.cases.length > 300) DB.cases.shift(); save(); go('q/' + cs.id); if (typeof ltProv === 'function' && ltProv()) setTimeout(function () { try { cqAI(cs.id); } catch (e) { } }, 80); };

/* ---------- KP four-step ---------- */
var V9_KPQ = [['job', 'Job or new job'], ['promotion', 'Promotion'], ['business', 'Business gain'], ['money', 'Money gain'], ['debt', 'Loan or clearing debt'], ['marriage', 'Marriage'], ['harmony', 'Harmony in marriage'], ['child', 'Child birth'], ['study', 'Studies or exam'], ['property', 'House or property'], ['vehicle', 'Vehicle'], ['foreign', 'Going abroad'], ['legal', 'Court case'], ['health', 'Recovery from illness'], ['surg', 'Will surgery happen'], ['surgok', 'Surgery going well'], ['peace', 'Peace of mind']];
function v9hs(hs, m) { return '<span class="v9hs">' + (hs.length ? hs.map(function (x) { return '<i class="' + (m.fav.indexOf(x) >= 0 ? 'g' : m.bad.indexOf(x) >= 0 ? 'r' : 'n') + '">' + x + '</i>'; }).join('') : '<i class="n">–</i>') + '</span>'; }
function v9KP(p, c, now) {
  var S = U.k9 || {}, key = S.key || 'job', h = '';
  h += '<p class="v9intro">KP answers a question in four steps from the cusp sub lord, then times it with Dasha, Bhukti, Antara and Sookshma lords that signify the right houses, confirmed by the ruling planets at the moment of asking.</p>';
  h += v9card('1. The question', '<select class="inp" id="k9q">' + V9_KPQ.map(function (q) { return '<option value="' + q[0] + '"' + (q[0] === key ? ' selected' : '') + '>' + q[1] + '</option>'; }).join('') + '</select>' +
    '<div class="v9num"><input class="inp" id="k9n" type="number" inputmode="numeric" min="1" max="249" placeholder="Number 1–249" value="' + (S.n || '') + '"><button class="v9btn" data-act="k9go">Cast Prashna</button></div><button class="v9lnk" data-act="k9natal">Or judge from the birth chart (no number)</button><p class="v9note">Prashna: the client holds the question in mind and says a number. The chart is cast for this moment at ' + esc((DB.settings.loc || {}).name || 'your location') + '.</p>');
  if (!S.at) return h;
  var L = DB.settings.loc || { lat: +p.lat, lon: +p.lon }, at = new Date(S.at), hor = !!S.n, kch, sig, maha, hr, years;
  if (hor) { hr = J.horary(S.n); kch = J.kundli(at, L.lat, L.lon, { ayan: 'kp', ascLon: hr.start + 1 / 3600 }); sig = J.kpSignificators(kch); maha = J.dashas(at, kch.P.Mo.lon); years = 2; }
  else { kch = c.kp; sig = c.sig; maha = J.dashas(c.birth, c.kp.P.Mo.lon); years = 6; }
  var rps = []; try { rps = J.rulingPlanets(at, L.lat, L.lon, locOff(), 'kp').set; } catch (e) { }
  var j = CONSULT.KP4.answer(sig, kch, maha, key, at, years, rps, hor ? 'horary' : 'natal'), m = j.m;
  h += v9card('2. The chart', hor ? '<div class="v9num"><b class="v9big">' + S.n + '</b><span>' + V9_SG[hr.sign] + ', star ' + V9_PN[hr.star] + ', sub ' + V9_PN[hr.sub] + '<br>Cast ' + N.dmy(at) + ' ' + N.hm(at) + '</span></div>' : '<p>Birth chart of ' + esc(p.name) + ' (KP ayanamsa, Placidus cusps).</p>');
  h += v9card('3. Four steps: the ' + v9nth(m.cusp) + ' cusp', '<p class="v9note" style="margin-top:0">Supporting houses ' + v9hs(m.fav, m) + ' Opposing ' + v9hs(m.bad, m) + '</p>' + j.steps.map(function (s) { return '<div class="v9step"><b>' + s.n + '</b><div><p><b>' + s.role + ': ' + V9_PN[s.lord] + '.</b> ' + esc(s.t) + '</p>' + v9hs(s.houses, m) + '</div></div>'; }).join(''));
  h += '<section class="v9verd ' + j.tone + '"><b>' + esc(j.verdict) + '</b><p>' + esc(j.why) + '</p></section>';
  if (j.ok) {
    var ws = j.timing.windows, best = ws.slice().sort(function (a, b) { return b.sc - a.sc; })[0], D = j.timing.deliverers;
    h += v9card('4. When', ws.length ? '<p class="v9note" style="margin-top:0">Planets that can deliver: ' + Object.keys(D).filter(function (x) { return D[x].ok; }).map(function (x) { return V9_PN[x]; }).join(', ') + '. A window opens when the Antardasha and Pratyantar lords are both among them.</p>' + ws.map(function (w) { return '<div class="v9win' + (w === best ? ' best' : '') + '"><div><b>' + N.dmy(w.start) + ' – ' + N.dmy(w.end) + '</b>' + (w === best ? '<span class="v9tag g">Most likely</span>' : '') + '</div><small>' + V9_PN[w.md] + ' › ' + V9_PN[w.ad] + ' › ' + V9_PN[w.pd] + (w.sk ? ' › Sookshma ' + V9_PN[w.sk.lord] + ' ' + N.dmy(w.sk.start) + ' – ' + N.dmy(w.sk.end) : '') + '</small><small>' + (w.rp.length ? 'Ruling planets agree: ' + w.rp.map(function (x) { return V9_PN[x]; }).join(', ') : 'Not confirmed by ruling planets') + (w.mdOk ? '' : '; Mahadasha lord does not support') + '</small></div>'; }).join('') : '<p>No Antardasha–Pratyantar pair in the next ' + years + ' years signifies these houses together. It needs a later period.</p>');
  } else h += v9card('4. When', '<p>When the promise fails, KP gives no date. ' + (hor ? 'Ask again after a month, or on a fresh matter.' : 'The birth chart does not support it; look at the Remedies section.') + '</p>');
  h += v9card('Ruling planets at the moment', '<p>' + (rps.length ? rps.map(function (x) { return V9_PN[x]; }).join(', ') : '–') + '</p><p class="v9note">They confirm: a window whose lords are ruling planets is the one that usually fires.</p>');
  h += '<details class="v9c v9det"><summary>Chart, cusps and significators</summary>' + (function () {
    var rows = [{ h: 1, code: 'La', deg: String(Math.floor(kch.asc % 30)), cls: 'pc-La' }].concat(kch.planets.map(function (q) { return { h: q.bhava, code: q.code, deg: String(Math.floor(q.lon % 30)), mark: asMarks(q.code, q.sign, q.lon % 30, -1, 0, q.retro, q.combust), cls: 'pc-' + q.code }; }));
    return '<div class="v9chart">' + Charts.north(rows, kch.cusps.map(function (x) { return x.sign; }), { hl: [m.cusp] }) + '</div><div class="tw"><table class="v9tab"><tr><th>Cusp</th><th>Sign</th><th>Deg</th><th>Star</th><th>Sub</th></tr>' + kch.cusps.map(function (x) { return '<tr' + (x.house === m.cusp ? ' class="hl"' : '') + '><td>' + x.house + '</td><td>' + J.SG3[x.sign] + '</td><td>' + x.deg + '</td><td>' + x.kp.star + '</td><td><b>' + x.kp.sub + '</b></td></tr>'; }).join('') + '</table></div>' +
      '<div class="tw"><table class="v9tab"><tr><th>Planet</th><th>Signifies</th></tr>' + Object.keys(V9_PN).map(function (x) { return '<tr><td>' + V9_PN[x] + '</td><td>' + v9hs(sig.sig[x] || [], m) + '</td></tr>'; }).join('') + '</table></div>';
  })() + '</details>';
  return h;
}
ACT.k9go = function () { var n = parseInt(($('#k9n') || {}).value, 10), q = ($('#k9q') || {}).value; if (!(n >= 1 && n <= 249)) { toast('Enter a number from 1 to 249'); return; } U.k9 = { key: q, n: n, at: Date.now() }; rerender(true); };
ACT.k9natal = function () { var q = ($('#k9q') || {}).value; U.k9 = { key: q, n: 0, at: Date.now() }; rerender(true); };

/* ---------- Remedies ---------- */
function v9Rem(p, c, now) {
  var age = ltAge(p), tid = U.r9t, tr = DB.remtrack || {}, today = dkey(now), h = '';
  h += '<p class="v9intro">Pick the problem the client wants solved. The app chooses the one planet that decides it right now and gives one remedy for it, with the reason.</p>';
  h += v9card('What is the problem?', '<div class="v9topics">' + CONSULT.topicsFor(age || 30).map(function (t) { return '<button data-act="r9t" data-v="' + t.id + '" class="' + (t.id === tid ? 'on' : '') + '">' + esc(t.l) + '</button>'; }).join('') + '</div>');
  if (!tid) return h;
  var T = CONSULT.topic(tid), r = R9.forProblem(c, T, now, sbOf(c), age, CONSULT.KP4), key = p.id + '|' + tid + '|' + r.code, t = tr[key];
  var day = t ? Math.floor((new Date(today) - new Date(t.from)) / 864e5) + 1 : 0, doneToday = t && (t.done || []).indexOf(today) >= 0;
  h += '<section class="v9c v9one"><div class="v9onet"><span>The remedy for ' + esc(T.l.toLowerCase()) + '</span><i class="v9tag ' + (r.mode === 'strengthen' ? 'g' : 'r') + '">' + r.label + ' <b class="pc-' + r.code + '">' + r.name + '</b></i></div>' +
    '<p class="v9main">' + esc(r.main) + '</p><p class="v9note" style="margin-top:0!important">' + esc(r.simple) + '</p>' +
    '<h4>Why ' + r.name + '</h4><ol class="v9why">' + r.why.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ol>' +
    (r.when ? '<p class="v9note">' + esc(r.when) + '</p>' : '') +
    '<div class="v9track">' + (t ? '<span>Day ' + Math.min(day, 40) + ' of 40 · done ' + (t.done || []).length + ' days</span><button class="v9btn' + (doneToday ? ' sec' : '') + '" data-act="r9done" data-k="' + esc(key) + '">' + (doneToday ? 'Done today ✓' : 'Mark today done') + '</button>' : '<button class="v9btn" data-act="r9start" data-k="' + esc(key) + '">Start 40-day tracker</button>') + '</div>' +
    '<details class="v9more"><summary>If the client wants to do more</summary><dl class="v9rr"><dt>Worship</dt><dd>' + esc(r.more.worship) + '</dd><dt>Daan</dt><dd>' + esc(r.more.daan) + '</dd><dt>Conduct</dt><dd>' + esc(r.more.conduct) + '</dd></dl></details>' +
    '<p class="v9src">' + esc(r.src) + '</p></section>';
  h += '<section class="v9c v9honest"><p>No remedy can be guaranteed. This one is chosen for a reason you can check above. Record whether the client did it and what changed, so you build your own record.</p></section>';
  return h;
}
ACT.r9t = function (el) { U.r9t = el.dataset.v; rerender(true); };
/* the customer answer also gives one remedy, chosen the same way */
(function () {
  var a0 = CONSULT.answer; CONSULT.answer = function () {
    var out = a0.apply(this, arguments);
    try { var c = arguments[0], p = arguments[1], r = R9.forProblem(c, out.T, arguments[3] || new Date(), sbOf(c), ltAge(p), CONSULT.KP4), rm = CONSULT.REM[r.code];
      out.rem.planets = [{ planet: r.code, mode: r.mode === 'pacify' ? 'pacify' : 'strengthen', why: ['KP: ' + r.why.join(' ')], day: r.day, mantra: r.mt, give: r.give, act: 'Every morning for 40 days, starting this ' + r.day + '. ' + r.more.conduct.replace(/\.$/, ''), one: r }]; } catch (e) { if (window.console) console.error(e); }
    return out;
  };
})();
ACT.r9start = function (el) { DB.remtrack = DB.remtrack || {}; DB.remtrack[el.dataset.k] = { from: dkey(new Date()), done: [] }; save(); toast('Tracker started'); rerender(true); };
ACT.r9done = function (el) { var t = (DB.remtrack || {})[el.dataset.k]; if (!t) return; var d = dkey(new Date()), i = (t.done = t.done || []).indexOf(d); if (i >= 0) t.done.splice(i, 1); else t.done.push(d); save(); rerender(true); };

/* ---------- styles ---------- */
(function () {
  var css = '.v9{--ink:#0E2F33;--ink2:#174A50;--tur:#D99A1E;--sin:#C23B22;--leaf:#2F7D4F;--paper:#F4F6F5;--line:#DDE4E2;--mut:#5E6E6C;--gbg:#E4F1E8;--gfg:#1F5C38;--rbg:#FBE9E5;--rfg:#8E2A18;--ybg:#FBF1DC;--yfg:#7A5208;background:var(--paper);color:var(--ink);font-family:Mukta,var(--sans),sans-serif;min-height:100vh}' +
    '.v9top{background:var(--ink);color:#fff;padding:16px 14px 10px;position:sticky;top:0;z-index:5}.v9row{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.v9top h1{font:600 22px Eczar,Georgia,serif;margin:0 0 2px}.v9top small{display:block;opacity:.78;font-size:12.5px;line-height:1.35}' +
    '.v9pick{background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:12px;padding:7px 12px;font:600 13px Mukta,sans-serif;flex:none}' +
    '.v9sec{display:flex;gap:6px;overflow-x:auto;margin-top:12px;scrollbar-width:none}.v9sec::-webkit-scrollbar{display:none}.v9sec button{flex:none;border:0;font:600 13.5px Mukta,sans-serif;padding:7px 13px;border-radius:16px;background:rgba(255,255,255,.1);color:rgba(255,255,255,.85)}.v9sec button.on{background:var(--tur);color:var(--ink)}' +
    '.v9pad{padding:12px}.v9intro{font-size:14px;line-height:1.5;color:var(--mut);margin:2px 2px 12px}' +
    '.v9c{background:#fff;border:1px solid var(--line);border-radius:16px;padding:13px;margin-bottom:10px}.v9c h3{margin:0 0 9px;font:600 16.5px Eczar,Georgia,serif;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.v9c p{margin:0 0 7px;font-size:14.5px;line-height:1.5}' +
    '.v9note{font-size:13px!important;color:var(--mut);margin:8px 0 0!important;line-height:1.45}.v9lnk{background:none;border:0;color:var(--ink2);font:600 13px Mukta,sans-serif;padding:0;text-decoration:underline;text-underline-offset:3px}' +
    '.v9ask{display:flex;gap:8px;background:#fff;border:1.5px solid var(--ink2);border-radius:16px;padding:6px 6px 6px 12px;margin-bottom:10px;align-items:center}.v9ask .inp{border:0;flex:1;font-size:14.5px;background:none;padding:6px 0;min-width:0}.v9ask button{background:var(--ink);color:#fff;border:0;border-radius:11px;padding:9px 13px;font:600 13.5px Mukta,sans-serif;flex:none}' +
    '.v9seg{display:flex;gap:5px;margin-bottom:8px}.v9seg button{flex:1;border:1px solid var(--line);background:#fff;border-radius:10px;padding:8px 0;font:600 13px Mukta,sans-serif;color:var(--ink)}.v9seg button.on{background:var(--ink2);color:#fff;border-color:var(--ink2)}' +
    '.v9chart svg{width:100%;height:auto;display:block}.v9cap{font-size:12px;color:var(--mut);margin-top:6px;display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center}' +
    '.v9list{list-style:none;margin:0;padding:0}.v9list li{font-size:14.5px;line-height:1.45;padding:7px 0 7px 18px;position:relative;border-top:1px solid var(--line)}.v9list li:first-child{border:0}.v9list li:before{content:"";position:absolute;left:2px;top:14px;width:8px;height:8px;border-radius:50%;background:#B8C4C2}.v9list li.g:before{background:var(--leaf)}.v9list li.r:before{background:var(--sin)}.v9list li.y:before{background:var(--tur)}' +
    '.v9dos{display:grid;grid-template-columns:1fr 1fr;gap:8px}.v9dos div{border-radius:12px;padding:9px 10px;font-size:12.5px;line-height:1.35}.v9dos b{display:block;font-size:14px;margin-bottom:2px}.v9dos .g{background:var(--gbg);color:var(--gfg)}.v9dos .r{background:var(--rbg);color:var(--rfg)}.v9dos .y{background:var(--ybg);color:var(--yfg)}' +
    '.v9chips{display:flex;flex-wrap:wrap;gap:6px}.v9chips span{font-size:12.5px;padding:4px 9px;border-radius:9px;background:#EEF1F0}.v9chips .g,.v9facts .g{background:var(--gbg);color:var(--gfg)}.v9chips .r,.v9facts .r{background:var(--rbg);color:var(--rfg)}.v9chips .y,.v9facts .y{background:var(--ybg);color:var(--yfg)}' +
    '.v9bars div{display:grid;grid-template-columns:66px 1fr 38px;gap:8px;align-items:center;font-size:13px;margin:6px 0}.v9bars i{height:10px;border-radius:5px;background:#E6ECEA;position:relative;display:block}.v9bars u{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:var(--leaf)}.v9bars u.r{background:var(--sin)}.v9bars em{position:absolute;left:50%;top:-3px;bottom:-3px;width:2px;background:var(--ink)}.v9bars span{text-align:right;font-variant-numeric:tabular-nums}' +
    '.v9sav{display:grid;grid-template-columns:repeat(12,1fr);gap:3px}.v9sav div{text-align:center;font-size:11px;color:var(--mut)}.v9sav b{display:block;border-radius:6px;padding:6px 0;font-size:13px;color:#fff;margin-bottom:2px}.v9sav .g{background:var(--leaf)}.v9sav .y{background:var(--tur)}.v9sav .r{background:var(--sin)}' +
    '.v9dash div{display:grid;grid-template-columns:82px 1fr;gap:0 10px;padding:7px 0;border-top:1px solid var(--line)}.v9dash div:first-child{border:0}.v9dash span{font-size:11.5px;font-weight:700;color:var(--mut);grid-row:span 3;padding-top:2px}.v9dash b{font-size:15.5px}.v9dash b.g{color:var(--gfg)}.v9dash b.r{color:var(--rfg)}.v9dash em{font-style:normal;font-size:13px}.v9dash small{font-size:12px;color:var(--mut)}' +
    '.v9tr{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.v9tr div{border-radius:10px;padding:7px 8px;font-size:12.5px;line-height:1.3}.v9tr b{display:block;font-size:13.5px}.v9tr small{color:var(--mut);display:block}.v9tr .g{background:var(--gbg)}.v9tr .r{background:var(--rbg)}' +
    '.v9facts{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 9px}.v9facts span{font-size:12px;background:#EEF1F0;border-radius:8px;padding:3px 8px}.v9mean{font-weight:500}' +
    '.v9tag{font-style:normal;font:600 11.5px Mukta,sans-serif;padding:2px 8px;border-radius:8px;background:#EEF1F0;color:var(--mut)}.v9tag.g{background:var(--gbg);color:var(--gfg)}.v9tag.r{background:var(--rbg);color:var(--rfg)}.v9tag.y{background:var(--ybg);color:var(--yfg)}' +
    '.v9tab{width:100%;border-collapse:collapse;font-size:13px}.v9tab th{text-align:left;font-size:11.5px;color:var(--mut);padding:4px 5px}.v9tab td{padding:6px 5px;border-top:1px solid var(--line);vertical-align:top}.v9tab td small{display:block;color:var(--mut);font-size:11px}.v9tab tr.hl td{background:var(--ybg)}' +
    '.v9area{padding:8px 0;border-top:1px solid var(--line)}.v9area:first-child{border:0;padding-top:0}.v9area>b{font-size:15px;margin-right:6px}.v9area ul{margin:6px 0 0;padding-left:18px;font-size:13.5px;line-height:1.45}.v9area p{margin:5px 0 0}' +
    '.v9btn{background:var(--ink);color:#fff;border:0;border-radius:12px;padding:10px 14px;font:600 14px Mukta,sans-serif}.v9btn.sec{background:#fff;color:var(--ink);border:1.5px solid var(--ink2)}.v9pad>.v9btn{width:100%;margin-top:4px}' +
    '.v9topics{display:flex;flex-wrap:wrap;gap:7px}.v9topics button{border:1px solid var(--line);background:var(--paper);border-radius:12px;padding:9px 12px;font:600 14px Mukta,sans-serif;color:var(--ink);text-align:left}' +
    '.v9rowb{display:flex;justify-content:space-between;width:100%;background:none;border:0;border-top:1px solid var(--line);padding:10px 2px;font:14px Mukta,sans-serif;color:var(--ink);text-align:left}.v9rowb:first-of-type{border:0}.v9rowb span{color:var(--mut);font-size:12.5px}' +
    '.v9num{display:flex;gap:8px;align-items:center;margin:10px 0 6px}.v9num .inp{flex:1;font-size:16px}.v9big{font:700 28px Eczar,Georgia,serif;border:2px solid var(--tur);border-radius:12px;padding:0 14px}.v9num span{font-size:13px;color:var(--mut);line-height:1.4}' +
    '.v9c select.inp{width:100%;font-size:15px}' +
    '.v9step{display:grid;grid-template-columns:30px 1fr;gap:10px;padding:10px 0;border-top:1px dashed var(--line)}.v9step>b{width:28px;height:28px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-size:14px}.v9step p{font-size:14px!important;margin:0 0 5px!important}' +
    '.v9hs{display:inline-flex;gap:4px;flex-wrap:wrap;vertical-align:middle}.v9hs i{font-style:normal;font-size:12px;font-weight:700;min-width:24px;height:24px;border-radius:7px;display:grid;place-items:center;background:#EEF1F0;color:var(--mut)}.v9hs i.g{background:var(--gbg);color:var(--gfg)}.v9hs i.r{background:var(--rbg);color:var(--rfg)}' +
    '.v9verd{border-radius:16px;padding:14px;margin-bottom:10px}.v9verd b{display:block;font:600 20px Eczar,Georgia,serif}.v9verd p{margin:5px 0 0;font-size:14.5px;line-height:1.45}.v9verd.good{background:var(--gbg);color:var(--gfg)}.v9verd.mixed{background:var(--ybg);color:var(--yfg)}.v9verd.bad{background:var(--rbg);color:var(--rfg)}' +
    '.v9win{border:1px solid var(--line);border-radius:12px;padding:9px 11px;margin-top:8px}.v9win.best{border:2px solid var(--leaf)}.v9win div{display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:14.5px}.v9win small{display:block;font-size:12.5px;color:var(--mut);margin-top:3px;line-height:1.4}' +
    '.v9det summary{font:600 15px Eczar,Georgia,serif;cursor:pointer}.v9det .tw{margin-top:10px}' +
    '.v9rem h3{font-size:18px}.v9why{margin:0 0 10px;padding-left:18px;font-size:13.5px;line-height:1.45;color:#3E4E4C}.v9rr{display:grid;grid-template-columns:76px 1fr;gap:6px 10px;margin:0;font-size:13.5px;line-height:1.45}.v9rr dt{color:var(--mut);font-weight:700;font-size:12px}.v9rr dd{margin:0}.v9rr dd.g{color:var(--gfg);font-weight:600}' +
    '.v9src{font-size:12px!important;color:var(--mut);margin-top:9px!important}.v9track{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;font-size:13px;color:var(--mut)}.v9honest p{font-size:13.5px!important;color:var(--mut)}' +
    '.v9topics button.on{background:var(--ink2);color:#fff;border-color:var(--ink2)}.v9topics button.ok{background:var(--gbg);color:var(--gfg);border-color:var(--leaf)}.v9topics button.no{background:var(--rbg);color:var(--rfg)}' +
    '.v9one{border:2px solid var(--tur)}.v9onet{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}.v9onet>span{font:600 13px Mukta,sans-serif;color:var(--mut)}.v9onet .v9tag{font-size:14px;padding:4px 10px}.v9main{font:600 17px Eczar,Georgia,serif!important;line-height:1.45!important}.v9one h4{margin:12px 0 4px;font:600 14px Mukta,sans-serif}.v9more{margin-top:12px;border-top:1px solid var(--line);padding-top:9px}.v9more summary{font:600 13.5px Mukta,sans-serif;color:var(--ink2)}.v9more dl{margin-top:8px}' +
    '.v9prog{height:8px;border-radius:4px;background:#E2E8E6;overflow:hidden;margin:0 2px}.v9prog i{display:block;height:100%;background:var(--leaf)}.v9steps{margin:0;padding-left:20px;font-size:14.5px;line-height:1.55}.v9steps li{margin-bottom:7px}.v9live{background:#F7F3E8;border-color:#EADFC2}.v9nav2{display:flex;justify-content:space-between;gap:8px;margin-top:4px}.v9nav2 .v9btn{flex:1}' +
    '.v9 .pc-La{color:#D99A1E}.v9 h3 .pc-Su,.v9 .v9rem .pc-Su{color:#C23B22}.v9 h3 .pc-Mo{color:#3A6EA5}.v9 h3 .pc-Ma{color:#B8312F}.v9 h3 .pc-Me{color:#2F7D4F}.v9 h3 .pc-Ju{color:#B07A10}.v9 h3 .pc-Ve{color:#8A3FA0}.v9 h3 .pc-Sa{color:#1F3B66}.v9 h3 .pc-Ra{color:#6B4E2E}.v9 h3 .pc-Ke{color:#7A6A55}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();

/* ---------- routing ---------- */
NAVS = [['c', 'Client'], ['q', 'Customer'], ['astro', 'All charts'], ['ai', 'Ask AI'], ['people', 'People']];
IC.c = IC.kundli;
(function () {
  var r0 = render;
  render = function () {
    var pr = parts(), scr = pr[0];
    if (!pr.length) { location.hash = me() || (DB.people || []).length ? '#/c' : '#/people'; return; }
    if (scr !== 'c') return r0();
    applySettings(); var html; try { html = ClientScreen(pr[1], pr[2]); } catch (e) { html = '<div class="empty"><h2>Something went wrong</h2>' + esc(e.message) + '<br><br><button class="btn" data-go="c">Back</button></div>'; if (window.console) console.error(e); }
    $('#app').innerHTML = html; $('#nav').innerHTML = NAVS.map(function (x) { return '<button data-go="' + x[0] + '" class="' + (x[0] === scr ? 'on' : '') + '">' + icon(x[0]) + x[1] + '</button>'; }).join('');
    document.body.setAttribute('data-scr', 'c'); var fb = document.getElementById('askfab'); if (fb) fb.remove();
    var t = document.querySelector('.v9sec .on'); if (t && t.scrollIntoView) t.scrollIntoView({ block: 'nearest', inline: 'center' });
    window.scrollTo(0, U.keepY || 0);
  };
  var tb = window.trikaalBack; window.trikaalBack = function () { var p = parts(); if (p[0] === 'c' && p.length < 2 && !$('#scrim')) return 'false'; return tb(); };
})();
render();

/* ---------- one engine everywhere: life areas now and next (CONSULT.outlook / span) ---------- */
var V9_OLW = { high: ['Active now', 'g'], medium: ['Partly active', 'y'], low: ['Quiet now', 'n'] };
function v9OutlookOf(p, c, now) { var k = p.id + '|' + dkey(now); U.v9ol = U.v9ol || {}; if (!U.v9ol[k]) U.v9ol[k] = CONSULT.outlook(c, p, now, 3, ltAge(p)); return U.v9ol[k]; }
function v9Outlook(p, c, now) {
  var ol = v9OutlookOf(p, c, now), pw = { promised: 'promised', weak: 'weakly promised', obstacles: 'promised with obstacles', spoiled: 'blocked', denied: 'not promised' }, vw = { strong: 'strong', yes: 'yes', effort: 'with effort', weak: 'weak' };
  return v9card('Life areas: now and next 3 years', '<div class="v9ol">' + ol.map(function (x) {
    var lv = x.now.level, w = x.bad ? { high: ['Care needed now', 'r'], medium: ['Some care', 'y'], low: ['Calm now', 'g'] }[lv] : V9_OLW[lv];
    return '<div><div class="v9olh"><b>' + x.l + '</b><span class="v9tag ' + w[1] + '">' + w[0] + '</span></div><small>Birth chart: KP ' + (pw[x.promise.kp] || x.promise.kp) + ', Vedic ' + (vw[x.promise.ve] || x.promise.ve) + '</small><p>' + (x.wins.length ? (x.bad ? 'Care windows: ' : 'Windows: ') + x.wins.slice(0, 3).map(function (w) { return N.dmy(w.start) + ' – ' + N.dmy(w.end); }).join('; ') : (x.bad ? 'No high-risk window in 3 years.' : 'No strong window in 3 years.')) + '</p></div>';
  }).join('') + '</div><p class="v9note">One engine for every screen: a window opens when the KP period lords can deliver the matter and the Vedic dasha and Jupiter–Saturn transit agree, at a level reached on only 20% of this person\'s life. Tap Ask for the full working on any area.</p>');
}
(function () {
  var s0 = v9Stand; v9Stand = function (p, c, now, sb) { var h = s0(p, c, now, sb); try { h += v9Outlook(p, c, now); } catch (e) { if (window.console) console.error(e); } return h; };
  /* the AI gets the same engine output and must not contradict it */
  var pk = packOf; packOf = function (p) {
    var s = pk(p);
    try { var c = calcP(p), now = new Date(), ol = v9OutlookOf(p, c, now);
      s += '\n\n=== TRIKAAL ENGINE: LIFE AREAS (KP + Vedic, computed by rule; use these dates, do not contradict them) ===\n' + ol.map(function (x) { return x.l + ': birth-chart promise KP ' + x.promise.kp + ', Vedic ' + x.promise.ve + '; now ' + x.now.level + ' (score ' + x.now.score.toFixed(1) + ', running ' + x.now.lords.map(function (l) { return V9_PN[l]; }).join('>') + '); windows: ' + (x.wins.map(function (w) { return ltD(w.start) + ' to ' + ltD(w.end); }).join(', ') || 'none in 3 years'); }).join('\n');
    } catch (e) { }
    return s;
  };
  /* Varshphal: life-area verdicts for the year come from the same engine (Tajik months stay as a second view) */
  var vo = varshOutcome; varshOutcome = function (p, c, now, a) {
    var o = vo(p, c, now, a);
    try { var A = o.vp.at, B = o.vp.end, kid = (ltAge(p) || 30) < 14;
      var MAP = kid ? [['study', 'Studies'], ['ill', 'Health']] : [['job', 'Career'], ['money', 'Money'], ['property', 'Home & property'], [(a >= 30 || p.married) ? 'married' : 'marriage', 'Relationships'], ['ill', 'Health']];
      var areas = MAP.map(function (m) { var sp = CONSULT.span(c, p, m[0], A, B), bad = m[0] === 'ill', lv = sp.level;
        var w = bad ? { high: ['Careful', 'b'], medium: ['Mixed', 'm'], low: ['Steady', 'g'] }[lv] : { high: ['Good', 'g'], medium: ['Mixed', 'm'], low: ['Careful', 'b'] }[lv];
        var rs = sp.runs.filter(function (r) { return r.end > now || B < now; }).slice(0, 2).map(function (r) { return v9mon(r.start) === v9mon(r.end) ? v9mon(r.start) : v9mon(r.start) + ' – ' + v9mon(r.end); }).join(' and ');
        var line = bad ? { high: 'care needed' + (rs ? ' ' + rs : '') + '; regular check-ups', medium: 'some sensitive periods; keep routine', low: 'no strong warning by this method; keep regular check-ups' }[lv]
          : { high: rs ? 'window ' + rs + ': act in it' : 'the supporting window of this year has passed', medium: 'partly supported; steady effort pays', low: 'not a strong year for this; plan, do not force' }[lv];
        return { t: m[1], w: w, line: line, why: 'KP + Vedic engine over ' + N.dmy(A) + ' – ' + N.dmy(B) }; });
      var sc = areas.reduce(function (s, x) { return s + ({ g: 1, m: 0, b: -1 })[x.w[1]]; }, 0);
      o.areas = areas; o.verdict = sc >= 2 ? ['A good year', 'g'] : sc <= -2 ? ['A testing year', 'b'] : ['A mixed year', 'm'];
      o.tell[0] = o.verdict[0] + ' (' + N.dmy(A) + ' – ' + N.dmy(B) + ') by the KP + Vedic engine. ' + areas.filter(function (x) { return x.w[1] === 'g'; }).map(function (x) { return x.t; }).join(', ') + (areas.some(function (x) { return x.w[1] === 'g'; }) ? ' look supported.' : '');
      o.tell[1] = 'Months below are the Tajik (Mudda dasha) view of the same year.';
    } catch (e) { if (window.console) console.error(e); }
    return o;
  };
})();
(function () { var st = document.createElement('style'); st.textContent = '.v9ol>div{padding:9px 0;border-top:1px solid var(--line)}.v9ol>div:first-child{border:0;padding-top:0}.v9olh{display:flex;justify-content:space-between;align-items:center;gap:8px}.v9olh b{font-size:15px}.v9ol small{display:block;color:var(--mut);font-size:12px;margin-top:2px}.v9ol p{margin:4px 0 0!important;font-size:13.5px!important}'; document.head.appendChild(st); })();
