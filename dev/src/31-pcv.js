/* ───────── 폰에서 PC 버전으로 보기 (사용자 12/19 "모바일로 볼 때 맨 아래 PC 버전 누르는 거 · PC랑 완전히 똑같은 화면으로") ─────────
 * 이 기기에 기억(두 앱 같이, 키 hcpcv). 켜면 화면 폭을 PC 폭(1536 = FHD 125%, 회사 PC와 같은 배치)으로 잡음 → 처음엔 화면에 다 들어오게 작게, 손가락으로 벌려 키움.
 * 손가락 화면 조작(길게 누르기 · 늘 보이는 줄 단추)은 그대로 둠(마우스 올리기가 없으니). 끄면 원래 폰 화면 */
var PCV_W = 1536;
var PCV = (function () { try { return localStorage.getItem('hcpcv') === '1'; } catch (e) { return false; } })();
function pcvPhone() { var s = window.screen || {}; return TOUCH && Math.min(s.width || 9999, s.height || 9999) <= 900; }   // 폰 · 폴드 · 작은 태블릿(손가락 화면이고 짧은 쪽이 900 이하)
function pcvMeta() {
  var m = typeof document !== 'undefined' && document.querySelector('meta[name="viewport"]'); if (!m) return;
  var sw = Math.max(320, (window.screen || {}).width || 400), z = Math.min(1, Math.round(sw / PCV_W * 1000) / 1000);
  m.setAttribute('content', PCV ? 'width=' + PCV_W + ', initial-scale=' + z + ', minimum-scale=' + z : 'width=device-width, initial-scale=1');   // PC 버전: 처음엔 PC 화면 전체가 폰 폭에 들어오게(벌려서 키움)
}
if (PCV) pcvMeta();
/* 판 맨 아래 "모바일 버전 | PC 버전". PC 버전일 땐 화면이 작게 보이니 이 줄만 그만큼 키워 손가락으로 누를 수 있게 */
function pcvBar() {
  if (!PCV && !pcvPhone()) return '';
  var sw = Math.max(320, (window.screen || {}).width || 400), k = PCV ? Math.max(1, window.innerWidth / sw) : 1;
  var b = function (v, t) { var on = (v === '1') === PCV; return '<button type="button"' + (on ? ' class="on"' : '') + ' data-a="pcvSet" data-v="' + v + '" aria-pressed="' + on + '">' + t + '</button>'; };
  return '<div class="pcvbar"' + (k > 1 ? ' style="font-size:' + Math.round(12 * k) + 'px"' : '') + '>' + b('0', '모바일 버전') + '<span aria-hidden="true">|</span>' + b('1', 'PC 버전') + '</div>';
}
function pcvMenu() { return PCV || pcvPhone() ? '<button data-a="pcvSet" data-v="' + (PCV ? '0' : '1') + '">' + (PCV ? '모바일 버전으로 보기' : 'PC 버전으로 보기') + ' <span class="mut">이 기기에 기억</span></button>' : ''; }
ACT.pcvSet = function (el) {
  var v = el.getAttribute('data-v') === '1'; if (v === PCV) return;
  try { if (v) localStorage.setItem('hcpcv', '1'); else localStorage.removeItem('hcpcv'); } catch (e) {}
  PCV = v; closeFloat(); pcvMeta(); window.scrollTo(0, 0);   // 새로 고침은 안 씀(브라우저가 옛 확대 배율을 되살려 PC 화면이 안 줄어듦)
  setTimeout(function () { applyZoom(); render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0; }, 60);
};
