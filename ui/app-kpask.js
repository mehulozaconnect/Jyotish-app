/* KP answer: pick a question, get the final outcome, the best period and the likely days, with the four desks as the reason.
   30 questions. Works from the birth chart, or from a Prashna number (1-249) when the birth time is not known.
   A birth-chart answer does not use the ruling planets of the moment, so it stays the same when asked again. */
(function () {
  var M = CONSULT.KP4.M, uq = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }).sort(function (x, y) { return x - y; }); };
  var add = function (k, l, cusp, fav, neg, obs) { var m = M[k] = { l: l, cusp: cusp, fav: fav, obs: obs || [], key: k }; m.neg = neg || uq(fav.map(function (h) { return (h + 10) % 12 + 1; }).filter(function (h) { return fav.indexOf(h) < 0; })); m.bad = uq(m.neg.concat(m.obs.filter(function (h) { return fav.indexOf(h) < 0; }))); };
  add('bike', 'Buying a bike or scooter', 4, [4, 11], null, [8, 12]);
  add('trip', 'Travel within the country', 3, [3, 9, 11]);
  add('ftrip', 'A foreign trip', 9, [3, 9, 12], [2, 4, 8, 11]);
  add('visa', 'Visa approval', 9, [3, 9, 11]);
  add('back', 'Returning home', 4, [2, 4, 11]);
  add('shift', 'Moving to another house', 3, [3, 10, 12], [4, 11]);
  add('sell', 'Selling a property', 10, [3, 5, 10], [4, 11, 12]);
  add('jobchange', 'Changing the job', 10, [5, 6, 9, 10], [4, 8], [12]);
  add('transfer', 'A transfer', 10, [3, 10, 12], [2, 4, 11]);
  add('raise', 'A salary raise', 2, [2, 6, 10, 11], null, [8, 12]);
  add('partner', 'A business partnership', 7, [2, 7, 11], null, [8, 12]);
  add('recover', 'Getting money back', 2, [2, 6, 11], null, [8, 12]);
  add('love', 'Love marriage', 7, [2, 5, 7, 11]);
  add('exam', 'A competitive exam', 6, [4, 6, 9, 11], null, [12]);
  add('sabroad', 'Study abroad', 9, [9, 11, 12], [4, 8, 10]);
  add('lost', 'Finding a lost item', 2, [2, 6, 11], null, [8, 12]);
  var X = {
    bike: FS_M.vehicle, visa: { 3: 'papers and movement', 9: 'the long journey', 11: 'approval, the wish fulfilled', 2: 'staying with family', 8: 'refusal or a block', 10: 'approval slipping away' },
    trip: { 3: 'going out', 9: 'the journey', 11: 'the wish fulfilled', 2: 'staying with family', 8: 'a block on travel', 10: 'work holding you back' },
    ftrip: { 3: 'leaving home', 9: 'the long journey', 12: 'a foreign place', 2: 'staying with family', 4: 'staying at home', 8: 'travel blocked', 11: 'staying in the home circle' },
    back: { 2: 'being with family', 4: 'home', 11: 'the wish fulfilled', 1: 'staying alone where you are', 3: 'moving away from home', 10: 'work keeping you there' },
    shift: { 3: 'leaving the present house', 10: 'a new place taking over', 12: 'a change of surroundings', 4: 'staying in the same house', 11: 'comfort keeping you there' },
    sell: { 3: 'giving up the house', 5: 'the buyer\'s money coming', 10: 'the buyer getting the house', 4: 'keeping the house', 11: 'holding on to it', 12: 'spending on it instead' },
    jobchange: { 5: 'leaving the old service', 6: 'the new service', 9: 'leaving the present post', 10: 'the new post', 4: 'staying put', 8: 'worry and blocks', 12: 'a gap without work' },
    transfer: { 3: 'moving away', 10: 'the post', 12: 'a new place', 2: 'staying with family', 4: 'staying in the same place', 11: 'the present place holding you' },
    raise: { 2: 'salary', 6: 'recognition over others', 10: 'your position', 11: 'the gain', 1: 'money going out', 5: 'effort not counted', 9: 'position weakening', 8: 'worry', 12: 'loss' },
    partner: { 2: 'money in hand', 7: 'the partner', 11: 'profit and friendship', 1: 'working alone', 6: 'the partner leaving', 10: 'profit slipping away', 8: 'hidden trouble', 12: 'loss' },
    debt: { 2: 'money in hand', 6: 'the loan', 11: 'approval', 1: 'money going out', 5: 'the lender not agreeing', 10: 'approval slipping away', 8: 'worry in papers', 12: 'more expense' },
    recover: { 2: 'money back in hand', 6: 'the other person paying', 11: 'the gain', 1: 'money staying out', 5: 'the other person not paying', 10: 'the gain slipping away', 8: 'dispute', 12: 'loss' },
    love: { 2: 'a new member in the family', 5: 'love', 7: 'the spouse', 11: 'a lasting bond', 1: 'staying alone', 4: 'family not agreeing', 6: 'separation', 10: 'the bond slipping away' },
    harmony: { 2: 'family togetherness', 7: 'the partner', 11: 'friendship between you', 1: 'each one alone', 6: 'arguments', 10: 'friendship fading', 12: 'distance' },
    exam: { 4: 'preparation', 6: 'beating competitors', 9: 'higher learning, luck', 11: 'success', 3: 'a break in study', 5: 'rivals doing better', 8: 'a block', 10: 'success slipping away', 12: 'loss of focus' },
    sabroad: { 9: 'higher study', 11: 'admission, success', 12: 'a foreign place', 4: 'staying at home', 8: 'a block in study', 10: 'admission slipping away' },
    lost: { 2: 'your belongings', 6: 'getting it from others', 11: 'the wish fulfilled', 1: 'it staying away', 5: 'others keeping it', 10: 'the chance passing', 8: 'hidden place', 12: 'loss' } };
  Object.keys(X).forEach(function (k) { FS_M[k] = X[k]; if (!KC_WHY[k]) { var w = function (a) { return a.map(function (h) { return h + ' is ' + X[k][h]; }).join(', ') + '.'; }; KC_WHY[k] = [w(M[k].fav), w(M[k].bad)]; } });
})();
/* key, short label, group, the question, "a": a thing you do yourself, so days are for doing it */
var KA_G = ['Travel and abroad', 'Home and vehicle', 'Job and business', 'Money', 'Marriage and family', 'Study', 'Health, court, lost items'];
var KA_Q = [['trip', 'Travel within India', 0, 'Will the trip happen?', 1], ['ftrip', 'Foreign trip', 0, 'Will I go on a foreign trip?', 1], ['visa', 'Visa', 0, 'Will the visa be approved?', 0], ['foreign', 'Settle abroad', 0, 'Will I settle abroad?', 0], ['back', 'Return home', 0, 'Will I return home?', 0],
  ['property', 'New home', 1, 'Will I buy a new home?', 1], ['sell', 'Sell property', 1, 'Will my property sell?', 0], ['shift', 'Shift house', 1, 'Will I move to another house?', 1], ['vehicle', 'Car', 1, 'Will I buy a car?', 1], ['bike', 'Bike or scooter', 1, 'Will I buy a bike?', 1],
  ['job', 'New job', 2, 'Will I get a job?', 0], ['jobchange', 'Change job', 2, 'Will I change my job?', 0], ['promotion', 'Promotion', 2, 'Will I get a promotion?', 0], ['transfer', 'Transfer', 2, 'Will I be transferred?', 0], ['business', 'Business', 2, 'Will the business do well?', 0], ['partner', 'Business partner', 2, 'Will the partnership work?', 0],
  ['money', 'Money gain', 3, 'Will my money improve?', 0], ['raise', 'Salary raise', 3, 'Will I get a raise?', 0], ['debt', 'Loan approval', 3, 'Will the loan be approved?', 0], ['recover', 'Money back', 3, 'Will I get my money back?', 0],
  ['marriage', 'Marriage', 4, 'Will I get married?', 0], ['love', 'Love marriage', 4, 'Will I marry the person I love?', 0], ['harmony', 'Peace in marriage', 4, 'Will peace return in marriage?', 0], ['child', 'Child birth', 4, 'Will I have a child?', 0],
  ['study', 'Studies', 5, 'Will the studies go well?', 0], ['exam', 'Competitive exam', 5, 'Will I clear the exam?', 0], ['sabroad', 'Study abroad', 5, 'Will I study abroad?', 0],
  ['health', 'Recovery', 6, 'Will I recover?', 0], ['legal', 'Court case', 6, 'Will I win the case?', 0], ['lost', 'Lost item', 6, 'Will I find the lost item?', 0]];
KC_TOP = KA_Q.map(function (q) { return [q[0], q[1]]; });
kcTops = function (p) { return kcKid(p) ? KC_TOP.filter(function (t) { return ['study', 'exam', 'health', 'trip', 'ftrip'].indexOf(t[0]) >= 0; }) : KC_TOP; };
kcPick = function (p) { var k = kcKey(p), ok = kcTops(p).map(function (t) { return t[0]; }); return '<label class="kasel"><span>Question</span><select id="kcsel">' + KA_G.map(function (g, i) { var l = KA_Q.filter(function (q) { return q[2] === i && ok.indexOf(q[0]) >= 0; }); return l.length ? '<optgroup label="' + g + '">' + l.map(function (q) { return '<option value="' + q[0] + '"' + (q[0] === k ? ' selected' : '') + '>' + q[1] + '</option>'; }).join('') + '</optgroup>' : ''; }).join('') + '</select></label>'; };
document.addEventListener('change', function (e) { if (e.target && e.target.id === 'kcsel') { U.kck = e.target.value; U.keepY = window.scrollY; rerender(true); } });
/* same answer in the lessons and here: no ruling planets for a birth chart. Near years first: 3, then 6, then 12.
   Recovery and a lost item are only useful soon, so they never get a far date. */
function kaJudge(sig, kch, maha, key, from, rps, mode) { var Y = key === 'health' || key === 'lost' ? [3] : [3, 6, 12], j, i; for (i = 0; i < Y.length; i++) { j = CONSULT.KP4.answer(sig, kch, maha, key, from, Y[i], rps, mode); j.yrs = Y[i]; j.past = i ? Y[i - 1] : 0; if (!j.ok || j.timing.windows.length) break; } return j; }
kcJ = function (p, c) { return kaJudge(c.sig, c.kp, kcMaha(c), kcKey(p), kcAt(), [], 'natal'); };
function kaPr(p) { return ((DB.kpa || {})[p.id] || {})[kcKey(p)] || null; }
function kaCtx(p, c) {
  var q = kaPr(p); if (!q) return { c: c, j: kcJ(p, c), n: 0 };
  var id = q.n + '|' + q.at; if (!U.kaC || U.kaC.id !== id) { var hr = J.horary(q.n), at = new Date(q.at), k = J.kundli(at, q.lat, q.lon, { ayan: 'kp', ascLon: hr.start + 1 / 3600 }); U.kaC = { id: id, c: { kp: k, sig: J.kpSignificators(k), birth: at }, rp: J.rulingPlanets(at, q.lat, q.lon, q.tz, 'kp').set }; }
  var o = U.kaC.c; return { c: o, j: kaJudge(o.sig, o.kp, kcMaha(o), kcKey(p), kcAt(), U.kaC.rp, 'horary'), n: q.n, at: new Date(q.at) };
}
function kaTop(j) { return j.timing.windows.slice().sort(function (a, b) { return b.sc - a.sc || a.start - b.start; })[0] || null; }
function kaDays(c, j, w) { var l = [w.md, w.ad, w.pd].concat(w.sk ? [w.sk.lord] : []), q = kcDays(c, j.timing.deliverers, l, w.start, w.end), b = q.days.filter(function (x) { return x.sc >= 2; }).sort(function (x, y) { return y.sc - x.sc || x.d - y.d; }).slice(0, 3); return b.sort(function (x, y) { return x.d - y.d; }); }
function kaD(d) { return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(d.getTime() + 5.5 * 3600e3).getUTCDay()] + ', ' + N.dmy(d); }
/* one plain outcome, read from the last step first */
function kaOut(j) {
  var f = j.steps[3].fav.length, b = j.steps[3].bad.length;
  if (j.level === 'denied') return ['No', 'KP does not promise this in this chart, so there is no date to give.', 'bad'];
  if (j.level === 'spoiled') return ['Not now', 'There is an indication, but the last step spoils it at present.', 'bad'];
  if (j.level === 'weak') return ['A weak chance', 'The support is thin. It needs the right period and real effort.', 'mixed'];
  if (j.level === 'promised') return ['Yes', b ? 'KP promises this.' : 'KP promises this. Nothing works against it at the last step.', 'good'];
  if (!f) return ['Doubtful', 'It can start, but the last step works against it. It may drag, or not give what you hoped for.', 'mixed'];
  return f >= b ? ['Yes, with some delay', 'The last step helps at least as much as it blocks. Expect a delay or a condition on the way.', 'good'] : ['Yes, but after effort', 'It is promised, but the last step has more against it than for it. Expect delay, conditions or a partial result.', 'mixed'];
}
function kaVed(p, c, k) {
  var T = { job: 'job', business: 'business', marriage: 'marriage', money: 'money', child: 'child', study: 'study', property: 'property', foreign: 'foreign', legal: 'court' }[k]; if (!T) return '';
  c._kav = c._kav || {}; if (c._kav[k] === undefined) { try { var a = CONSULT.answer(c, p, T, new Date(), {}, N.dmy); c._kav[k] = { good: 'supports this too', mixed: 'supports this only partly', bad: 'does not support this' }[a.ve.tone] || ''; } catch (e) { c._kav[k] = ''; } } return c._kav[k];
}
function KpAskScreen(p, c) {
  var k = kcKey(p), q = KA_Q.filter(function (x) { return x[0] === k; })[0], X = kaCtx(p, c), j = X.j, w = j.ok ? kaTop(j) : null, O = kaOut(j), nm = esc(String(p.name).split(' ')[0]), d = w ? kaDays(X.c, j, w) : [], h = '', ps = kaPr(p), med = k === 'health';
  h += '<button class="l2back" data-go="learn">‹ Learn</button><section class="l2card fsc"><h2>Ask KP</h2>' + kcPick(p) + '<div class="kaseg"><button data-act="kaMode" data-v="b" class="' + (!ps && !U.kaN ? 'on' : '') + '">Birth chart</button><button data-act="kaMode" data-v="n" class="' + (ps || U.kaN ? 'on' : '') + '">Number 1–249</button></div>';
  if (U.kaN && !ps) return h + '<p>Think of one clear question and take any number from 1 to 249. Use this when the birth time is not known, or for a question of this moment.</p><div class="kcnum"><input class="inp" id="kan" type="number" inputmode="numeric" min="1" max="249" placeholder="1 to 249"><button class="kcb pri" style="width:auto" data-act="kaNum">Get answer</button></div></section>';
  h += (ps ? '<p class="kcn">Number ' + ps.n + ', asked ' + N.dmy(X.at) + ', ' + N.hm(X.at) + '. <button class="kcx" data-act="kaClr">Ask again with a new number</button></p>' : '') + '</section>';
  h += '<section class="kahero ' + O[2] + '"><small>' + nm + ' asks</small><p>' + q[3] + '</p><h1>' + O[0] + '</h1><p>' + O[1] + '</p>';
  if (w) h += '<div class="kawhen"><div><span>' + (med ? 'Supportive period' : 'Best period') + '</span><b>' + N.dmy(w.start) + ' – ' + N.dmy(w.end) + '</b></div>' + (med ? '' : '<div><span>' + (q[4] ? 'Best days to do it' : 'Most likely days') + '</span><b>' + (d.length ? d.map(function (x) { return kaD(x.d); }).join('<br>') : 'No single day stands out; use the whole period') + '</b></div>') + '</div>' + (w.mdOk ? '' : '<p>The big period lord does not fully support it, so expect a smaller or slower result.</p>') + (j.past ? '<p>No matching period opens in the next ' + j.past + ' years' + (ps ? '.' : '. To check the present situation, ask again with a number.') + '</p>' : '');
  else if (j.ok) h += '<p>' + (med ? 'No single period stands out, so follow the treatment and do not look for a date.' : 'The chart allows it, but no matching period opens in the next ' + j.yrs + ' years.') + '</p>';
  h += '</section>';
  if (med) h += '<section class="l2card fsc"><p style="margin:0"><b>The doctor comes first.</b> Do not wait for a period to start, stop or delay any treatment.</p></section>';
  var oth = j.timing.windows.filter(function (x) { return x !== w; });
  if (oth.length) h += '<section class="l2card fsc"><b class="l2h">Other periods that can work</b>' + oth.map(function (x) { return '<p style="margin:0 0 6px">' + N.dmy(x.start) + ' – ' + N.dmy(x.end) + (x.start < w.start ? ' <b>(earliest chance)</b>' : '') + '</p>'; }).join('') + '</section>';
  var V = ps ? '' : kaVed(p, c, k);
  h += '<section class="l2card fsc"><b class="l2h">Why KP says this</b>' + j.steps.map(function (s, n) { return '<div class="fspath"><i>' + (n + 1) + '</i><div><b>' + KC_PN[s.lord] + '</b><span>' + ['sub lord of house ' + j.m.cusp, 'his star lord', 'his sub lord', 'final word'][n] + '</span></div><em>' + (s.fav.length ? '<u class="fg">' + s.fav.map(function (x) { return FS_M[k][x]; })[0] + (s.fav.length > 1 ? ' +' + (s.fav.length - 1) : '') + '</u>' : '') + (s.bad.length ? '<u class="fr">' + s.bad.map(function (x) { return FS_M[k][x]; })[0] + (s.bad.length > 1 ? ' +' + (s.bad.length - 1) : '') + '</u>' : '') + (!s.fav.length && !s.bad.length ? '<u>neutral</u>' : '') + '</em></div>'; }).join('') +
    (w ? '<p style="margin-top:12px"><b>Why this period:</b> ' + [w.md, w.ad, w.pd].map(function (x) { return KC_PN[x]; }).join(', ') + ' run it, and they touch the houses this needs (' + j.m.fav.join(', ') + ').' + (d.length ? ' On the days above, the Moon passes through the star of one of them.' : '') + '</p>' : '') + (V ? '<p><b>Vedic check:</b> the Vedic chart ' + V + '. The Customer page blends both systems, so its date can differ.</p>' : '') +
    '<details class="fsall"><summary>See the KP chart</summary>' + fsChart(X.c, { gold: j.m.cusp }) + fsMark(j.m, k, j.m.fav.concat(j.m.bad)) + '</details></section>';
  if (['vehicle', 'bike'].indexOf(k) >= 0) h += '<p class="kcn" style="padding:0 4px">KP uses the same houses for a car and a bike, so both give the same answer. To compare the two, ask each with its own number.</p>';
  h += '<div class="kabtn"><button class="kcb" data-act="kaShare">Share this answer</button>' + (ps ? '' : '<button class="kcb pri" data-act="kaLearn">Learn how, step by step</button>') + '</div><p class="kcn" style="padding:0 4px">This is what KP\'s rules point to, not a guarantee. In our own check on real past events, dates from these rules came out about as often as chance. ' + ({ legal: 'Follow your lawyer. ', debt: 'Do not sign on a date alone. ', money: 'Do not invest on a date alone. ', property: 'Do not pay before the papers are checked. ', business: 'Do not invest on a date alone. ', partner: 'Do not sign on a date alone. ', visa: 'Do not book before approval. ', jobchange: 'Do not resign without an offer in hand. ' }[k] || 'Do not fix a big decision on a date alone. ') + '</p>';
  return h;
}
ACT.kaMode = function (el) { var p = curP(); if (el.dataset.v === 'b') { U.kaN = 0; if (DB.kpa && DB.kpa[p.id]) { delete DB.kpa[p.id][kcKey(p)]; save(); } } else U.kaN = 1; rerender(true); };
ACT.kaClr = function () { var p = curP(); delete DB.kpa[p.id][kcKey(p)]; save(); U.kaN = 1; rerender(true); };
ACT.kaNum = function () { var n = parseInt(($('#kan') || {}).value, 10), p = curP(), L = kcLoc(p); if (!(n >= 1 && n <= 249)) return toast('Enter a number from 1 to 249'); DB.kpa = DB.kpa || {}; (DB.kpa[p.id] = DB.kpa[p.id] || {})[kcKey(p)] = { n: n, at: Date.now(), lat: L.lat, lon: L.lon, tz: locOff() }; save(); rerender(true); };
ACT.kaLearn = function () { U.fs = { p: curP().id, k: kcKey(curP()), i: 3, a: {}, ok: 0, n: 0, tr: false }; U.keepY = 0; go('learn/k6'); };
ACT.kaShare = function () { var p = curP(), c = calcP(p), k = kcKey(p), q = KA_Q.filter(function (x) { return x[0] === k; })[0], X = kaCtx(p, c), j = X.j, w = j.ok ? kaTop(j) : null, d = w && k !== 'health' ? kaDays(X.c, j, w) : []; shareText('KP answer', p.name + '\n' + q[3] + '\n\n' + kaOut(j)[0] + '. ' + kaOut(j)[1] + (w ? '\nBest period: ' + N.dmy(w.start) + ' to ' + N.dmy(w.end) : '') + (d.length ? '\nLikely days: ' + d.map(function (x) { return kaD(x.d); }).join('; ') : '') + '\n\nThis is what KP rules point to, not a guarantee.' + (k === 'health' ? ' Please follow your doctor.' : '')); };
/* the lesson ends with the same outcome and dates */
var fsScreen0 = fsScreen;
fsScreen = function (p, c) { var h = fsScreen0(p, c); if (U.fs.i !== 7) return h; var j = kcJ(p, c), w = j.ok ? kaTop(j) : null, d = w ? kaDays(c, j, w) : [], q = KA_Q.filter(function (x) { return x[0] === U.fs.k; })[0]; h = h.replace(/<div class="fsstamp[\s\S]*?<\/div>/, ''); return h.replace('<div class="h10nav2">', '<section class="kahero ' + kaOut(j)[2] + '"><small>Final answer</small><p>' + q[3] + '</p><h1>' + kaOut(j)[0] + '</h1>' + (w ? '<div class="kawhen"><div><span>Best period</span><b>' + N.dmy(w.start) + ' – ' + N.dmy(w.end) + '</b></div>' + (d.length && q[0] !== 'health' ? '<div><span>Likely days</span><b>' + d.map(function (x) { return kaD(x.d); }).join('<br>') + '</b></div>' : '') + '</div>' : '<p>' + (j.ok ? 'No matching period opens in the next ' + j.yrs + ' years.' : 'Not promised, so no date is given.') + '</p>') + '</section><div class="h10nav2">'); };
(function () {
  L2.k6.screen = function (p, c) { return fsScreen(p, c); };
  var cs0 = CustomerScreen; CustomerScreen = function () { var h = cs0(), p = curP(); return p ? h.replace('<div class="pad">', '<div class="pad"><button class="fshero" style="margin-top:12px" data-go="learn/ask"><b>Ask KP: will it happen, and when?</b><span>Car, home, travel, visa, job, marriage and more. 30 questions with the outcome, best period and likely days.</span></button>') : h; };
  var css = '.kasel{display:block;margin-bottom:12px}.kasel span{display:block;font-size:13px;color:var(--mut);margin-bottom:5px}.kasel select{width:100%;font:600 17px Inter,sans-serif;color:#15233B;background:#F4F6FA;border:1px solid var(--line);border-radius:12px;padding:13px 12px;height:auto}.kaseg{display:grid;grid-template-columns:1fr 1fr;background:#EEF1F5;border-radius:12px;padding:4px;margin-bottom:12px}.kaseg button{border:0;background:none;border-radius:9px;padding:10px;font:600 14px Inter,sans-serif;color:var(--mut)}.kaseg button.on{background:#fff;color:var(--ink)}' +
    '.kahero{border-radius:16px;padding:18px 16px;margin-bottom:12px;background:#FDF2DC;color:#15233B}.kahero.good{background:#D5EDDE}.kahero.bad{background:#FAD9D4}.kahero small{font-size:13px}.kahero p{font-size:15.5px;line-height:1.5;margin:4px 0 0}.kahero h1{font:500 34px/1.15 Fraunces,Georgia,serif;margin:8px 0 6px;color:#15233B}.kawhen{border-top:1px solid rgba(21,35,59,.18);margin-top:14px}.kawhen>div{padding:11px 0 0}.kawhen span{display:block;font-size:13px}.kawhen b{font-size:18px;line-height:1.45}.kabtn{display:grid;gap:8px;margin:0 0 12px}.kabtn .kcb{width:100%;padding:14px}.fspath em{max-width:150px}.l2 .kcn{font-size:13px;line-height:1.5;color:var(--mut)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();
