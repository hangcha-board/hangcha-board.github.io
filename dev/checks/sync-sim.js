/* 기기 여럿 · 드라이브 하나 흉내(가짜 시계 · 가짜 인터넷 · 가짜 자료). 앱의 맞추기 코드(10-model · 20-store · 21-merge · 22-base)를 그대로 돌림.
 * 기기마다 제 칸 · 제 줄만 고치므로, 끝에 모두 이어지면 하나도 안 사라져야 함(같은 칸 txt 는 누군가의 글이면 됨).
 * 화면 없이: node checks/sync-sim.js [몇 판] [첫 씨] [기기 수]   (기기 수를 안 주면 2 ~ 3대) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const SRC = path.join(__dirname, '..', 'src');
const CODE = ['10-model', '20-store', '21-merge', '22-base'].map(f => fs.readFileSync(path.join(SRC, f + '.js'), 'utf8')).join('\n;\n') + `
;var IX = { item: {}, cs: {}, company: {}, person: {} }, ui = {};
function reindex() {} function later() {} function laterNew() {} function render() {} function paintSync() {} function toast() {}
function pohUniq(L) { var o = []; L.forEach(function (x) { if (x && o.indexOf(x) < 0) o.push(x); }); return o; }
docIn = function (nd) { doc = nd; }; offerAdopt = function () {};
gapi = function (u, o) { return __gapi(u, o); };
var __run = function (k) { return eval(k); };`;
const script = new vm.Script(CODE);
const byId = (L, id) => L.find(x => x.id === id);

async function run(seed, count) {
  let R = seed * 7919 + 13; const rnd = (n) => { R = (R * 1103515245 + 12345) & 0x7fffffff; return Math.floor(R / 65536) % n; };
  /* 가짜 시계: 할 일을 시각 순서로 하나씩 */
  let T = 1.8e12, queue = [], seq = 0;
  const at = (f, ms) => { queue.push({ t: T + Math.max(0, ms || 0), i: ++seq, f }); return seq; }, flush = () => new Promise(r => setImmediate(r));
  const adv = async (ms) => {
    const end = T + ms;
    for (;;) { queue.sort((a, b) => a.t - b.t || a.i - b.i); if (!queue.length || queue[0].t > end) break; const x = queue.shift(); T = Math.max(T, x.t); x.f(); await flush(); await flush(); }
    T = end; await flush();
  };
  const drive = { file: null };

  function device(name, skew) {
    const D = { name, ls: {}, off: 0, lose: 0 };
    D.boot = () => {   // 앱 열기 · 새로 고침(앞의 것은 그 자리에서 끊김)
      if (D.kill) D.kill(); let live = true; D.kill = () => { live = false; };
      class FakeDate extends Date { constructor(...a) { a.length ? super(...a) : super(T + skew); } static now() { return T + skew; } }
      const S = {
        console, Promise, JSON, Object, Array, String, Number, Date: FakeDate, HC_CONFIG: { variant: 'suju', rd: 1 },
        Math: Object.assign(Object.create(Math), { random: () => rnd(1e9) / 1e9 }),
        localStorage: { getItem: k => k in D.ls ? D.ls[k] : null, setItem: (k, v) => { D.ls[k] = String(v); }, removeItem: k => { delete D.ls[k]; } },
        setTimeout: (f, ms) => at(() => live && f(), ms), clearTimeout: i => { queue = queue.filter(x => x.i !== i); }, setInterval: () => 0,
        addEventListener() {}, matchMedia: () => ({ matches: false }), location: { origin: '', pathname: '', search: '' }, navigator: { onLine: true },
        document: { addEventListener() {}, documentElement: { classList: { add() {} } } },
      };
      S.window = S;
      S.__gapi = (u, o) => new Promise((ok, no) => {
        const m = o && o.method || 'GET', net = () => no({ net: true }), lag = 200 + rnd(400); if (D.off) return at(() => live && net(), 50);
        at(() => {
          if (D.off) return net(); let res;
          if (m === 'GET' && /alt=media/.test(u)) res = JSON.parse(drive.file.content);
          else if (m === 'GET' && /files\/f1/.test(u)) res = { id: 'f1', appProperties: drive.file.ap, trashed: false };
          else if (m === 'GET') res = { files: drive.file ? [{ id: 'f1', appProperties: drive.file.ap }] : [] };
          else {
            const part = o.body.split('--' + o.headers['Content-Type'].split('boundary=')[1]).slice(1, -1).map(x => x.slice(x.indexOf('\r\n\r\n') + 4).replace(/\r\n$/, '')), meta = JSON.parse(part[0]);
            for (const k in meta.appProperties) if ((k + meta.appProperties[k]).length > 124) throw Error('꼬리표가 구글 한도(124자)를 넘음: ' + k);
            drive.file = { ap: Object.assign({}, drive.file && drive.file.ap, meta.appProperties), content: part[1] }; res = { id: 'f1', appProperties: drive.file.ap };
          }
          const lost = D.lose && m !== 'GET' && rnd(100) < D.lose, txt = JSON.stringify(res);   // 올라가긴 했는데 답을 못 받음
          at(() => { if (live) D.off || lost ? net() : ok(JSON.parse(txt)); }, lag);
        }, lag);
      });
      D.ctx = vm.createContext(S); script.runInContext(D.ctx); D.ctx.__run('loadLocal()'); D.ctx.__run('syncNow()');
    };
    D.ev = s => D.ctx.__run(s); D.doc = () => JSON.parse(D.ls['sj_doc:u1'] || D.ls['hc_doc:u1'] || 'null');
    D.set = (coll, id, body) => D.ev(`(function () { var r = doc.${coll}.filter(function (x) { return x.id === '${id}'; })[0]; ${body}; touch('${coll}', r); persist(); })()`);
    D.ls.hc_mode = '"google"'; D.ls.hc_auth = JSON.stringify({ token: 't', exp: 9e15, sub: 'u1', email: '' }); return D;
  }

  const N = count || 2 + rnd(2), DV = [], base = { v: 1, cases: [], companies: [{ id: 'co', u: 1, name: 'C' }], items: [], meta: [{ id: 'memo', u: 1, L: [] }] };
  for (let i = 0; i < 3; i++) base.cases.push({ id: 'c' + i, u: 1, companyId: 'co', name: 'n' + i, pjMv: 1, pjMods: [{ m: 'B' + i, q: '1', x: '' }], txt: '' });
  const first = device('A', 0); first.ls['hc_doc:u1'] = JSON.stringify(base); first.ls['hc_sync:u1'] = '{"dirty":true}'; first.boot(); await adv(5000); DV.push(first);
  for (let i = 1; i < N; i++) { const d = device('ABCDEF'[i], [0, -300000, 120000][rnd(3)]); d.boot(); DV.push(d); await adv(3000); }   // 시계가 5분 늦거나 2분 빠른 기기도
  DV.forEach(d => { const poll = () => at(() => { if (d.ev('syncBusy') === false && d.ev('now() - lastPull') > 11000) d.ev('syncNow()'); poll(); }, 4000 + rnd(500)); poll(); });

  /* 바라는 끝 모습 */
  const want = {}, memo = {}, mods = {}; let n = 0; const mine = (O, i) => Object.keys(O).filter(k => O[k].i === i && !O[k].gone), pick = (L) => L[rnd(L.length)];
  const edit = (d, i) => {
    const c = 'c' + rnd(3), k = rnd(9), v = 'v' + (++n); let id;
    if (k < 3) { want[c + '.f' + i] = [v]; d.set('cases', c, `r.f${i} = '${v}'`); }
    else if (k < 5) { memo[v] = { i, t: v + 't' }; d.set('meta', 'memo', `r.L.push({ id: '${v}', t: '${v}t' })`); }
    else if (k === 5) {
      if (!(id = pick(mine(memo, i)))) return;
      if (rnd(3)) { memo[id].t = v; d.set('meta', 'memo', `r.L.forEach(function (x) { if (x.id === '${id}') x.t = '${v}'; })`); } else { memo[id].gone = 1; d.set('meta', 'memo', `r.L = r.L.filter(function (x) { return x.id !== '${id}'; })`); }
    } else if (k === 6) { mods[v] = { c, i, x: '' }; d.set('cases', c, `r.pjMods.push({ m: '${v}', q: '1', x: '' }); ${rnd(2) ? "r.pjMods.forEach(function (x) { if (x.ch == null) x.ch = ''; })" : ''}`); }   // 앱은 줄을 고칠 때 옆줄의 빈 칸도 채워 넣음
    else if (k === 7) {
      if (!(id = pick(mine(mods, i)))) return;
      if (rnd(4)) { mods[id].x = v; d.set('cases', mods[id].c, `r.pjMods.forEach(function (x) { if (x.m === '${id}') x.x = '${v}'; })`); } else { mods[id].gone = 1; d.set('cases', mods[id].c, `r.pjMods = r.pjMods.filter(function (x) { return x.m !== '${id}'; })`); }
    } else { want[c + '.txt'] = (want[c + '.txt'] || []).concat(v); d.set('cases', c, `r.txt = '${v}'`); }
  };
  for (let s = 0; s < 40; s++) {
    const i = rnd(N), d = DV[i], k = rnd(20);
    if (k < 12) edit(d, i); else if (k < 14) d.off = 1; else if (k < 17) { if (d.off) { d.off = 0; d.ev('backoff = 0; syncNow()'); } } else if (k === 17) d.boot(); else if (k === 18) d.lose = rnd(2) * 50; else await adv(20000);
    await adv([10, 300, 1500, 3000, 9000][rnd(5)]);
  }
  DV.forEach(d => { d.off = 0; d.lose = 0; d.ev('backoff = 0; syncNow()'); }); await adv(120000);

  const err = [], F = JSON.parse(drive.file.content), view = (d) => JSON.stringify([d.cases, d.meta].map(L => L.filter(r => /^c\d|memo/.test(r.id)).sort((a, b) => a.id < b.id ? -1 : 1).map(r => [r.id, r.f0, r.f1, r.f2, r.f3, r.txt, r.pjMods, r.L])));
  DV.forEach(d => { if (view(d.doc()) !== view(F)) err.push(d.name + ' 기기와 드라이브가 다름'); });
  for (const k in want) { const [c, f] = k.split('.'), v = byId(F.cases, c)[f]; if (!want[k].includes(v)) err.push(k + ' = ' + v + ' (' + want[k] + ' 이어야)'); }
  const rows = (O, get, f) => Object.keys(O).forEach(id => { const r = get(id), o = O[id]; if (o.gone ? r.length : r.length !== 1 || r[0][f] !== o[f]) err.push(id + ' = ' + JSON.stringify(r) + ' (' + (o.gone ? '없어야' : o[f] + ' 이어야') + ')'); });
  rows(memo, id => byId(F.meta, 'memo').L.filter(x => x.id === id), 't'); rows(mods, id => byId(F.cases, mods[id].c).pjMods.filter(x => x.m === id), 'x');
  return err;
}
module.exports = run;
if (require.main === module) (async () => {
  const [n, s0, devs] = process.argv.slice(2).map(Number); let bad = 0;
  for (let s = s0 || 1; s < (s0 || 1) + (n || 50); s++) { const e = await run(s, devs); if (e.length) { bad++; if (bad < 6) console.log('씨', s, e.slice(0, 4)); } }
  console.log((n || 50) + '판 가운데 틀림 ' + bad); process.exit(bad ? 1 : 0);
})();
