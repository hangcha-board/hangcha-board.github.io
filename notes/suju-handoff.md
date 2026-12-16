# 신규 수주 판 — 인수인계 (2026-12-16)

> 새 채팅은 이 파일과 원래 작업 지시 원문(0~8절)을 기준으로 이어서 한다. 원문과 이 파일이 다르면 원문이 이긴다.
> 이미 정한 것은 `notes/suju-progress.md`의 "내가 정한 것"에 있다. 다시 묻거나 다시 조사하지 않는다.

## 지금 상태
- 저장소 `hangcha-board/hangcha-board.github.io`, main = 빌드 82 · 신규 수주 16. 1~5단계 + 시안 대조 배포 끝.
- 주소: https://hangcha-board.github.io/suju/?v=16 · 원래 앱 https://hangcha-board.github.io/?v=82
- 검사: `node test.js` 93개 모두 통과(원래 74 + 수주 19). 원래 앱 화면은 단계마다 main과 픽셀이 같음.
- 실제 주소 확인: 1536×740 · 약 712 · 약 360에서 판 · 구상 · 보고 가로 넘침 0, 오류 0.

## 남은 일 (순서대로)
1. **시안 그림과 대조** — 끝(2026-12-17, 빌드 82 · 수주 16). 무엇을 고치고 무엇을 그대로 뒀는지는 `notes/suju-progress.md` '시안 대조'.
   - `/mnt/project-files/new-orders/plan/for-claude-code/`의 그림 7장(board-1920 · board-3440 · order-moves · flow-3440 · report-1920 · narrow-1536 · phone)과 지금 화면을 같은 크기 · 같은 예시 자료로 찍어 나란히 비교한다.
   - `mock-src/`의 mock.css = 모양 기준, mock.js의 settle · stateOf · markLive = "지금" 규칙. `dev/src/43-sjmodel.js`의 sjSettle · sjState와 같은 결과인지 확인한다.
   - order-moves 그림과 화면이 바뀌는 순서가 같은지 확인한다.
   - 차이 목록을 만들고 고친다. 글(원문)과 그림이 다르면 원문이 이긴다. 고친 뒤 전 · 후 그림으로 보고한다.
2. **실제 기기 확인**(아이폰 · 갤럭시 · 폴드) — 사용자 손이 필요하다. 크롬 흉내로는 확인했다.
3. **사용자 결정 대기 — 칸 단위 합치기**: 같은 줄을 두 기기에서 동시에 고치면 u가 큰 쪽 기록이 통째로 이겨서 다른 쪽에서 고친 칸이 사라진다(지금 규칙 그대로, 원래 앱도 같음). 칸 단위로 바꾸려면 두 앱 공통 저장 코드(20-store.js 합치기)를 고쳐야 해서 원래 앱 동작도 바뀐다. 사용자가 하라고 할 때만 한다.
4. **알지만 안 고친 것**: 원래 앱에서 360 폭일 때 업체 머리줄(.cohr)이 2px 가로로 넘친다(원래 있던 것). 원래 앱은 건드리지 않고 수주 앱만 고쳤다.

## 절대 규칙 (원문 3절 요약)
- 기밀(원문 그대로): "기밀: 공개 저장소야. 코드 · 테스트 · 예시 자료 · 주석 · 커밋 글 · PR 글에 실제 고객사 · 모델 · 사람 이름 · PO 번호를 넣지 마. 예시는 ALPHA (AUSTIN), Beta Foundries, SC-20, MX-100, 기술팀처럼 지어낸 이름만. 실제 자료가 필요하면 /mnt/project-files/new-orders/ 안에서만 만들고 저장소로 복사하지 마. plan.md와 plan/ 바로 아래 그림(실제 내용)도 저장소에 넣지 마."
- 원래 앱(저장소 루트)은 겉모습 · 동작이 바뀌면 안 된다. 새 기능은 `SJ`일 때만. 공통 파일을 건드리면 두 앱 다 빌드하고, 검사 전부 통과, 원래 앱 화면을 main과 픽셀 비교한다.
- 소스 문자열에는 PO · 항차라고 쓴다(빌드가 수주 앱에서만 건 · 장비로 바꿈). 소스에 '건'(안건 · 건너 · 조건 제외) · '오더' · '회차'를 쓰지 않는다(검사가 루트 app.js를 훑음).
- 저장 호환: 필드는 더하기만. 합칠 때 기록마다 u가 큰 쪽이 이긴다. 자료를 바꾸는 변환 전에는 원본을 `sj_doc_backup_날짜`로 보관한다.
- 요청 안 한 기능 · 창 · 설명 문구 금지. 아래 알림(토스트) 없음. 되돌리기는 Ctrl+Z. 확인 안 한 것을 됐다고 하지 않는다.

## 작업 방법
- 빌드: `cd dev && node build.js <n>`(원래 앱), `node build.js --suju <n>`(수주 앱). 번호 = main의 `dev/config.json` build · sujuBuild + 1.
- 검사: `node test.js`(전체 약 25분), `node test.js <이름 일부>`(수주 검사는 이름이 '수주:'로 시작). 검사가 도는 동안 빌드하지 않는다. 실패한 것만 다시 돌린다.
- 배포: 브랜치 → PR → main 병합 = GitHub Pages 배포. 올리기 전에 fetch → main 합치기 → 번호 맞추기. 다른 열린 PR은 건드리지 않는다.
- 배포 뒤 실제 주소 확인: 서비스 워커를 막고(playwright `serviceWorkers: 'block'`), `terms.html`에서 localStorage `sj_doc:local`(시드 자료) · `sj_mode`(`"local"`)를 넣은 뒤 `/suju/?v=<n>`을 연다. 원래 앱은 `hc_` 키.
- 하네스: `H.open({ suju, seed | doc, now, viewport, touch })` — `touch: true` = 폰 흉내. 시드 `'sj'` · `'sj-old'`(dev/seed.js, 지어낸 이름).
- 크롬: `/usr/bin/google-chrome`, playwright는 `/opt/node22/lib/node_modules/playwright`.

## 코드 지도 (수주 전용)
- `43-sjmodel.js` 자료 · 지금 계산(sjState · sjSettle), sjMigrate(플랜 B → 만약 줄 이전)
- `44-sjboard.js` 판 그리기(이슈 묶음 · 격자 · 배경 칸), sjLay = w(넓음) · nb(1560 이하, 배경 가로 띠) · ph(폰 700 이하)
- `42-suju.js` 엑셀 칸 규칙 · 우클릭 메뉴 줄 · 종류 바꾸기
- `47-sjdrag.js` 끌기 · `48-sjkeys.js` 플랜 B 창 · Alt+방향키
- `49-sjreport.js` 보고 탭 · 보고용 글(줄: repText · repBase, 배경 줄: rt · rb)
- `50-sjflow.js` 구상 탭(순서도, sjFlowLayout = 자리 자동 계산)
- `css/60-suju.css` — 원래 앱 app.css에도 묶이므로 규칙은 꼭 `.main.sj`로 범위를 묶는다.

## 함정
- 전역 클래스 이름이 겹친다(`.c1` `.fl` `.rte` `.rtx` `.u-r` 등). 새 클래스는 `sj` · `f` 같은 고유 접두로.
- `render()`가 #app을 통째로 다시 만든다. 초점은 `data-fk`, 스크롤은 `data-sc`로 되살린다.
- 배경 줄의 줄바꿈은 `\u2028`로 저장한다(sjIn · sjOut).

## 보고 형식 (원문 8절)
반말. 첫 줄은 `https://hangcha-board.github.io/suju/?v=<번호>`. 맨 위에 "내가 정한 것", 그다음 이번에 된 것 · 직접 확인한 것 · 확인 못 한 것 · 다음 단계. 디자인은 전 · 후 그림으로.
