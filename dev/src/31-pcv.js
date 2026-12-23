/* ───────── 폰에서 PC 버전으로 보기 (사용자 12/19 "모바일로 볼 때 맨 아래 PC 버전 누르는 거 · PC랑 완전히 똑같은 화면으로") ─────────
 * 이 기기에 기억(두 앱 같이, 키 hcpcv). 켜면 화면 폭을 PC 폭(1536 = FHD 125%, 회사 PC와 같은 배치)으로 잡음 → 처음엔 화면에 다 들어오게 작게, 손가락으로 벌려 키움.
 * 손가락 화면 조작(길게 누르기 · 늘 보이는 줄 단추)은 그대로 둠(마우스 올리기가 없으니). 끄면 원래 폰 화면 */
var PCV_W = 1536;
/* 수주 앱(12/20 사용자 "폰 버전은 만들 필요 없어 · 모바일 웹도 그냥 PC 버전으로만 나타나게"): 폰이면 늘 PC 버전, 전환 줄 · 메뉴 없음.
 * hcpcv = '0'은 자동 검사가 옛 폰 배치(원래 앱과 같이 쓰는 코드)를 볼 때만 씀 — 화면 어디에도 이 값을 넣는 단추는 없음 */
var PCVU = false;   // 새 디자인: "PC 화면으로 보기"를 직접 켰는지(hcpcv '1')
var PCV_KEY = RD ? 'hcpcvn' : 'hcpcv';   // 새 디자인은 제 키(168r5): 옛 앱에서 켠 "PC 버전" 기억(hcpcv '1')이 새 디자인에 먹어 폴드가 0.23배 PC 화면으로 열렸음(사용자 12/22 "폴드에서 전혀 안 봤냐")
var PCV = (function () { try { var v = localStorage.getItem(PCV_KEY); if (RD) { PCVU = v === '1'; return PCVU && pcvPhone(); } return SJ ? v !== '0' && pcvPhone() : v === '1'; } catch (e) { return false; } })();
/* 새 디자인(suju/new/, 12/22 사용자 "모니터랑 폰 둘 다 편하게"): 폰 · 작은 태블릿에서 Dashboard 는 기기 폭 그대로(요약 + 할 일이 먼저 보이는 폰 배치, 66-tkp.js RDM 'p' · 'v'),
 * 표가 넓은 다른 탭 · 간단히 보기 · 프레젠테이션은 예전처럼 PC 화면(1536)을 줄여서. 맨 아래 "PC 화면으로 보기"를 켜면 Dashboard 도 PC 화면 */
function rdPcvWant() { return pcvPhone() && PCVU; }   // 직접 켰을 때만. 프레젠테이션이 켜졌다고 PC 화면으로 바꾸지 않음(폴드에서 단추 한 번에 깨알 화면이 됐음)
function rdPcvSync() { if (!RD) return; var w = rdPcvWant(); if (w === PCV) return; PCV = w; pcvMeta(); }
/* 폰 · 폴드 · 작은 태블릿 = 손가락으로 누르는 기기 + 지금 좁은 화면(모바일 배치, 1100 이하)이거나 기기 화면 짧은 쪽이 900 이하.
 * 손가락 기기 판단은 (hover: none)만 믿지 않음: 삼성 인터넷 · S펜 기기는 hover가 된다고 답하는 경우가 있어 터치 점 수 · 굵은 포인터도 봄(사용자 12/19 "왜 안 보이냐, PC 버튼이") */
function pcvTouch() { return TOUCH || (navigator.maxTouchPoints || 0) > 0 || !!(window.matchMedia && matchMedia('(any-pointer: coarse)').matches); }
function pcvPhone() { var s = window.screen || {}; return pcvTouch() && (window.innerWidth <= 1100 || Math.min(s.width || 9999, s.height || 9999) <= 900); }
/* 기기 화면 폭. 아이패드 · 아이폰은 가로로 돌려도 screen.width 가 짧은 변 그대로라(834) PC 화면이 필요보다 작게 열림(검사 F136) → 새 디자인은 가로일 때 긴 변으로.
 * 가로인지는 기기 방향으로만 봄(창 가로세로 비율로 보면 화면 자판이 떴을 때 세로도 가로로 읽혀 쓰는 중에 배율이 튐) */
function pcvLand() { var o = (window.screen || {}).orientation; return o && o.type ? /^landscape/.test(o.type) : Math.abs(+window.orientation || 0) === 90; }
function pcvSw() { var s = window.screen || {}, w = s.width || 400; if (RD && pcvLand()) w = Math.max(w, s.height || 0); return Math.max(320, w); }
function pcvMeta() {
  var m = typeof document !== 'undefined' && document.querySelector('meta[name="viewport"]'); if (!m) return;
  var sw = pcvSw(), z = Math.min(1, Math.round(sw / PCV_W * 1000) / 1000);
  /* 수주 161(12/22 사용자 "폰이나 아이패드에서 확대 축소가 두 손가락으로 안 되는 거 같은데"): 가장 작은 배율을 여는 순간의 화면 폭으로 못 박아 둬서, 가로로 연 뒤 세로로 돌리면(폴드 펼침 → 접음도) 그 배율에 갇혀 더 안 줄었음 →
   * 못 박지 않음(브라우저가 화면 폭에 다 들어오는 데까지만 줄임) + 화면 폭이 바뀌면 처음 배율을 다시 맞춤. 두 손가락 확대는 5배까지 됨을 분명히 적음 */
  m.setAttribute('content', PCV ? 'width=' + PCV_W + ', initial-scale=' + z + ', minimum-scale=0.1, maximum-scale=5, user-scalable=yes' : 'width=device-width, initial-scale=1');   // PC 버전: 처음엔 PC 화면 전체가 폰 폭에 들어오게(벌려서 키움)
  pcvMeta.w = sw; if (RD) document.documentElement.style.setProperty('--pcvk', PCV ? Math.max(1, PCV_W / sw).toFixed(2) : '1');   // PC 화면을 줄여 보는 동안 프레젠테이션 위쪽 줄(닫기 · 목록)만 그만큼 키움(r19, 검사 F083 F098: 닫기 단추가 화면에서 21×7px)
}
if (PCV) pcvMeta();
if (typeof window !== 'undefined') window.addEventListener('resize', function () { if (PCV && pcvSw() !== pcvMeta.w) pcvMeta(); });   // 돌리기 · 접기/펴기 때만(두 손가락 확대 · 자판 뜸은 화면 폭이 안 바뀌니 그대로)
/* 배치에 쓰는 창 크기. 아이패드 · 아이폰 사파리는 두 손가락으로 키우면 window.innerWidth/innerHeight 가 '지금 보이는 만큼'으로 줄어들어, 키운 채 누르거나 쓰면 배치가 좁은 화면용으로 바뀜 →
 * 손가락 기기에선 화면 전체(html) 크기를 재서 씀. 재는 건 창 크기가 바뀔 때만 */
var VWH = null;
function vwhRead() { var r = document.documentElement.getBoundingClientRect(); VWH = [r.width, r.height]; }
if (typeof window !== 'undefined' && pcvTouch()) { window.addEventListener('resize', vwhRead, true); }
function winW() { if (!pcvTouch()) return window.innerWidth; if (!VWH) vwhRead(); return Math.max(window.innerWidth, Math.round(VWH[0])); }
function winH() { if (!pcvTouch()) return window.innerHeight; if (!VWH) vwhRead(); return Math.max(window.innerHeight, Math.round(VWH[1])); }
/* 판 맨 아래 "모바일 버전 | PC 버전". PC 버전일 땐 화면이 작게 보이니 이 줄만 그만큼 키워 손가락으로 누를 수 있게 */
function pcvBar() {
  if (RD && pcvPhone() && ui.tab === 'board' && !ui.tplView && !ui.miniView) return RDM === 's' && !PCVU ? '' : '<div class="pcvbar rdpcv"' + (PCV ? ' style="font-size:' + Math.round(13 * Math.max(1, window.innerWidth / pcvSw())) + 'px"' : '') + '><button type="button" data-a="pcvSet" data-v="' + (PCVU ? '0' : '1') + '">' + (PCVU ? '원래 크기로 보기' : 'PC 화면으로 보기') + '</button></div>';
  if (SJ || (!PCV && !pcvPhone())) return '';
  var sw = pcvSw(), k = PCV ? Math.max(1, window.innerWidth / sw) : 1;
  var b = function (v, t) { var on = (v === '1') === PCV; return '<button type="button"' + (on ? ' class="on"' : '') + ' data-a="pcvSet" data-v="' + v + '" aria-pressed="' + on + '">' + t + '</button>'; };
  return '<div class="pcvbar"' + (k > 1 ? ' style="font-size:' + Math.round(13 * k) + 'px"' : '') + '>' + b('0', '모바일 버전') + '<span aria-hidden="true">|</span>' + b('1', 'PC 버전') + '</div>';
}
function pcvMenu() { return !SJ && (PCV || pcvPhone()) ? '<button data-a="pcvSet" data-v="' + (PCV ? '0' : '1') + '">' + (PCV ? '모바일 버전으로 보기' : 'PC 버전으로 보기') + ' <span class="mut">이 기기에 기억</span></button>' : ''; }
ACT.pcvSet = function (el) {
  var v = el.getAttribute('data-v') === '1'; if (RD ? v === PCVU : v === PCV) return;
  try { if (v) localStorage.setItem(PCV_KEY, '1'); else localStorage.removeItem(PCV_KEY); } catch (e) {}
  PCV = v; if (RD) { PCVU = v; PCV = rdPcvWant(); } closeFloat(); pcvMeta(); window.scrollTo(0, 0);   // 새로 고침은 안 씀(브라우저가 옛 확대 배율을 되살려 PC 화면이 안 줄어듦)
  setTimeout(function () { applyZoom(); render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0; }, 60);
};
/* 손가락이 닿은 순간엔 없다가 :hover 로 막 나타난 단추(모델 줄 ✕ · "모듈 틀")가 그 탭을 가로채지 않게(수주 190): 탭은 닿을 때 있던 칸이 받음.
 * 손가락이 주인 기기는 CSS (pointer:coarse) 규칙으로 이미 안 나타남. 이건 터치 되는 노트북 · 마우스로 알려 주는 태블릿용 */
if (SJ && typeof document !== 'undefined') {
  var tapAt = null;
  window.addEventListener('pointerdown', function (e) { tapAt = e.pointerType === 'touch' && e.isPrimary !== false ? e.target : null; }, true);
  window.addEventListener('click', function (e) {
    var t = tapAt, b = e.isTrusted && t && t.isConnected && e.target.closest && e.target.closest('.pohx, .tplb'); tapAt = null; if (!b || b.contains(t)) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) t.focus();
  }, true);
}
