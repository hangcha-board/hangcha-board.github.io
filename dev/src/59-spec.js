/* ───────── 제품 스펙 탭 (수주 12/19 밤 사용자: "별도 탭에 엑셀 백데이터 페이지처럼 … 장비명 쓰면 스펙이 쫙 나오게" · "맨 앞에는 칠러 스크러버 골라야지") ─────────
 * 위쪽 크롬 탭 판 | 모듈 틀 | 업무 분장 | 제품 스펙 (ui.tplView 3). 한 줄 = GST 모델 하나: [칠러 | 스크러버] · 모델명(키) · 방식(스크러버) · 인렛/채널 수 · 최대 처리 용량 SLM(스크러버) · 비고.
 * 자료 = meta().spec [{k, m, w, n, cap, x}] (기본 줄 없음, 사용자가 직접 넣음). 메인 모델 줄은 이 표에서 모델명으로 찾아(VLOOKUP) 비어 있는 칸에 보여 줌.
 * 칸 규칙 = 앱 전체: Enter = 저장 + 다음 칸(줄 끝이면 아래 줄), ↑ ↓ = 위아래 줄 같은 칸, Esc = 취소, 우클릭 · Ctrl+Enter · Ctrl+Shift+Enter = 위 · 아래 행 추가, 삭제하기, Ctrl+Z */
var SPEC_K = [['chi', '칠러'], ['scr', '스크러버']], SPEC_W = ['Burn-Wet', 'Plasma-Wet', 'Heat-Wet', 'Wet', 'Dry'];
var SPEC_COLS = ['k', 'm', 'w', 'n', 'cap', 'x'];
function specList() { var m = meta(); return (Array.isArray(m.spec) ? m.spec : []).map(function (x) { x = x || {}; return { k: String(x.k || ''), m: String(x.m || ''), w: String(x.w || ''), n: String(x.n || ''), cap: String(x.cap || ''), x: String(x.x || '') }; }); }
function specPut(L) { var m = meta(); m.spec = L.map(function (x) { return { k: x.k || '', m: x.m || '', w: x.w || '', n: x.n || '', cap: x.cap || '', x: x.x || '' }; }); touch('meta', m); }
function specOf(name) { var n = String(name || '').trim().toLowerCase(); if (!n) return null; var L = specList(); for (var i = 0; i < L.length; i++) if (L[i].m.trim().toLowerCase() === n) return L[i]; return null; }
function specTab() { return '<button type="button" role="tab" class="ctab spectab" data-a="spView" data-tab="spec" aria-selected="' + (ui.tplView === 3) + '" title="GST 모델별 스펙 (모델명 쓰면 메인에 불러옴)">제품 스펙</button>'; }
function specWOpts(v) {   // 방식 목록 + 직접 입력한 값(기억)
  var flat = SPEC_W.slice(), lo = flat.map(function (x) { return x.toLowerCase(); }), extra = [];
  pohOwnList('w').forEach(function (x) { if (lo.indexOf(String(x.v).toLowerCase()) < 0 && extra.indexOf(x.v) < 0) extra.push(x.v); });
  if (v && lo.indexOf(v.toLowerCase()) < 0 && extra.indexOf(v) < 0) extra.unshift(v);
  return flat.concat(extra);
}
function specCell(i, g, x) {
  var fk = 'spec-' + i + '-' + g, base = ' data-fk="' + fk + '" data-i="' + i + '" data-g="' + g + '" data-c="specSet" aria-label="' + (i + 1) + '번 줄 ' + specLab(g, x.k) + '"';
  if (g === 'k') return '<select class="specin specsel' + (x.k ? '' : ' need') + '"' + base + '><option value="" hidden' + (x.k ? '' : ' selected') + '>확인 필요</option>' + SPEC_K.map(function (o) { return '<option value="' + o[0] + '"' + (x.k === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
  if ((g === 'w' || g === 'cap') && x.k !== 'scr') return '<span class="specna" aria-hidden="true">—</span>';
  if (g === 'w') {
    if (ui.pohOwn === fk) return '<input class="specin"' + base + ' data-e="specEnt" value="' + esc(x.w) + '" placeholder="방식 이름" spellcheck="false" autocomplete="off">';
    return '<select class="specin specsel' + (x.w ? '' : ' z') + '"' + base + '><option value="" hidden' + (x.w ? '' : ' selected') + '>방식</option>' + (x.w ? '<option value="">확인 필요</option>' : '') + specWOpts(x.w).map(function (o) { return '<option value="' + esc(o) + '"' + (x.w === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '<option value="' + POH_OWN + '">직접 입력</option></select>';
  }
  if (g === 'n' || g === 'cap') return '<input class="specin"' + base + ' data-e="specEnt" value="' + esc(x[g]) + '" placeholder="' + '' + '" inputmode="decimal" spellcheck="false" autocomplete="off">';
  return '<textarea rows="1" class="specin autoh"' + base + ' data-e="specEnt" placeholder="' + '' + '" spellcheck="false" autocomplete="off">' + esc(x[g]) + '</textarea>';   // 수주 105: 글 칸(모델명 · 비고) = 줄바꿈(긴 글 잘림 없게)
}
function specLab(g, k) { return { k: '제품', m: '모델명', w: '방식', n: k === 'chi' ? '채널 수' : k === 'scr' ? '인렛 수' : '인렛 · 채널 수', cap: '최대 처리 용량 (SLM)', x: '비고' }[g]; }
function specBoardHtml(cos) {
  var L = specList();
  var hd = '<div class="specr spech" role="row"><div class="specc specno" role="columnheader">No.</div>' + SPEC_COLS.map(function (g) { return '<div class="specc" role="columnheader">' + (g === 'cap' ? '최대 처리 용량 <small>SLM</small>' : g === 'n' ? '인렛 · 채널 수' : specLab(g, '')) + '</div>'; }).join('') + '</div>';
  var rows = L.map(function (x, i) { return '<div class="specr" role="row" data-i="' + i + '"><div class="specc specno" role="rowheader">' + (i + 1) + '</div>' + SPEC_COLS.map(function (g) { return '<div class="specc c-' + g + '" role="cell">' + specCell(i, g, x) + '</div>'; }).join('') + '</div>'; }).join('');
  var nk = ui.specNewK || '';
  var nw = '<div class="specr specnew" role="row"><div class="specc specno z" aria-hidden="true">' + (L.length + 1) + '</div><div class="specc c-k" role="cell"><select class="specin specsel' + (nk ? '' : ' z') + '" data-fk="spec-new-k" data-c="specNewK" aria-label="새 줄 제품"><option value="" hidden' + (nk ? '' : ' selected') + '>칠러 | 스크러버</option>' + SPEC_K.map(function (o) { return '<option value="' + o[0] + '"' + (nk === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
    '<div class="specc c-m" role="cell"><textarea rows="1" class="specin specnewin autoh" data-fk="spec-new-m" data-e="specNew" placeholder="여기에 입력하세요" spellcheck="false" autocomplete="off" aria-label="새 줄 모델명"></textarea></div><div class="specc specrest" role="cell"></div></div>';
  var body = '<section class="mgw specw"><p class="spechint">모델 하나에 한 줄. Dashboard에서 이 모델명을 쓰면 빈 칸에 이 값이 들어가 보여 (그 PO에서 고치면 그 PO만 바뀜).</p><div class="spect" role="table" aria-label="제품 스펙">' + hd + rows + nw + '</div></section>';
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('spec')) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv specv' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + body + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
ACT.spView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 3; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0;
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
function specNum(v) { return String(v || '').replace(/\s*(slm|ch|채널|인렛|inlet|개)$/i, '').replace(/[^\d.,]/g, ''); }
function specSave(el) {
  var i = +el.getAttribute('data-i'), g = el.getAttribute('data-g'), L = specList(); if (!L[i]) return false;
  var v = keepLine(el.value).trim(); if (g === 'n' || g === 'cap') v = specNum(v);
  if (!document.contains(el) && L[i][g] !== el.defaultValue && el.tagName !== 'SELECT') return false;
  if (L[i][g] === v) return false;
  change(function () { L[i][g] = v; specPut(L); });
  return true;
}
CHG.specSet = function (el) {
  var g = el.getAttribute('data-g'), fk = el.getAttribute('data-fk');
  if (el.value === POH_OWN) { pohOwnOpen(fk); return; }   // 방식 직접 입력 → 그 자리 글 칸
  if (ui.pohOwn === fk && el.tagName === 'INPUT') { ui.pohOwn = ''; pohOwnRec('w', el.value); }
  if (!specSave(el)) { if (ui.pohOwn === '' && g === 'w') render(); else showSaved('[data-fk="' + fk + '"]', (specList()[+el.getAttribute('data-i')] || {})[g] || ''); }
};
CHG.specNewK = function (el) { ui.specNewK = el.value; ui.focus = 'spec-new-m'; render(); };
function specNext(i, g, L0) {   // 줄 안 다음 칸(줄 끝 → 아래 줄 첫 칸, 맨 아래 → 새 줄)
  var L = L0 || specList(), x = L[i] || {}, cols = SPEC_COLS.filter(function (c) { return x.k === 'scr' || (c !== 'w' && c !== 'cap'); }), j = cols.indexOf(g);
  if (j >= 0 && j + 1 < cols.length) return 'spec-' + i + '-' + cols[j + 1];
  return i + 1 < L.length ? 'spec-' + (i + 1) + '-k' : 'spec-new-m';
}
function specGo(fk) { ui.focus = fk; render(); ui.focus = ''; var q = document.querySelector('[data-fk="' + fk + '"]'); if (q && document.activeElement !== q) focusQuiet(q); }
ENT.specEnt = function (el) {
  var i = +el.getAttribute('data-i'), g = el.getAttribute('data-g'), to = specNext(i, g), fk = el.getAttribute('data-fk');
  if (ui.pohOwn === fk) { ui.pohOwn = ''; pohOwnRec('w', el.value); }
  ui.focus = window.__noFocus ? '' : to;
  if (!specSave(el) && !window.__noFocus) specGo(to);
};
ENT.specNew = function (el) {
  var v = keepLine(el.value).trim(); if (!v) return;
  var L = specList(), k = ui.specNewK || ''; L.push({ k: k, m: v, w: '', n: '', cap: '', x: '' }); var i = L.length - 1;
  el.value = ''; ui.focus = window.__noFocus ? '' : k ? specNext(i, 'm', L) : 'spec-' + i + '-k';
  if (tabOut && tabOut.d > 0) tabTo(k ? specNext(i, 'm', L) : 'spec-' + i + '-k');
  change(function () { specPut(L); }, '제품 스펙에 한 줄을 넣었어 (Ctrl+Z로 되돌리기)');
};
function specAdd(i, below) { var L = specList(), at = Math.max(0, Math.min(L.length, below ? i + 1 : i)); L.splice(at, 0, { k: '', m: '', w: '', n: '', cap: '', x: '' }); ui.pop = null; ui.focus = 'spec-' + at + '-k'; change(function () { specPut(L); }); }
function specDel(i) { var L = specList(); if (!L[i]) return; L.splice(i, 1); ui.pop = null; change(function () { specPut(L); }, '줄을 지웠어 (Ctrl+Z로 되돌리기)'); }
ACT.specAbove = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'spec') specAdd(ui.pop.i, false); };
ACT.specBelow = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'spec') specAdd(ui.pop.i, true); };
ACT.specDel = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'spec') specDel(ui.pop.i); };
function specPopHtml(p) {
  var x = specList()[p.i]; if (!x) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(x.m || (p.i + 1) + '번 줄') + '</div>' +
    '<button data-a="specAbove">위에 행 추가 <span class="mut">Ctrl+Shift+Enter</span></button><button data-a="specBelow">아래에 행 추가 <span class="mut">Ctrl+Enter</span></button>' +
    '<button class="pdel" data-a="specDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button></div>';
}
if (typeof document !== 'undefined') {
  document.addEventListener('contextmenu', function (e) {
    var r = e.target.closest && e.target.closest('.specr[data-i]'); if (!r || ui.modal) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var a = document.activeElement; if (a && a.classList && a.classList.contains('specin') && a.getAttribute('data-g') && a.tagName !== 'SELECT') specSave(a);
    var z = window.ZM || 1; ui.menu = false; ui.pop = { type: 'spec', i: +r.getAttribute('data-i'), x: Math.max(8, Math.min(e.clientX, winW() - 240 * z)), y: Math.max(8, Math.min(e.clientY, winH() - 120 * z)) };
    render();
  }, true);
  document.addEventListener('keydown', function (e) {
    var el = e.target; if (!el || !el.classList || !el.classList.contains('specin') || e.isComposing || e.keyCode === 229) return;
    var nw = !el.hasAttribute('data-i'), g = el.getAttribute('data-g') || 'm', n = specList().length, i = nw ? n : +el.getAttribute('data-i');
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); e.stopPropagation(); if (nw) { if (e.shiftKey && n) specAdd(n - 1, true); return; } if (el.tagName !== 'SELECT') specSave(el); specAdd(i, !e.shiftKey); return; }
    if (el.tagName === 'SELECT' && e.key === 'Enter' && !nw) { e.preventDefault(); e.stopPropagation(); specGo(specNext(i, g)); return; }   // 고르는 칸 Enter = 다음 칸
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    if (el.tagName === 'SELECT' && /^Arrow/.test(e.key)) {   // 닫힌 고르는 칸에서 방향키 = 옆 · 위아래 칸으로(값은 그대로). 전에는 브라우저가 값을 바꿔 저장했음(검사 F228)
      e.preventDefault(); e.stopPropagation(); var rw = el.closest('.specr'), vis = function (x) { return x.offsetParent !== null; }, C = [].filter.call(rw.querySelectorAll('.specin'), vis), q = null;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') q = C[C.indexOf(el) + (e.key === 'ArrowRight' ? 1 : -1)];
      else { var RS = [].filter.call(rw.parentNode.querySelectorAll('.specr'), function (r) { return !!r.querySelector('.specin'); }), t = RS[RS.indexOf(rw) + (e.key === 'ArrowUp' ? -1 : 1)], g2 = el.closest('.c-w') ? 'w' : 'k'; q = t && ([].filter.call(t.querySelectorAll('.c-' + g2 + ' .specin'), vis)[0] || [].filter.call(t.querySelectorAll('.specin'), vis)[0]); }
      if (q) { focusQuiet(q); if (q.tagName !== 'SELECT' && q.select) try { q.select(); } catch (x) {} } return;
    }
    var up = e.key === 'ArrowUp', dn = e.key === 'ArrowDown'; if (!up && !dn || el.tagName === 'SELECT') return;
    if (txtArrow(el, e) !== 'edge') { e.stopPropagation(); return; }   // 수주 105(사용자 "HOME버튼처럼"): 먼저 글 맨 앞 · 맨 끝, 이미 거기일 때만 위 · 아래 칸
    var j = up ? i - 1 : i + 1; if (j < 0) return;
    var to = j >= n ? (nw ? '' : 'spec-new-m') : 'spec-' + j + '-' + (nw ? 'm' : g); if (!to || !document.querySelector('[data-fk="' + to + '"]')) to = j < n ? 'spec-' + j + '-m' : to; if (!to) return;
    e.preventDefault(); e.stopPropagation(); if (!nw && el.tagName !== 'SELECT') specSave(el); specGo(to);
  }, true);
}
/* 메인 모델 줄 → 스펙 탭 값(VLOOKUP): 모델 줄 칸이 비어 있으면 스펙 값을 보여 줌(따라감), 그 PO에서 고치면 그 값(작은 점) */
function specFor(x) { return x && x.m ? specOf(x.m) : null; }
function specVal(x, f) { var s = specFor(x); if (!s) return ''; return f === 'in' || f === 'ch' ? s.n : f === 'w' ? s.w : f === 'cap' ? s.cap : f === 'x' ? s.x : ''; }
function specDot(x, f) { var s = specFor(x), v = String((x || {})[f] || '').trim(), sv = specVal(x, f); return s && v && sv && v !== sv ? '<i class="specdot" title="이 PO에서 고친 값 (스펙 탭: ' + esc(sv) + ')" aria-label="스펙과 다르게 고침"></i>' : ''; }
ACT.specAddFrom = function (el, e) {   // 스펙 탭에 없는 모델 → 한 줄 더하기(이 모델 줄에 적은 값으로)
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], i = +el.getAttribute('data-k'); if (!c) return;
  var M = pohMods(c, pohLots(c)), x = M[i]; if (!x || !x.m || specOf(x.m)) return;
  var k = pohKindOf(c), L = specList();
  L.push({ k: k === 'chi' || k === 'scr' ? k : '', m: String(x.m).trim(), w: x.w || '', n: String((k === 'chi' ? x.ch : x['in']) || ''), cap: x.cap || '', x: x.x || '' });
  change(function () { specPut(L); }, '제품 스펙 탭에 ' + x.m + '을 넣었어 (Ctrl+Z로 되돌리기)');
};
