/* KP four-step judgement and timing (Krishnamurti Paddhati, KSK rules).
   For a question, the cusp of the matter is judged by its cusp sub lord (CSL):
     Step 1  houses the CSL itself occupies and owns
     Step 2  houses of the CSL's star lord: what the matter becomes (main indication)
     Step 3  houses of the CSL's sub lord
     Step 4  houses of the star lord of that sub lord: whether it fructifies (decides)
   Supporting houses come from the classical house groups; opposing houses are the 12th from each supporting house
   (the negation of that house); obstacle houses (usually 8 and 12) bring delay or loss.
   Timing: Dasha, Bhukti, Antara and Sookshma lords that signify the supporting houses (and not mainly the opposing ones);
   among them, ruling planets at the moment of judgement are preferred. */
function makeKP4(J) {
  var PN = { Su: 'Sun', Mo: 'Moon', Ma: 'Mars', Me: 'Mercury', Ju: 'Jupiter', Ve: 'Venus', Sa: 'Saturn', Ra: 'Rahu', Ke: 'Ketu' }, DAY = 864e5;
  function nth(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function hit(a, b) { return (b || []).filter(function (x) { return a.indexOf(x) >= 0; }); }
  function uniq(a) { var o = []; a.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o.sort(function (x, y) { return x - y; }); }
  function neg12(f) { return uniq(f.map(function (h) { return (h + 10) % 12 + 1; }).filter(function (h) { return f.indexOf(h) < 0; })); }
  /* classical KP house groups */
  var M = {
    job: { l: 'Getting a job or a better job', cusp: 10, fav: [2, 6, 10, 11], obs: [8, 12] },
    promotion: { l: 'Promotion and rise in career', cusp: 10, fav: [2, 6, 10, 11], obs: [8, 12] },
    business: { l: 'Gain in business', cusp: 7, fav: [2, 7, 10, 11], obs: [8, 12] },
    marriage: { l: 'Marriage', cusp: 7, fav: [2, 7, 11], obs: [] },
    harmony: { l: 'Harmony in marriage', cusp: 7, fav: [2, 7, 11], obs: [12] },
    money: { l: 'Money gain', cusp: 11, fav: [2, 6, 11], obs: [8, 12] },
    debt: { l: 'Getting a loan or clearing debt', cusp: 6, fav: [2, 6, 11], obs: [8, 12] },
    child: { l: 'Birth of a child', cusp: 5, fav: [2, 5, 11], obs: [] },
    study: { l: 'Success in studies and exams', cusp: 4, fav: [4, 9, 11], obs: [8, 12] },
    property: { l: 'Buying a house or property', cusp: 4, fav: [4, 11, 12], obs: [8] },
    vehicle: { l: 'Buying a vehicle', cusp: 4, fav: [4, 11], obs: [8, 12] },
    foreign: { l: 'Going abroad or settling abroad', cusp: 12, fav: [3, 9, 12], neg: [2, 4, 8, 11], obs: [] },
    legal: { l: 'Winning a court case or dispute', cusp: 6, fav: [1, 6, 11], obs: [8, 12] },
    health: { l: 'Recovery from illness', cusp: 6, fav: [1, 5, 11], neg: [6, 8, 12], obs: [] },
    surg: { l: 'Surgery shown', cusp: 8, fav: [6, 8, 12], neg: [1, 5, 11], obs: [] },
    surgok: { l: 'Surgery going well, recovery', cusp: 1, fav: [1, 5, 11], neg: [6, 8, 12], obs: [] },
    peace: { l: 'Peace of mind', cusp: 4, fav: [1, 4, 11], obs: [3, 8, 12] }
  };
  Object.keys(M).forEach(function (k) { var m = M[k]; m.key = k; if (!m.neg) m.neg = neg12(m.fav); m.bad = uniq(m.neg.concat(m.obs.filter(function (h) { return m.fav.indexOf(h) < 0; }))); });

  function judge(sig, kch, key, mode) {
    var m = M[key], csl = sig.houses[m.cusp - 1].csl, st = sig.steps[csl];
    var s1 = st.planet.houses, s2 = st.star.houses, s3 = st.sub.houses, s4 = st.subStar.houses;
    var F1 = hit(m.fav, s1), F2 = hit(m.fav, s2), N2 = hit(m.bad, s2), F4 = hit(m.fav, s4), N4 = hit(m.bad, s4), F3 = hit(m.fav, s3), N3 = hit(m.bad, s3);
    var level, why, hor = mode === 'horary', F12 = uniq(F1.concat(F2));
    if (!F12.length) { level = F4.length && !N4.length && !hor ? 'weak' : 'denied'; why = level === 'weak' ? 'The sub lord and its star lord do not show the supporting houses; only the result step does, so it is weak and depends on the period.' : 'Neither the sub lord nor its star lord signifies any supporting house (' + m.fav.join(', ') + '): not promised.'; }
    else if (F4.length && !N4.length) { level = F2.length && F2.length >= N2.length ? 'promised' : 'weak'; why = level === 'promised' ? 'The star lord shows the supporting houses and the result step confirms them: promised.' : 'Indicated, but thinly; it needs a supporting period.'; }
    else if (F4.length && N4.length) { level = 'obstacles'; why = 'Promised, but the result step also shows ' + N4.join(', ') + ': it comes with delay, obstacles or a partial result.'; }
    else if (N4.length) { level = hor ? 'spoiled' : 'obstacles'; why = hor ? 'The star lord gives an indication, but the result step shows only opposing houses (' + N4.join(', ') + '): it does not happen now, or it would break.' : 'Promised in the birth chart (the star lord shows ' + F12.join(', ') + '), but the result step shows ' + N4.join(', ') + ': delay, struggle or dissatisfaction around it.'; }
    else { level = F2.length ? 'promised' : 'weak'; why = F2.length ? 'The star lord shows the supporting houses and nothing opposes at the result step: promised; timing depends on the period.' : 'Indicated only by the sub lord itself: weak.'; }
    var retro = kch.P[st.star.lord] && kch.P[st.star.lord].retro && st.star.lord !== 'Ra' && st.star.lord !== 'Ke';
    var steps = [
      { n: 1, lord: csl, role: 'Cusp sub lord', houses: s1, fav: F1, bad: hit(m.bad, s1), t: 'The ' + nth(m.cusp) + ' cusp falls in the sub of ' + PN[csl] + ', so ' + PN[csl] + ' judges this question. It occupies and owns houses ' + (s1.join(', ') || 'none') + '.' },
      { n: 2, lord: st.star.lord, role: 'Star lord of the sub lord', houses: s2, fav: F2, bad: N2, t: PN[csl] + ' is in the star of ' + PN[st.star.lord] + '. ' + PN[st.star.lord] + ' signifies ' + (s2.join(', ') || 'no houses') + ': this shows what the matter becomes.' + (retro ? ' ' + PN[st.star.lord] + ' is retrograde: expect delay until it turns direct.' : '') },
      { n: 3, lord: st.sub.lord, role: 'Sub lord of the sub lord', houses: s3, fav: F3, bad: N3, t: PN[csl] + ' is in the sub of ' + PN[st.sub.lord] + ', which signifies ' + (s3.join(', ') || 'no houses') + '.' },
      { n: 4, lord: st.subStar.lord, role: 'Star lord of that sub lord', houses: s4, fav: F4, bad: N4, t: PN[st.sub.lord] + ' is in the star of ' + PN[st.subStar.lord] + ', which signifies ' + (s4.join(', ') || 'no houses') + ': this decides whether it fructifies.' }
    ];
    return { key: key, m: m, csl: csl, level: level, why: why, steps: steps, retro: retro, ok: ['promised', 'obstacles', 'weak'].indexOf(level) >= 0 };
  }
  var VERD = { promised: ['Promised', 'good'], weak: ['Promised, weakly', 'mixed'], obstacles: ['Promised with obstacles', 'mixed'], spoiled: ['Not now, or it breaks', 'bad'], denied: ['Not promised', 'bad'] };

  /* significators that can deliver: signify supporting houses more than opposing ones */
  function deliverers(sig, m) {
    /* a planet can deliver when it signifies the supporting houses at least as much as their negations (12th from them);
       obstacle houses (8, 12) only lower its score */
    var out = {}; Object.keys(PN).forEach(function (x) { var s = sig.sig[x] || [], f = hit(m.fav, s).length, n = hit(m.neg, s).length, o = hit(m.obs, s).filter(function (h) { return m.neg.indexOf(h) < 0 && m.fav.indexOf(h) < 0; }).length; var kh = s.indexOf(m.cusp) >= 0 ? 1 : 0; out[x] = { f: f, b: n, o: o, k: kh, ok: f > 0 && f >= n, sc: f + kh - 0.5 * o - 0.5 * n, s: s }; }); return out;
  }
  function timing(sig, m, maha, from, years, rps) {
    var D = deliverers(sig, m), to = new Date(from.getTime() + years * 365.25 * DAY), out = [], rp = rps || [];
    maha.forEach(function (md) { if (md.end <= from || md.start >= to) return;
      J.subPeriods(md).forEach(function (ad) { if (ad.end <= from || ad.start >= to || !D[ad.lord].ok) return;
        J.subPeriods(ad).forEach(function (pd) { if (pd.end <= from || pd.start >= to || !D[pd.lord].ok) return;
          var sc = D[ad.lord].sc + D[pd.lord].sc + (D[md.lord].ok ? 1 : D[md.lord].b > D[md.lord].f ? -1 : 0) + (rp.indexOf(ad.lord) >= 0 ? 1 : 0) + (rp.indexOf(pd.lord) >= 0 ? 1.5 : 0);
          /* narrow to the Sookshma whose lord is a deliverer, preferring ruling planets */
          var sks = J.subPeriods(pd).filter(function (s) { return s.end > from && D[s.lord].ok; }).sort(function (a, b) { return ((rp.indexOf(b.lord) >= 0) - (rp.indexOf(a.lord) >= 0)) || (D[b.lord].sc - D[a.lord].sc) || (a.start - b.start); });
          out.push({ md: md.lord, ad: ad.lord, pd: pd.lord, start: pd.start < from ? from : pd.start, end: pd.end, sc: sc, sk: sks[0] || null, rp: [ad.lord, pd.lord].filter(function (x) { return rp.indexOf(x) >= 0; }), mdOk: D[md.lord].ok });
        });
      });
    });
    var best = out.slice().sort(function (a, b) { return b.sc - a.sc || a.start - b.start; }), first = out.slice().sort(function (a, b) { return a.start - b.start; })[0];
    var pick = []; best.forEach(function (w) { if (pick.length < 3 && !pick.some(function (p) { return Math.abs(p.start - w.start) < 20 * DAY; })) pick.push(w); });
    if (first && pick.indexOf(first) < 0 && first.sc >= (pick[0] ? pick[0].sc - 2 : 0)) { pick.pop(); pick.push(first); }
    pick.sort(function (a, b) { return a.start - b.start; });
    return { windows: pick, deliverers: D, all: out.length };
  }
  function answer(sig, kch, maha, key, from, years, rps, mode) {
    var j = judge(sig, kch, key, mode); j.verdict = VERD[j.level][0]; j.tone = VERD[j.level][1];
    j.timing = j.ok ? timing(sig, j.m, maha, from, years, rps) : { windows: [], deliverers: deliverers(sig, j.m), all: 0 };
    return j;
  }
  return { M: M, judge: judge, timing: timing, answer: answer, deliverers: deliverers, VERD: VERD, PN: PN };
}
if (typeof module !== 'undefined') module.exports = makeKP4;
