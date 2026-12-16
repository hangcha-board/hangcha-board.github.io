/* ───────── 신규 수주: 보고 탭 (명세 5-6) — 입력하는 곳이 아니라 판 자료에서 추려 만든 표 ─────────
 * 범위 = 왼쪽 목록에서 고른 것(전체 · 업체 · PO). 행 = 끝 처리 안 한 이슈(판 순서). 판과 같은 계산(sjState)을 그대로 씀.
 * 빼는 것: 안 살아난 만약 줄 · 표시 없는 배경 · 하위 줄 · 다음 층보다 뒤 · 보고에서 빼기. 이슈 없는 줄은 업체마다 '그 밖의 할 일 N' 한 줄 */
function sjRepScope() {
  var cos = companies(), full = !!(ui.co && IX.company[ui.co]), list = full ? [IX.company[ui.co]] : cos;
  return list.map(function (co) {
    var cs = casesOf(co.id, false);
    if (full && ui.only) cs = cs.filter(function (c) { for (var x = c; x; x = parentOf(x)) if (x.id === ui.only) return true; return false; });
    return { co: co, cases: cs };
  });
}
function sjBgFlag(x) { return x.rep !== -1 && (!!urgOwn(x) || x.rep === 1); }   // 판에서 접혀도 보이는 배경 줄과 같은 규칙
function sjRepOff(x) { return x && x.rep === -1; }   // 보고에서 빼기
function sjRepDay(t) { var n = sjDayN(t); return n === 0 ? '오늘' : n === 1 ? '어제' : fmtMD(t); }
function sjRepWho(x) {   // 작은 글: 담당 · 기한 · N일째
  var p = personOf(x), a = [];
  if (p) a.push(p.name);
  if (x.due && !sjDone(x)) a.push('기한 ' + fmtMD(x.due));
  if (colKey(x) !== 'me') { var n = sjDayN(sjSince(x)); if (n >= 1) a.push(n + '일째'); }
  return a.join(' · ');
}
/* 이슈 한 줄(행) 자료 */
function sjRepRow(c, h, caseBg) {
  var st = sjState(h), T = st.T, cur = st.cur, R = { c: c, h: h, st: st, now: [], next: null, nextN: 0, last: null, flags: [] };
  var p = parentOf(c); R.po = p ? p.name : c.name; R.lot = p ? c.name : '';
  T.forEach(function (ly, k) {
    if (k > cur) return;
    ly.items.forEach(function (x) { [x].concat(subTreeIfs(x)).forEach(function (z) { if (sjDone(z) && !sjRepOff(z) && (!R.last || (z.doneAt || 0) > (R.last.doneAt || 0))) R.last = z; }); });
  });
  if (st.st === 'now') R.now = st.now.filter(function (x) { return !sjRepOff(x); });
  if (st.st === 'now' || st.st === 'blk') { var nx = T[cur + 1] ? T[cur + 1].items.filter(function (x) { return !sjRepOff(x); }) : []; R.next = nx[0] || null; R.nextN = Math.max(0, nx.length - 1); }
  var shown = {}; R.now.forEach(function (x) { shown[x.id] = 1; }); if (R.next) shown[R.next.id] = 1;
  caseBg.forEach(function (e) { R.flags.push({ t: e.x.t, urg: urgOwn(e.x), k: 'bg', o: c, i: e.i }); });
  sjBg(h).forEach(function (x, i) { if (sjBgFlag(x)) R.flags.push({ t: x.t, urg: urgOwn(x), k: 'bg', o: h, i: i }); });
  var today = d0(now());
  subTree(h).forEach(function (x) {
    if (x.ended || x.del || shown[x.id]) return;
    if (x.rep === 1) R.flags.push({ t: x.text, urg: urgOwn(x), k: 'ln', x: x });
    else if (x.due && !sjDone(x) && d0(x.due) < today && !sjRepOff(x) && (sjRole(x) !== 'if' || sjIfState(x) === 'live')) R.flags.push({ t: x.text, suf: ' (기한 ' + fmtMD(x.due) + ' 지남)', urg: 'r', k: 'late', x: x });
  });
  R.now.concat(R.next ? [R.next] : []).forEach(function (x) { if (x.due && !sjDone(x) && d0(x.due) < today) R.flags.push({ t: x.text, suf: ' (기한 ' + fmtMD(x.due) + ' 지남)', urg: 'r', k: 'late', x: x }); });
  return R;
}
/* 범위 전체 자료: 업체마다 행 + 그 밖의 할 일, 숫자 여섯, 뺀 것 */
function sjRepData() {
  var D = { groups: [], n: { open: 0, me: 0, 'in': 0, cu: 0, blk: 0, late3: 0 }, out: { ifs: 0, bg: 0, subs: 0 } };
  sjRepScope().forEach(function (g) {
    var rows = [], other = 0;
    g.cases.forEach(function (c) {
      var cbg = sjBg(c), cflag = []; cbg.forEach(function (x, i) { if (sjBgFlag(x)) cflag.push({ x: x, i: i }); }); D.out.bg += cbg.length - cflag.length;
      var heads = sjHeads(c.id, false).filter(function (h) { return !sjRepOff(h); }), first = true;
      heads.forEach(function (h) {
        var R = sjRepRow(c, h, first ? cflag : []); first = false; rows.push(R);
        var bg = sjBg(h); D.out.bg += bg.filter(function (x) { return !sjBgFlag(x); }).length;
        subTree(h).forEach(function (x) { if (x.ended || x.del) return; var r = sjRole(x); if (r === 'if' && !R.st.ns[x.id]) D.out.ifs++; if (r === 'sub' && x.rep !== 1) D.out.subs++; });
        D.n.open++; if (R.st.st === 'blk') D.n.blk++;
        var cols = {}, late = false; R.now.forEach(function (x) { cols[colKey(x)] = 1; if (colKey(x) !== 'me' && sjDayN(sjSince(x)) >= 3) late = true; });
        Object.keys(cols).forEach(function (k) { D.n[k]++; }); if (late) D.n.late3++;
      });
      if (first && cflag.length) rows.push({ c: c, h: null, po: parentOf(c) ? parentOf(c).name : c.name, lot: parentOf(c) ? c.name : '', flags: cflag.map(function (e) { return { t: e.x.t, urg: urgOwn(e.x), k: 'bg', o: c, i: e.i }; }) });
      sjLoose(c.id).forEach(function (x) {
        if (!x.ended && !sjDone(x) && !x.fail && !sjRepOff(x)) other++;
        subTree(x).forEach(function (y) { if (y.ended || y.del) return; var r = sjRole(y); if (r === 'if') D.out.ifs++; if (r === 'sub' && y.rep !== 1) D.out.subs++; });
      });
    });
    if (rows.length || other) D.groups.push({ co: g.co, rows: rows, other: other });
  });
  return D;
}
function sjRepBar(st) {
  var T = st.T, cur = st.cur;
  return T.length ? '<span class="sjprog"><span class="sjpb" aria-hidden="true">' + T.map(function (t, i) { return '<i class="' + (i < cur ? 'd' : i === cur ? (st.st === 'blk' ? 'b' : 'n') : '') + '"></i>'; }).join('') + '</span><span class="sjpn">' + Math.min(cur, T.length) + '/' + T.length + '</span></span>' : '';
}
/* 보고용 글 (명세 5단계 2차): 보고 표에서 글을 누르면 보고에만 쓰는 글(repText)을 그 자리에서 고침. 판 글은 그대로.
 * 고친 칸 = 작은 점. 고친 뒤 판 글이 바뀌면 '원문 바뀜'. 비우거나 판 글과 같게 하면 보고용 글을 없앰(판 글로 돌아감) */
ui.sjRt = '';
function sjRtOf(src) {   // src = 줄(item) 또는 { o, i } (배경 줄)
  if (src.o) { var e = sjBg(src.o)[src.i] || { t: '' }; return { key: 'b:' + src.o.id + ':' + src.i, orig: e.t, rt: e.rt || '', base: e.rb || '' }; }
  return { key: 'i:' + src.id, orig: src.text || '', rt: src.repText || '', base: src.repBase || '' };
}
function sjRT(src) { var r = sjRtOf(src); return r.rt || r.orig; }
function sjRtHtml(src, suf) {
  var r = sjRtOf(src), t = r.rt || r.orig, ch = r.rt && r.base !== r.orig;
  if (ui.sjRt === r.key) return '<textarea rows="1" class="sjrxi autoh" data-fk="rt" data-k="' + r.key + '" data-c="sjRtSet" data-e="sjRtDone" data-nl="1" aria-label="보고용 글 고치기" spellcheck="false">' + esc(sjIn(t)) + '</textarea>';
  return '<span class="sjrx' + (r.rt ? ' sjrxd' : '') + '" data-a="sjRtEdit" data-k="' + r.key + '" title="' + (r.rt ? '보고용으로 고친 글 · 판 글: ' + esc(sjIn(r.orig).replace(/\n/g, ' ')) : '눌러서 보고용 글 고치기 (판 글은 그대로)') + '">' + esc(sjIn(t).replace(/\n/g, ' ')) + (suf ? esc(suf) : '') + '</span>' +
    (ch ? '<span class="sjrxc" title="판 글: ' + esc(sjIn(r.orig).replace(/\n/g, ' ')) + '">원문 바뀜</span>' : '');
}
function sjRtFind(key) {
  var m = /^([ib]):(.+?)(?::(\d+))?$/.exec(key || ''); if (!m) return null;
  if (m[1] === 'i') return IX.item[m[2]] || null;
  var o = IX.item[m[2]] || IX.cs[m[2]]; return o ? { o: o, i: +m[3] } : null;
}
ACT.sjRtEdit = function (el, e) { if (e) e.stopPropagation(); if (window.getSelection && String(window.getSelection())) return; ui.sjRt = el.getAttribute('data-k'); ui.focus = 'rt'; ui.focusEnd = 1; render(); };
CHG.sjRtSet = function (el) {
  var src = sjRtFind(el.getAttribute('data-k')); ui.sjRt = '';
  if (!src) { render(); return; }
  var r = sjRtOf(src), v = lineText(el.value), keep = v && v !== sjIn(r.orig).trim();
  if (keep ? v === sjIn(r.rt) && r.base === r.orig : !r.rt) { render(); return; }
  change(function () {
    if (src.o) { var L = sjBg(src.o), x = L[src.i]; if (!x) return; if (keep) { x.rt = sjOut(v); x.rb = x.t; } else { delete x.rt; delete x.rb; } sjBgSave(src.o, L); return; }
    if (keep) { src.repText = v; src.repBase = src.text; } else { delete src.repText; delete src.repBase; }
    touch('items', src);
  });
};
ENT.sjRtDone = function (el) { CHG.sjRtSet(el); };
document.addEventListener('keydown', function (e) {
  if (!SJ || e.key !== 'Escape' || !e.target || !e.target.classList || !e.target.classList.contains('sjrxi')) return;
  e.preventDefault(); e.stopPropagation(); e.target.removeAttribute('data-c'); ui.sjRt = ''; render();
}, true);
function sjRepChip(x) { var k = colKey(x); return '<span class="sjw w-' + k + ' ro">' + SJ_SIDE[k] + '</span>'; }
function sjRepRowHtml(R) {
  var h = R.h, st = R.st;
  var td1 = '<td class="r1"><b>' + esc(R.po) + '</b>' + (R.lot ? '<small>' + esc(R.lot) + '</small>' : '') + '</td>';
  if (!h) return '<tr data-case="' + R.c.id + '">' + td1 + '<td class="r2"><span class="mut">—</span></td><td></td><td></td><td></td><td class="r6" data-l="걸리는 점">' + sjRepFlags(R.flags) + '</td></tr>';
  var d = parseRdd(h.at || '') || null, t = d && !d.month ? d.t : h.c;
  var td2 = '<td class="r2"><span class="sjdate ro">' + esc(fmtMD(t)) + '</span>' + sjRtHtml(h) + '</td>';
  var td3 = '<td class="r3" data-l="진행">' + sjRepBar(st) + (R.last ? '<div class="rl">✓ ' + sjRtHtml(R.last) + (R.last.doneAt && sjDayN(R.last.doneAt) <= 1 ? ' <small>' + sjRepDay(R.last.doneAt) + '</small>' : '') + '</div>' : '') + '</td>';
  var td4 = st.st === 'blk' ? '<span class="sjblk">막힘 · 다음 수를 정해야 함</span>' : st.st === 'done' ? '<span class="sjok">다 됨</span>' : st.st === 'empty' ? '<span class="mut">—</span>' :
    R.now.map(function (x) { var w = sjRepWho(x); return '<div class="rn">' + sjRepChip(x) + '<span class="sjrnt">' + sjRtHtml(x) + '</span>' + (w ? '<small>' + esc(w) + '</small>' : '') + '</div>'; }).join('');
  var td5 = R.next ? sjRtHtml(R.next) + (R.nextN ? ' <small>외 ' + R.nextN + '</small>' : '') : '<span class="mut">—</span>';
  return '<tr data-id="' + h.id + '">' + td1 + td2 + td3 + '<td class="r4" data-l="지금 누구 차례">' + td4 + '</td><td class="r5" data-l="다음">' + td5 + '</td><td class="r6" data-l="걸리는 점">' + sjRepFlags(R.flags) + '</td></tr>';
}
function sjRepFlags(F) { return F.length ? F.map(function (f) { return '<div class="rf' + (f.urg ? ' f-' + f.urg : '') + '">' + sjRtHtml(f.x || { o: f.o, i: f.i }, f.suf) + '</div>'; }).join('') : '<span class="mut">—</span>'; }
function sjRepFlagT(f) { return sjIn(sjRT(f.x || { o: f.o, i: f.i })).replace(/\n/g, ' ') + (f.suf || ''); }
function sjRepHtml() {
  var D = sjRepData(), N = D.n, h = '<section class="sjrp">';
  h += '<div class="sjrh"><h3>신규 수주 진행 보고 <span>' + esc(fmtMDW(now())) + ' 기준</span></h3><div class="sjrb">' +
    '<button type="button" class="btn md" data-a="sjRepCopy">글로 복사</button><button type="button" class="btn md pri" data-a="sjRepPrint">인쇄 · PDF</button></div></div>';
  h += '<div class="sjrn">' + [['open', '열린 이슈'], ['me', '내 차례'], ['in', '내부 회신 대기'], ['cu', '고객 · 법인 회신 대기'], ['blk', '막힘'], ['late3', '3일 넘게 답 없음']].map(function (k) {
    return '<div class="sjk k-' + k[0] + (N[k[0]] && (k[0] === 'blk' || k[0] === 'late3') ? ' hot' : '') + '"><span>' + (k[0] === 'me' || k[0] === 'in' || k[0] === 'cu' ? '<i class="kd"></i>' : '') + k[1] + '</span><div class="kv"><b>' + N[k[0]] + '</b><small>PO</small></div></div>';
  }).join('') + '</div>';
  if (!D.groups.length) h += '<p class="sjr0 mut">보고할 이슈가 없어.</p>';
  D.groups.forEach(function (g) {
    h += '<div class="sjrg" data-co="' + g.co.id + '"><h4>' + esc(g.co.name) + '<span>열린 이슈 ' + g.rows.filter(function (R) { return R.h; }).length + '</span></h4><table class="sjrt"><colgroup><col class="q1"><col class="q2"><col class="q3"><col class="q4"><col class="q5"><col class="q6"></colgroup>' +
      '<thead><tr><th>PO · 항차</th><th>무슨 일</th><th>진행</th><th>지금 누구 차례</th><th>다음</th><th>걸리는 점</th></tr></thead><tbody>' + g.rows.map(sjRepRowHtml).join('') +
      (g.other ? '<tr class="roth"><td colspan="6">그 밖의 할 일 ' + g.other + '</td></tr>' : '') + '</tbody></table></div>';
  });
  h += '<p class="sjrf">보고에서 뺀 것(내 판에는 있음): 만약 줄 ' + D.out.ifs + ' · 배경 ' + D.out.bg + '줄 · 하위 줄 ' + D.out.subs + '</p>';
  return h + '</section>';
}
/* 글로 복사: ■ 업체 / - [PO · 항차] 무슨 일 → 지금: (차례) 글 / 다음: 글 / 걸리는 점: 글 */
function sjRepText() {
  var D = sjRepData(), out = ['신규 수주 진행 보고 · ' + sjToday().replace(/-/g, '.') + ' 기준', ''];
  D.groups.forEach(function (g) {
    out.push('■ ' + g.co.name);
    g.rows.forEach(function (R) {
      var tag = '[' + R.po + (R.lot ? ' · ' + R.lot : '') + '] ';
      if (!R.h) { out.push('- ' + tag + '걸리는 점: ' + R.flags.map(sjRepFlagT).join(', ')); return; }
      var st = R.st, now = st.st === 'blk' ? '막힘 · 다음 수를 정해야 함' : st.st === 'done' ? '다 됨' : R.now.map(function (x) { var w = sjRepWho(x); return '(' + SJ_SIDE[colKey(x)] + ') ' + sjRT(x) + (w ? ' [' + w + ']' : ''); }).join(', ') || '—';
      var s = '- ' + tag + sjRT(R.h) + ' → 지금: ' + now;
      if (R.next) s += ' / 다음: ' + sjRT(R.next) + (R.nextN ? ' 외 ' + R.nextN : '');
      if (R.flags.length) s += ' / 걸리는 점: ' + R.flags.map(sjRepFlagT).join(', ');
      out.push(s);
    });
    if (g.other) out.push('- 그 밖의 할 일 ' + g.other);
    out.push('');
  });
  return out.join('\n').replace(/\n+$/, '') + '\n';
}
ACT.sjRepCopy = function (el, e) {
  if (e) e.stopPropagation();
  var t = sjRepText(), done = function () { el.textContent = '복사했어'; setTimeout(function () { if (el.isConnected) el.textContent = '글로 복사'; }, 1500); };
  var fb = function () { var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (x) {} ta.remove(); done(); };
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fb); else fb(); } catch (x) { fb(); }
};
ACT.sjRepPrint = function (el, e) { if (e) e.stopPropagation(); window.print(); };
ACT.sjTab = function (el, e) {
  if (e) e.stopPropagation();
  var v = el.getAttribute('data-v'), cur = ui.sjf.tab === 'rep' || ui.sjf.tab === 'flow' ? ui.sjf.tab : 'board'; if (cur === v) return;
  ui.sjf.tab = v; ui.cur = null; ui.sjRt = ''; closeFloat(); ui.editItem = ''; sjSaveUi(); render();
};
