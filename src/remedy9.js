/* Trikaal remedy engine (Parashari). Picks the planets that need a remedy, in order of need, and says why.
   Rules used:
   - The running Mahadasha, Antardasha and Pratyantar lords give results now, so they come first.
   - A functional malefic, Rahu or Ketu is pacified (mantra, daan, worship, conduct). Its gemstone is never advised.
   - A functional benefic, yogakaraka or lagna lord that is weak (debilitated, combust, in the 6th/8th/12th, or low Shadbala) is strengthened.
     A gemstone is offered only for these, and only when the planet is not joined by Rahu or Ketu.
   - Sade Sati, Kantaka or Ashtama Shani: Saturn's transit is pacified (Hanuman and Shani worship, daan), even if natal Saturn is good.
   - Manglik and Kaal Sarp doshas get their traditional remedies, and their cancellations are stated.
   Sources are named in general terms (BPHS Graha Shanti chapter for japa and daan; Puranic stotras by name). Wording is Trikaal's own.
   No remedy is guaranteed: the tracker lets the user record what was done and what changed. */
function makeRemedy9(J, KB, N) {
  var PN = { Su: 'Sun', Mo: 'Moon', Ma: 'Mars', Me: 'Mercury', Ju: 'Jupiter', Ve: 'Venus', Sa: 'Saturn', Ra: 'Rahu', Ke: 'Ketu' };
  var DUS = [6, 8, 12], LV = ['Mahadasha', 'Antardasha', 'Pratyantar'];
  var NAME_MANTRA = { Su: 'Om Suryaya Namah', Mo: 'Om Somaya Namah', Ma: 'Om Angarakaya Namah', Me: 'Om Budhaya Namah', Ju: 'Om Gurave Namah', Ve: 'Om Shukraya Namah', Sa: 'Om Sham Shanaishcharaya Namah', Ra: 'Om Rahave Namah', Ke: 'Om Ketave Namah' };
  var WORSHIP = {
    Su: ['Aditya Hridayam (from the Ramayana) on Sundays, or water to the rising Sun with Om Suryaya Namah', 'Surya'],
    Mo: ['Om Namah Shivaya, 108 times on Mondays; water or milk on a Shivling', 'Shiva'],
    Ma: ['Hanuman Chalisa daily, or Sundarkand on Tuesdays', 'Hanuman'],
    Me: ['Vishnu Sahasranama on Wednesdays, or durva to Ganesha', 'Vishnu'],
    Ju: ['Guru or Vishnu worship on Thursdays; a turmeric tilak', 'Vishnu, Dakshinamurthy'],
    Ve: ['Shri Suktam or Lakshmi worship on Fridays', 'Lakshmi'],
    Sa: ['Hanuman Chalisa on Saturdays and the Shani Stotra of Dasharatha; a mustard-oil lamp under a peepal tree on Saturday evening', 'Hanuman, Shani'],
    Ra: ['Durga Chalisa or Durga Saptashati path; Saturday Durga worship', 'Durga'],
    Ke: ['Ganesh Atharvashirsha or Ganesha prayer daily', 'Ganesha'] };
  var CONDUCT = {
    Su: 'Respect your father and seniors; be on time and keep your word at work.', Mo: 'Serve your mother; keep sleep regular; avoid late-night worry and screens.',
    Ma: 'Control anger and rash driving; help brothers; exercise regularly.', Me: 'Keep accounts and paperwork clean; speak carefully; help a student.',
    Ju: 'Respect teachers and elders; avoid meat and alcohol on Thursdays.', Ve: 'Respect your spouse and women; keep the home clean; avoid spending for show.',
    Sa: 'Be honest and patient; treat workers and the elderly well; pay dues on time.', Ra: 'Avoid shortcuts, intoxicants and gossip; check facts before trusting.',
    Ke: 'Sit in silence or prayer for 10 minutes daily; finish what you start; feed stray dogs.' };
  var SRC_PACIFY = 'Mantra japa and daan: Brihat Parashara Hora Shastra, Graha Shanti chapter. Worship and stotra: Puranic tradition.';
  var SRC_GEM = 'Gem rule (Parashari practice): a stone strengthens its planet, so it is worn only for a functional benefic that is not joined by Rahu or Ketu.';

  function nth(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function fmt(d) { return N && N.dmy ? N.dmy(d) : d.toISOString().slice(0, 10); }
  function state(c, x, sb) {
    var q = c.k.P[x], why = [], weak = 0;
    if (x !== 'Ra' && x !== 'Ke') {
      if (/Debilitated/.test(q.dignity || '')) { weak += 2; why.push('debilitated in ' + J.SIGNS[q.sign]); }
      if (/Enemy/.test(q.dignity || '')) { weak += 0.5; why.push('in an enemy sign'); }
      if (q.combust) { weak += 1; why.push('combust (too close to the Sun)'); }
      var r = sb && sb.P && sb.P[x] ? sb.P[x].ratio : null; if (r != null && r < 0.97) { weak += r < 0.85 ? 1 : 0.5; why.push('Shadbala ' + Math.round(r * 100) + '% of what it needs'); }
      if (/Exalted|Own|Moolatrikona/.test(q.dignity || '')) weak -= 1.5;
    }
    if (DUS.indexOf(q.house) >= 0) { weak += 1; why.push('placed in the ' + nth(q.house) + ' house'); }
    var nodes = c.k.planets.filter(function (p) { return (p.code === 'Ra' || p.code === 'Ke') && p.sign === q.sign && p.code !== x; }).map(function (p) { return p.code; });
    if (nodes.length) why.push('joined by ' + nodes.map(function (n) { return PN[n]; }).join(' and '));
    return { weak: weak, why: why, nodes: nodes };
  }
  function role(c, x) {
    if (x === 'Ra' || x === 'Ke') return { kind: 'node', t: 'shadow planet; acts like the lord of the sign it sits in (' + PN[J.RULER[c.k.P[x].sign]] + ')' };
    var f = c.func[x], L1 = J.RULER[c.k.ascSign];
    return { kind: x === L1 ? 'lagna' : f.kind, t: (x === L1 ? 'lagna lord' : 'functional ' + f.kind) + ' for ' + J.SIGNS[c.k.ascSign] + ' lagna (rules ' + f.houses.map(nth).join(' and ') + ')', houses: f.houses };
  }

  function plan(c, now, sb, age) {
    now = now || new Date(); var cand = {}, kid = age != null && age < 14;
    function add(x, score, why, mode) { var r = cand[x] || (cand[x] = { code: x, score: 0, why: [], modes: [] }); r.score += score; if (r.why.indexOf(why) < 0) r.why.push(why); if (r.modes.indexOf(mode) < 0) r.modes.push(mode); }
    /* 1. the running periods */
    var md = J.find(c.maha, now), ad = md && J.find(J.subPeriods(md), now), pd = ad && J.find(J.subPeriods(ad), now), ch = [md, ad, pd].filter(Boolean);
    ch.forEach(function (d, i) {
      var x = d.lord, ro = role(c, x), st = state(c, x, sb), w = [3, 2.2, 1.2][i], lbl = PN[x] + ' runs your ' + LV[i] + ' (till ' + fmt(d.end) + ')';
      if (ro.kind === 'node') add(x, w, lbl + '. Rahu and Ketu are calmed, never strengthened.', 'pacify');
      else if (ro.kind === 'malefic' || ro.kind === 'mixed') add(x, w, lbl + ' and is a ' + ro.t + '.', 'pacify');
      else if (st.weak >= 1) add(x, w, lbl + ' and is a ' + ro.t + ', but weak: ' + st.why.join(', ') + '.', 'strengthen');
      else if (i === 0 && st.weak > 0) add(x, w * 0.4, lbl + '; it is a ' + ro.t + ' with minor weakness (' + st.why.join(', ') + ').', 'strengthen');
    });
    /* 2. Saturn's transit from the Moon */
    var ss = N && N.sadeSati ? N.sadeSati(c, now) : null;
    if (ss && ss.q === 'bad') { var fs = role(c, 'Sa'); add('Sa', 2.4, ss.label + (ss.until ? ' till ' + fmt(ss.until) : '') + ': Saturn transits ' + nth(ss.house) + ' from your Moon.' + (fs.kind === 'benefic' || fs.kind === 'yogakaraka' || fs.kind === 'lagna' ? ' Natal Saturn is your ' + fs.t + ', so calm the transit only; do not weaken Saturn.' : ''), 'transit'); }
    /* 3. lagna lord and yogakaraka */
    var L1 = J.RULER[c.k.ascSign], s1 = state(c, L1, sb); if (s1.weak >= 1) add(L1, 1.8, PN[L1] + ' is your lagna lord (health, confidence, direction) and is weak: ' + s1.why.join(', ') + '.', 'strengthen');
    J.P7.forEach(function (x) { if (c.func[x].kind === 'yogakaraka') { var s = state(c, x, sb); if (s.weak >= 1) add(x, 1.4, PN[x] + ' is your yogakaraka (rules a kendra and a trikona) but weak: ' + s.why.join(', ') + '.', 'strengthen'); } });
    /* 4. doshas */
    var dos = [];
    (c.yogas || []).forEach(function (y) {
      if (/Mangal/.test(y.name)) { dos.push({ k: 'Manglik', on: y.kind === 'dosha', t: y.name, why: y.why }); if (y.kind === 'dosha' && !kid) add('Ma', 1.5, 'Manglik dosha: ' + y.why, 'dosha'); }
      if (/Kaal Sarp/.test(y.name)) { dos.push({ k: 'Kaal Sarp', on: y.kind === 'dosha', t: y.name, why: y.why }); if (y.kind === 'dosha') add('Ra', 1.5, 'Kaal Sarp dosha: ' + y.why, 'dosha'); }
    });
    var list = Object.keys(cand).map(function (x) { return cand[x]; }).sort(function (a, b) { return b.score - a.score; });
    if (!list.length) { var w = J.P7.map(function (x) { return { x: x, s: state(c, x, sb) }; }).sort(function (a, b) { return b.s.weak - a.s.weak; })[0]; add(w.x, 1, PN[w.x] + ' is the weakest planet in your chart' + (w.s.why.length ? ': ' + w.s.why.join(', ') : '') + '.', role(c, w.x).kind === 'malefic' ? 'pacify' : 'strengthen'); list = [cand[w.x]]; }
    return { items: list.slice(0, 4).map(function (r) { return build(c, r, sb, kid); }), doshas: dos, sade: ss, chain: ch, kid: kid };
  }

  function build(c, r, sb, kid) {
    var x = r.code, ro = role(c, x), st = state(c, x, sb), mode = r.modes.indexOf('strengthen') >= 0 && r.modes.indexOf('pacify') < 0 ? 'strengthen' : r.modes.indexOf('transit') >= 0 && r.modes.length === 1 ? 'transit' : 'pacify';
    var mt = KB.MANTRA[x], dn = KB.DAAN[x], g = KB.GEM[x], wo = WORSHIP[x];
    var gemOk = mode === 'strengthen' && ['benefic', 'yogakaraka', 'lagna'].indexOf(ro.kind) >= 0 && !st.nodes.length && !(ro.houses || []).some(function (h) { return h === 6 || h === 8 || h === 12; }) && !kid;
    var gemWhy = gemOk ? g[0] + ', ' + g[1] + '. Try it for 3 days first and stop if sleep, health or mood worsen.' : 'No gemstone: ' + (kid ? 'not advised for children.' : mode !== 'strengthen' ? 'a stone would strengthen a planet that needs calming.' : st.nodes.length ? PN[x] + ' is joined by ' + st.nodes.map(function (n) { return PN[n]; }).join(' and ') + '.' : 'it also rules a difficult house (6th, 8th or 12th).');
    var out = { code: x, name: PN[x], mode: mode, label: { pacify: 'Pacify', strengthen: 'Strengthen', transit: 'Calm the transit' }[mode], why: r.why, role: ro.t, score: r.score,
      mantra: kid ? NAME_MANTRA[x] + ', 11 times daily (a parent may chant it)' : mt[0] + ', 108 times (one mala) daily for 40 days, starting on ' + KB.FAST[x] + '. Simpler: ' + NAME_MANTRA[x] + '. Traditional full count ' + mt[1].toLocaleString('en-IN') + '.',
      worship: wo[0], daan: dn[0] + ', on ' + dn[1] + 's' + (kid ? ', given by a parent in the child\'s name' : '') + '.', conduct: CONDUCT[x], gem: gemWhy, gemOk: gemOk,
      fast: !kid && mode !== 'strengthen' ? 'Optional: a light fast or simple meal on ' + KB.FAST[x] + 's.' : '', src: SRC_PACIFY + (mode === 'strengthen' ? ' ' + SRC_GEM : '') };
    return out;
  }
  /* ---------- one remedy for one problem ----------
     The planet that decides the matter right now:
     1. a running period lord (Antardasha, then Pratyantar, then Mahadasha) that works against the matter in KP
        (signifies its opposing houses more than its supporting ones) is the block now: calm it;
     2. if the running periods support the matter, help them deliver: strengthen the matter's house lord if it is weak,
        else the running Antardasha lord, else the karaka. A malefic or node is calmed, never strengthened. */
  var KEYOF = { married: 'harmony', court: 'legal', surgery: 'surgok' };
  function forProblem(c, T, now, sb, age, KP4) {
    now = now || new Date(); var kid = age != null && age < 14, key = KEYOF[T.id] || T.kp[0][0], m = KP4.M[key], D = KP4.deliverers(c.sig, m);
    var md = J.find(c.maha, now), ad = md && J.find(J.subPeriods(md), now), pd = ad && J.find(J.subPeriods(ad), now);
    var HL = J.RULER[(c.k.ascSign + T.h - 1) % 12], kar = (T.kar || [])[0], pick = null, why = [], mode, alt = [];
    function hs(x) { return (D[x].s || []).join(', ') || 'no houses'; }
    function blocks(d) { return d && !D[d.lord].ok; }
    var order = [[ad, 'Antardasha'], [pd, 'Pratyantar'], [md, 'Mahadasha']];
    for (var i = 0; i < order.length; i++) { var d = order[i][0]; if (d && blocks(d) && !(order[i][1] === 'Pratyantar' && d.end - now < 20 * 864e5)) {
      pick = d.lord; mode = 'pacify';
      why.push(PN[pick] + ' runs the ' + order[i][1] + ' now, till ' + fmt(d.end) + '.');
      why.push('In KP it signifies houses ' + hs(pick) + '. For ' + T.ev + ' the supporting houses are ' + m.fav.join(', ') + ' and the opposing ones ' + m.bad.join(', ') + ', so ' + PN[pick] + ' holds the matter back in this period.');
      var pr0 = role(c, pick); if (['lagna', 'benefic', 'yogakaraka'].indexOf(pr0.kind) >= 0) why.push(PN[pick] + ' is your ' + pr0.t.split(' for ')[0] + ', so this remedy calms its difficult side through mantra; it does not weaken the planet, and its gemstone is not changed.');
      why.push('Calming the planet that runs now gives the quickest relief; the other periods already support the matter or end soon.');
      break; } }
    if (!pick) {
      var hst = state(c, HL, sb), hro = role(c, HL), aro = ad ? role(c, ad.lord) : null;
      why.push('The running periods (' + [md, ad, pd].filter(Boolean).map(function (d) { return PN[d.lord]; }).join(' › ') + ') support this matter in KP: none of them signifies mainly the opposing houses.');
      if (hst.weak >= 1 && ['malefic', 'mixed'].indexOf(hro.kind) < 0) { pick = HL; mode = 'strengthen'; why.push(PN[HL] + ' rules the ' + nth(T.h) + ' house of this matter and is weak (' + hst.why.join(', ') + '). Strengthening it lets the period deliver fully.'); }
      else if (ad && aro.kind !== 'node' && ['malefic', 'mixed'].indexOf(aro.kind) < 0) { pick = ad.lord; mode = 'strengthen'; why.push(PN[ad.lord] + ' runs the Antardasha (till ' + fmt(ad.end) + ') and can give this result (it signifies ' + hs(ad.lord) + '). Strengthening it helps it deliver now.'); }
      else if (ad) { pick = ad.lord; mode = 'pacify'; why.push(PN[ad.lord] + ' runs the Antardasha and can give this result, but as a ' + aro.t + ' it is calmed rather than strengthened, so it gives without side effects.'); }
      else { pick = kar || HL; mode = 'strengthen'; why.push(PN[pick] + ' is the natural significator (karaka) of this matter.'); }
    }
    var tm = KP4.timing(c.sig, m, J.dashas(c.birth, c.kp.P.Mo.lon), now, 3, []), w = tm.windows.slice().sort(function (a, b) { return b.sc - a.sc; })[0];
    var mt = KB.MANTRA[pick], dn = KB.DAAN[pick], wo = WORSHIP[pick], day = KB.FAST[pick].split(' or ')[0];
    var main = kid ? 'A parent chants ' + NAME_MANTRA[pick] + ' 11 times every morning for the child, for 40 days, starting this ' + day + '.'
      : mode === 'pacify' ? 'Chant ' + mt[0] + ' 108 times (one mala) every morning after bathing, for 40 days, starting this ' + day + '.'
      : 'Chant ' + mt[0] + ' 108 times (one mala) every morning facing east, for 40 days, starting this ' + day + '.';
    return { key: key, code: pick, name: PN[pick], mode: mode, label: mode === 'pacify' ? 'Calm' : 'Strengthen', main: main, why: why,
      mt: kid ? NAME_MANTRA[pick] : mt[0], give: dn[0] + (kid ? ', given by a parent' : ''), day: day, simple: 'If the full mantra is hard: ' + NAME_MANTRA[pick] + ', 108 times.',
      more: { worship: wo[0], daan: dn[0] + ', on a ' + dn[1].split(' or ')[0] + (kid ? ', given by a parent' : ''), conduct: CONDUCT[pick] },
      when: w ? 'Results are expected to show in the ' + PN[w.ad] + '–' + PN[w.pd] + ' period, ' + fmt(w.start) + ' to ' + fmt(w.end) + '.' : '',
      src: 'Mantra japa for a planet: Brihat Parashara Hora Shastra, Graha Shanti chapter. Choice of planet: KP significators of the running periods and the Parashari house lord.', ad: ad, D: D, m: m };
  }
  return { plan: plan, forProblem: forProblem, state: state, role: role, PN: PN, WORSHIP: WORSHIP };
}
if (typeof module !== 'undefined') module.exports = makeRemedy9;
