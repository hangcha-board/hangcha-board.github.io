/* 빌드 57 계산 검사 (화면 없이): 조건(FCA/DAP) · 오더별 운송 일수 · 자동 출하일 · 주말/공휴일 · 총 대수
 *   node checks/calc57.js */
process.env.TZ = 'Asia/Seoul';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ctx = { console, Date, Math, JSON, String, Object, parseInt, isNaN };
ctx.window = ctx; ctx.touched = [];
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', '10-model.js'), 'utf8') + '\n;this.__ = { termOf, promiseKey, leadDays, autoShip, dayOff, orderQty, orderQtyText, lotVal, orderOf, shipVal, latestShip, shipLate, pnOfModel, knownModels };', ctx);
const F = ctx.__;
// 가짜 자료
ctx.doc = { meta: [{ id: 'meta', leadSea: '30', leadAir: '5' }], cases: [] };
const cs = {};
ctx.IX = { cs };
ctx.touch = (k, o) => ctx.touched.push(o.id);
vm.runInContext('meta = function () { return doc.meta[0]; }; touch = function (k, o) { touched.push(o.id); };', ctx);
const mk = (o) => (cs[o.id] = Object.assign({ qty: '', date: '', ship: '', mode: '', shipAuto: 0 }, o));
const O = mk({ id: 'o', kind: 'voy', term: 'DAP', leadSea: '40' });
const L1 = mk({ id: 'l1', kind: 'lot', parent: 'o', order: 1, qty: '4', date: '2027-04-13', mode: 'sea', model: 'MX-100' });
const L2 = mk({ id: 'l2', kind: 'lot', parent: 'o', order: 2, qty: '6', date: '2027-04-30', mode: 'sea' });
const L3 = mk({ id: 'l3', kind: 'lot', parent: 'o', order: 3, qty: '4', date: '2027-05-20', mode: 'air' });
// 오더 찾기 · 조건 따라가기
assert.equal(F.orderOf(L1), O); assert.equal(F.termOf(L1), 'DAP'); assert.equal(F.promiseKey(L1), 'date');
// 운송 일수: 오더 값(해운 40) 먼저, 없으면 설정(항공 5)
assert.equal(F.leadDays('sea', L1), 40); assert.equal(F.leadDays('air', L3), 5); assert.equal(F.leadDays('sea'), 30);
// DAP: 출하일이 비면 '늦어도' = 도착 − 운송 일수 (실제 메일 검산: 4/13 → 3/4, 4/30 → 3/21, 항공 5/20 → 5/15)
assert.equal(F.shipVal(L1), ''); assert.equal(F.latestShip(L1), '2027-03-04'); assert.equal(F.latestShip(L2), '2027-03-21'); assert.equal(F.latestShip(L3), '2027-05-15');
// 예전 자동 계산 값(shipAuto)은 출하일로 안 봄
L1.ship = '2027-03-01'; L1.shipAuto = 1; assert.equal(F.shipVal(L1), ''); assert.equal(F.latestShip(L1), '2027-03-04');
// 직접 넣은 출하일이 먼저: 3/2 + 40 = 4/11 ≤ 4/13 → 안 늦음, 3/10 + 40 = 4/19 > 4/13 → 늦음(6일)
L1.ship = '2027-03-02'; L1.shipAuto = 0; assert.equal(F.shipVal(L1), '2027-03-02'); assert.equal(F.latestShip(L1), ''); assert.equal(F.shipLate(L1), null);
L1.ship = '2027-03-10'; assert.deepEqual(JSON.parse(JSON.stringify(F.shipLate(L1))), { exp: '2027-04-19', lead: 40, days: 6 });
// 운송 일수를 오더에서 바꾸면 안내 · 경고가 바로 따라감
O.leadSea = '30'; assert.equal(F.shipLate(L1), null); assert.equal(F.latestShip(L2), '2027-03-31'); O.leadSea = '40';
// FCA: 출하일이 고객 약속. 도착은 안 보이고 '늦어도' · 늦음 계산 없음
O.term = 'FCA'; assert.equal(F.promiseKey(L1), 'ship'); assert.equal(F.latestShip(L2), ''); assert.equal(F.shipLate(L1), null); assert.equal(F.autoShip(L2, 'date'), false);
O.term = 'DAP';
// 조건 모름: 약속 표시는 없고 안내는 그대로
O.term = ''; assert.equal(F.promiseKey(L1), ''); assert.equal(F.latestShip(L2), '2027-03-21'); O.term = 'DAP';
// 주말 · 공휴일
assert.equal(F.dayOff('2027-03-01'), '삼일절'); assert.equal(F.dayOff('2027-03-21'), '일요일'); assert.equal(F.dayOff('2027-04-10'), '토요일');
assert.equal(F.dayOff('2027-03-04'), ''); assert.equal(F.dayOff('2027-02-09'), '설날 대체공휴일'); assert.equal(F.dayOff('2027-03'), '');
// 총 대수: 합, 어림('약 3')이 섞이면 '약'
assert.equal(F.orderQty(O), 14); assert.equal(F.orderQtyText(O), '14대');
L3.qty = '약 4'; assert.equal(F.orderQtyText(O), '약 14대'); L3.qty = '4';
const Solo = mk({ id: 's', kind: 'voy', qty: '약 6' }); assert.equal(F.orderQtyText(Solo), '약 6대'); Solo.qty = '6대'; assert.equal(F.orderQtyText(Solo), '6대'); assert.equal(F.orderQty(Solo), 6);
// 모델 물려받기 · 모델 → 품번 찾기
O.model = 'MX-200'; assert.equal(F.lotVal(L1, 'model'), 'MX-100'); assert.equal(F.lotVal(L2, 'model'), 'MX-200');
L1.pn = 'GC-1012-A0'; L1.u = 5; assert.equal(F.pnOfModel('mx-100 ', L2), 'GC-1012-A0'); assert.equal(F.pnOfModel('MX-100', L1), ''); assert.equal(F.pnOfModel(''), '');
assert.deepEqual(Array.from(F.knownModels()), ['MX-100', 'MX-200']);
console.log('calc57 OK');
