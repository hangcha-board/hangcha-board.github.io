/* dev/src/ 의 조각을 한 칸 위(배포되는 폴더)로 묶음:  node build.js [빌드번호] */
const fs = require('fs'), path = require('path');
/* node build.js --suju [빌드번호] : 같은 소스를 수주 앱 '수주 보드'(../suju/, 12/20 전 이름 '신규 수주 관리')로 묶음. 저장 키 · 드라이브 파일 · 앱 이름만 바꿈 */
const SUJU = process.argv.includes('--suju'); if (SUJU) process.argv.splice(process.argv.indexOf('--suju'), 1);
const SRC = path.join(__dirname, 'src'), OUT = SUJU ? path.join(__dirname, '..', 'suju') : path.join(__dirname, '..');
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
W('app.css', SUJU ? sjPaths(css) : css);
const T = (t) => { t = t.replace(/__BUILD__/g, cfg.build); return SUJU ? sjPaths(sjWords(t)).replace(/hc-shell-/g, 'sj-shell-') : t; };
W('index.html', T(R('index.html')));
/* 바뀐 내역(사용자 12/19 밤 "업데이트 창 뜰 때 뭐가 바뀌었는지 명시해"): changes.json → version.json notes(최근 20개 빌드). 실제 고객사 · 모델 · PO 번호 금지(공개 저장소) */
const notes = {}, notesAt = {}; Object.keys(CH).map(Number).filter(n => n <= cfg.build).sort((a, b) => b - a).slice(0, 20).forEach(n => { notes[n] = CH[n]; if (CHAT[n]) notesAt[n] = CHAT[n]; });
if (!CH[cfg.build]) console.warn('! changes.json에 빌드 ' + cfg.build + ' 내역이 없어');
W('version.json', JSON.stringify({ build: cfg.build, notes, notesAt }) + '\n');
W('sw.js', SUJU ? T(R('sw.js')).replace("k.indexOf('sj-shell-') === 0", "(k.indexOf('sj-shell-') === 0 || k.indexOf('suju-shell-') === 0)") : T(R('sw.js')));   // suju: 예전(따로 만든) 앱의 저장분도 치움
for (const f of ['manifest.webmanifest', 'privacy.html', 'terms.html']) W(f, SUJU ? T(R(f)) : R(f));
console.log(SUJU ? 'suju build' : 'build', cfg.build, 'app.js', fs.statSync(path.join(OUT, 'app.js')).size);
