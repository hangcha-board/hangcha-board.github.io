/* dev/src/ 의 조각을 한 칸 위(배포되는 폴더)로 묶음:  node build.js [빌드번호] */
const fs = require('fs'), path = require('path');
/* node build.js --suju [빌드번호] : 같은 소스를 '신규 수주 관리'(../suju/)로 묶음. 저장 키 · 드라이브 파일 · 낱말(PO → 건, 항차 → 장비)만 바꿈 */
const SUJU = process.argv.includes('--suju'); if (SUJU) process.argv.splice(process.argv.indexOf('--suju'), 1);
const SRC = path.join(__dirname, 'src'), OUT = SUJU ? path.join(__dirname, '..', 'suju') : path.join(__dirname, '..');
function sjWords(t) {
  return t.replace(/승훈스 진행사항/g, '신규 수주 관리')
    .replace(/(?<![A-Za-z0-9_])PO를/g, '건을').replace(/(?<![A-Za-z0-9_])PO가/g, '건이').replace(/(?<![A-Za-z0-9_])PO는/g, '건은').replace(/(?<![A-Za-z0-9_])PO와/g, '건과')
    .replace(/(?<![A-Za-z0-9_])PO로/g, '건으로').replace(/(?<![A-Za-z0-9_])PO야/g, '건이야').replace(/(?<![A-Za-z0-9_])PO처럼/g, '건처럼')
    .replace(/(?<![A-Za-z0-9_])PO(?![A-Za-z0-9_])/g, '건').replace(/항차/g, '장비');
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
W('app.js', "/* " + (SUJU ? '신규 수주 관리' : '항차 상황판') + " · 소스는 " + (SUJU ? 'dev/' : '') + "src/ 에 있어. 이 파일은 build.js 가 묶은 것 */\n(function () {\n'use strict';\nwindow.HC_CONFIG = " + JSON.stringify(cfg) + ";\n" + js + "\n})();\n");
/* 스타일: src/css/ 의 조각을 번호 순서대로 이어 붙임 (00 토큰 → 10 틀 → 30 목록 → 40 판 → 50 줄 → 70 뜨는 것 → 90 좁은 화면) */
const CSSD = path.join(SRC, 'css');
const css = fs.readdirSync(CSSD).filter(f => /^\d\d-.*\.css$/.test(f)).sort().map(f => fs.readFileSync(path.join(CSSD, f), 'utf8')).join('\n');
W('app.css', SUJU ? sjPaths(css) : css);
const T = (t) => { t = t.replace(/__BUILD__/g, cfg.build); return SUJU ? sjPaths(sjWords(t)).replace(/hc-shell-/g, 'sj-shell-') : t; };
W('index.html', T(R('index.html')));
W('version.json', JSON.stringify({ build: cfg.build }) + '\n');
W('sw.js', SUJU ? T(R('sw.js')).replace("k.indexOf('sj-shell-') === 0", "(k.indexOf('sj-shell-') === 0 || k.indexOf('suju-shell-') === 0)") : T(R('sw.js')));   // suju: 예전(따로 만든) 앱의 저장분도 치움
for (const f of ['manifest.webmanifest', 'privacy.html', 'terms.html']) W(f, SUJU ? T(R(f)) : R(f));
console.log(SUJU ? 'suju build' : 'build', cfg.build, 'app.js', fs.statSync(path.join(OUT, 'app.js')).size);
