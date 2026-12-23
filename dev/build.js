/* dev/src/ 의 조각을 한 칸 위(배포되는 폴더)로 묶음:  node build.js [빌드번호] */
const fs = require('fs'), path = require('path');
/* node build.js --suju [빌드번호] : 같은 소스를 수주 앱 '수주 보드'(../suju/, 12/20 전 이름 '신규 수주 관리')로 묶음. 저장 키 · 드라이브 파일 · 앱 이름만 바꿈 */
const SUJU = process.argv.includes('--suju'); if (SUJU) process.argv.splice(process.argv.indexOf('--suju'), 1);
const SRC = path.join(__dirname, 'src'), OUT = SUJU ? path.join(__dirname, '..', '.suju-old') : path.join(__dirname, '..');
/* 수주 앱(12/23 사용자 "그냥 옛날 주소 없애 아예"): 배포되는 ../suju/ 와 ../suju/new/ 는 둘 다 새 디자인. 옛 디자인 묶음은 ../.suju-old/ 로 따로 나와 자동 검사(test.js)만 씀 = 저장소 · 실제 주소에 안 올라감(.gitignore) */
function sjWords(t) {   // 12/19 밤 사용자 용어 = 업체 · PO · 항차(두 앱 같음). 예전 PO → 건 · 항차 → 장비 바꿈은 뺌("+ 건 추가" 같은 말이 남던 원인)
  return t.replace(/승훈스 진행사항/g, '수주 보드');   // 12/20 사용자 "앱 이름이랑 아이콘은 좀 예쁘게 다시" → 수주 보드
}
function sjJs(t) { return sjWords(t).replace(/'hc_/g, "'sj_").replace(/hangcha\.json/g, 'suju-board.json').replace(/'hangcha-'/g, "'suju-'").replace(/hcModels/g, 'sjModels'); }
function sjPaths(t) { return t.replace(/fonts\/PretendardVariable/g, '../fonts/PretendardVariable').replace(/icons\/apple-touch-icon\.png/g, 'icon-192.png').replace(/icons\/icon-/g, 'icon-'); }
const cfgPath = path.join(__dirname, 'config.json');
const cfgAll = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const BK = SUJU ? 'sujuBuild' : 'build';
if (process.argv[2]) { cfgAll[BK] = Number(process.argv[2]); fs.writeFileSync(cfgPath, JSON.stringify(cfgAll, null, 2) + '\n'); }
const cfg = { clientId: cfgAll.clientId, contact: cfgAll.contact, build: cfgAll[BK] || 1 }; if (SUJU) cfg.variant = 'suju';
const W = (f, t) => fs.writeFileSync(path.join(OUT, f), t);
const R = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');
const jsRaw = fs.readdirSync(SRC).filter(f => /^\d\d-.*\.js$/.test(f)).sort().map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n');
const js = SUJU ? sjJs(jsRaw) : jsRaw;
fs.mkdirSync(OUT, { recursive: true });
const CH = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'changes.json'), 'utf8'))[SUJU ? 'suju' : 'root'] || {}; } catch (e) { return {}; } })();
/* 버전마다 배포 날짜 · 시간(KST)(12/20 사용자 "업데이트 내역에 시간도 써, 날짜랑" · 상시 "일잘러는 웬만한 건 시간 · 날짜, 넘버링은 기본"): changes.json 의 sujuAt / rootAt. 지난 버전 = main 병합 시각에서 채움. 이번 번호에 시각이 없으면 지금(묶는 때 = 배포 직전) KST로 적어 둠 */
const CHAT = (() => {
  const f = path.join(__dirname, 'changes.json'), k = SUJU ? 'sujuAt' : 'rootAt';
  try {
    const all = JSON.parse(fs.readFileSync(f, 'utf8')), at = all[k] = all[k] || {};
    if (!at[cfg.build]) {
      const d = new Date(Date.now() + 9 * 3600e3), p = (n) => String(n).padStart(2, '0');
      at[cfg.build] = d.getUTCFullYear() + '.' + p(d.getUTCMonth() + 1) + '.' + p(d.getUTCDate()) + ' ' + p(d.getUTCHours()) + ':' + p(d.getUTCMinutes());
      fs.writeFileSync(f, JSON.stringify(all, null, 2) + '\n');
    }
    return at;
  } catch (e) { return {}; }
})();
W('app.js', "/* " + (SUJU ? '수주 보드' : '항차 상황판') + " · 소스는 " + (SUJU ? 'dev/' : '') + "src/ 에 있어. 이 파일은 build.js 가 묶은 것 */\n(function () {\n'use strict';\nwindow.HC_CONFIG = " + JSON.stringify(cfg) + ";\nvar HC_CHANGES = " + JSON.stringify(CH) + ";\nvar HC_CHANGES_AT = " + JSON.stringify(CHAT) + ";\n" + js + "\n})();\n");
/* 스타일: src/css/ 의 조각을 번호 순서대로 이어 붙임 (00 토큰 → 10 틀 → 30 목록 → 40 판 → 50 줄 → 70 뜨는 것 → 90 좁은 화면) */
const CSSD = path.join(SRC, 'css');
const css = fs.readdirSync(CSSD).filter(f => /^\d\d-.*\.css$/.test(f)).sort().map(f => fs.readFileSync(path.join(CSSD, f), 'utf8')).join('\n');
/* 관리표 판 폭 조건(@container apb)을 html 칸 이름(q-le1300 등)으로 바꿔 묶음(12/20 "프레젠테이션 느려"): 판 전체가 크기 질의 그릇이면
 * 그리기 · 폭 바뀜마다 판 안 모든 요소 스타일을 배치 도중에 다시 셈(아이패드급 1~4초). 폭은 52-sjap.js apbQ 가 재서 html 칸 이름으로 켬. 소스는 @container 그대로 */
const CQ = { ge: new Set(), le: new Set() };
function cqFlat(t) {
  let out = '', i = 0;
  const skipC = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
  const match = (s, k) => { let d = 0; for (let j = k; j < s.length; j++) { if (s[j] === '/' && s[j + 1] === '*') { j = s.indexOf('*/', j + 2) + 1; continue; } if (s[j] === '{') d++; else if (s[j] === '}') { d--; if (!d) return j; } } throw new Error('cqFlat: 괄호 짝 없음'); };
  const splitTop = (s) => { const o = []; let d = 0, st = 0; for (let j = 0; j < s.length; j++) { const c = s[j]; if (c === '(') d++; else if (c === ')') d--; else if (c === ',' && !d) { o.push(s.slice(st, j)); st = j + 1; } } o.push(s.slice(st)); return o; };
  const sel = (S, w) => splitTop(S).map(x => { x = x.trim(); let d = 0, at = -1; for (let j = 0; j < x.length; j++) { const c = x[j]; if (c === '(') d++; else if (c === ')') d--; else if (!d && c === ':' && x[j + 1] === ':') { at = j; break; } } return at < 0 ? x + w : x.slice(0, at) + w + x.slice(at); }).join(',');
  const body = (b, w) => { b = skipC(b); let o = '', k = 0; for (;;) { const ob = b.indexOf('{', k); if (ob < 0) { o += b.slice(k); break; } const head = b.slice(k, ob), cb = match(b, ob), inner = b.slice(ob + 1, cb); o += head.trim().startsWith('@') ? head + '{' + body(inner, w) + '}' : sel(head, w) + '{' + inner + '}'; k = cb + 1; } return o; };
  for (;;) {
    const at = t.indexOf('@container apb', i); if (at < 0) { out += t.slice(i); break; }
    const ob = t.indexOf('{', at), cond = t.slice(at + 14, ob), cb = match(t, ob);
    const cls = cond.split(/\band\b/).map(c => { const m = /\(\s*(min|max)-width\s*:\s*(\d+)px\s*\)/.exec(c); if (!m) throw new Error('cqFlat: 모르는 조건 ' + c); const n = +m[2]; CQ[m[1] === 'min' ? 'ge' : 'le'].add(n); return '.q-' + (m[1] === 'min' ? 'ge' : 'le') + n; }).join('');
    out += t.slice(i, at) + '/* ' + cond.trim() + ' */' + body(t.slice(ob + 1, cb), ':where(html' + cls + ' .main.sj.ap .bscroll *)');
    i = cb + 1;
  }
  return out.replace('.main.sj.ap .bscroll{container:apb / inline-size}', '');
}
/* 수주(12/21 사용자 "그냥 뭐든 똑같이 보이게 하라고"): 손가락 기기(hover:none)만 다르게 그리던 규칙을 수주 묶음에선 끔 → PC · 아이패드 · 폰 같은 모양(폭에 따라 축소만) */
/* 올려야 뜨는 단추(:hover 에서 visibility:visible)는 0.15초 뒤에야 보이고 눌림(수주 193, 검사 F330 ~ F334 F337 F338): 마우스가 막 온 자리 · 손가락이 닿은 자리의 누름을 그 순간 나타난 ✕ 가 가로채 줄 · 모델이 지워졌음.
 * 소스에는 그냥 visibility:visible 로 쓰면 되고, 여기서 모든 규칙에 한꺼번에 붙음 → 새 단추도 저절로. 올려야 뜨는 단추를 opacity 로 숨기지 말 것(안 보여도 눌림. 검사 test.js '안 보이는 단추') */
const HOV_WAIT = '.15s';
function hovWait(t) {
  const split = (s) => { const o = []; let d = 0, st = 0; for (let j = 0; j < s.length; j++) { const c = s[j]; if (c === '(' || c === '[') d++; else if (c === ')' || c === ']') d--; else if (c === ',' && !d) { o.push(s.slice(st, j)); st = j + 1; } } o.push(s.slice(st)); return o; };
  let n = 0; const out = t.replace(/((?:^|[{}]|\*\/)\s*)([^{}@;]*:hover[^{}@;]*)\{([^{}]*visibility:visible[^{}]*)\}/g, (m, pre, sel, dec) => { const H = split(sel.replace(/\/\*[\s\S]*?\*\//g, '')).map(x => x.trim()).filter(x => /:hover/.test(x) && !/::/.test(x)); n++; return m + H.join(',') + '{transition:visibility 0s ' + HOV_WAIT + '!important}'; });
  if (n < 5 && t.length > 200000) throw new Error('hovWait: 올려야 뜨는 단추 규칙을 못 찾음'); return out;
}
const cssF = SUJU ? cqFlat(css).replace(/\(\s*hover\s*:\s*none\s*\)/g, '(hover:hover) and (hover:none)') : cqFlat(css), cssH = hovWait(cssF);
W('app.css', SUJU ? sjPaths(cssH) : cssH);
{ const AJ = path.join(OUT, 'app.js'), A = fs.readFileSync(AJ, 'utf8'), Q = JSON.stringify({ ge: [...CQ.ge].sort((a, b) => a - b), le: [...CQ.le].sort((a, b) => a - b) }); if (A.indexOf('/*CQ_TH*/null') < 0) throw new Error('app.js 에 /*CQ_TH*/null 없음'); fs.writeFileSync(AJ, A.replace('/*CQ_TH*/null', Q)); }   // 판 폭 조건 값 → 52-sjap.js apbQ
const T = (t) => { t = t.replace(/__BUILD__/g, cfg.build); return SUJU ? sjPaths(sjWords(t)).replace(/hc-shell-/g, 'sj-shell-') : t; };
W('index.html', T(R('index.html')));
/* 바뀐 내역(사용자 12/19 밤 "업데이트 창 뜰 때 뭐가 바뀌었는지 명시해"): changes.json → version.json notes(최근 20개 빌드). 실제 고객사 · 모델 · PO 번호 금지(공개 저장소) */
const notes = {}, notesAt = {}; Object.keys(CH).map(Number).filter(n => n <= cfg.build).sort((a, b) => b - a).slice(0, 20).forEach(n => { notes[n] = CH[n]; if (CHAT[n]) notesAt[n] = CHAT[n]; });
if (!CH[cfg.build]) console.warn('! changes.json에 빌드 ' + cfg.build + ' 내역이 없어');
/* 새 버전 알림(수주 185, 12/23 사용자 "왜 자꾸 업데이트창이 뜨냐? 한번 뜨면 되지?"): 앱은 작은 ver.json 만 봄(68-ver.js). need = 이 번호보다 옛 화면은 자료를 망칠 수 있어 막음(config.json need · sujuNeed).
 * version.json 은 184 까지의 옛 화면이 보는 파일이고 그 화면은 번호가 오르면 무조건 막음 → 거기엔 need 까지만 올려 둠. 자료 모양이 바뀌는 배포에서만 need(새 디자인이면 sujuNeedRd 도)를 그 배포 번호로 올릴 것 */
const need = Math.min(cfgAll[SUJU ? 'sujuNeed' : 'need'] || 0, cfg.build), upTo = (o, n) => Object.fromEntries(Object.entries(o).filter(([k]) => +k <= n));
W('ver.json', JSON.stringify({ build: cfg.build, need }) + '\n');
W('version.json', JSON.stringify({ build: need, notes: upTo(notes, need), notesAt: upTo(notesAt, need) }) + '\n');
W('sw.js', SUJU ? T(R('sw.js')).replace("k.indexOf('sj-shell-') === 0", "(k.indexOf('sj-shell-') === 0 || k.indexOf('suju-shell-') === 0)") : T(R('sw.js')));   // suju: 예전(따로 만든) 앱의 저장분도 치움
for (const f of ['manifest.webmanifest', 'privacy.html', 'terms.html']) W(f, SUJU ? T(R(f)) : R(f));
console.log(SUJU ? 'suju build' : 'build', cfg.build, 'app.js', fs.statSync(path.join(OUT, 'app.js')).size);
/* 새 디자인(12/22 사용자 "디자인과 레이아웃은 완전히 처음부터 다시 · 컴포넌트는 전부 유지") = 수주 앱의 하나뿐인 화면(12/23 부터). ../suju/ 와 ../suju/new/ 에 같은 것을 한 벌씩:
 * 넘기기(redirect)로 하지 않은 까닭 = 설치한 앱 · 홈 화면 아이콘은 제 주소 범위 밖으로 나가면 브라우저 창으로 튀어나감. 둘 다 진짜 화면이면 즐겨찾기 · 아이콘 · 열어 둔 창이 그대로 됨. 저장 키 · 구글 파일이 같아 어느 쪽에서 봐도 같은 자료.
 * 같은 app.js 에 HC_CONFIG.rd 만 켬(10-model.js RD). 스타일 = 옛 것 전부를 @layer base 에 넣고 src/css/rd/*.css 를 그 뒤에(층 밖 규칙이 층 안 규칙을 늘 이김 → 선택자 길이 싸움 없음.
 * 옛 !important 는 층 안에서 더 세지므로 그것만 @layer rdtop 에서 !important 로 이김).
 * 번호: 앱 빌드 = 수주 빌드 그대로. 화면만 고친 배포는 changes-rd.json 에 다음 번호 줄을 적음(가장 큰 번호 = 새 디자인 번호 → 파일 주소 ?v=168r3 · version.json rd) */
if (SUJU) {
  const RN = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'changes-rd.json'), 'utf8')); } catch (e) { console.warn('changes-rd.json 못 읽음', e.message); return {}; } })();
  const PUB = path.join(__dirname, '..', 'suju'), RDD = path.join(CSSD, 'rd'), rdB = Math.max(1, ...Object.keys(RN).map(Number).filter(n => n > 0)), tag = cfg.build + 'r' + rdB, needRd = Math.min(cfgAll.sujuNeedRd || 0, rdB);
  const A = fs.readFileSync(path.join(OUT, 'app.js'), 'utf8'), c0 = 'window.HC_CONFIG = ' + JSON.stringify(cfg) + ';';
  if (A.indexOf(c0) < 0) throw new Error('rd: app.js 에 HC_CONFIG 줄 없음');
  const rdCss = fs.existsSync(RDD) ? fs.readdirSync(RDD).filter(f => /^\d\d-.*\.css$/.test(f)).sort().map(f => fs.readFileSync(path.join(RDD, f), 'utf8')).join('\n') : '';
  for (const sub of ['', 'new']) {
    const OUT2 = path.join(PUB, sub), W2 = (f, t) => fs.writeFileSync(path.join(OUT2, f), t); fs.mkdirSync(OUT2, { recursive: true });
    const up = sub ? (t) => t.replace(/\.\.\/fonts\/PretendardVariable/g, '../../fonts/PretendardVariable').replace(/(["'(])icon-(192|512)\.png/g, '$1../icon-$2.png') : (t) => t;   // suju/ 기준 경로 → suju/new/ 기준
    const a2 = A.replace(c0, 'window.HC_CONFIG = ' + JSON.stringify(Object.assign({}, cfg, { rd: rdB, rdNotes: RN })) + ';'); W2('app.js', sub ? a2.replace(/src="prc\//g, 'src="../prc/') : a2);
    /* 옛 스타일의 "좁은 화면" 갈림(900 · 700 이하 = 원래 앱의 옛 폰 배치: 목록이 위 가로 띠 · 화면 통째로 굴림)은 새 디자인에서 끔 → 어느 폭에서나 같은 틀(왼쪽 목록 | 탭 줄 | 판).
     * 좁은 화면 배치는 css/rd/ 가 따로 정함(.rdv 아래 · .rdp 폰) */
    const baseCss = up(sjPaths(cssH)).replace(/@media\s*\(max-width:\s*(?:900|700)px\)\s*\{/g, '@media not all{')
      .replace(/rgba\((?:55,\s?48,\s?170|22,\s?17,\s?94)\b/g, 'rgba(27,26,23').replace(/%23687080/g, '%2368665f');   // 옛 스타일의 남색 테 · 그림자 · 푸른 ▾ → 먹색(수주 196, 검사 F375)
    W2('app.css', '@layer rdtop, base;\n@layer base{\n' + baseCss + '\n}\n' + hovWait(rdCss));
    const sh = sub ? 'sjn-shell-' : 'sj-shell-', T2 = (t) => up(T(t)).replace(new RegExp('\\?v=' + cfg.build + '\\b', 'g'), '?v=' + tag).replace(/sj-shell-v[0-9]+/g, sh + 'v' + tag);
    W2('index.html', T2(R('index.html')).replace('name="theme-color" content="#FFFFFF"', 'name="theme-color" content="#e5e4e1"'));   // 폰 위쪽 띠 색 = 앱 바탕(검사 F121)
    /* 저장분(오프라인용) 이름은 주소마다 따로(sj- · sjn-) → 두 일꾼이 서로 안 지움. suju/ 는 옛 앱들의 저장분도 치움 */
    W2('sw.js', T2(R('sw.js')).replace("k.indexOf('sj-shell-') === 0", sub ? "k.indexOf('sjn-shell-') === 0" : "(k.indexOf('sj-shell-') === 0 || k.indexOf('suju-shell-') === 0)"));
    { const mf = JSON.parse(up(T(R('manifest.webmanifest')))); mf.background_color = mf.theme_color = '#e5e4e1'; W2('manifest.webmanifest', JSON.stringify(mf, null, 2) + '\n'); }   // 시작 주소는 저마다 제 주소(168r4)
    W2('ver.json', JSON.stringify({ build: cfg.build, rd: rdB, need }) + '\n');
    W2('version.json', JSON.stringify({ build: need, notes: upTo(notes, need), notesAt: upTo(notesAt, need), rd: needRd, rdNotes: upTo(RN, needRd) }) + '\n');
    for (const f of ['privacy.html', 'terms.html']) W2(f, up(T(R(f))));
    console.log('suju/' + sub + ' (새 디자인) build', tag, 'app.css', fs.statSync(path.join(OUT2, 'app.css')).size);
  }
}
