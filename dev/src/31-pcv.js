/* ───────── 폰에서 PC 버전으로 보기 (사용자 12/19 "모바일로 볼 때 맨 아래 PC 버전 누르는 거 · PC랑 완전히 똑같은 화면으로") ─────────
 * 이 기기에 기억(두 앱 같이, 키 hcpcv). 켜면 화면 폭을 PC 폭(1536 = FHD 125%, 회사 PC와 같은 배치)으로 잡음 → 처음엔 화면에 다 들어오게 작게, 손가락으로 벌려 키움.
 * 손가락 화면 조작(길게 누르기 · 늘 보이는 줄 단추)은 그대로 둠(마우스 올리기가 없으니). 끄면 원래 폰 화면 */
var PCV_W = 1536;
/* 수주 앱(12/20 사용자 "폰 버전은 만들 필요 없어 · 모바일 웹도 그냥 PC 버전으로만 나타나게"): 폰이면 늘 PC 버전, 전환 줄 · 메뉴 없음.
 * hcpcv = '0'은 자동 검사가 옛 폰 배치(원래 앱과 같이 쓰는 코드)를 볼 때만 씀 — 화면 어디에도 이 값을 넣는 단추는 없음 */
var PCV = (function () { try { var v = localStorage.getItem('hcpcv'); return SJ ? v !== '0' && pcvPhone() : v === '1'; } catch (e) { return false; } })();
/* 폰 · 폴드 · 작은 태블릿 = 손가락으로 누르는 기기 + 지금 좁은 화면(모바일 배치, 1100 이하)이거나 기기 화면 짧은 쪽이 900 이하.
 * 손가락 기기 판단은 (hover: none)만 믿지 않음: 삼성 인터넷 · S펜 기기는 hover가 된다고 답하는 경우가 있어 터치 점 수 · 굵은 포인터도 봄(사용자 12/19 "왜 안 보이냐, PC 버튼이") */
function pcvTouch() { return TOUCH || (navigator.maxTouchPoints || 0) > 0 || !!(window.matchMedia && matchMedia('(any-pointer: coarse)').matches); }
function pcvPhone() { var s = window.screen || {}; return pcvTouch() && (window.innerWidth <= 1100 || Math.min(s.width || 9999, s.height || 9999) <= 900); }
function pcvMeta() {
  var m = typeof document !== 'undefined' && document.querySelector('meta[name="viewport"]'); if (!m) return;
  var sw = Math.max(320, (window.screen || {}).width || 400), z = Math.min(1, Math.round(sw / PCV_W * 1000) / 1000);
  m.setAttribute('content', PCV ? 'width=' + PCV_W + ', initial-scale=' + z + ', minimum-scale=' + z : 'width=device-width, initial-scale=1');   // PC 버전: 처음엔 PC 화면 전체가 폰 폭에 들어오게(벌려서 키움)
}
if (PCV) pcvMeta();
/* 판 맨 아래 "모바일 버전 | PC 버전". PC 버전일 땐 화면이 작게 보이니 이 줄만 그만큼 키워 손가락으로 누를 수 있게 */
function pcvBar() {
  if (SJ || (!PCV && !pcvPhone())) return '';
  var sw = Math.max(320, (window.screen || {}).width || 400), k = PCV ? Math.max(1, window.innerWidth / sw) : 1;
  var b = function (v, t) { var on = (v === '1') === PCV; return '<button type="button"' + (on ? ' class="on"' : '') + ' data-a="pcvSet" data-v="' + v + '" aria-pressed="' + on + '">' + t + '</button>'; };
  return '<div class="pcvbar"' + (k > 1 ? ' style="font-size:' + Math.round(13 * k) + 'px"' : '') + '>' + b('0', '모바일 버전') + '<span aria-hidden="true">|</span>' + b('1', 'PC 버전') + '</div>';
}
function pcvMenu() { return !SJ && (PCV || pcvPhone()) ? '<button data-a="pcvSet" data-v="' + (PCV ? '0' : '1') + '">' + (PCV ? '모바일 버전으로 보기' : 'PC 버전으로 보기') + ' <span class="mut">이 기기에 기억</span></button>' : ''; }
ACT.pcvSet = function (el) {
  var v = el.getAttribute('data-v') === '1'; if (v === PCV) return;
  try { if (v) localStorage.setItem('hcpcv', '1'); else localStorage.removeItem('hcpcv'); } catch (e) {}
  PCV = v; closeFloat(); pcvMeta(); window.scrollTo(0, 0);   // 새로 고침은 안 씀(브라우저가 옛 확대 배율을 되살려 PC 화면이 안 줄어듦)
  setTimeout(function () { applyZoom(); render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0; }, 60);
};
