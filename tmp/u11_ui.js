function refreshCampusTabs() {
  const ss = ss_();
  if (!ss.getSheetByName('Compare')) return;
  const A = campusAnalyse_(readResults9_(ss), routines9_(), readStudents9_(ss), CFG9);
  CFG9.campuses.forEach(function (c) {
    const sh = ss.getSheetByName(c);
    campusGrid_(A, c, pick_(A, sh.getRange('B2').getValue(), c)).write(sh, 3);
    ctBanner_(sh, '📘 ' + CFG9.unit + ' · ' + c.toUpperCase() + ' · Entry & Exit quiz results', CT_THEME[c]);
  });
  const cmp = ss.getSheetByName('Compare');
  compareGrid_(A, pick_(A, cmp.getRange('B2').getValue(), null)).write(cmp, 3);
  ctBanner_(cmp, '⚖️ ' + CFG9.unit + ' · EALING vs SOUTHALL', CT_THEME.Compare);
}
function ctBanner_(sh, text, colour) {
  sh.getRange(1, 1, 1, 11).setBackground(colour).setFontColor('#ffffff');
  sh.getRange('A1').setValue(text).setFontSize(16).setFontWeight('bold').setFontFamily('Arial');
  sh.setRowHeight(1, 36);
  sh.getRange(2, 1, 1, 11).setBackground('#f8fafc');
  sh.getRange('A2').setFontWeight('bold').setFontColor('#1f2937');
  sh.getRange('B2').setBackground('#fff2cc').setFontWeight('bold').setFontColor('#1f2937');
  sh.getRange('C2').setFontColor('#6b7280');
  sh.setTabColor(colour);
  sh.setHiddenGridlines(true);
  sh.setFrozenRows(2);
  const choices = ['Latest'].concat(routines9_().map(function (r) { return r.short; }));
  sh.getRange('B2').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(choices, true).build());
}

/* ======================= DRAWING ======================= */
// cell = value, or {v, bg, b, fc}
const CT_THEME = { Ealing: '#1e3a8a', Southall: '#065f46', Compare: '#5b21b6' };
const CT_SUBHEAD = '#e8eefc';
function Grid_(w, accent) { this.w = w; this.accent = accent || '#1e3a8a'; this.v = []; this.bg = []; this.fw = []; this.fs = []; this.fc = []; }
Grid_.prototype.row = function (cells, opt) {
  opt = opt || {};
  const v = [], bg = [], fw = [], fs = [], fc = [];
  for (let i = 0; i < this.w; i++) { v.push(''); bg.push(opt.bg || null); fw.push(opt.b ? 'bold' : 'normal'); fs.push(opt.size || 10); fc.push(opt.fc || '#1f2937'); }
  (cells || []).forEach(function (c, i) {
    if (i >= v.length) return;
    if (c !== null && typeof c === 'object' && !(c instanceof Date) && 'v' in c) {
      v[i] = c.v == null ? '' : c.v; if (c.bg) bg[i] = c.bg; if (c.b) fw[i] = 'bold'; if (c.fc) fc[i] = c.fc;
    } else v[i] = c == null ? '' : c;
  });
  this.v.push(v); this.bg.push(bg); this.fw.push(fw); this.fs.push(fs); this.fc.push(fc);
  return this;
};
Grid_.prototype.blank = function () { return this.row([]); };
Grid_.prototype.head = function (text) { return this.row([text], { b: true, size: 12, bg: this.accent, fc: '#ffffff' }); };
Grid_.prototype.cols = function (cells) { return this.row(cells, { b: true, bg: CT_SUBHEAD }); };
Grid_.prototype.note = function (text) { return this.row([text], { fc: '#4b5563' }); };
Grid_.prototype.side = function (left, right, at, hdr) { // two blocks next to each other
  const n = Math.max(left.length, right.length);
  for (let i = 0; i < n; i++) {
    const l = (left[i] || []).slice(); while (l.length < at) l.push('');
    const opt = (hdr && i === 0) ? { b: true, size: 12, bg: this.accent, fc: '#ffffff' } : (hdr && i === 1) ? { b: true, bg: CT_SUBHEAD } : {};
    this.row(l.concat(right[i] || []), opt);
  }
  return this;
};
Grid_.prototype.write = function (sh, startRow) {
  const maxR = sh.getMaxRows(), maxC = sh.getMaxColumns();
  if (maxC < this.w) sh.insertColumnsAfter(maxC, this.w - maxC);
  if (maxR >= startRow) sh.getRange(startRow, 1, maxR - startRow + 1, sh.getMaxColumns()).clear();
  if (!this.v.length) return;
  const need = startRow + this.v.length - 1;
  if (need > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), need - sh.getMaxRows());
  sh.getRange(startRow, 1, this.v.length, this.w)
    .setValues(this.v).setBackgrounds(this.bg).setFontWeights(this.fw).setFontSizes(this.fs).setFontColors(this.fc)
    .setFontFamily('Arial').setVerticalAlignment('middle').setWrap(false);
};

// plain-English labels
const CT_LEVEL_WORDS = { ALL: 'Everyone', MOST: 'Most', SOME: 'Stretch' };
function ctTodo_(p, cfg) { return p == null ? '' : p < cfg.red ? '🔴 Teach it again' : p < cfg.amber ? '🟠 Quick recap' : '🟢 Got it'; }

function campusGrid_(A, campus, code) {
  const cfg = A.cfg, r = routine_(A, code), s = A.byCode[code][campus];
  const other = cfg.campuses.filter(function (c) { return c !== campus; })[0];
  const o = A.byCode[code][other];
  const onList = A.students.filter(function (x) { return x.campus === campus; });
  const done = {}; s.list.forEach(function (x) { done[x.name] = 1; });
  const missing = onList.filter(function (x) { return !done[x.name]; });
  const g = new Grid_(11, CT_THEME[campus]);
  g.row([{ v: '📋 ' + r.title, b: true }], { size: 11 });
  g.row([{ v: '👥 ' + s.n + ' of ' + onList.length + ' students did this quiz', b: true },  '', '',
    { v: s.n ? 'Class average: ' + pct_(s.avg) : 'Class average: —', b: true, bg: s.n ? bg_(s.avg, cfg) : null }, '', '',
    { v: '⏳ Still to do: ' + missing.length, b: true }, '',
    other + ' on this quiz: ' + (o.n ? pct_(o.avg) : 'not done yet'), '', 'Updated ' + Utilities.formatDate(new Date(), 'Europe/London', 'HH:mm')]);
  g.blank();

  // Top 5 | Biggest jump
  const top = [['🏆 TOP 5 ON THIS QUIZ'], ['Place', 'Student', 'Score', '%']].concat(s.n ? rankTop_(s.list, 5) : [['', 'No answers yet']]);
  const imp = improved_(A, r.lesson, campus).filter(function (x) { return x.gain > 0; }).slice(0, 5);
  const right = [['🚀 BIGGEST JUMP: start → end of lesson'], ['Student', 'Start', 'End', 'Jump']]
    .concat(imp.length ? imp.map(function (x) { return [shortName_(x.name), pct_(x.en), pct_(x.ex), '+' + Math.round(x.gain * 100) + '%']; })
      : [['Shows when students have done the entry AND exit quiz']]);
  g.side(top, right, 6, true);
  g.blank();

  // Question by question | What to do
  const qrows = [['📊 EACH QUESTION: did they get it?'], ['Q', 'Topic', 'Who it is for', '% right', 'What to do']];
  r.questions.forEach(function (qq, i) {
    const p = s.q[i];
    qrows.push([i + 1, qq.topic, CT_LEVEL_WORDS[qq.level] || qq.level, { v: pct_(p), bg: bg_(p, cfg) }, { v: ctTodo_(p, cfg), bg: bg_(p, cfg) }]);
  });
  const order = r.questions.map(function (qq, i) { return { t: qq.topic, p: s.q[i] }; })
    .filter(function (x) { return x.p != null && x.p < cfg.amber; }).sort(function (a, b) { return a.p - b.p; }).slice(0, 3);
  const nxt = [[r.stage === 'Exit' ? '🧭 START NEXT LESSON WITH' : '🧭 WHAT TO DO IN THIS LESSON'], ['From ' + s.n + ' answers at ' + campus]];
  if (!s.n) nxt.push(['Waiting for answers']);
  else if (!order.length) nxt.push([{ v: '🟢 Everyone has got it. Move on and use the stretch tasks.', bg: '#b7e1cd' }]);
  else order.forEach(function (x) {
    nxt.push([{ v: (x.p < cfg.red ? '🔴 Teach again: ' : '🟠 Quick recap: ') + x.t + ' (only ' + pct_(x.p) + ' got it right)', bg: bg_(x.p, cfg) }]);
  });
  if (missing.length) { nxt.push(['']); nxt.push([{ v: '⏳ Haven\'t done the quiz yet:', b: true }]); nxt.push([missing.slice(0, 8).map(function (x) { return shortName_(x.name); }).join(', ') + (missing.length > 8 ? ' …' : '')]); }
  g.side(qrows, nxt, 6, true);
  g.blank();

  // Stretch check
  g.head('🎯 IS EVERY STUDENT BEING STRETCHED?');
  g.cols(['Questions for', 'What it means', '% right', 'Which questions']);
  const who = { ALL: 'Core: everyone must get these', MOST: 'Apply it: most should get these', SOME: 'Stretch: for the most able' };
  LEVELS.forEach(function (L) {
    const qs = []; r.questions.forEach(function (qq, i) { if (qq.level === L) qs.push('Q' + (i + 1)); });
    g.row([CT_LEVEL_WORDS[L], who[L], { v: pct_(s.level[L]), bg: bg_(s.level[L], cfg) }, qs.join(', ')]);
  });
  const someIdx = []; r.questions.forEach(function (qq, i) { if (qq.level === 'SOME') someIdx.push(i); });
  const fullSome = s.list.filter(function (x) { return someIdx.every(function (i) { return x.marks[i] === 1; }); });
  g.row(['⭐', { v: 'Got every stretch question right: ' + fullSome.length + (fullSome.length ? ' (' + fullSome.map(function (x) { return shortName_(x.name); }).join(', ') + ')' : ''), b: true }]);

  // Objectives (exit only)
  if (r.objectives) {
    g.blank();
    g.head('✅ DO STUDENTS KNOW HOW THEY ARE DOING? (targets they ticked vs their score)');
    g.cols(['Level', 'Target', '', '', '', '% ticked', '% right', 'What it tells me']);
    r.objectives.forEach(function (t) {
      const L = t.split(':')[0], tick = s.objs[L], real = s.level[L];
      const gap = tick == null || real == null ? '' : tick - real > 0.2 ? '⚠️ They think they can, but scores say not yet. Check their work.' : '✓ Matches their score';
      g.row([CT_LEVEL_WORDS[L] || L, t.replace(/^\w+:\s*/, ''), '', '', '', pct_(tick), { v: pct_(real), bg: bg_(real, cfg) }, gap]);
    });
  }
  g.blank();
  g.note('Colours: 🟢 80%+ got it · 🟠 60–79% quick recap · 🔴 under 60% teach it again');
  return g;
}

function compareGrid_(A, code) {
  const cfg = A.cfg, r = routine_(A, code), E = cfg.campuses[0], S = cfg.campuses[1];
  const e = A.byCode[code][E], s = A.byCode[code][S];
  const g = new Grid_(11, CT_THEME.Compare);
  g.row([{ v: '📋 ' + r.title, b: true }], { size: 11 });
  g.note('Updated ' + Utilities.formatDate(new Date(), 'Europe/London', 'HH:mm') + ' · first attempts only · Difference = ' + E + ' minus ' + S);
  g.blank();

  g.head('📊 EVERY QUIZ: class average at each campus');
  g.cols(['Quiz', '', E, 'Students', S, 'Students', 'Difference', 'Who is ahead']);
  A.routines.forEach(function (x) {
    const a = A.byCode[x.code][E], b = A.byCode[x.code][S];
    const gap = a.n && b.n ? a.avg - b.avg : null;
    const lead = !a.n && !b.n ? '' : !a.n ? 'Waiting for ' + E : !b.n ? 'Waiting for ' + S : Math.abs(gap) < 0.05 ? 'About the same' : (gap > 0 ? E : S) + ' ahead';
    g.row([x.short, '', { v: pct_(a.n ? a.avg : null), bg: bg_(a.n ? a.avg : null, cfg) }, a.n || '',
      { v: pct_(b.n ? b.avg : null), bg: bg_(b.n ? b.avg : null, cfg) }, b.n || '', signPts_(gap), lead]);
  });
  g.blank();

  g.head('🔍 EACH QUESTION: ' + r.short);
  g.cols(['Q', 'Topic', 'Who it is for', E, S, 'Difference', 'What to do']);
  r.questions.forEach(function (qq, i) {
    const a = e.q[i], b = s.q[i], gap = a != null && b != null ? a - b : null;
    let todo = '';
    if (a != null && b != null) {
      if (a < cfg.red && b < cfg.red) todo = '🔴 Teach again at both campuses';
      else if (a < cfg.red) todo = '🔴 Teach again at ' + E;
      else if (b < cfg.red) todo = '🔴 Teach again at ' + S;
      else if (Math.abs(gap) >= 0.2) todo = (gap > 0 ? E : S) + ' did better: reuse what worked there';
      else todo = '🟢 Fine at both';
    }
    g.row([i + 1, qq.topic, CT_LEVEL_WORDS[qq.level] || qq.level, { v: pct_(a), bg: bg_(a, cfg) }, { v: pct_(b), bg: bg_(b, cfg) }, signPts_(gap), todo]);
  });
  g.blank();

  g.head('🎯 IS EVERY GROUP BEING STRETCHED?');
  g.cols(['Questions for', '', E, S, 'Difference']);
  LEVELS.forEach(function (L) {
    const a = e.level[L], b = s.level[L];
    g.row([CT_LEVEL_WORDS[L], '', { v: pct_(a), bg: bg_(a, cfg) }, { v: pct_(b), bg: bg_(b, cfg) }, signPts_(a != null && b != null ? a - b : null)]);
  });
  g.blank();

  A.routines.filter(function (x) { return x.retests; }).forEach(function (en) {
    const ex = routine_(A, en.retests);
    g.head('🔁 DID IT STICK? ' + ex.short + ' → ' + en.short + ' (same topics, new questions)');
    g.cols(['Topic', '', E + ' before', E + ' after', 'Change', S + ' before', S + ' after', 'Change']);
    Object.keys(A.byCode[en.code][E].topic).forEach(function (t) {
      if (!(t in A.byCode[ex.code][E].topic)) return;
      const a1 = A.byCode[ex.code][E].topic[t], a2 = A.byCode[en.code][E].topic[t];
      const b1 = A.byCode[ex.code][S].topic[t], b2 = A.byCode[en.code][S].topic[t];
      g.row([t, '', { v: pct_(a1), bg: bg_(a1, cfg) }, { v: pct_(a2), bg: bg_(a2, cfg) }, signPts_(a1 != null && a2 != null ? a2 - a1 : null),
        { v: pct_(b1), bg: bg_(b1, cfg) }, { v: pct_(b2), bg: bg_(b2, cfg) }, signPts_(b1 != null && b2 != null ? b2 - b1 : null)]);
    });
    g.blank();
  });

  g.head('📈 PROGRESS IN EACH LESSON: start → end (students who did both quizzes)');
  g.cols(['Lesson', '', E + ' start', E + ' end', 'Progress', S + ' start', S + ' end', 'Progress']);
  lessons9_().forEach(function (L) {
    const cells = [L, ''];
    [E, S].forEach(function (c) {
      const imp = improved_(A, L, c);
      const en = mean_(imp.map(function (x) { return x.en; })), ex = mean_(imp.map(function (x) { return x.ex; }));
      cells.push(pct_(en), pct_(ex), imp.length ? signPts_(ex - en) + ' (' + imp.length + ' students)' : '');
    });
    g.row(cells);
  });
  g.blank();
  g.note('Colours: 🟢 80%+ got it · 🟠 60–79% quick recap · 🔴 under 60% teach it again');
  return g;
}
