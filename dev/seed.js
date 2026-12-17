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
    /* 디자인 기준 장면: 실제로 쓰는 모양(PO + 1차·2차·3차, 갈라지는 흐름, 체크한 줄, 담당자·방식 딱지, 하위 항목, 메모, PO 전, ETA 지남, 빈 PO). 이름은 전부 지어낸 것 */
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
    it('b1', 'me', '빨리 고객한테 PO 발행 요청하기 (선구매 PO)');
    cs('b2', 'cb', 'voy', 'tpl-order', '새 주문', '', steps('b2', 3, 10, 0));
    ['PO 2406', 'PO 2407 (유상)', 'PO 2408', 'PO 2350', 'PO 2412', 'PO 2389'].forEach((n, i) => {
      cs('c' + i, 'cc', 'voy', 'tpl-order', n, '', steps('c' + i, 3, 10, 6)); Object.assign(C('c' + i), { po: n.replace(/\s|\(.*$/g, ''), term: 'FCA', equip: i % 2 ? 'scrubber' : 'chiller', model: i % 2 ? 'SC-20' : 'MX-100', pn: i % 2 ? '41300110' : '41200201', qty: String(1 + i), ship: ymd(now + (20 + i * 9) * D), mode: i % 2 ? 'air' : 'sea' });
      if (i < 2) C('c' + i).facts = [{ id: 'fe' + i, k: 'ETA', v: ymd(now - (3 + i) * D).slice(5).replace('-', '/') }];
      if (i === 1) it('c' + i, 'me', '유상 견적 회신'); if (i === 4) it('c' + i, 'wait', '납품예정일 확인', { who: 'in', how: 'call' }); if (i === 5) it('c' + i, 'wait', '통관 서류 회신', { who: 'cu' });
    });
    cs('c8', 'cc', 'past', 'tpl-warranty', 'power failure', '', steps('c8', 18, 18, 18)); it('c8', 'me', '원인 분석 보고서 요청'); it('c8', 'wait', '교체품 확보일자', { who: 'in' });
    cs('c9', 'cc', 'voy', 'tpl-order', '새 PO', '', steps('c9', 3, 10, 0)); C('c9').po = '';
    cs('cx', 'cc', 'voy', 'tpl-order', 'PO 2301', '', steps('cx', 3, 10, 10)); C('cx').closed = true;
    return d;
  }
  if (name === 'sj' || name === 'sj-old' || name === 'sjp') {
    /* 신규 수주 앱 예시 (지어낸 이름). sj = 새 모양(이슈 · 순서 · 동시에 · 하위 · 만약 2단 · 급한 배경 · 이슈 없는 줄 · 배경만 있는 옛 PO), sj-old = 수주 10까지의 옛 모양(지금 상황 글 + 줄 + 하위 + 플랜 B) */
    const ymd = (t) => { const x = new Date(t); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
    d.people = [{ id: 'p1', u: 1, name: '김하늘', dept: '기술팀', side: 'in', last: 3 }, { id: 'p2', u: 1, name: 'J. Miller', dept: 'Buyer', side: 'cu', companyId: 'ca', last: 2 }];
    co('ca', 'ALPHA (AUSTIN)'); co('cb', 'Beta Foundries');
    const C = (id) => d.cases.filter(c => c.id === id)[0], I = () => d.items[d.items.length - 1];
    cs('a1', 'ca', 'voy', 'tpl-order', '칠러 증설 문의', ymd(now + 90 * D), []); Object.assign(C('a1'), { stage: 'spec' });
    cs('a1l0', 'ca', 'lot', 'tpl-lot', '1공장', ymd(now + 80 * D), []); Object.assign(C('a1l0'), { parent: 'a1', model: 'MX-100', qty: '4', stage: 'quote' });
    cs('a1l1', 'ca', 'lot', 'tpl-lot', '2공장', '', []); Object.assign(C('a1l1'), { parent: 'a1', model: 'SC-20', qty: '2' });
    cs('b1', 'cb', 'voy', 'tpl-order', '스크러버 신규', '', []); Object.assign(C('b1'), { stage: 'ask', story: '첫 문의 받음\n현장 방문이 필요하다고 함\n담당자는 구매팀' });
    if (name === 'sj-old') {
      C('a1').story = '고객 라인 증설 계획 (2공장)\n기존 MX-100 6대 운영 중\n예산 확정은 3월 말\n담당 바이어 변경 예정';
      it('a1', 'done', '사양 문의 메일 회신', { prev: 'me', doneAt: now - 3 * D }); const o1 = I();
      it('a1', 'me', '기술팀에 용량 검토 요청'); const o2 = I(); o2.planb = ['검토가 늦으면 작년 자료로 안내'];
      it('a1', 'me', '작년 견적서 찾기', { parent: o2.id });
      it('a1', 'wait', '고객 도면 회신', { who: 'cu', pids: ['p2'] });
      it('a1l0', 'wait', '포장 규격 회신', { who: 'in' }); it('a1l0', 'me', '샘플 발송 일정 확인');
      it('b1', 'me', '현장 방문 일정 잡기'); I().planb = ['방문이 어려우면 화상 회의', '도면으로 먼저 검토'];
      it('b1', 'wait', '도면 요청', { who: 'cu' });
      return d;
    }
    C('a1').story = '고객 라인 증설 계획 (2공장)\n기존 MX-100 6대 운영 중\n예산 확정은 3월 말\n담당 바이어 변경 예정\n작년 견적 참고';
    C('a1').bgl = [{ t: '고객 라인 증설 계획 (2공장)' }, { t: '기존 MX-100 6대 운영 중' }, { t: '예산 확정은 3월 말', urg: 'r' }, { t: '담당 바이어 변경 예정', rep: 1 }, { t: '작년 견적 참고' }];
    /* 이슈 1 (PO): 1층 끝 → 2층 동시에 둘(내부 · 고객) → 3층(하위 줄 + 만약) */
    it('a1', 'me', '고객이 사양 변경 요청', { kind: 'ev', at: ymd(now - 5 * D), c: now - 5 * D }); const h1 = I(); h1.bgl = [{ t: '냉각 용량 20% 상향 요구' }, { t: '납기는 그대로 유지' }];
    it('a1', 'done', '변경 사양 정리해서 기술팀에 전달', { parent: h1.id, prev: 'me', doneAt: now - 4 * D });
    it('a1', 'wait', '기술팀 검토 회신', { parent: h1.id, who: 'in', pids: ['p1'], m: now - 4 * D });
    it('a1', 'wait', '고객 도면 회신', { parent: h1.id, who: 'cu', par: 1, pids: ['p2'], m: now - 4 * D });
    it('a1', 'me', '수정 견적서 발송', { parent: h1.id }); const l3 = I();
    it('a1', 'me', '원가 다시 계산', { parent: l3.id });
    it('a1', 'me', '견적이 늦어지면 임시 가격 안내', { parent: l3.id, kind: 'if' });
    /* 이슈 2 (1공장): 1층 안 됨 → 만약 안 됨 → 그것도 안 되면(지금) */
    it('a1l0', 'me', '포장 규격 문의 들어옴', { kind: 'ev', at: ymd(now - 2 * D), c: now - 2 * D }); const h2 = I();
    it('a1l0', 'wait', '포장 규격 확인 요청', { parent: h2.id, who: 'cu', fail: 1, failAt: now - D }); const f1 = I();
    it('a1l0', 'me', '기존 규격으로 진행 제안', { parent: f1.id, kind: 'if', fail: 1, failAt: now - D }); const f2 = I();
    it('a1l0', 'wait', '기술팀에 대안 포장 문의', { parent: f2.id, kind: 'if', who: 'in', m: now - D });
    it('a1l0', 'me', '포장 사양 확정 메일', { parent: h2.id });
    /* 이슈 없는 줄 (옛 자료 모양) */
    it('a1l0', 'me', '샘플 발송 일정 확인'); it('a1l0', 'wait', '통관 코드 확인', { who: 'in' }); const lz = I();
    it('a1l0', 'me', '작년 코드 찾기', { parent: lz.id });
    /* 2공장: 다 됨 이슈 + 막힌 이슈 */
    it('a1l1', 'me', '샘플 도착', { kind: 'ev', at: ymd(now - 9 * D), c: now - 9 * D }); const h3 = I();
    it('a1l1', 'done', '샘플 상태 확인', { parent: h3.id, prev: 'me', doneAt: now - 8 * D });
    it('a1l1', 'done', '시험 결과 공유', { parent: h3.id, who: 'cu', prev: 'wait', doneAt: now - 6 * D });
    it('a1l1', 'me', '고객 일정 보류 통보', { kind: 'ev', at: ymd(now - D), c: now - D, urg: 'y' }); const h4 = I();
    it('a1l1', 'wait', '재개 시점 회신', { parent: h4.id, who: 'cu', fail: 1, failAt: now - 3 * H });
    /* 배경만 있는 옛 PO (b1) */
    it('b1', 'me', '현장 방문 일정 잡기'); it('b1', 'wait', '도면 요청', { who: 'cu' });
    if (name === 'sjp') {
      /* 프로젝트 표(12/17) 예시: 고정 정보 · 목표 · 상태 · 이력. 모두 지어낸 이름 */
      co('cc', 'Gamma Devices (FAB 3)');
      cs('c1', 'cc', 'voy', 'tpl-order', '스크러버 데모', '', []); Object.assign(C('c1'), { stage: 'eval', pjProd: 'Scr', pjTool: 'Etcher E-7', pjProc: 'Etch', pjItem: 'SC-20 x 1\nSC-20P x 1', pjPlace: 'Dresden, DE', pjPpl: 'K. Weber\nL. Novak', pjGoal: '데모 성공 후 양산 수주', pjNext: '6개월 평가 중간 결과 받기', pjDue: ymd(now + 12 * D), pjShip: '출하 완료' });
      cs('c2', 'cc', 'voy', 'tpl-order', '칠러 신규 공정', '', []); Object.assign(C('c2'), { stage: 'hold', pjProd: 'Chi', pjTool: 'Deposition D-2', pjProc: 'CVD', pjItem: 'MX-100 x 2', pjPlace: 'Austin, TX, US', pjGoal: '신규 공정 진입', pjShip: '-' });
      Object.assign(C('a1l0'), { pjProd: 'Chi', pjTool: 'Etcher E-7', pjProc: 'Etch', pjItem: 'MX-100 x 4', pjPlace: 'Austin, TX, US', pjPpl: 'J. Miller', pjGoal: '라인 증설분 수주', pjNext: '', pjDue: ymd(now - 2 * D), pjShip: '12월 내 ASAP' });
      Object.assign(C('a1l1'), { pjProd: 'Chi', pjItem: 'SC-20 x 2', pjGoal: '2공장 샘플 평가 통과' });
      Object.assign(C('b1'), { pjProd: 'Scr', pjTool: 'Deposition D-2', pjProc: 'CVD', pjPlace: 'Hsinchu, TW', pjGoal: '첫 거래 트기', stage: 'quote' });
      const ym = (k, dd) => { const x = new Date(now); x.setDate(1); x.setMonth(x.getMonth() - k); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + (dd ? '-' + String(dd).padStart(2, '0') : ''); };
      d.hist = []; let hn = 0;
      const hs = (cid, at, tx, ty) => d.hist.push({ id: 'h' + (++hn), u: 1, c: now - hn * 1000, caseId: cid, at, tx, ty });
      hs('c1', ymd(now - 3 * D), '평가 장비 정상 가동 확인', 'eval'); hs('c1', ym(1, 20), '현장 셋업 끝, 데모 평가 시작', 'setup'); hs('c1', ym(2, 5), '출하', 'ship'); hs('c1', ym(3, 14), 'P' + 'O 발행 확인', 'po'); hs('c1', ym(4), '사양서 제출', 'quote');
      hs('c2', ym(2, 9), '고객 담당자 변경, 회신 없음', 'contact'); hs('c2', ym(3, 2), '신규 공정 일정 보류 통보', 'issue');
      hs('a1l0', ymd(now - D), '포장 규격 회신 없음 (재촉 메일)', 'contact'); hs('a1l0', ym(1, 11), '고객 미팅: 증설 일정 공유', 'meet');
      hs('b1', ymd(now - 5 * D), '첫 문의 받음', 'contact');
    }
    return d;
  }
  if (name === 'stress') {
    /* 디자인 검사용: 긴 업체명(30자) · 긴 안건(60자) · 항차 6개 · 업체 8개. 모두 지어낸 이름 */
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
/* 고정 메모 · 항차(PO마다 한 줄) · 갈라지는 흐름 */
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
