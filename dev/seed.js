/* 시안과 같은 모양의 예시 자료 (테스트 전용, 배포 안 됨) */
module.exports = function (name, now) {
  const H = 3600e3, D = 86400e3;
  const eod = (t) => { const d = new Date(t); d.setHours(23, 59, 59, 0); return d.getTime(); };
  const NAMES = { 1: '잠재고객 등록', 2: '영업기회', 3: '사양 협의', 4: '제안서', 5: '원가 계산', 6: '견적서 제출', 7: '가격 협상', 8: 'PO 접수', 9: '수주검토위원회', 10: 'SO 생성 · 수주보고', 11: '출하 준비', 12: '수출 서류 (CI · P/L)', 13: '선적', 14: '도착 · 통관 · 인수', 15: '매출 확정', 16: '입금 · 반제', 17: '설치 · 가동', 18: '수리 · 부품 · 재주문' };
  const PH = (n) => n <= 7 ? '팔기 전' : n <= 10 ? '주문 받기' : n <= 14 ? '보내기' : n <= 16 ? '돈 받기' : '판 다음';
  const steps = (cid, a, b, cur) => { const out = []; for (let n = a; n <= b; n++) out.push({ id: cid + '-s' + n, tid: 's' + n, no: String(n), name: NAMES[n], phase: PH(n), star: '', note: '', st: cur ? (n < cur ? 'done' : n === cur ? 'doing' : 'todo') : 'todo', seeded: 1 }); return out; };
  const d = { v: 1, companies: [], templates: [], cases: [], items: [], logs: [], meta: [{ id: 'meta', u: 1, ownDomains: 'mycompany.com', lastExport: now - 3 * D }] };
  if (name === 'empty') return d;
  let k = 0;
  const co = (id, nm, dom) => d.companies.push({ id, u: 1, name: nm, order: d.companies.length + 1, domains: dom || '' });
  const cs = (id, coId, kind, tpl, nm, date, st, desc) => d.cases.push({ id, u: 1, companyId: coId, kind, tplId: tpl, name: nm, date: date || '', desc: desc || '', ref: '', order: d.cases.length + 1, closed: false, steps: st, c: now - 30 * D });
  const it = (caseId, side, text, o) => d.items.push(Object.assign({ id: 'i' + (++k), u: 1, caseId, stepId: '', text, side, who: '', due: 0, day: 0, wk: '', after: '', c: now - 2 * D + k, m: now - 2 * D }, o || {}));
  const lg = (caseId, stepId, t, from, text, o) => d.logs.push(Object.assign({ id: 'l' + (++k), u: 1, caseId, stepId, itemId: '', t, from, text, sum: '', shared: '' }, o || {}));
  if (name === 'board') {
    /* 디자인 기준 장면: 실제로 쓰는 모양(오더 + 1차·2차·3차, 갈라지는 흐름, 체크한 줄, 담당자·방식 딱지, 하위 항목, 메모, PO 전, ETA 지남, 빈 오더). 이름은 전부 지어낸 것 */
    const ymd = (t) => { const x = new Date(t); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
    d.people = [{ id: 'p1', u: 1, name: '김하늘', dept: '대리', side: 'in', last: 3 }, { id: 'p2', u: 1, name: '박바다', dept: '주임', side: 'in', last: 2 }, { id: 'p3', u: 1, name: 'J. Miller', dept: 'Buyer', side: 'cu', companyId: 'ca', last: 1 }];
    co('ca', 'ALPHA (AUSTIN)'); co('cb', 'Beta Foundries'); co('cc', 'Gamma Solutions');
    const C = (id) => d.cases.filter(c => c.id === id)[0], I = () => d.items[d.items.length - 1];
    cs('a1', 'ca', 'voy', 'tpl-order', '칠러 14대 4~5월', '', steps('a1', 3, 10, 9)); Object.assign(C('a1'), { po: '', equip: 'chiller', term: 'DAP', dest: 'Austin, TX' });
    [['1차', 'MX-100', '4', 118, 0], ['2차', 'MX-100', '6', 135, 0], ['3차', 'MX-300', '4', 155, 0]].forEach((a, i) => { cs('a1l' + i, 'ca', 'lot', 'tpl-lot', a[0], ymd(now + a[3] * D), steps('a1l' + i, 11, 17, 0)); Object.assign(C('a1l' + i), { parent: 'a1', order: i + 1, model: a[1], qty: a[2] }); });
    C('a1l0').facts = [{ id: 'fa', k: '', v: '포장 규격 고객 확인 전' }]; C('a1l0').pn = '41200201';
    it('a1', 'done', '수주검토회의 회의록 작성해서 개발팀이랑 우리랑 메일 보내기 (각 팀 요청사항 + 엑셀파일 첨부 필수)', { prev: 'me', doneAt: now - D }); const m1 = I();
    it('a1', 'wait', '박 주임 통해 4번대 채번 받기', { who: 'in', ref: m1.id }); const w1 = I();
    it('a1', 'done', '과거 다른 고객으로 나갔던 사양서 받기', { who: 'in', prev: 'wait', ref: m1.id, how: 'mail', pids: ['p1', 'p2'], doneAt: now - 3 * H }); const w2 = I();
    it('a1', 'me', '이걸 토대로 고객에 보내주기?', { ref: w2.id });
    it('a1', 'me', '선적 일정표 초안'); it('a1', 'done', '견적 조건 재확인', { prev: 'me', doneAt: now - 2 * D });
    it('a1', 'wait', '희망 도착일 회신', { who: 'cu', pids: ['p3'] });
    it('a1l1', 'me', '선적 서류 준비'); it('a1l1', 'wait', '포워더 스케줄 회신', { who: 'cu' });
    cs('b1', 'cb', 'voy', 'tpl-order', 'NY', '', steps('b1', 3, 10, 5));
    it('b1', 'done', '서비스자재팀에 파츠 선구매 요청하기', { prev: 'me', doneAt: now - 2 * D });
    it('b1', 'done', '서비스자재팀에 파츠 선구매 요청하기 (이건 메일은 아니고 품의? 대기 중) 담당자 현지 법인 이 과장, 권 과장', { prev: 'me', how: 'pum', doneAt: now - D }); const pz = I();
    it('b1', 'me', '이거 전산 들어가서 납기 확인하기', { parent: pz.id });
    it('b1', 'me', '빨리 고객한테 PO 발행 요청하기 (선구매 오더)');
    cs('b2', 'cb', 'voy', 'tpl-order', '새 주문', '', steps('b2', 3, 10, 0));
    ['PO 2406', 'PO 2407 (유상)', 'PO 2408', 'PO 2350', 'PO 2412', 'PO 2389'].forEach((n, i) => {
      cs('c' + i, 'cc', 'voy', 'tpl-order', n, '', steps('c' + i, 3, 10, 6)); Object.assign(C('c' + i), { po: n.replace(/\s|\(.*$/g, ''), term: 'FCA', equip: i % 2 ? 'scrubber' : 'chiller', model: i % 2 ? 'SC-20' : 'MX-100', pn: i % 2 ? '41300110' : '41200201', qty: String(1 + i), ship: ymd(now + (20 + i * 9) * D), mode: i % 2 ? 'air' : 'sea' });
      if (i < 2) C('c' + i).facts = [{ id: 'fe' + i, k: 'ETA', v: ymd(now - (3 + i) * D).slice(5).replace('-', '/') }];
      if (i === 1) it('c' + i, 'me', '유상 견적 회신'); if (i === 4) it('c' + i, 'wait', '납품예정일 확인', { who: 'in', how: 'call' }); if (i === 5) it('c' + i, 'wait', '통관 서류 회신', { who: 'cu' });
    });
    cs('c8', 'cc', 'past', 'tpl-warranty', 'power failure', '', steps('c8', 18, 18, 18)); it('c8', 'me', '원인 분석 보고서 요청'); it('c8', 'wait', '교체품 확보일자', { who: 'in' });
    cs('c9', 'cc', 'voy', 'tpl-order', '새 오더', '', steps('c9', 3, 10, 0)); C('c9').po = '';
    cs('cx', 'cc', 'voy', 'tpl-order', 'PO 2301', '', steps('cx', 3, 10, 10)); C('cx').closed = true;
    return d;
  }
  if (name === 'stress') {
    /* 디자인 검사용: 긴 업체명(30자) · 긴 안건(60자) · 회차 6개 · 업체 8개. 모두 지어낸 이름 */
    const ymd2 = (t) => { const x = new Date(t); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
    const CN = ['가나다 인터내셔널 테크놀로지 북미 법인 (오스틴)', '업체 B', 'LONGNAME GLOBAL MANUFACTURING HOLDINGS', '라마바 정밀기계 유럽 판매 법인 주식회사', '업체 E', '사아자 에너지 솔루션즈 아시아 퍼시픽', '업체 G', 'QRS Advanced Materials & Components Co.'];
    CN.forEach((n, i) => co('s' + i, n));
    const L60 = '고객 요청 사양 변경분 반영한 제품사양서 rev.3 초안 작성 후 내부 검토 회람 및 고객 회신';
    const W60 = 'Revised specification sheet confirmation and updated delivery schedule reply';
    CN.forEach((n, i) => {
      const id = 's' + i;
      cs(id + 'o', id, 'voy', 'tpl-order', i % 2 ? 'PO 4500012345-A (2차 증설 라인)' : 'PO ' + (1001 + i), '', steps(id + 'o', 3, 10, 3 + (i * 2) % 8), '모델 X');
      const o = d.cases[d.cases.length - 1]; o.qty = String(12 + i * 3);
      const nl = i === 0 ? 6 : i % 3 === 0 ? 3 : i % 3 === 1 ? 0 : 2;
      if (!nl) { o.tplId = 'tpl-voyage'; o.steps = steps(id + 'o', 3, 18, 12); o.date = ymd2(now + 40 * D); o.ship = ymd2(now + 12 * D); o.mode = 'sea'; }
      for (let j = 0; j < nl; j++) { cs(id + 'l' + j, id, 'lot', 'tpl-lot', (j + 1) + '차', j < 4 ? ymd2(now + (j * 35 - 10) * D) : '', steps(id + 'l' + j, 11, 17, j < 3 ? 11 + j : 0)); const c = d.cases[d.cases.length - 1]; c.parent = id + 'o'; c.qty = String(2 + j); c.order = j + 1; if (j < 4) c.ship = ymd2(now + (j * 35 - 30) * D); if (j < 2) c.mode = j ? 'sea' : 'air'; }
      it(id + 'o', 'me', i === 0 ? L60 : '사양 확정 회신', { due: i % 2 ? eod(now) : now - 3 * H, day: i % 2 });
      it(id + 'o', 'me', '수주검토 회의 자료 준비', { due: eod(now + 2 * D), day: 1 });
      it(id + 'o', 'wait', i === 0 ? W60 : '납기 회신', { who: 'cu', due: i % 3 ? eod(now + D) : now - 50 * 60e3, day: i % 3 ? 1 : 0, wk: '1h', after: 'call' });
      it(id + 'o', 'wait', '원가 검토 의견', { who: 'in' });
      if (nl) { it(id + 'l0', 'me', L60, { due: eod(now + 3 * D), day: 1 }); it(id + 'l0', 'wait', '포워더 스케줄 회신', { who: 'cu', due: eod(now + D), day: 1 }); it(id + 'l1', 'wait', W60, { who: 'in' }); }
      if (i < 3) { cs(id + 'p', id, 'past', 'tpl-po', '유상 부품 PO 3건 (전원 장치 · 센서 모듈 · 케이블 세트)', '', steps(id + 'p', 6, 16, 11)); it(id + 'p', 'me', 'ETA 고객 회신'); it(id + 'p', 'wait', '납품예정일 확인', { who: 'in', due: now + 70 * 60e3 }); }
      for (let q = 0; q < 3; q++) it(id + 'o', 'done', '끝난 안건 ' + (q + 1), { doneAt: now - (q + 1) * D, prev: q % 2 ? 'wait' : 'me' });
    });
    /* 흐름(연결) · 하위 일 */
    const f = (cid, side) => d.items.filter(x => x.caseId === cid && x.side === side);
    const a = f('s0o', 'me'), b = f('s0o', 'wait');
    b[0].ref = a[0].id; b[1].ref = a[1].id;
    it('s0o', 'me', '회신: 납기', { ref: b[0].id });
    it('s0o', 'me', '사양서 표지 · 개정 이력 정리', { parent: a[1].id }); it('s0o', 'me', '회의실 예약', { parent: a[1].id });
/* 고정 메모 · 하위 건(PO마다 한 줄) · 갈라지는 흐름 */
    const cById = (x) => d.cases.filter(c => c.id === x)[0];
    cById('s0o').facts = [{ id: 'f1', k: 'ETA', v: '1/18 (부산 출항 기준, 통관 2일 포함)' }, { id: 'f2', k: '품번', v: 'AB-1234-XZ / AB-1234-YY' }, { id: 'f3', k: '담당자', v: '구매팀 김대리 (내선 1234)' }, { id: 'f4', k: '결제 조건', v: 'T/T 30일' }, { id: 'f5', k: '', v: '라벨은 영문 표기만 허용' }];
    cById('s0l0').facts = [{ id: 'f6', k: 'ETA', v: '2/3' }, { id: 'f7', k: '포워더', v: '담당 박과장' }];
    ['PO 2406', 'PO 2407', 'PO 2408 (센서 모듈 교체용 케이블 세트 포함, 긴급)'].forEach((n, j) => {
      cs('s0p' + j, 's0', 'lot', 'tpl-po', n, j === 0 ? ymd2(now + 20 * D) : '', steps('s0p' + j, 6, 16, j === 2 ? 0 : 8 + j)); const c = cById('s0p' + j); c.parent = 's0p'; c.order = j + 1; if (j === 0) c.ship = ymd2(now + 9 * D);
      c.facts = [{ id: 'fp' + j, k: 'ETA', v: (1 + j) + '/1' + j }].concat(j === 1 ? [{ id: 'fq', k: '품번', v: 'PS-900' }] : []);
      it('s0p' + j, 'me', n.slice(0, 7) + ' ETA 고객 회신'); if (j < 2) it('s0p' + j, 'wait', '납품예정일 확인', { who: 'in', due: eod(now + D), day: 1 });
    });
    it('s1o', 'me', '견적 조건 정리해서 양쪽에 문의'); const fa = d.items[d.items.length - 1];
    it('s1o', 'wait', '내부 원가 담당자 답', { who: 'in', ref: fa.id }); const fw1 = d.items[d.items.length - 1];
    it('s1o', 'wait', '고객 구매 담당자 답', { who: 'cu', ref: fa.id }); const fw2 = d.items[d.items.length - 1];
    it('s1o', 'me', '회신: 내부 원가 반영', { ref: fw1.id }); it('s1o', 'me', '회신: 고객 조건 반영', { ref: fw2.id });
    lg('s0o', 's0o-s3', now - 100 * 60e3, 'us', 'RE: RE: RE: [External] Revised specification sheet and delivery schedule confirmation request', { sum: '사양 변경분 3건 반영 요청, 납기는 2주 뒤 회신하겠다고 함' });
    lg('s0o', 's0o-s3', now - 2 * D, 'cu', 'PO 접수 메일', { shared: 'n' }); lg('s0o', 's0o-s3', now - 3 * D, 'in', '수주검토위원회 개최 안내'); lg('s0o', 's0o-s3', now - 4 * D, 'memo', '초안 작성 시작');
    return d;
  }
  co('coa', '업체 A', 'alpha.example'); co('cob', '업체 B', 'beta.example'); co('c', '업체 C'); co('dd', '업체 D'); co('e', '업체 E');
  cs('t1', 'coa', 'voy', 'tpl-voyage', '1항차', '2027-04-13', steps('t1', 3, 18, 9), '모델 X 4대');
  { const c = d.cases[d.cases.length - 1]; c.name = 'PO 1001'; c.desc = '모델 X'; c.date = ''; c.qty = '15'; c.tplId = 'tpl-order'; c.steps = steps('t1', 3, 10, 9); }
  { const ymd = (t) => { const x = new Date(t); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
    [[5, 20, 14], [5, 75, 11], [5, 0, 0]].forEach((a, i) => { cs('t1l' + (i + 1), 'coa', 'lot', 'tpl-lot', (i + 1) + '차', a[1] ? ymd(now + a[1] * D) : '', steps('t1l' + (i + 1), 11, 17, a[2])); const c = d.cases[d.cases.length - 1]; c.parent = 't1'; c.qty = String(a[0]); c.order = i + 1; if (a[1]) c.ship = ymd(now + (a[1] - 25) * D); }); }
  cs('t2', 'coa', 'voy', 'tpl-voyage', '2항차', '2027-04-30', steps('t2', 3, 18, 0));
  cs('t3', 'coa', 'voy', 'tpl-voyage', '3항차', '2027-05-20', steps('t3', 3, 18, 0));
  cs('b1', 'cob', 'past', 'tpl-po', '유상 부품 PO 3건', '', steps('b1', 6, 16, 11));
  cs('b2', 'cob', 'past', 'tpl-warranty', '전원 장치 고장', '', steps('b2', 18, 18, 18));
  cs('c1', 'c', 'voy', 'tpl-voyage', '1항차', '2027-01-22', steps('c1', 3, 18, 13));
  cs('d2', 'dd', 'voy', 'tpl-voyage', '2항차', '2026-11-20', steps('d2', 3, 18, 16));
  cs('e1', 'e', 'voy', 'tpl-voyage', '1항차', '', steps('e1', 3, 18, 5));
  it('t1', 'wait', '납기 문의', { who: 'cu', due: now - 40 * 60e3, wk: '1h', after: 'call', stepId: 't1-s9', m: now - 100 * 60e3 });
  it('t1', 'me', '제품사양서 초안 마무리', { due: eod(now), day: 1, wk: 'today', stepId: 't1-s9' });
  it('t1', 'me', '수주검토 회의 · 회의실', { due: new Date(new Date(now + D).setHours(10, 30, 0, 0)).getTime(), stepId: 't1-s9' });
  it('t1', 'me', '확정 내용 고객 회신', { stepId: 't1-s9' });
  it('t1', 'wait', '수정 사양서 회신', { who: 'cu', due: eod(now + D), day: 1, wk: 'tomorrow', stepId: 't1-s9' });
  it('t1', 'wait', '원가 검토 의견', { who: 'in', due: eod(now + 2 * D), day: 1, stepId: 't1-s9' });
  it('t1l2', 'me', '선적 서류 준비', { due: eod(now + 3 * D), day: 1 });
  it('t1l2', 'wait', '포워더 스케줄 회신', { who: 'cu' });
  it('t1l3', 'wait', '희망 도착일 회신', { who: 'cu' });
  for (let i = 0; i < 4; i++) it('t1', 'done', '끝난 안건 ' + (i + 1), { doneAt: now - (i + 1) * D, prev: 'me' });
  it('b1', 'me', 'ETA 고객 회신', { stepId: 'b1-s11' });
  it('b1', 'wait', '납품예정일 확인', { who: 'in', due: now + 70 * 60e3, stepId: 'b1-s11' });
  it('b1', 'done', 'PO 접수 확인', { doneAt: now - 5 * D }); it('b1', 'done', '재고 확인', { doneAt: now - 4 * D });
  it('b2', 'wait', '교체품 확보일자', { who: 'in', m: now - 5 * D - H, stepId: 'b2-s18' });
  it('b2', 'done', '고장 접수', { doneAt: now - 6 * D });
  it('c1', 'me', '서류 마감', { due: eod(now - 3 * D), day: 1, stepId: 'c1-s13' });
  it('c1', 'wait', '선적 일정 확인', { who: 'cu', due: eod(now + 2 * D), day: 1, stepId: 'c1-s13' });
  it('d2', 'wait', '입금 확인', { who: 'cu', m: now - 5 * D - H, stepId: 'd2-s16' });
  it('e1', 'wait', '원가 회신', { who: 'in', due: eod(now + 4 * D), day: 1, stepId: 'e1-s5' });
  lg('t1', 't1-s9', now - 100 * 60e3, 'us', '납기 문의', { itemId: 'i1' });
  lg('t1', 't1-s9', now - 3 * D + 2 * H, 'in', '수주검토위원회 개최 안내');
  lg('t1', 't1-s9', now - 4 * D, 'memo', '제품사양서 초안 작성 시작');
  lg('t1', 't1-s8', now - 5 * D + 2 * H, 'sys', '8번 완료, 9번 시작');
  lg('t1', 't1-s8', now - 5 * D, 'cu', 'PO 접수 메일', { shared: 'n' });
  lg('t1', 't1-s7', now - 10 * D, 'us', 'RE: Quotation rev.2');
  lg('t1', 't1-s7', now - 12 * D, 'cu', 'RE: Quotation', { shared: 'y' });
  return d;
};
