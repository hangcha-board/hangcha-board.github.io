# 신규 수주 판 다시 만들기 — 진행 기록

> 한도에 걸려 멈추면 이 파일부터 읽고 이어서 할 것. 실제 고객 이름 · 모델 · PO 번호는 여기에도 쓰지 않음(공개 저장소).

## 기준
- 시작: main = 빌드 76 · 신규 수주 10. 기존 검사 74개 모두 통과 확인(2026-12-16).
- 브랜치: `claude/zealous-bohr-ree83d`
- 단계: 1 판 · 지금 계산 → 2 만약 · 안 됨 · 동시에 · 메뉴 · 플랜 B → 3 보고 → 4 구상 → 5 좁은 창 · 폰 · 보고용 문구

## 내가 정한 것 (보고 맨 위에 옮길 것)
- 자료: items에 kind('' · 'ev' · 'if') · fail · failAt · par · at('YYYY-MM-DD') · rep(1 · -1) · repText · repBase 를 더함. 순서는 기존 sjo.
- 배경 저장: 건 · 장비는 `bgl`(줄마다 {t, urg, rep}) + 예전 `story`도 같이 씀(옛 앱 · 옛 자료와 맞물리게). 읽을 땐 bgl과 story가 같으면 bgl, 다르면 story를 기준으로 다시 만들고 같은 글의 표시는 살림. 이슈 배경 = 머리줄의 `bgl`.
- 플랜 B → 만약 줄: 처음 열 때 한 번 옮김. 옮기기 전 원래 자료 전체를 `sj_doc_backup_YYYYMMDD`(이 기기)에 보관. 새 줄 id는 원래 줄 id + 글로 정해져서 두 기기가 따로 옮겨도 하나로 합쳐짐.
- 줄 ✕ · Delete (수주 앱): 그 줄 + 딸린 하위 · 만약까지 같이 지움(명세 5-4 ✕ 미리 보기 범위와 같게). 원래 앱은 그대로(하위는 한 단계 위로).
- 만약으로 바꾸기: 순서 줄을 '만약'으로 바꾸면 바로 윗 순서 줄의 만약이 됨. 윗줄이 없으면 그 단추는 꺼짐.
- 머리줄을 할 일로 바꾸면 그 줄은 이슈 없는 줄, 딸린 순서 줄은 하위 줄(└)로 보임(자료는 종류만 바뀜).
- 이슈 없는 줄: 줄마다 격자 한 줄(번호 없음). 같은 격자 · 같은 규칙.
- 'N일째' = 그 줄이 '지금'이 된 날(만든 날 · 앞 층이 끝난 날 · 윗줄이 안 됨이 된 날 중 늦은 것)부터 달력 날짜 차이. 3일째부터 호박색. 보고의 '3일 넘게 답 없음' = 지금인 기다림 줄 중 3일째 이상.
- 이슈 안 줄을 우클릭 '끝'으로 치우면 그 이슈 아래 '끝난 것 N'으로 접힘. 번호는 그대로(빈 번호가 보일 수 있음).
- 판 보기 상태(접힘 · 배경 다 보기 · 만약 숨김 · 탭)는 기기에 `sj_sjui`로 기억(자료와 따로, 다른 기기로 안 감).
- 끌기: 타일 한가운데(30~70%) = 그 줄의 하위로(다른 건 · 장비로도 됨, 그쪽 카드로 옮겨짐). 이슈 안 빈 칸(같은 높이) = 그 층에 동시에 · 그 칸 차례. 같은 층의 같은 줄을 옆 칸으로 = 차례만 바뀜. 머리줄 끌기 = 이슈째 순서 바꾸기 · 다른 카드로.
- 끝난 이슈(머리줄을 '끝')는 카드 맨 아래 '끝난 이슈 N'으로 접힘.
- 플랜 B 창(수주 앱): 그 줄의 만약 줄 목록을 그대로 보여 주고 고침. 적기 = 만약 줄 추가(내 차례 칸), ✕ = 그 만약 줄(+ 딸린 것) 지우기, 할 일로 = 종류를 할 일로(윗줄 바로 다음 층). 줄 글 뒤 '플랜 B n' 딱지는 수주 앱에서 안 보임(판에 만약 줄이 바로 보이고, 숨기면 '만약 N' 딱지). 하위 줄에는 플랜 B 단추 없음.
- 옮긴 만약 줄 id = 'pb-' + (원래 줄 id · 글로 만든 값). 보관 키에 구글 계정이면 ':계정'을 붙임(계정마다 따로 보관).
- Alt+↑↓: 순서 줄은 층 단위로 한 칸(동시에 묶음은 통째로 건너뜀). 동시에 묶음 안 줄은 묶음에서 빠져 바로 위 · 아래 따로 한 층. 만약 · 하위 · 이슈 없는 줄 · 머리줄은 같은 종류끼리 한 칸. 골라진 칸 · 고치는 중 둘 다 됨(고치던 글은 같이 저장).
- Alt+←→: 내부 ← 내 차례 → 고객 한 칸씩(끝에서는 그대로). 일어난 일 줄은 그대로.
- 보고 탭: 판 위 오른쪽 탭(판 · 보고), 고른 탭은 기기에 기억. 범위 = 왼쪽 목록(전체 · 업체 · PO).
- 보고 '걸리는 점' = 급한 색 · 꼭 넣기 배경 줄(PO · 항차 배경은 그 PO · 항차 첫 이슈 행에, 이슈가 없으면 그 PO만의 행) + 꼭 넣기 줄(하위 줄 포함) + 기한 지난 줄. 판에서 배경이 접혀도 보이는 규칙과 같음(급한 색 = 빨강 · 노랑 · 초록 모두).
- 보고 숫자: 열린 이슈 = 끝 처리 안 한 이슈(다 됨 포함). 차례 숫자 = 지금 줄이 그 칸에 있는 이슈 수. '3일 넘게 답 없음' = 3일째 이상인 지금 기다림 줄이 있는 이슈 수.
- 보고에서 빼기 한 머리줄 = 그 이슈 행이 통째로 빠짐. 빼기 한 줄은 지금 · 다음 · 마지막 끝낸 줄에서 빠짐.
- 글로 복사 뒤 단추 글이 1.5초 동안 '복사했어'(아래 알림 대신 그 자리).
- 인쇄: A4 가로는 보고 화면에만 걸리게(이름 붙은 쪽 sjrep), 원래 앱 인쇄는 그대로.
- 구상 탭: 탭은 판 · 구상 · 보고. 범위 = 왼쪽 목록. 이슈마다 캔버스 하나(판과 같은 순서), 넓은 창에서는 옆으로 나란히, 모자라면 다음 줄로. 끝 처리한 이슈 · 끝 처리한 만약은 구상에 안 그림(판의 '끝난 것'과 같게).
- 구상 상자: 누르면 고르기(바깥 두 겹 테 — '지금' 남보라 테와 구분), 상자 안 글을 누르면 그 자리 고치기. 우클릭 = 판과 같은 메뉴. 차례 딱지 · 담당 · 기한 · 하위 줄은 판과 같은 자료를 그대로 보여 줌.
- 구상 키: 고른 상태에서 Enter = 같은 급 새 상자(순서 줄 → 다음 층, 만약 → 그 아래 만약), 고치는 중 Enter = 저장. 일어난 일 상자에서 Enter = 맨 끝 층 뒤. 새 상자를 글 없이 빠져나가면 안 만듦. Tab = 오른쪽 만약, Shift+Tab = 만약을 윗급으로(만약의 만약 → 윗 만약 다음, 순서 줄의 만약 → 할 일).
- 구상 끌기: 상자 위 30% = 그 앞, 아래 30% = 그 뒤, 가운데 = 그 상자의 만약으로. 일어난 일 상자에 놓으면 맨 끝. 자리는 늘 자동 계산(겹침 0 검사).
- 배경 쪽지(구상): 읽기만, 접기 · 펴기만 됨(기기에 기억). 고치기는 판에서.
- 좁은 창 기준: 1560 = 창 폭 ÷ 화면 배율(실제로 쓰는 폭), 폰 = 창 폭 700 이하. 창 크기가 경계를 넘을 때만 다시 그림. 펼친 폴드(약 712)는 폰이 아니라 좁은 창 모양(세 칸 유지).
- 1560 이하 배경 띠: 1줄 + 색 · 보고 표시한 줄, '+ N줄 더'와 입력줄은 한 줄에. 판 위 단추도 '배경 1줄만'. 층 띠 왼쪽 '지금' 글자는 둘 곳이 없어 안 보임(남색 번호 · 띠 · 머리의 '지금'으로 보임).
- 폰: 한 층 안 줄은 판 순서대로 한 줄씩(차례 딱지가 보임), 입력줄은 '내 차례' 하나(딱지를 눌러 차례 바꿈). 만약은 단계마다 14px 들여씀. 판 위 보기 단추는 제목 아래 줄로.
- 구상 탭: 캔버스가 창보다 넓으면 그 캔버스만 가로 스크롤(페이지 전체는 안 밀림). 넓은 창도 같은 규칙.
- 보고 폰: 이슈 카드(이름표 진행 · 지금 누구 차례 · 다음 · 걸리는 점, 빈 칸은 숨김), 숫자는 3칸 × 2줄.
- 보고용 글: 보고 표의 글(무슨 일 · 마지막 끝낸 일 · 지금 · 다음 · 걸리는 점)을 누르면 그 자리 고치기. Enter · 밖 누르기 = 저장, Esc = 취소, 비우거나 판 글과 같게 = 판 글로 돌아감, Ctrl+Z 됨. 배경 줄은 rt · rb 필드를 더함(더하기만). 글로 복사도 보고용 글. 인쇄에는 점 · '원문 바뀜'이 안 찍힘.
- 원래 앱에도 360 폭에서 업체 머리줄이 2px 가로로 넘침(원래 있던 것). 원래 앱은 그대로 두고 수주 앱만 고침.

## 진행
- [x] 1단계 — 검사 ①②③⑩ · 옛 자료 줄/문장 수 · 엑셀 칸 규칙(모든 줄 · 배경 줄) · 마우스 올려도 안 흔들림 · 끌기, 원래 검사 74개 전부 통과. 원래 앱 화면은 main과 픽셀까지 같음(1920 · 1536 · 390, 우클릭 메뉴 포함). 빌드 77 · 수주 11
- [x] 2단계 — 플랜 B → 만약 줄 합치기(원래 자료 보관) · 플랜 B 창 = 만약 줄 · Alt+방향키 · 검사 ④~⑨ · ✕ 미리 보기 범위 · 종류 바꾸기 · 동시에 · 끝 · N일째 · Ctrl+Z, 검사 85개 통과, 원래 앱 화면 같음. 빌드 78 · 수주 12
- [x] 3단계 — 보고 탭(숫자 여섯 · 업체별 표 · 그 밖의 할 일 · 뺀 것) · 글로 복사 · 인쇄(A4 가로 1쪽 확인) · 보고에 [자동 · 꼭 넣기 · 빼기], 검사 87개 통과. 빌드 79 · 수주 13 · 실제 주소 확인(수주 13 줄 22 · 옛 자료 줄 11 · 보고 탭 행 6, 루트 79, 오류 0)
- [x] 4단계 — 구상 탭(이슈마다 순서도 캔버스 · 일어난 일 · 층 · 동시에 테 · 만약 점선 · 배경 쪽지) · 키보드(방향키 · Enter · Tab · Shift+Tab · F2 · Delete) · 끌기 · 자동 자리(겹침 0 검사), 검사 89개 통과. 빌드 80 · 수주 14 · 실제 주소 확인(구상 탭 캔버스 4 · 상자 16, 루트 80, 오류 0)
- [x] 5단계 — 1560 이하 배경 가로 띠 · 폰 한 줄 배치 · 보고 폰 카드 · 구상 캔버스 가로 스크롤 · 보고용 글(그 자리 고치기 · 점 · 원문 바뀜), 1536×740 · 712 · 360 넘침 · 잘림 검사, 검사 93개 통과. 빌드 81 · 수주 15 · 실제 주소 확인(1536 · 712 · 360에서 판 · 구상 · 보고 가로 넘침 0 · 오류 0, 루트 81)

## 못 한 것 / 확인 못 한 것
- order-moves · board-1920 등 시안 그림 7장: 이 작업 환경에 /mnt/project-files가 없어서 못 봄. 명세 글만 기준으로 만듦.
- order-moves 그림이 없어 '그림과 같은 순서'는 못 맞춰 봄. 대신 Alt+↑↓ · 끌기 순서 바뀜을 검사로 확인.
- 실제 아이폰 · 갤럭시 · 폴드 기기에서는 못 봄. 크롬 화면 흉내(360 · 712 터치)로만 확인.

## 시안 대조 (2026-12-17, 빌드 82 · 수주 16)
- 시안 그림 7장과 같은 크기 · 같은 예시 자료(시안의 data-fake.js를 앱 자료로 옮김, 저장소 밖에서만)로 찍어 비교함.
- "지금" 규칙: sjSettle = 시안 settle, sjState = 시안 stateOf와 같음. 다른 곳 1곳 = 만약의 만약이 살아나는 조건(시안 markLive: 윗 만약도 살아 있어야) → sjIfState 고침.
- 고친 것: 줄 타일이 흰 타일이 아니었음(--tile 값이 수주 격자에 없었음) · 안 됨 줄 글이 잘림(전역 .fl과 이름 겹침 → sjfail) · 배경 칸 폭(430 · 2400 이상 600 · 1900 미만 340) · 칸 머리 '배경' 옆 희미한 풀이 · 보기 단추 · 탭을 제목 줄 오른쪽으로(탭 작은 글 내 작업 · 순서도 · 자동) · 항차 = 흰 바탕 + └ · 이슈 없는 줄이 없으면 맨 위 묶음 홈 없음 · 항차 있는 PO에는 ◇ 입력 없음(PO에 이슈가 있으면 있음) · 모델 칸은 값 있을 때만 · 하위 줄 차례 딱지는 윗줄과 다를 때만 · 배경 '보고에 꼭' 표시 = 핀 · 이슈 머리 아래 가는 선 · 날짜 딱지 남보라 · 좁은 창 배경 이름표 위로 + '지금' 글자 · 폰 머리 두 줄(상태 / 글) · 머리 도구 단추는 겹쳐 뜸(자리 안 차지) · 구상 = 흰 카드 + 점 격자 + ◆ + '지금' · 구상 기한 '오늘' 판과 같게 · 보고 = 흰 종이 한 장, 숫자 띠, 업체 '열린 이슈 N', 걸리는 점 점 표시, 날짜 '12/17 (목) 기준'.
- 그림과 다르게 둔 것(글이 이김): 왼쪽 목록 숫자(시안 숫자는 손으로 쓴 값, 규칙은 '지금인 줄 수') · 기한 딱지(글: 지금처럼) · N일째 호박색은 3일부터 · 구상 위 설명 줄과 보고 '자동으로 만든 표' 문구(요청 안 한 설명 문구 금지) · 급한 색 이슈의 왼쪽 빨간 막대(지금 규칙).
- 전 · 후 그림: /mnt/project-files/new-orders/compare-1217/ (저장소 밖)

## 끝
- 0~8절 다섯 단계 모두 배포 끝(2026-12-16). 아침 보고는 대화에 8절 형식으로.
- 이어서 할 일 · 규칙 · 작업 방법은 `notes/suju-handoff.md`(새 채팅용 인수인계).

## 폰 끌기 (신규 수주 17 · 빌드 83, 두 앱 공통)
- 사용자: "핸드폰에서 길게 누르고 모듈 바꾸고 순서 바꾸고 위치 바꾸고 … 안 됨". 전에는 폰에서 끌기를 일부러 꺼 뒀음(길게 누르기 = 메뉴).
- 지금: 길게 누르면(0.55초) 메뉴가 뜨고, 손을 떼지 않고 움직이면 메뉴가 닫히고 끌기. PC 마우스 끌기와 같은 함수(dgDown/dgMove/dgUp, sgDown/sgMove/sgUp)를 손가락 자리로 부름. 끄는 동안 화면 안 움직이고, 위 · 아래 70px 안에 가면 저절로 넘어감.
- 메뉴를 그리면 누른 줄이 새로 그려져 그 뒤 손가락 이벤트가 문서까지 안 올라옴 → 누른 자리(옛 노드)에 touchmove/touchend를 직접 붙임. 문서에도 빈 non-passive touchmove를 둬야 preventDefault가 먹음.
- 수주 폰(칸 하나)에선 빈 자리에 놓아도 누구 차례를 안 바꿈(sjColAt이 '' 돌려줌).
- 줄 안 단추 · 딱지 위를 길게 눌러도 그 줄(체크 칸 · 입력칸은 제외).
- 검사: test.js '폰: 길게 누른 뒤 움직이면 끌기' (CDP Input.dispatchTouchEvent).

## 판에 엑셀 장점 합치기 (신규 수주 19 · 빌드 85, 2026-12-17)
- 18의 따로 떨어진 "표" 탭(엑셀 복제)은 사용자가 틀렸다고 함: 판(Enter로 다음 칸, 끌어 옮기기, 누구 차례)이 틀이고, 엑셀 장점은 그 안에 녹여야 함. 표 탭은 없앰(저장된 'pj' 탭은 판으로).
- 51-sjproj.js (SJ만, 자료는 더하기만): 카드 머리 = 단계 · 상황(문제/멈춤/진행 중, 빈 점 = 자동, 누르면 직접) · 출하. 머리 밑 한 줄 = 목표 · 메인 장비 · 공정 · 모델 · 수량 · 장소 · 담당자(빈 칸은 + 정보).
- 맨 아래 장비(잎) 카드에 소식 · 이력 띠: 소식 한 줄 + Enter(날짜 섞인 표기 읽음, 새 모음 doc.hist). 이력 = 소식 + 판의 ◆ 일어난 일 · 끝낸 줄 · 안 됨을 날짜순 자동, 이번 달 · 지난달 펼침, 그 전은 월별 접힘.
- 규칙(PJ_RULES): 소식 · ◆ 글에서 반품 · 보류 · 회신 없음 · 담당자 변경 · 평가 시작 · 셋업 완료 · 도착 · 출하 · PO · 견적 등을 읽어 단계를 앞으로만 옮기고(소식은 자동, ◆는 제안 칩), 후속 할 일을 칩으로 제안(누르면 판 줄 + 기한). 30일 넘은 옛 소식은 제안 없음. 다 끝난 이슈의 ◆는 제안 없음.
- 상황 자동: 반품 · 보류 → 멈춤, 기한 지난 줄 · 막힌 이슈 · 빨강 · 7일+ 답 없음 → 문제, 셋업 · 평가 · 출하 14일(그 외 30일) 조용 → 멈춤.
- 판 위(칸 머리 위): 상황 합계(누르면 거르기) · 챙길 것(기한 지남 · 답 기다림 3일+ · 조용함 확인 필요 · 안 고른 후속 할 일, 누르면 목록 → 그 카드 · 줄로) · 찾기(이력까지).
- 실제 엑셀 9행으로 써 보고 고친 것(같은 19): 단계 '운영 중'(run, 90일 조용해야 확인 필요) · "예정 · 계획 · 하기로"는 아직 안 일어난 일이라 규칙 안 씀(출하 예정을 출하로 읽던 것) · 출하/도착/PO 규칙은 "완료 · 접수" 같은 뜻일 때만 · "수주 확정"은 PO 발행 일정 확인 제안 · 이미 판에 있는 줄과 같은 제안은 숨김(낱말 60%) · "회신 받음" 소식 → 기다리던 줄 ✓ 끝내기 칩(회신 없음 · 예정은 제외) · "…예정 (1/20)" → 같은 줄 있으면 그 줄에 기한, 없으면 기한 붙은 새 줄 제안 · 답 기다림에 걸린 카드는 '조용함'에 또 안 넣음 · 가장 최근 달 이력은 늘 펼침 · 일어난 날이 달만(2026-08)이면 'N월' · 통째로 바꾸기 전 자료를 sj_doc_backup_날짜로 남김 · 가져오기 창에 소식 · 이력 줄 수.
- 함정: 카드 배경은 c.story 줄이 원본(bgl만 넣으면 안 보임). 가져오기 파일 만들 때 story = bgl 글을 줄바꿈으로.
- 함정: 카드 안 입력 class가 띠 class와 겹치면 모양 깨짐(정보 칸은 .pjf). 폰 자리표시 글은 sjLay()로 고름(ui.sjLay는 카드 그린 뒤에 정해짐).

## 끌기 밀어내기 · P/O 카드 > 항차 (신규 수주 21 · 빌드 87)
- 사용자: 블록 옮길 때 파란 줄 말고 반투명 따라옴 + 밀려남(옛 확정 규칙이 수주 판에서 빠져 있었음). → 47-sjdrag.js sjPush: 같은 이슈 안 줄 순서 = 뒤 줄 · 층이 밀리고 잡은 줄(+하위)이 열린 자리로, 이슈째 = 사이 이슈가 밀림, 카드째는 원래 앱 dg 끌기 그대로. 판단은 늘 밀리기 전 자리로(sjUnpush 먼저 → 떨림 없음). 다른 이슈 · 다른 카드 · 하위로 넣기는 파란 표시 그대로.
- 규칙 체크리스트 notes/user-rules.md: 배포 전마다 대조.
- 사용자: PO 안 항차(배송 차수)는 시기가 달라 따로 챙겨야 함. → 건 단계가 PO 이상이거나 P/O 번호가 있으면 'P/O 카드' 띠(번호 · 인코텀즈 · 결제 조건 · 배송지, pjPo/pjInco/pjPay/pjShipTo). 그 아래 장비 카드 = 항차: 머리 날짜 이름 '약속일'(date), 항차 띠 = 메일 일정(pjMail) · 승인 기한(pjAcc) · 납품 대금(pjPay1) · 승인 대금(pjPay2, 누를 때마다 아직 → 청구함 → 받음) · 약속일과 메일 일정이 다르면 노랑 "n일 다름 · 확인" · 줄이 없으면 "+ 기본 흐름"(◆ P/O 받음 아래 생산 → 출하 → 도착(약속일 기한) → 셋업 → 고객 승인(승인 기한)).
- 챙길 것에 더함: 납품 약속일(45일 안 · 지남, 셋업 전), 승인 기한 지남, 일정 다름 · 확인, 대금(셋업 이후 납품 대금 · 승인 뒤 승인 대금 못 받음). 약속일 지났는데 도착 전이면 상황 자동 '문제'.
- 항차에 이미 층이 있으면 ◆ 후속 할 일 제안은 안 띄움(겹침).

## P/O가 공식 기준 (신규 수주 22 · 빌드 88)
- 사용자: 업체 밑은 제품 묶음(칠러 CHI 등)이 아니라 P/O(번호 · 날짜), 그 밑이 1차 · 2차 · 3차 항차. 목표 · 장비 · 공정은 그 P/O 것이지 업체 전체 것이 아님.
- P/O 카드: 정보 상자 하나에 P/O 번호 · 인코텀즈 · 결제 · 배송지 + 목표 · 메인 장비 · 공정 · 모델 수량 · 장소 · 담당자. P/O 밑 항차 카드는 메인 장비 · 모델 수량만(나머지는 P/O 것).
- P/O 번호 칸에 번호를 넣으면 건 이름이 "PO 번호 · 그날 날짜"로 바뀜(옛 이름은 모델 · 수량이 비었으면 거기로). Ctrl+Z로 되돌림.
- P/O 전(견적 · 데모)은 같은 자리에 "견적 · 모델" 이름 건으로.

## 수주 25 · 원래 앱 91 (12/17 저녁)
- 배경 줄 끌기(47-sjdrag.js bgDown/bgMove/bgUp, sjBgMove): 줄 밖으로 끌면 시작(줄 안 끌기는 글 고르기), 같은 칸 밀려남, 다른 배경 칸으로 이동, 가운데 = 하위(lv). 끌기 시작 때 쓰던 글을 바로 저장(commitPending)해야 함: 늦게 저장되면 옛 줄 번호로 다른 줄을 덮어씀.
- 배경 줄 하위: bgl[i].lv(0~3), sjBgSpan · sjBgRemove(지우면 하위는 한 단계 위로), 메뉴 sjsSub.
- 쓰는 중 ↑↓(42-suju.js keydown): sjsl · tedit 칸에서 글 맨 앞 ↑ · 맨 끝 ↓(한 줄짜리는 아무 데서나) = 저장하고 위 · 아래 칸 고르기.
- 다음 칸 잇기(ACT.sjNext): 새 줄 ref = 앞 줄, sjInsertAfter로 다음 층, sjArrows()가 칸이 다르면 화살표(svg.sjar).
- 펼친 단추 줄 pjSeg(단계 · 상황 · 대금), 이력 종류는 눌러서 펼침(pjTyOpen).
- 빠르게: 30-core autoHAll(한 번에 재고 한 번에 씀), SJ는 patchKeep(카드 data-hh 지문이 같으면 원래 요소 그대로). 창 폭 · 배율 바뀌면 통째로.

## 수주 26 (12/17): 빈 정보 칸 = 빨간 "미확인"
- 사용자: "담당자 저런 칸들 비어있으면 전부 빨간 글씨로 미확인". SJ에서 DASH(날짜 · 고르는 칸 · 합계) = `.iph.unk` "미확인", 글 칸 fx = placeholder "미확인" + `.unk`(기본 자리표시를 쓰는 칸만, ph 준 칸은 그대로). 쓰는 중엔 옅은 회색.
- 원래 앱은 "—" 그대로(같은 소스, SJ 갈림). 검사 test.js '미확인'.

## 수주 27 (12/17): 제품 종류 · Ch · Inlet · 채널 온도
- 사용자: 카드 제목 왼쪽에서 칠러 · 스크러버 고르기, 목록 이름 앞에 종류. 스크러버면 Inlet 수, 칠러면 채널 수, 채널마다 온도 범위 숫자.
- 51-sjproj.js PJ_KIND · pjKindSeg(펼친 단추, pjSegSet에 pjKind, 같은 값 다시 누르면 비움) · pjKindCnt(fnum pjCh / pjInlet) · pjChTemps(Ch 수만큼 칸, 최대 12, CHG.pjChTSet, pjTempIn = 숫자 둘 → a~b) · pjKindTag(목록 41-lanes.js railHtml, SJ만).
- 자료(더하기만): c.pjKind 'chi'|'scr', c.pjCh, c.pjInlet(숫자 글), c.pjChT ['20~70', …]. P/O 띠(항차 있는 묶음)엔 종류 단추 없음.
- 색: 칠러 파랑(#e6f4fe/#0d74ce), 스크러버 황토(#fff7c2/#9e6c00). 검사 test.js '제품 종류'.

## 수주 28 (12/17): 연결하기(있는 줄끼리 직접 잇기)
- 사용자: "연결 버튼 어딨냐 · 그냥 연결하기 버튼 만들어 · 직접 잇게". 원래 앱 linkStart · linkClick · addPred(ref + also) 그대로 씀.
- 단추: 줄(lineHtml SJ) · 일어난 일(sjEvHtml)은 `.sjlkw`(⋯ 왼쪽, 줄에 올리면 보임, 줄 폭 320 미만이면 고리 그림만), ⋯ 펼친 꼬리 tflow에도. ◆ 머리줄은 sjih 안 ✕ 옆. 우클릭(sjItemPop) 모든 종류에 연결하기 · 들어오는 연결 끊기 · 나가는 연결 모두 끊기.
- 연결 중: ◆ 머리줄 · 일어난 일도 이을 수 있게 sjLkCls. 안내 띠 .linkbar는 SJ에서 화면 아래 가운데 떠 있음(판 안 밀림).
- 화살표 sjArrows: predIds 전부, 다른 이슈 묶음끼리는 카드(.crow.sjr) 위, 같은 칸은 오른쪽으로 둥글게. ◆ 머리줄은 글자 자리(Range)로. 검사 test.js '수주: 연결하기'.
## 수주 29 · 원래 앱 92 (12/17 밤. 사용자 지적 묶음, 규칙은 user-rules.md '12/17 밤'. 다른 스레드의 26~28 위에 합침)
- 대가리: 41-lanes.js boardHtml이 SJ에선 늘 업체 제목(ONLY여도) + 업체 구역 맨 위 sjCoBgHtml(co)(.sjcob, 44-sjboard.js). 업체 배경 = co.bgl(43-sjmodel.js sjOwner가 업체도 돌려줌, sjIsCo). 건 · 장비 배경은 sjCaseBgOn() = !!ui.only 일 때만(sjBaseHtml noBg). 업체 배경은 아직 보고 "걸리는 점" · 찾기에 안 들어감.
- Qty 합계 pjTotHtml(판) · pjRailQty(왼쪽 목록, .n.rq). 왼쪽 목록 건 · 장비 줄 숫자는 이제 Qty(업체 줄은 지금인 줄 수 그대로). P/O 종류 PJ_POKIND · pjPoKindTag(.rkd, 누르면 pjPoKindPop) · pjPoKindSeg(판 띠). 자료 c.pjPoKind(제품 종류 pjKind와 다름).
- 장비 카드 P/O 번호 = pjPoRo(읽기 전용, 위 건 이름 · pjPo를 보여 줌, 누르면 ACT.pjPoUp = 위 이름 칸). 건 이름이 기본 이름("새 PO")이면 빈 것으로 봄.
- 헤딩 삭제 막음: sjCrowHtml del = '', blkPopHtml에서 SJ 판이면 삭제 단추 없음(왼쪽 목록 p.rail은 그대로).
- 모듈: 머리 띠 CSS(61-sjproj.css 끝), "+ 모듈 추가" ACT.sjModAdd(빈 ◆ 머리 + 바로 쓰기, 비우면 dropBlankEdit), 머리 없는 묶음 머리 칸 ENT.sjWrap(.sjih0 .sjwq, 줄들을 새 머리 밑으로). 옛 ◇ 입력줄(dia)은 없앰.
- 날짜: fmtYMD(10-model.js), fdate · sjDateChip · CHG.cinfoSet(pjShip에 날짜만 쓰면 Y.M.D로 저장).
- 빈 중요한 칸: 글은 26의 빨간 '미확인' 그대로(pjNeed는 class need만), pjBlanks · 챙길 것 W.blank(카드 수). 칸 어디를 눌러도 쓰기 = 51-sjproj.js 끝 click 리스너(앞선 처리에서 판을 다시 그리면 e.target이 떨어진 노드라 id로 다시 찾음).
- 소식 · 이력 띠: PJ_HIST_ON = false(코드는 남김, doc.hist 보관). ◆ → 단계 제안(pjEvFx) · 소식으로 줄 끝내기도 같이 안 보임.
- 화살표 sjArrows(42-suju.js): 28의 연결하기 규칙(predIds 전부 · 같은 칸 · 다른 모듈 · ◆ 머리, 이음마다 svg[data-from][data-to]) + 모양만 꺾은선으로(같은 칸은 오른쪽으로 돌아 들어감), 같은 가장자리로 들고 나는 선은 위아래 5px 띄움. 칸 틈 --sj-lg 22px(≤1899 18px, ≤900 12px).
- 화면 튐: 칸 이동 초점은 focusQuiet(30-core.js, preventScroll + 화면 밖일 때만 가장 가까운 만큼). 42-suju.js의 맨 focus()가 판이 길 때 화면을 1300px 끌어당겼음.
- 왼쪽 목록 폭: SJ 기본 320px(≤1280 248px). + 단추는 줄 맨 끝(order).
- 남은 것(배포 2): 조작 대조표(dev/checks/parity.js)로 빠진 조작 전부(꼬리 다음 칸 단추 · 하위 칸 고르기 · 머리/중간/배경 줄 다음 칸 · 배경 줄 F2/꼬리 · 하위 줄 끌기 sjPush 버그 · 폰 배경 줄 길게 누르기), 원래 앱 fseg 칩 펼치기.
## 수주 30 (12/17 밤, 사용자 "현황표 화면 수정 요청". 29 위에 합침, 원래 앱 92 그대로)
- 원인: 칠러 Ch2 온도가 "미확인"으로 남던 것 = 정보 칸에서 Tab → change → render가 DOM을 바꿔 초점이 사라지고 다음 칸에 친 글이 버려짐. 고침 = 41-lanes.js sjFxTab(SJ만): blur 뒤 다시 그려진 같은 카드에서 다음 input.fx / button.fdv로.
- 사양 트리 박스 pjSpecBox(51-sjproj.js): 칠러 = No. of Channel(pjCh) 밑 Ch1~ChN 온도(pjChT[i], 숫자만, °C), 스크러버 = No. of Inlet(pjInlet) / No. of Channel(pjCh) 밑 "Ch k ← Inlet k"(max 수만큼, 없는 쪽 미확인). N만큼 자동, 최대 PJ_CH_MAX 12. 테 박스 .pjgb.pjtree k-chi/k-scr.
- Qty. 대별: Qty ≥ 2면 머리에 pjSplitSeg("도착지 같음 / 대별로 다름", c.pjSplit). 다름이면 pjQtyBox = "#k → 도착지(pjSets[k].to) · 그 대만 다른 출하일 · 상태(pjSets[k].nt)", 메모 없으면 날짜 칸에 "n대 동일" 칩.
- PO 번호 칸 이름 "PO No.", 비면 빨간 "미입력"(pjPoNo · pjPoRo). 라벨 Qty → "Qty.".
- 검사: test.js '수주: 사양 트리 박스…'. 29의 끌기 검사는 끈 직후 300ms 클릭 막음 때문에 기다림 추가.
## 수주 31 (12/17 밤): 관리표(PDF 양식 "Major Pjt 관리표 · Action Plan")가 메인 화면 — 원래 앱 92 그대로
- 사용자 결정(12/17 22:37): PDF 양식 자체를 SJ 메인으로, 그 안에서 원래 판 조작으로 바로 고침. 깊은 내용(항차 · 모듈 · 채널)은 그 줄을 펼치면 아래에 원래 판. 따로 탭 없음.
- 코드: dev/src/52-sjap.js(AP_*, apOn = SJ && 판 탭 && !ui.sjf.apOff), css/62-sjap.css. 41-lanes.js boardHtml이 AP면 body = apBodyHtml, colh = apHeadHtml. 줄은 lineHtml(o.ap) → 44-sjboard.js sjLnPre/Post가 번호 · 부서 · 시점 · ✓ 날짜 · 출처를 붙임.
- 한 줄 = 업체 띠(색) > PO 한 줄(항차는 줄 안): ① 고객 · 건(모델 · 종류 · Main Tool · Process · Qty. · Ship Date · Eval. Period · Remarks · 스펙 · Place · 담당자) ② PO No. · 날짜 · 메모 + 진행 알약(견적 · PO · 출하 · Set-up · 평가 + 운영 중 · 양산 · 반품, 끝남/진행 중/대기/아직/기록 없음) ③ 배경(Goal) pjWhy + 경과(Status) = 배경 줄(sjBgHtml full) ④ 해결할 문제 pjProb + 번호 할 일(두 단, apCut) ⑤ 🎯 궁극 목표 pjGoal. 맨 아래 "새 PO 입력용" 줄(모델 쓰고 Enter → 칠러 · 스크러버 알아듣고 다음 칸).
- 할 일 줄 자료(더하기만): it.dept('영업·기술'), it.when(시점 글), it.src('o' 원문 · 'p' 제안 · 'c' 확인). 쓰는 줄 "영업 할 일 (즉시)" → apParse. 날짜 "(1/20)"이면 기한(due). 칸 자료: pjWhy · pjProb · pjEval · pjRmk · pjPoD · pjPoNt · pjStN(알약 옆 날짜 · 메모).
- 날짜(사용자 12/17 "중요한 곳에 날짜, 간편하게"): 경과 새 윗줄 맨 앞에 오늘 날짜 자동(apStamp, 이미 날짜로 시작하면 그대로, 하위 줄은 안 붙임) · 체크하면 "✓ 끝낸 날"(doneAt) · 시점이 빈 번호 줄은 빨간 "언제?"(누르면 메뉴) · 알약 누르면 그날 날짜. 날짜는 모두 연도까지(fmtYMD). 막지는 않음(Enter 흐름 안 끊기게).
- 조작(원래 판과 같은 함수): Enter 연달아 · ↑↓ 칸 선택 · F2 · Delete · Esc · Ctrl+Z · 체크 · 우클릭(누구 차례 · 부서 · 시점 · 출처 · 하위 항목 추가 …) · ⋯ "+ 하위 항목 추가" · 연결하기(관리표 안에도 화살표, sjArrows box = .apl) · 끌기(47-sjdrag.js apDropAt · sjPush 관리표 갈래: 줄 · 모듈째 · 가운데 = 하위, 경과 줄은 배경 줄 끌기, PO 한 줄 = 40-board.js 카드 끌기에 .apr 더함). 칸(apf): Enter = 다음 칸, Tab, 글 맨 앞 ↑ / 맨 끝 ↓ = 옆 칸, Esc = 취소.
- 펼치기: apOpen(줄마다 ui.sjf.apOpen, 모두 apAll, 왼쪽 목록에서 항차 고르면 그 PO 펼침). 펼친 줄의 할 일 칸은 그림(apMirror, 누르면 아래 판 그 줄로), 아래는 원래 판(AP_DET: 그 PO 배경은 위 경과에 있으니 숨김).
- 바뀐 옛 규칙: '건 배경은 고른 것만'(12/17 밤)은 관리표에선 경과가 늘 그 줄에 보임(PDF 모양). 펼친 아래 판은 옛 규칙 그대로.
- 글꼴 늦게 오면 칸 높이 · 화살표를 다시 잼(document.fonts ready · loadingdone → autoHAll + sjArrows). 전엔 칸 글이 잘리거나(담당자 "(Requestor)") 빈 줄이 생겼음.
- 인쇄: 버튼 "인쇄" → A3 가로(@page apmain), 제목 "프로젝트 관리표 · Action Plan", 쓰는 칸 · 펼친 판 · 내 차례 딱지 숨김, 칸은 field-sizing으로 다 보임.
- 좁은 폭(컨테이너 쿼리 apb): ≤1560 할 일 한 단, ≤1240 칸 머리 숨기고 두 칸씩, ≤680 한 칸.
- 검사: test.js '수주 관리표: …' 5개. 하네스 H.open({ ap: true })일 때만 관리표(옛 검사는 apOff로 옛 판).

## 수주 32 (12/17 밤): 위 · 아래에 행 추가 + PIC(담당자) — 원래 앱 92 그대로
- 행 추가(42-suju.js): sjRowBtns(메뉴 두 단추), sjRowAdd(it, dir)(같은 부모 형제 안에서 위/아래, seq면 같은 층 건너뜀, 만약이면 kind 'if', ◆ 아래 = 첫 하위), ACT.sjRowAdd → ui.editItem 새 줄 + tedit. 경과는 sjBgRowAt(o, i, dir)(아래 = sjBgSpan 뒤, 같은 lv) → ui.sjNew. 단축키는 keydown 캡처 맨 앞(수식 키 거르는 return보다 먼저!) sjRowKey: 고치는 tedit · 경과 textarea · ui.cur 모두.
- 새 행 첫 글은 apFillNew(52-sjap.js)로 "부서 할 일 (언제)" 알아들음(CHG.itemRename, 빈 줄에 처음 쓸 때만). 함정: 같은 textarea가 change를 두 번 쏴서 두 번째가 원래 글로 덮었음 → 저장 뒤 el.value = it.text.
- PIC: apPicHtml(52-sjap.js) = 원래 앱 담당자(it.pids · people, 45-people.js pPick 칸) 그대로. 관리표 줄 앞 딱지 = [내부 · 고객일 때만 누구 차례] + PIC + 부서(44-sjboard.js sjLnPre), 뒤 담당자 딱지(pwHtml)는 관리표 줄에서만 뺌. 메뉴 apPopHtml에 PIC 줄(ACT.apPic = 메뉴 닫고 pPick). 펼친 그림(apMirror)에도 이름. 인쇄는 빈 PIC 숨김.
- 검사: '수주 관리표: 위 · 아래에 행 추가…', '수주 관리표: PIC(담당자)…'. 첫 관리표 검사의 '누구 차례 딱지'는 'PIC' 칸으로 바꿈.

## 수주 33 (12/18): 왼쪽 목록 접기 · 펴기 — 원래 앱 92 그대로
- 41-lanes.js railOff/applyRailOff/railTogHtml/ACT.railTog + Ctrl+\(캡처, e.code Backslash · ₩). 상태 lsGet('hc_railoff')(SJ 묶음에선 sj_railoff), html.railoff → --rail-w 0 !important + 목록 visibility hidden(60-suju.css). 단추는 30-core.js headerHtml(SJ만). 누를 때 다시 그리지 않고 단추만 바꿈 → 0.24초 뒤 autoHAll · sjArrows · resize.
- 검사: '수주: 왼쪽 목록 접기 · 펴기…'(원래 앱엔 단추 없음도 확인).

## 12/18 친 글 그대로 (두 앱, 원래 앱 빌드 + 수주 같이)
- lineText · sjOut · 칸별 `.replace(/\s+/g,' ').trim()` 20곳을 keepText로(30-core.js). 화면: #app{white-space:pre-wrap}(10-shell.css), .ln .tx pre-line → pre-wrap. apParse는 부서 · (시점)을 떼었을 때만 그 자리 공백 정리. 검사 test.js '두 앱: 친 글의 공백 그대로'.
- 그대로 둔 곳(해석용): 날짜 읽기(parseDateIn), qtyBare, 사람 찾기(pMatch), 끌기 그림자 글, 새 P/O 모델 이름 뽑기.

## 수주 35 (12/18): Product = [장비 | 파츠] → 장비면 [칠러 | 스크러버] — 원래 앱 94 그대로
- 51-sjproj.js PJ_KIND(딱지 CHI · SCR · PARTS) · pjIsEq · pjKindName · pjKindSeg(1단 + 장비면 .pjk2w '›' 2단) · ACT.pjKindSet(칠러 · 스크러버 또 누르면 'eq', 장비 · 파츠 또 누르면 ''). pjSpecBox는 원래 chi · scr만이라 파츠 · 장비(종류 아직)는 트리 없음.
- 52-sjap.js: Product 글(항차 있을 때) = pjKindName 이어 붙임, 전부 파츠면 스펙 줄 뺌(Qty 대별 트리가 있으면 남김), 새 줄 "파츠 · 부품 · part(s)" → parts.
- 자료 바꿀 것 없음: 옛 'chi' · 'scr'가 곧 장비. 채널 · Inlet 값은 파츠로 바꿔도 안 지움(다시 장비로 돌리면 보임).
- 검사: '수주: 제품 구분 …', '수주 관리표: Product = …', '사양 트리 박스'는 장비 먼저 누르게 고침.

## 수주 38 + 원래 앱 97 (12/18, 처음 37 · 96으로 만들다 다른 스레드와 겹쳐 번호만 바뀜): 끝낸 줄 연하게 · PIC 색 창 · 지금 할 일 — 두 앱
- 끝낸 줄: css/50-lines.css `.ln.done .tx` 연회색(#a4a7b1, 굵기 400, hover 진하게), 체크 칸 #c3c5cd, 딱지 `.ln.done>:where(.apdp,.apwh,.apsrc,.appic,.sjw,.pw,.pbchip,.sjifc,.chip,.sjfl)` grayscale + opacity .5(hover .8). 관리표 끝낸 줄 바탕 투명(62-sjap.css). ✓ 날짜(.apdd)는 그대로.
- PIC 창: 45-people.js ACT.pPick → ui.pop {type:'pic'}(popHtml → picPopHtml), PCOLS · pColCls · picListHtml · pResolve · ACT.picSave/picClear/picCol/picPick. 옛 줄 밑 칸(pwBoxHtml · ENT.pEnter)은 안 씀(남겨 둠). 사람 자료에 color만 더함. 52-sjap.js apPicHtml · ACT.apPic(메뉴에서 → 그 줄 딱지 옆에 창). 스타일 70-float.css `.picpop`, 색 변수 50-lines.css `.pcx .pc-*`.
- 지금 할 일: 40-board.js nowOrder · nowOpen · nowLineId(NOWC 캐시, render마다 비움) · ACT.nowSet/nowAuto · nowMenuHtml(수주 sjItemPop · 원래 앱 줄 메뉴). lineHtml에 .isnow + 번호 없는 줄은 `<b class="nowdot">`. 관리표 번호(apnum.n)는 그 줄이 지금일 때만. 간단히 보기 번호(.mno)는 95-mini.css에서 주황 동그라미. setSide('done')가 c.nowIt를 풂. 원래 앱 순서 = 내 차례 → 내부 → 고객 칸.
- 검사: '수주 관리표: PIC(담당자) …'(창으로 바꿈), '수주 관리표: 끝낸 줄은 연하게 …', '지금 할 일: …', '원래 앱: 끝낸 줄 연하게 · 담당자 옆 창 …'.
- 폰(hover:none)에서 관리표 체크 칸이 번호 동그라미 위에 겹치던 것(전부터, 90-narrow.css가 체크 칸을 absolute로 띄움) → 62-sjap.css에서 관리표만 position:static.

## 수주 40 + 원래 앱 99 (12/18): 날짜 칸 바로 서식 + 연도 규칙 — 두 앱
- 버그(사용자 "10/12 쓰면 바로 안 바뀌고 창 나갔다 들어오면 바뀜"): Enter · Tab 저장 때 render가 쓰던 칸(data-fk)의 친 글을 되살림 + 저장값이 같으면(같은 값 다시 씀) 다시 안 그림 → 칸에 친 글이 남음. 고침 = 30-core.js showSaved(sel, 저장값)를 CHG.apSet(52-sjap) · CHG.cinfoSet(41-lanes, 다듬은 글일 때만, 날짜 칸 제외) · ENT.sjsEnter/CHG.sjsSet(42-suju 배경 · 경과 줄) 끝과 같은 값 return 자리에서 부름.
- 연도: parseDateIn(v, today, past). past = PO 날짜(apSet · apAutoNote · 이름), ◆ 일어난 날(CHG.sjDateSet), 경과 · 배경 줄 맨 앞 날짜(leadDate, 새 줄 · 고친 줄), 알약 메모(끝났거나 지금 단계면 past, 아직이면 앞으로). 나머지(출하일 · 도착 희망일 · 기한 · 승인 기한 · 원래 앱 출하/반입)는 옛 규칙(90일).
- 검사: '날짜 칸: 쓰고 저장하는 순간 연도까지 …', '원래 앱: 정보 칸에 다듬어 저장되는 글 …'.

## 수주 42 + 원래 앱 101 (12/18): 항차 일정 표 + 모든 줄에 날짜
- 새 파일 dev/src/53-dates.js · css/63-dates.css.
- 줄 날짜(두 앱): it.due(하루 단위 day=1)를 그대로 씀. lnDateHtml(글 앞 딱지 .lnd / 고치는 칸 .lndin, ui.lnDate) · lnDateQa(꼬리 "+ 날짜" .tdate) · lnDateMenuBtn(우클릭, 원래 앱 줄 메뉴 · 수주 sjItemPop, 관리표 줄은 apPopHtml 시점이 대신) · ACT.lnDateOpen · CHG/ENT.lnDateSet(parseDateIn 앞으로 올 날). 40-board.js lineHtml에서 sjLnPre 뒤 · .tx 앞. 수주 sjLnPost의 옛 sjdue 딱지는 끔(겹침). 관리표 줄 딱지는 그대로 apWhenHtml.
- 배경 · 경과 줄 날짜 단추: sjsDateBtn(.sjsdt, 44-sjboard.js sjBgHtml 줄마다, AP_DATE_RE로 날짜 있는 줄은 안 보임) · ACT.sjsDate(오늘 fmtYMD를 맨 앞, 그 부분 골라 둠).
- 항차 일정 표(수주): apTrkHtml(c, lots, live)를 52-sjap.js apRowHtml의 .apg 바로 뒤에. 칸 trkCell(.trkin data-c=trkSet, data-fk trk-<lot>-<f>) · trkBadges(표 · 카드 같이) · trkOldHtml · trkPay(PJ_PAY_O). 저장 trkNorm(약속일 date · 승인 pjAcc = ISO 날짜나 'YYYY-MM', 못 읽으면 null → trkBad 빨간 테 · 출하 pjShip · 도착 pjEta = 날짜면 2027.4.7, 아니면 친 그대로) → trkPut(옛 값 c.pjDh[f] 최대 12개, 고치면 c.pjDq[f] 지움). 카드 쪽 41-lanes.js CHG.cinfoSet도 SJ면 trkPut, pjEta도 pjShip처럼 날짜면 연도까지. 51-sjproj.js pjDatesHtml에 "도착 예정"(P/O 항차만) + 옛 값 · 딱지.
- 엑셀식 키: SJ 캡처 keydown(.trkin) trkGo로 다음 칸, ui.focus = 다음 칸으로 두고 CHG.trkSet. 표 머리 "항차 일정"은 소스에 \ud56d\ucc28로 씀(수주 묶을 때 항차 → 장비로 바뀌지 않게).
- 검사: '수주 관리표: 항차 일정 표 …', '두 앱: 모든 줄에 날짜 …'.
- 실제 자료(기밀, 저장소 밖 project-files): 가져오기 파일에 사용자 손글씨 날짜 반영(mk-trk-1218.js).


## 수주 43 + 원래 앱 102 (12/18, 처음 41 · 100, 다음 42 · 101로 만들다 다른 스레드들이 그 번호로 먼저 배포해 올림): 사무적 밀도 — 두 앱 모든 화면
- 사용자: "글씨가 다 너무 큼지막하고 컴팩트하지 않아서 한눈에 보기 힘들어. 불필요한 디자인 빼고 사무적으로 깔끔하게" · "저렇게 크게 안 해도 보여. 나 눈 안 나빠". 규칙 = notes/user-rules.md 5번 '사무적 밀도'.
- 00-tokens.css: 글자 15 → 13(f-xs 11 · sm 12 · md 12.5 · base 13 · lg 13.5 · xl 15 · 2xl 18), row-h 26, pad 18, lane-gap 24, tp 6, rail 220, 머리 띠 38, 둥근 모서리 3~6, --e-card · --e-tile = 가는 테만(그림자 없음), --e-pop은 테 + 얕은 그림자.
- 나머지 CSS(10~95)는 한 번에 바꿈: 글자 px는 표(16 → 13.5, 15 → 13, 14 → 12.5, 13 → 12, 12 → 11, 11 → 10.5), 여백 · 크기 · 자리 px는 × 0.75(3px 이하 그대로, 400px 이상 너비는 × 0.88), 줄 높이 × 0.82(같은 규칙 height와 같으면 × 0.75), 둥근 모서리 표(16 → 6, 10 → 5, 8 → 4). 동그라미(너비 = 높이, 모서리 = 절반)였던 규칙은 999px로 되돌림(30-rail .ri .n · .rth .tn · 10-shell .sync i · 95-mini .mno). 놓인 것의 떨어지는 그림자 층은 지움(메뉴 · 창 · 끌기 · 고른 칸 테는 남김).
- 손으로 고친 곳: 항차 카드 머리(61-sjproj.css) = 출하일 · 도착 희망일 묶음과 P/O · 장비 · 현장 묶음이 모두 "이름표 값" 한 줄 칸 + 가는 테, 둘이 자리가 있으면 한 줄(.crow>.pjdates · .pjtiles inline-flex). 큰 날짜(16px · 상자 · 그러데이션) 없앰. 모듈 배경(1560 이하 띠)은 '배경' 이름표 왼쪽 · 줄 오른쪽(60-suju.css .sjsts). 순서 기둥 줄 간격 28(--sj-my 14). 줄 타일(50-lines.css .ln) 그림자 없이 테, 위아래 3px. 관리표 할 일 두 단은 판 폭 2160 넘을 때만(글이 작아져 1920에서 두 단이 되며 칸마다 글이 좁아졌음), 표가 위아래로 쌓이는 폭은 1240 → 1080(노트북 1536에서도 다섯 칸 표). 폰(hover:none) 줄 글이 96px보다 좁아지면 꼬리 단추가 아래로(90-narrow.css).
- 확인: test.js 116개(처음 3개 실패 → 고친 뒤 그 3개 통과), checks/shift.js · dz.js · same.js 1536x740 통과. 같은 실제 자료로 판 세로 길이 1536 노트북 펼친 판 11,405 → 6,047px, 관리표 8,401 → 4,079px.

## 수주 45 + 원래 앱 104 (12/18 저녁): 칸 폭 = 내용만큼 · 표 테 · 사무용 정리
- 사용자(3440 와이드, 관리표 그림): "좌우로 여백이 너무 많아. 이 여백을 최대로 고정하되 시작점은 훨씬 작게" · "오른쪽 경계가 모호해서 화면이 더 이어져 있는 것 같아" · "모든 디자인은 사무용. 미니멀하게 모던하게".
- 관리표: 줄들을 .aptb 하나의 격자로(업체 · 줄 · 다섯 칸 = subgrid). 칸 = fit-content(예전 비율 폭, cqw) → 내용이 짧으면 좁아지고 표 폭도 줄어듦, 남는 곳은 회색 바닥. 줄 전체에 걸친 것(업체 배경 · 범례 · 펼친 판 · 항차 일정 표 · 새 줄 안내 글)은 contain:inline-size로 폭에 안 들어감. 쓰는 칸은 field-sizing:content(글 길이가 칸 폭에 들어감, 높이도 글만큼). 할 일 줄은 .lu 크기 질의를 표 안에선 끔(켜 두면 줄 글이 폭 0으로 계산됨 → 표 안 줄 꼬리 단추는 그림만). 칸 머리는 표 밖이라 apFitHead(52-sjap.js)가 표 칸 폭을 읽어 넣음(다시 그릴 때 · 창 폭 · 표 폭 바뀔 때 ResizeObserver). 좁은(1080 이하) 쌓는 배치 · 인쇄는 예전 그대로.
- 원래 앱: laneFit(41-lanes.js) = 넓은 배치(PO 정보가 옆)에서 세 칸을 max-content로 한 번 재서(.lmeas) 모든 줄 · 칸 머리에 같은 폭(--lw1~3, 예전 폭이 최대, 최소 190). 카드도 그 폭만큼(fit-content). 1536처럼 PO 정보가 위로 가는 배치는 그대로.
- 사무용: 진행 알약 → 모서리 3 네모, 🎯 뺌, 부서 딱지 회색 하나로, 시점 딱지 회색 테(늦음 · 오늘 · 언제? 만 색). --e-card .11 → .21.
- 확인 = 아래 '확인' 줄.
- 확인: test.js 122개 중 121 통과, 1개(원래 앱 긴 줄 고칠 때 칸 높이 = laneFit을 칸 높이 재기 전으로 옮기고, 재는 동안 고치는 칸도 글 길이로) 고친 뒤 그 1개 통과. checks/shift.js demo 1920 · dz.js stress 1920/3440 board · same.js demo 3440 통과. 실제 자료 + 내용 적은 업체로 3440 · 1536 · 폰 그림: 칸 머리 · 표 칸 선 맞음, 가로 넘침 없음(폰 1px은 전부터), 글 잘림 없음. 실제 폰 · 회사 PC는 못 봄.

## 수주 48 + 원래 앱 107 (12/18 밤): 모듈 틀 — 두 앱
- 사용자(수주 관리표 그림, PO 하나 "1 PO 수취 완료" + 하위 6줄): "저게 사실 하나의 모듈 · PO수취완료 시 모듈 · 세트 구성으로 저장할 곳" → "빈 공간에 탭 만들어서 모듈 작성".
- 새 파일 dev/src/54-modtpl.js · css/64-modtpl.css. 틀 = 숨은 업체 TPL_CO 'modtpl'(hid:1, companies()가 거름) 안의 PO(kind misc) + 진짜 줄. 그래서 틀 카드 = .mcard.tcard 로 간단히 보기 카드의 조작(끌기 · 방향키 · 복제 · ✕ 미리 보기 · 삭제한 것)을 그대로 씀.
- 저장 tplFromItem(줄 + 딸린 줄, 끝으로 치운 것 빼고) → tplClean(체크 · 날짜 · 급한 정도 · 결과 비움) · tplCopy(dupRemap, 안끼리 화살표만). 깔기 tplApply(SJ = sjTops 끝 + sjRenum, 빈 모듈 머리에서 고르면 그 머리 자리, 원래 앱 = 칸 맨 아래).
- 화면: ui.tplView(41-lanes boardHtml 맨 앞 tplBoardHtml), 탭 tplTabBtn(44-sjboard sjBarHtml · 원래 앱 tplTabsHtml). goCo · goCase · goMini · sjTab · railMiniItem · 뒤로 가기에서 풀림. 틀 화면 목록엔 고른 표시 없음.
- 고르기 창 #tplpk(body에 붙음, render 뒤 tpSync): 쓰는 칸(TPL_IN)에서 "/"로 열림, 창 캡처 keydown(↑↓ · Enter(한글 조합 끝 기다림) · Esc · Tab), focusout 때 '/' 지움. "모듈 틀 /" 단추 .tplb = 칸 안 오른쪽 위, 빈 칸에 올리거나 쓰는 중에만(원래 앱 칸 줄은 .qlw로 감싸 "끝난 것 n" 단추를 안 덮음 — 처음엔 덮어서 검사가 잡음).
- 함정: ACT 이름 겹침(60-dialogs에 옛 단계 틀 ACT.tplSave 등) → 새 이름은 전부 mt 접두(mtView · mtSave · mtNew · mtRename · mtPickBtn · ENT.mtNameDone). 수주 틀 카드 줄엔 빨간 "언제?" 안 붙임(apWhenHtml).
- 확인: test.js 전부 + 따로 쓴 흐름 검사(저장 · 이름 · / · 단추 · 모듈 추가 · 복제 · 삭제 · 되돌리기 · 끌기 · 방향키, 두 앱), 1536 · 1920 · 3440 · 390 그림.

## 수주 49 + 원래 앱 108 (12/19 새벽): 모듈 틀 화면 지적 — 쓰는 동안 들썩임 · 빈 틀 · 하위 칸
- 사용자(틀 화면 그림, 하위 쓰는 칸 연 채): "뭔가 이상해" · "작성하고 있는데 화면이 위아래로 왔다갔다해". 그림 속 두 번째 틀 "ㅇ 0줄" = 이름 칸에 첫 낱자만 치다 나간 것(조합 중 낱자가 이름으로 저장).
- 원인 1(두 앱 모든 줄): 줄을 눌러 고치면 lineHtml이 체크 칸 + 쓰는 칸만 그려 앞뒤 딱지(번호 · PIC · 날짜 · 시점 · 사람)가 빠짐 → 글 폭이 달라져 줄 수가 바뀜(좁은 카드 10~20px, 관리표 14px), 거기에 autoH +2px · 줄 높이 18px 고정(관리표 · 수주 카드는 16px). → 고치는 동안에도 딱지 그대로, .tedit = 줄 글과 같은 글꼴 · 자간 · 줄바꿈 · line-height inherit, 아래 여백으로 2px 상쇄(관리표 넓은 표의 field-sizing 칸은 따로 -1px). 0px 확인.
- 원인 2: 하위 쓰는 칸(.ln.subadd)이 테 + 안쪽 테 이중 상자(29px, 줄 22px). → 줄 고칠 때와 같은 한 줄. 함정: .main.sj textarea.subin(0,3,1)과 같은 무게라 뒤 파일이 이겨, 그릴 때(초점 전) 1.6 줄 높이로 재고 초점 뒤 줄어 첫 글자에 5px 튐 → 선택자에 .autoh 더해 무게 올림.
- 원인 3: 왼쪽 목록(nav.rail)에 data-sc가 없어 그릴 때마다 스크롤이 맨 위로(두 앱 어디서나). → data-sc="rail".
- 틀 화면: 카드마다 data-hh(수주는 바뀐 카드만 다시 그림, 쓰는 칸 그대로), 끝 여백 80px. 새 틀: 빨리 두 번 누르면 빈 틀 둘(focusout 타이머 · ui.newCase 경합) → 이름 안 쓴 새 틀 있으면 그 칸으로, 다시 그려진 같은 이름 칸이면 나간 걸로 안 봄, 이름이 비었거나 한글 낱자만이고 줄 0개면 버림(tplJunkName). 수주 안내 글 '예: PO 수취 완료'는 P\u004f로(묶을 때 건으로 바뀌던 것).
- 확인: /tmp 프레임 검사(한글 조합 · Shift+Enter · Enter · 하위 · 맨 아래 칸) 옛 빌드 10px/2px → 새 빌드 0px, test.js 전부.

## 수주 50 + 원래 앱 109 (12/19): P/O 머리 — 기본 · 선적 · Main Tool 세 띠 (사용자 손그림 세 장)
- 새 파일 dev/src/55-pohead.js · css/65-pohead.css. 52-sjap.js apRowHtml = pohHtml(c) + .apg 다섯 칸(+ 펼친 판). apTrkHtml(항차 일정 표) 없앰, apC1 = 칠러 채널 · 온도 스펙 + Eval · Remarks만, apC2 = 진행 알약 + 메모. 열 머리 '사양 · 평가' · '진행'.
- 새 저장 칸(더하기만): c.pjMods [{m, q, in, ch, u, x}](P/O 모델 · 수량 · 사양, 항차 없으면 c.model · c.qty와 맞춤, 스크러버 in/ch는 그 모델 항차들의 pjInlet/pjCh에 같이 씀 · 그쪽 값을 먼저 읽음), c.pjTools [{t, p, s}](c.pjTool · c.pjProc와 맞춤), c.pjCuT 'end'|'agent', c.pjEndU, c.pjFab, 항차 l.dest(도착지, 비면 P/O pjShipTo 흐리게), meta().pohLab(사양 칸 이름 바꾼 것).
- 항차 줄 늘리기 CHG.pohLotN: 새 항차는 늘 맨 뒤(order = 지금 최대 + 1), 처음 나눌 때 1차가 P/O의 날짜 · 대금 · 도착지 · 옛 값 · 확인 딱지를 가져감. 줄이기는 날짜 · 도착지 · 할 일 · 배경이 없는 뒤 항차만(trashMark, Ctrl+Z), 아니면 띠 밑 빨간 까닭.
- 요일: pohWd(t) = fmtYMD + (요일). 53-dates.js trkTxt가 정확한 날짜면 요일 붙여 보여 주고 trkLoose · trkNorm은 (요일)을 떼고 읽음. 펼친 카드 날짜 뒤 .trkwd(출하일 월 · 화 아니면 빨강).
- 키: 머리 칸 input.pgi = SJ 캡처 keydown, Enter · Tab 다음 칸(pohNavList = 줄 안 보이는 쓰는 칸 순서, 머리 → 다섯 칸), Shift 앞 칸, ↑↓ 같은 data-pgr 줄, Esc 원래 값(pohVal), F2 글 끝. 항차 칸 .trkin은 53-dates 키(data-c pohLotSet · pjSetSet도).
- 함정: 50-lines.css 전역 .pw가 있어 경고는 .pown. max-content 격자 안 .trkin은 max-width:none(안 그러면 날짜 잘림). .poln.poh0(폰 머리 줄 숨김)은 .poln보다 무겁게. 앱 문구 검사(root app.js)가 '건' 글자를 잡음 → 안내 글에 "빼는 건" 같은 말 금지.
- 검사: '수주 관리표: P/O 머리(사용자 12/19 손그림) …'(옛 '항차 일정 표' 검사 대신), '한 줄' · 'Product' · '날짜 칸 연도' 검사 새 칸으로 고침.
- 실제 자료(기밀, 저장소 밖 project-files excel9 mk-pohead-1219.js): 모델 둘 · Main Tool 둘 · End-user, 손그림 값(공정 · 현장)은 '확인' 딱지.

## 수주 51 + 원래 앱 110 (12/19): "대별로" → "개별로"
- 사용자 12/19 "대별로가 뭐야? 개별로다": P/O 머리 도착지 고르기 "같음 | 개별로", 펼친 카드 "도착지 같음 | 개별로 다름", 동일 딱지 설명도. 자료(pjSplit · pjSets)는 그대로.

## 수주 52 + 원래 앱 111 (12/19): 도착지 "동일 | 상이"
- 사용자 12/19 "아니... 도착지 동일 상이" · "이렇게 나누자" (51의 "개별로"도 아님): P/O 머리 도착지 칸 "동일 | 상이", 펼친 카드 "도착지 동일 | 도착지 상이". 자료 그대로.

## 수주 53 + 원래 앱 112 (12/19): 폰에서 PC 버전 (두 앱)
- 사용자 12/19 "모바일로 볼 때 자꾸 모바일 버전으로 나와, 맨 아래 PC 버전 누르는 거 만들어 줘, PC랑 완전히 똑같은 화면". 새 파일 dev/src/31-pcv.js: PCV(localStorage hcpcv, 'hc_' 접두어가 아니라 두 앱 같이) · pcvPhone(TOUCH + 화면 짧은 쪽 ≤ 900) · pcvMeta(meta viewport = width=1536, initial-scale = 화면 폭/1536, minimum-scale 같음) · pcvBar(판 .bend 앞, PC 버전일 땐 글 크기 × 1536/화면 폭으로 키워 누를 수 있게) · pcvMenu(더보기) · ACT.pcvSet.
- 함정: location.reload()로 바꾸면 크롬이 옛 확대 배율(1)을 되살려 PC 화면이 안 줄어듦 → 새로 고침 없이 meta만 바꾸고 다시 그림. 처음 열 때는 스크립트에서 meta를 바꿔도 initial-scale이 먹음.
- 검사: '폰에서 PC 버전(사용자 12/19) …'.

## 수주 54 + 원래 앱 113 (12/19): PC 버전 줄이 안 보이던 것
- 사용자 12/19 "이상하네, 왜 안 보이냐 PC 버튼이". 추정 원인(사용자 기기에서 직접 확인 못 함): 손가락 기기 판단을 (hover: none)만 봤는데 삼성 인터넷 · S펜 기기는 hover가 된다고 답하는 경우가 있음. → pcvTouch = TOUCH || maxTouchPoints > 0 || (any-pointer: coarse), pcvPhone = 손가락 기기 && (지금 폭 ≤ 1100 || 화면 짧은 쪽 ≤ 900). 글 13px, 색 한 단계 진하게.
- 검사: 같은 검사에 matchMedia가 hover 됨이라고 답하는 폰 흉내 추가(addInitScript).

## 수주 55 + 원래 앱 114 (12/19): 작업 뒤 3초 "뒤로 · 앞으로" (두 앱)
- 사용자 12/19 "핸드폰이든 PC든 작업하고 나면 뒤로 가기 · 앞으로 버튼이 3초간 뜨게" · "되돌리기". 새 파일 dev/src/32-undobar.js: change()(20-store.js) 끝에서 udShow() — 손으로 한 일(4초 안 pointerdown · keydown · touchstart) 뒤에만, 불러오기 · 맞추기 같은 저절로 된 변경엔 안 뜸. ACT.udUndo · udRedo = undo() · redo() + render + 3초 다시. Ctrl+Z · Y는 udSync()로 떠 있을 때 단추 상태만 맞춤(새로 안 띄움). 단추 data-keep(쓰던 칸 커서 유지), 떠 있는 창 닫는 클릭 허용 목록에 #udbar.
- 자리: udPlace = visualViewport 기준(폰에서 SJ 폰 배치가 가로로 넘쳐 레이아웃 화면이 더 길어 아래 고정이 화면 밖으로 나갔음), 글 크기 13px ÷ 확대 배율. udBusyLow = 마지막 누른 자리 · 쓰는 칸이 보이는 화면 맨 아래 84px 안이면 .up(머리 띠 .hd 밑 8px).
- 검사: '작업 뒤 3초 "뒤로 · 앞으로" …'(PC · 폰, 맨 아래 줄 손대면 위). test.js tailOn은 막대가 올릴 자리를 덮으면 사라질 때까지 기다림(udClear) — '사람 목록' 검사가 화면 맨 아래 줄에 바로 올려 막대에 걸렸음.

## 수주 56 + 원래 앱 115 (12/19): Main Tool 고르는 칸 · 칠러 채널 줄
- 사용자 12/19(음성, 코디 전달, 여러 번 고침): Process 드롭다운(CVD · Etch) → 공정도 Process별 가스 드롭다운(영문 짧은 이름, Etch 목록 늘림, 직접 입력) → 칠러 Etch 맨 위 · 스크러버 CVD 맨 위(미리 고르지 않음) → 칠러는 가스 대신 채널 수 → 채널 줄 [ ] ~ [ ] ℃(온도 구간 목록은 뺌), 가스는 스크러버만, 채널 수가 "모르겠다 수"를 대신함.
- 55-pohead.js: POH_PROC · POH_GAS · POH_CHN · pohKindOf(pohKindCur) · pohProcOrd · pohGasOpts · pohSel(select.pgi.pgsel, 비었을 땐 이름 흐리게 · 골랐으면 맨 위 "비우기", 목록 밖 값은 목록에 더해 그대로, own = "직접 입력", show = 보이는 글(1 → 1채널)). 직접 입력 = ui.pohOwn(그 칸만 글 칸, 적힌 값 골라 둠) → 저장 · Esc · 나가면 다시 고르는 칸(focusout).
- 칠러 채널: pjTools[i].ch(숫자) · .chT ['20~70', '-5~15'](펼친 카드 pjChT와 같은 꼴), 첫 장비 줄은 P/O c.pjCh · c.pjChT를 읽고(pohTools) 쓰면 같이 씀(CHG.pohToolSet ch · CHG.pohChTSet). 칸 .pochi data-fk pohc-<id>-<i>-<j>-lo|hi, 줄 .pochr data-pgr ch<i>(↑↓ = 위 · 아래 채널). 칩 .potl.poch = 높이 자동 · 위 맞춤.
- 칠러 모델 칩 사양 = 기타만(옛 u 값이 있으면 그 모델만 보임). 칠러 Main Tool에 예전 가스(s) 값이 있으면 공정 글 칸으로만 보임. 52-sjap.js apC1: P/O 칠러 스펙 상자(pjSpecBox) 뺌 = 머리로 옮김, 항차에 적어 둔 칠러 채널 글만 있을 때 '스펙' 줄.
- 칠러 연결(사용자 12/19 "그렇게 넣어줘"): 채널 2개 이상일 때만 pohSel 'cn' = 같은 챔버 / 같은 장비 다른 챔버 / 다른 장비(POH_CN, 직접 입력 없음, 비워 둬도 됨) = pjTools[i].cn. 폰처럼 좁으면 칩 안 채널 줄이 아래로 내려감(.potl.poch flex-wrap).
- 모양(사용자 12/19 "칠러 채널 · 스크러버 인렛 차이 한눈에, 글 말고 모양"): pohGlyChi(n) = 채널 수 칸 옆 작은 상자 n개 + '모듈 ×n', pohGlyScr(n) = 인렛 수 칸 옆 상자 하나 + 위로 입구 n개(svg, 8개까지 그림), 설명은 title(올렸을 때만). .pogl.
- 스크러버 인렛 수(사용자 12/19 "Process → 가스 → 인렛 수, 1~6, 처음 4"): pjTools[i].inl, POH_INL · POH_INL0 '4'. 안 적은 줄(inl 없음)은 pohTools가 4로 읽고 그 P/O Main Tool을 고칠 때 같이 저장, 비우기 = ''. 모델 칩 No. of Inlet(pjMods in ↔ 항차 pjInlet)은 따로 그대로(겹침, 사용자 확인 전).
- 키: pohNavList · pohVert가 select도, 고르는 칸 ↑↓는 끝 줄에서도 값이 몰래 안 바뀌게 막음, F2 없음.
- CSS: .pgi:hover 배경 줄이 background 줄임말이라 ⌄ 그림을 지움 → 그림은 .poh select.pgsel.pgi(더 무겁게), 잠긴 칸은 hover 없음.
- 검사: 'P/O 머리' Main Tool 부분(칠러 순서 · 채널 2 → 채널 줄 위아래 · 20~70 · -5~15 · P/O pjCh 같이 · ↑, 스크러버 순서 · 가스 · Etch로 바꿔도 TEOS 남음 · 직접 입력 Ar · Esc · ↑, 다시 칠러면 채널 그대로 · Ar 글 칸), 'Product' 검사(칠러 스펙 줄 → Main Tool 채널 수).

## 수주 57 + 원래 앱 116 (12/19): 스크러버 CVD "세정 가스(NF3) 포함"
- 사용자 12/19(코디 전달 "그러자"): 스크러버 Process가 CVD일 때만 가스 칸 옆에 체크 하나. 가스는 하나만 고름. pjTools[i].nf3 '1'(CHG.pohToolChk, 체크 칸 input.pgchk는 pohNavList에 들어가고 키는 브라우저 기본). Etch로 바꾸면 체크는 안 보이고 자료는 그대로.


## 수주 58 + 원래 앱 116 그대로(소스만) (12/19): 모델 줄 인렛 빼기 · 총 배기량 slm · 좁은 화면 줄바꿈
- 사용자 12/19(코디 전달): 기본 띠 모델 칩 사양에서 No. of Inlet 뺌(pohSpecKeys scr = ['ch','x']). 저장 값(항차 pjInlet · pjMods in)은 그대로, 펼친 항차 카드 사양 트리도 그대로. 인렛 수는 Main Tool(pjTools[i].inl)에만. 인렛 배치(2×2) 칸은 넣지 않음.
- 스크러버 Main Tool 인렛 수 바로 뒤 "총 배기량 [ ] slm" = pjTools[i].slm(숫자 · 쉼표 · 점만, 'slm' 꼬리 지움, 비워 둬도 됨, 빈 값은 저장 안 함). .poslm / .potslm.
- .potl = flex-wrap + max-width:100%(폰처럼 좁으면 칩 안 칸이 다음 줄로, 잘림 없음).
- 검사: 'P/O 머리' 사양 부분(스크러버 = No. of Channel · 기타, 모델 줄 인렛 칸 0개, 저장된 pjInlet 그대로) · 스크러버 순서 t p s inl slm · slm '1,500 slm' → '1,500', 'abc' → 비움.

## 수주 59 + 원래 앱 117 (12/19): Main Tool = 장비마다 작은 카드
- 사용자 12/19(음성, 코디 전달): "한 줄로 쭉 늘어놓으면 한눈에 안 들어와 · 위아래로 섞어서 · 열 땐 열고 접을 땐 접게, 늘 접혀 있는 건 싫어 · 화면 끝까지 길게 X · 디자이너처럼". 레퍼런스: Radix Data List(이름표 | 값 두 열), Linear 속성 한 줄 요약.
- pohToolsHtml: .potools(flex-wrap) 안에 카드 .potl(폭 = 내용, 최소 190) = 머리 .potch[data-mr](접기 단추 .potfo › · 장비명 · Process · 접으면 요약 .potsum · ✕) + 몸 .potcb(grid 이름표 .potk | 값 .potv[data-mr]). 스크러버 = 가스(+ CVD면 NF3 체크) · 인렛(+ 모양) · 총 배기량 slm, 칠러 = 채널(+ 모듈 모양) · 연결(2개 이상) · 온도(채널 줄 .pochr[data-mr] 위아래) · (예전 공정 값만) 공정, 그 밖 = 공정. + 단추 · 확인 딱지는 카드 줄 끝.
- 접기: 기본 펼침, 접은 카드만 ui.sjf.mtf['P/O id:줄'] = 1(sj_sjui에 저장, 이 기기). 요약 누르거나 › 누르면 펼침. 카드 빼면 뒤 카드 기억 당김(pohFoldShift), 새 카드는 펼침. pohToolSum = 스크러버 "TEOS · NF3 세정 · 4인렛 · 1500 slm", 칠러 "2채널 · 같은 챔버 · 20~70 / 40~90℃".
- 키: pohVert가 카드 안이면 [data-mr] 줄 위 · 아래(같은 칸 있으면 그 칸, 없으면 그 줄 첫 칸), 끝 줄이면 그대로(고르는 칸 값 안 바뀜). Enter · Tab은 그대로 DOM 순서(접힌 카드 몸은 없음).
- 검사: 'P/O 머리' 카드 이름표 · ↑↓ 카드 안 · 접기(요약 'Ar · 4인렛', 접어도 장비명 고침, sj_sjui.mtf, 요약 누르면 펼침). 전후 그림(기밀) /mnt/project-files/new-orders/pdfmain/mt59/.


## 수주 60 + 원래 앱 118 (12/19 저녁, 사용자 지적 연달아 · 코디 전달)
- 52-sjap: 맨 아래 새 P/O 줄(apNewRow)과 "아직 P/O가 없어" 줄 안 그림(함수는 남김). apOpen(c) = ui.only === c.id(펼치기 단추 · ui.sjf.apOpen · apAll 안 씀, 툴바 "깊은 내용" 단추 뺌), ACT.apOpen = goCase. apSave(el) = data-c 저장 함수(Enter · Tab이 사이트 등 다른 저장도 타게). AP_FL pjPlant 더함.
- 62-sjap: 넓은 관리표(1081+) = .apcog 격자 repeat(auto-fill, minmax(min(100%,1150px),1fr)), 펼친 줄 · 띠는 전체 폭, 칸 머리 .colh 숨김. P/O 상자(.apr 테 · 둥근 5px · 왼쪽 업체 색 막대), 업체 띠도 상자.
- 55-pohead: 기본 띠 줄 셋(.pobr) = [이름 · PO No. · PO Date · 제품 · PO 종류] / [모델 표] / [고객사 · 담당 · 사이트 팹명 · 공장명 · 도시명 (+ Agent면 End-user 맨 끝)]. 모델 표 = .pomh 머리 줄 + .pomc 줄(subgrid, --pomn 칸 수 같게, 빈 칸 .posp.none) + .pomft [+] · 총 수량. pjMods[].mt = 물리는 Main Tool(pohSel, 직접 입력 = ui.pohOwn 'pohm-…-mt'), 항차 줄 .pomtt · 카드 .potln. 이름표 pohModLab(kind). 예시 글 POH_EX · POH_DEX · POH_SITE · POH_DEST. 사이트 = pjFab · pjPlant(새) · pjPlace, 항차 도착지 = destFab(새) · dest(공장명) · destCity(새), 비면 P/O 사이트 물려받아 진한 회색 자리 글. 소요일 pohDays(도착 예정 → 없으면 희망일). 제품 칩 파츠여도 .pjk2w.off(visibility) 자리 유지, ACT.pohCuT 초점 안 옮김. Main Tool 접기 없음(pohFoldOn = false). 엑셀 칸: pohEd(고치기 칸) · .pnav(고르기) · window keydown 캡처 pohGeo(화면 자리 기준, 모델 줄 · 카드는 pohVert 먼저).
- 스태시였던 것 포함: 선적 줄 · #k 줄 우클릭 삭제하기(pohLotPop · ACT.pohLotDel), 항차 수 줄이면 뒤에서 trashMark, 경고 = 줄 끝 짧게(pohWarnCell, 좁으면 @container apb ≤1300 줄 밑).
- 65-pohead 맨 끝 블록 '12/19 저녁 사용자: 구분이 확실하게'가 위 옛 모양을 덮음(띠 색 --bc/--bf/--bl/--bb, 칸 테 #a9adb9, 글 14px).
- 함정: 고른 칩이 굵어지면 폭이 늘어 옆 칸이 다음 줄로 넘어감 → .on 굵기 그대로. 날짜 칸(trkCell) 자리 글은 '미확인' → 예시로 replace. .pomh가 .pomc 클래스를 같이 쓰면 검사 '.pomc' 첫째가 머리 줄이 됨 → 따로 둠.
- 실제 자료(기밀, /mnt/project-files/new-orders/excel9/): mk-site-1219.js(사이트 3칸), mk-mt-1219.js(물리는 Main Tool), 백업 before-60.
- 출하일 색(pohShipTone → 줄 sh-g · sh-y · sh-r · sh-p): 90~60 초록 · 60~30 노랑 · 30 미만 빨강 · 지남 회색, 줄 옅은 바탕 + 왼쪽 막대 + 출하일 칸 진하게. 모델명 불일치 경고 pohWarnHtml(짝 없는 항차 모델 ↔ 항차 없는 P/O 모델). 사양 x(기타 → 특이사양)는 12/19 밤 "일단 빼" → pohSpecKeys에서 뺌(scr = ch, chi = u 적힌 것 있을 때만), 자료 그대로.
- 12/19 밤 (같은 배포): 판 위 단추 줄 지움 = 49-sjreport.js · 50-sjflow.js 파일째 삭제, sjBarHtml · sjTabNow · ui.sjf.tab · apPrint · sjBgAll · sjIfAll · 보고에 우클릭(sjRep · sjBgRep · SJ_REP) 지움, 60-suju.css 보고 · 구상 · .sjtg · .sjrpm 지움(ui.sjf.bgAll · ifHide는 저장값 그대로 씀, 단추만 없음). 판 | 모듈 틀 = sjTabStrip(54-modtpl, .ctabs .ctab, 64-modtpl.css 끝, .bpane 세로 flex). 원래 앱은 tplTabsHtml 그대로.
- 가운데: 64-modtpl.css 끝 `.main.sj.ap:not(.tplv):not(:has(.apcog>.apr~.apr)) .bscroll.bd{--board-max:1640px}` (업체마다 P/O 상자 하나뿐이면 판 폭 = 상자 하나, 가운데).
- 이름: sjNameFix(10-model normDoc, SJ만) = 'PO 번호 · 날짜'(번호 = pjPo일 때) → 'PO 번호', 'n차 모델 n대'(n = qty) → 'n차 모델'. pohLotAuto에서 대수 뺌(pohLotWasAuto가 옛 모양도 자동으로 봄), P/O 번호 적으면 이름 = 'PO 번호'(41-lanes · 52-sjap), PO Date 바꿔도 이름 안 바뀜.
- 12/19 밤 2: 옛 판 없앰 = apOpen() 늘 false, apDetHtml · apMirror · ACT.apGo · ACT.apPrint · apLotNow(항차별 지금) 지움(62-sjap.css 그 꾸밈도). 항차에만 있는 할 일 = apC4 .aplot(apList(l, apUnits(l), live, noQ)), 경과 = apC3 .aplbg(sjBgHtml(l, …, full)). 끌기 apend = 그 .apl[data-case](47-sjdrag). 항차 고르기 = 선적 띠 .trkr.cur + goCase가 그 줄로 스크롤(40-board).
- 이름표: pohLotLab(l,i) = 'n항차'(55-pohead), 선적 띠 이름 단추 .trkn = goCase(그 항차), 왼쪽 목록 sjRailName(c)(41-lanes rail에서만).
- 칠러 제어 A안: pohChSel(55-pohead) = 채널마다 chL(위치 POH_CHL) · chM(제어 POH_CHM) · chW(Switching POH_CHW) 배열 + chQ 메모(pjTools[]에 더함). 비면 .need 노랑 "확인 필요". 표 .pochs 격자 5칸(폰 apb ≤600 = 3칸). 실제 자료 mk-chictl-1219.js(excel9, 백업 before-60b).

## 수주 61 + 원래 앱 119 (12/19 밤): 왼쪽 목록 원래 앱 모양
- 41-lanes railHtml: SJ도 이름 · radd · .n(원래 앱 순서 · CSS 그대로). 항차 줄 = 빈 점 없이 .rlotn(작은 회색 sjRailLot) · pjKindTag · 모델(sjRailName = 이름 앞 n차 뺀 것), pjPoKindTag(c, true) = 고른 종류만(이름 바로 뒤), pjRailQty = 'n대'('총' 뺌). 61-sjproj.css 옛 '총 n대 · 종류' 자리 바꾸기 규칙(.radd order 9 등) · .rkd.none 지움.
- pohLotLab(l, i) = 순서 번호(i + 1)항차(이름 숫자 안 봄).
- 항차 줄 사용자 그림대로: 41-lanes = SJ k2면 빈 점 대신 .rlotn(sjRailLot) · pjKindTag · .tx = sjRailName(모델(대수), 55-pohead), 오른쪽 숫자 없음(pjRailQty 지움). 61-sjproj.css: k2 gap 4 · 급한 점 absolute(가지 선 끝) · u-0은 hover만, --rail-w 256.
- 드롭다운: 55-pohead pohPick(o, f, v, opts, lab, live, noEmpty) + CHG.pohPick(k1 · k2 = 제품, pjCuT, pjSplit, pjPoKind). pohSel 빈 값 = `<option hidden selected>확인 필요` + .need(주황, 65-pohead .poh select.pgsel.need), 값 있으면 첫 줄 '비우기'. pohChSel은 '확인 필요'가 목록에도 보임(되돌리기). 옛 판(apOff) 칩은 그대로(화면에 안 나옴).
- Agent: c.pjAgent(새, AP_FL), Agent 고를 때 pjEndU 비면 업체 이름. 물리는 Main Tool: CHG.pohModSet mt 새 이름 → pjTools에 카드(빈 이름 카드 먼저), CHG.pohToolSet t 바꾸면 pjMods[].mt 같이.

- 12/19 밤 추가(같은 61): 빈 도착지 칸 = 예시만(사이트 물려 보기 .inh 지움) · 고친 흔적 안 보임(53-dates trkOldHtml = '', pjDh 기록만) · 목록 P/O 줄 = .rlotn "PO No." + sjPoNum(적은 번호, 앞 PO 글 뺌) / 비면 .tx.need "확인 필요", 두 번 누르면 rinHtml('po') → sjPoRailSet(머리 apSet과 같은 규칙, 이름도 'PO 번호'), 항차 줄은 이름 고치기 없음 · 항차 하나면 "단일"(pohLotLab, .one 테) · P/O 상자 한 행에 하나(62-sjap .apcog 1열, 64-modtpl --board-max 1640 늘) · 공정 드롭다운(POH_PRC, pohPrcCell, 칠러 · 그 밖) · 모델 줄 사양 = 칠러 채널 수(ch) · 스크러버 인렛 수(in) 드롭다운(pohModSpecV: 모델 → 물린 카드 옛 값 → 스크러버 4), 카드 채널 · 인렛 = 읽기만(pohToolSpecN), 모델 사양 바꾸면 물린 카드 ch · inl도 같이 · 선적 줄 = 운송(c.mode 해운 | 항공, pohPick 'mode') · D-n(pohShipLeft) 출하일 ─ +n일 → 도착 희망일(pohDaysCell 화살표) · 도착 예정 칸 · 왼쪽 색 막대 · 동일/상이 고르기 뺌 → 도착지 칸 오른쪽 "도착지가 두 곳 이상이신가요?" / "한 곳으로 합치기"(ACT.pohSplitTog) · 아래 줄 = Task 칸 하나(apRowHtml = .aptl + apC4, 사양 · 진행 · 배경 · 경과 · 목표 안 그림) · 엑셀 "고른 상태"(.pnav) 칸에선 Ctrl+Z = 앱 되돌리기(30-core).
- 남은 것(62): Task 1~4 네 칸(아래 인수인계 suju61-handover.md).
- 12/19 밤 막판(같은 61): 업체 배경 이름표 → "목표"(52-sjap apCoBg · 44-sjboard bgLab, 저장 칸 co.bgl 그대로). 새 줄 쓰는 칸 글 = 두 앱 모두 "여기에 입력하세요"(qline · sjq · sjnew 등, 예시 · "쓰고 Enter" 문구 뺌) + 96-qline.css = 안 누른 칸은 흐린 글 늘 보임 + 칸 폭 끝까지 가는 밑줄(inset box-shadow, 좁은 화면 + 아이콘 대신). 수주 왼쪽 목록: 업체 이름 앞 .rcon 번호 "1." "2."(목록 순서), "본 버전 목록" 머리 글 옆 .rcoadd "+ 업체 추가하기"(ACT.coAddOpen, 접혀 있으면 폄), 넓은 화면은 맨 아래 .coplus 숨김(CSS :has), 좁은 화면(머리 없음)은 맨 아래 그대로. test.js 이름 거르기 "가||나" 여러 개 됨.

## 수주 62 + 원래 앱 120 (12/19 밤): Task 칸 넷 · 목록 P/O 줄 + 없앰
- 사용자 "그 열을 한 네 개 만들자, 1행 4열, 헤딩은 Task1~Task4" · "당면한 거 색칠 색깔 다르게, 동시에 task 4열 다 써도 알아보게".
- 관리표 P/O 아래 = Task1~4 칸(apTk4). 맨 윗줄 it.tk('' = Task1 · '2' · '3' · '4'), 하위 · 모듈 층은 맨 윗줄 따라감(tkOf). 해결할 문제 = pjProb · pjProb2~4.
- 지금 할 일 = 칸마다 하나(nowLineId(cid, tk)), 직접 지정 Task1 = c.nowIt, 2~4 = c.nowItTk[tk]. 색 Task1 주황 · 2 파랑 · 3 초록 · 4 보라(번호 · 하위 동그라미 · 머리 · 해결할 문제 바닥).
- 쓰는 줄 · 위/아래 행 추가 · 끌어 놓기 · 모듈 틀 넣기 = 그 칸으로. 항차 할 일 묶음은 Task1. 넓으면 4열 · ≤1100 2열 · ≤600 1열.
- 목록 P/O 줄 오른쪽 + 없앰(수주만) → 우클릭 메뉴 첫 줄 "+ 항차 추가하기"(사용자 "+ 없애자 · 우클릭하면 첫 번째를 + 항차 추가하기").

## 수주 63 + 원래 앱 121 (12/19 밤): 칠러 채널 사양 = 칠러 모델 줄 밑 · 번호 속 빈 동그라미 · /mod
- 사용자 "엄밀히 따지면 온도 제어하는 건 메인툴이 아니라 칠러 아님?" → 연결 · 채널별 위치 · 온도 · 제어 · Switching · 확인 필요 = 기본 띠 칠러 모델 줄 바로 밑(pjMods[i].cn · chT · chL · chM · chW · chQ, chs '1'). 옛 값(pjTools[k])은 물린 카드에서 읽음(지우지 않음). Main Tool 칠러 카드 = 장비명 · Process · 공정만.
- 사용자 "아직 아닌 것들은 연하게 색 빈 걸로" → 번호: 지금 할 일만 꽉 찬 칸 색, 아직 = 칸 색 연한 테 속 빈 동그라미.
- 사용자 "/PO가 아니라 /MOD 이렇게 해서 모듈들 드롭다운으로" · "한글은 에바고 대소문자만" → 모듈 틀 목록 = "/mod"(대소문자 상관없음). "/" 하나 · 날짜로는 안 열림.
- 폰(≤600): 모델 줄 채널 수 · 인렛 수 칸이 화면 밖으로 넘치던 것 → 판매 수량 밑 줄로.

## 수주 64 + 원래 앱 122 (12/20 0시): 칠러 채널 사양 = 모델 줄 오른쪽 가지
- 사용자 "우측에 공간 많잖아. branch로 우측으로 빼서 하자" → 넓으면(P/O 상자 >1100) 채널 사양 묶음을 그 모델 줄 오른쪽에(가는 가로선 + 세로선). 좁으면 예전처럼 모델 줄 밑.

## 수주 65 + 원래 앱 123 (12/20 0시대): 사용자 막판 요구 묶음
- 55-pohead: 인코텀즈(pohIncoOf, l.pjInco), 단가 pjMods[i].up · pohSub · pohAmtHtml. 모델 줄 두 묶음(g1 · g2 칸마다 위아래 테 + 처음/끝 옆 테, subgrid 그대로, .poar 화살표). 스크러버 사양 pohMScHtml(pjMods[i].gs · nf · slm, scs='1', 옛 값은 물린 카드 s · nf3 · slm에서 읽음). Main Tool 카드 이름 = 글자(.pott.pottro), 스크러버 카드 공정 = 새 칸 sp. 기본 띠에서 이름 고치면(직접 입력) 그 카드 이름도. 직접 입력 기억 meta().own[종류] (pohOwnRec · pohOwnOpts · 우클릭 pop type 'own'). 그림 함수 pohGly* 지움. field-sizing 없는 브라우저는 input 때 size 늘림.
- 53-dates: dateOk · dateBad · dateClear · dateWarnHtml(.dwarn). 쓰는 곳 = P/O Date(pohPoD) · 선적 날짜(trkSet) · 원래 판 카드 날짜(cinfoSet) · apSet · 줄 날짜 · 일어난 날.
- 56-duty.js + css/66-duty.css: 업무 분장(ui.tplView 2, meta().duty). 함정: 칸을 떠난 늦은 저장(commitPending)이 줄을 지운 뒤 다른 줄에 쓰던 것 → defaultValue로 자리 확인.
- 51-sjproj: pjWatch · 상황 합계 · hc_pjui 지움, 52-sjap 범례 지움. 41-lanes/46-mini: 수주 목록 + 없음, 40-board blkPopHtml 업체 우클릭 첫 줄. build.js: PO→건 · 항차→장비 바꿈 뺌.
- 검사: test.js '12/19 밤 사용자 — 업무 분장 …', '12/20 사용자 — 인코텀즈 …', PO 머리 검사 스크러버 부분 새로.

## 수주 65 덧붙임 (12/19 밤 막판)
- 제품 라벨 Equip. / Parts · 모델 줄 비고(pjMods[i].x) · 표기 규칙(meta().spell, 57-spell.js) · 기본 띠 담당 칸 뺌 · 고객사 옆 업체 이름 자동 글 뺌.
- End-user 자동 값 없앰: Agent 고를 때 업체 이름을 End-user에 넣던 코드 지움. 읽을 때(normDoc) End-user = 업체 이름이고 직접 적은 표시(pjEndUMe) 없으면 비움.
- 고객사 테두리 = 수요처(pjAgent) · End-user(pjEndU), 둘 다 있으면 "= 일치" / "≠ 3자 무역". [End-user | Agent] 드롭다운(pjCuT)은 화면에서 뺌(값 보관).
- Deliver to 테두리 = 도시명 → 공장명 → 팹명(항차 도착지도 같은 순서).
- 58-remember.js: 이름 칸(수요처 · End-user · 도시/공장/팹 · 모델명 · 비고)에 사용자가 적은 값 기억(meta().own[cust|city|plant|fab|model|note]) → 칸 누르면 목록, 글로 걸러짐, ↓ Enter · 클릭으로 고름, 자동으로 안 채움.

## 수주 66 · 원래 앱 124 (12/20 0시 KST)
- 출하일 경고(요일 · 희망일 뒤 · 앞 항차보다 빠름) = 출하일 칸 바로 밑 글(.powu), 줄 끝 칸(.powc)은 빈 자리만. 표기 규칙 빨간 칸도 이유 글 늘 보임(spellWarnFor). 날짜 경고 = 그 칸 밑 글 흐름 안(.dcol · .trkc>.dwarn static).
- 단가 (USD) · 금액 = GST 테두리 안 판매 수량 뒤(g1 3 · 4).
- 고객사: 같으면 "=" 위 "수요처 직접 구매", 다르면 → 위 "3자 무역"(.pocar).
- 항차 도착지 = Deliver to 값 읽기 전용(비면 "확인 필요"). l.dest 등 · 대별 도착지 pjSplit/pjSets는 저장만, 화면 · "두 곳 이상" 링크 뺌. 팹명 비어도 경고 없음.
- 수주 67 · 원래 앱 125: 모델 줄 '금액' → '총액'(사용자), 아래 P/O 전체 = 'PO 합계'.
- 수주 68 · 원래 앱 126: 아래 Main Tool 띠(pohToolsHtml) 화면에서 뺌 → Process · 공정은 기본 띠 [물리는 Main Tool] 테두리 안(pohMtPrc, 같은 pjTools[k] 자료, 카드 자료 없으면 data-mt로 그 이름 카드 만듦). 왼쪽 목록 P/O 줄 3자 무역이면 "→ End-user"(sjRailPo .rlteu). 업데이트 창 바뀐 내역(changes.json → version.json notes → verNotes).

## 수주 69 · 원래 앱 127 (12/19 밤)
- 제품 스펙 탭(59-spec.js, meta().spec [{k,m,w,n,cap,x}], tplView 3): 엑셀식 칸, 첫 열 칠러 | 스크러버, 처음엔 빈 줄. 메인 모델명이 스펙에 있으면 빈 칸(방식 · 인렛/채널 · 최대 처리 용량 · 비고)이 스펙 값을 따라감(specVal), P\u004f에서 고치면 파란 점(specDot), 없는 모델 = "스펙 탭에 추가".
- 스크러버 모델명 옆 작은 "(방식 ▾)" = pjMods[i].w. Esc는 보이던 값(스펙 따라온 값 포함, pohVal)으로.
- Deliver to = 국가명(pjCountry) · 도시명 · 공장명 · 팹명, 선적 줄 도착지도 같은 순서. 옛 값 쪼개지 않음.
- 왼쪽 목록 P\u004f 줄: 맨 앞 CHI/SCR(sjRailKinds, \ud56d\ucc28 줄 딱지는 뺌) · 끝에 End-user(도시명), 3자 무역이면 →.
- Process(CVD | Etch)는 [물리는 Main Tool] 테두리 한 곳에서만. 공정 · 처리 가스는 그 값의 목록만(섞인 optgroup 없앰), 안 골랐고 값도 없으면 흐린 "Process 먼저"(.powaitp).
- 글 칸 size = 한글 두 칸으로 계산 + 쓰는 동안 늘림(field-sizing 못 쓰는 브라우저에서 앞 글 잘리던 것).
- 30-core render 끝: [selected] 붙은 option이 안 골라져 있으면 골라 줌.

## 수주 70 · 원래 앱 128 (12/19 밤)
- 목록 오른쪽 경계(.rsz) 누르기(끌지 않음) · 두 번 누르기 = railFitW(41-lanes.js): .rail.rmeas로 줄 안 칸 안 줄이고 margin auto 풀어 가장 긴 줄 폭을 잼 → --rail-w(160~480), 이 기기에 기억. 예전 "두 번 누르면 원래대로"는 없앰.
- 단가 밑 "= $총액" 수량 1이어도 늘. "스펙 탭에 추가" 단추 없앰(ACT.specAddFrom은 남음).
- 업체 목표 = sjBgHtml(..., one): 적힌 줄 있으면 새 줄 칸 없음, Enter = 저장만(data-one).
- 안 잘리게(pohBrFit, apFitHead에서 · 크기 바뀔 때): [물리는 Main Tool] 테두리가 상자 밖이면 남은 폭으로 줄이고 안에서 줄바꿈(.pomt.wrap), 오른쪽 가지(처리 가스 · 채널)가 밖이면 모델 줄 밑으로(br 뺌). 선적 줄: 모델 칸 · 도착지 · 경고 칸 minmax, 출하일 밑 경고는 contain:inline-size로 칸 폭 안 줄바꿈.
- 확인 = 1280 · 1536 · 1920 · 2560 · 3440 폭에서 .poh .pob 밖으로 나간 칸 0.
- 70 추가: SJ 우클릭 메뉴(.ipop · .blkpop · .sjpop) 머리글 .ph 숨김(CSS). 기본 띠 고객사 이름표 뺌. "직접 입력" 있는 고르는 칸에서 글자 = 그 글자부터 글 칸(첫 글자 안 사라짐).

## 수주 71 · 원래 앱 129 (12/19 밤)
- 도착 희망일 칸 밑(pohDateNote): 지난 날 = 빨간 "지난 날짜 D+n"(옛 "지남" 딱지 대신), 연도 없이 적어 올해 아닌 해로 읽으면 노란 "연도 확인: YYYY로 읽음"(c.pjDy[f] = 해, CHG.trkSet에서 적을 때만). 이미 저장된 옛 값엔 표시 없음(언제 어떻게 적었는지 모름).

## 수주 72 · 원래 앱 130 (12/20 새벽) — 디자인 전면 다시
- 왜: 사용자 "다 붙어 있고 더럽고 유치해 · 한눈에" + "테두리 묶음보다 좋은 방법이 있으면 네 방식 우선". 규칙 = notes/user-rules.md 맨 끝 절.
- 어디: html.sj(10-model.js가 수주 앱에서만 붙임) 아래 토큰 00-tokens.css `--sj-*` / P/O 카드 65-pohead.css **통째로 다시 씀** / 업체 머리 · P/O 묶음 · Task 카드 = 62-sjap.css 맨 끝 "12/20" 블록(그 위 옛 다섯 칸 표 규칙은 대부분 안 쓰는 화면용) / 머리줄 · 목록 · 탭 · 줄 딱지 · 다른 탭 = 67-sjskin.css(전부 html.sj로 시작 → 원래 앱에 안 걸림).
- DOM 바뀐 것: pohTop 첫 줄이 `.pohd`(카드 머리)로 나감 → P/O No. · P/O Date · 제품 · PO 종류는 `.pohd` 안, `.pob1`("기본")은 모델 표 · 수요처 · Deliver to만. `.pobr` 줄바꿈 span 없앰. 업체 화면은 `.apcog.full`(띠 숨김).
- Task 네 칸 = flex(적힌 칸 .tkf flex-grow 2, 판 폭 1300 밑 3). 52-sjap.js apTk4가 .tkf(할 일 있는 칸) · apRowHtml이 .tkm(그런 칸 둘 이상)을 붙임 → 1100 밑 .tkm만 2열, 960 밑 늘 2열, 600 밑 1열(@container apb).
- 독립 검수 2회(그림만 보는 다른 Claude) 지적 반영: 번호 · 딱지 · 열 맞춤 · 오류 모양 · 구역 기둥 · Main Tool 쌍(.pomtq, 55-pohead.js) · 메뉴 최대 높이(30-core.js applyZoom이 --zm을 html에 적음) · 탭 줄 가운데 맞춤. 규칙은 user-rules.md 맨 끝 절.
- 안 한 것(다음에): 긴 Task 카드를 굴릴 때 어느 PO인지 안 보임(P/O 이름을 붙박이로 띄우는 것) · 단일 항차 줄의 모델 × 수량이 글(다른 카드는 칸) · 뜨는 창 안 칸은 흰 칸 + 테 그대로.
- 폰: 31-pcv.js PCV = SJ면 폰일 때 늘 true(hcpcv '0'은 검사용), pcvBar · pcvMenu는 SJ에서 빈 글. harness: suju + touch 검사는 hcpcv '0'(옛 폰 배치), `pcv: true`면 실제처럼.
- 65-pohead.css에서 뺀 죽은 규칙: Main Tool 카드(.potl*), 머리 칩(.pjsb · .pjseg), #k 도착지 줄(.posc · .posn), .pohlab, .pohsp, .pocm, 폰 전용 줄. JS 쪽 pohToolsHtml · pohSplitRows 몸통은 그대로 남음(안 불림).
- 확인: node test.js 128개 모두 통과(12/20 새벽, 마지막 묶음 기준) · 실제 자료 화면을 1280 · 1536 · 1920 · 3440 폭 그림으로 확인 · 그림만 보는 독립 검수 2회(1차 15개 중 13개, 2차 12개 중 10개 반영) · 폰은 흉내(390 × 844 터치)로 PC 화면이 뜨는 것만 확인. 못 한 것: 실제 폰 · 회사 PC에서 직접 보기.

## 수주 73 · 원래 앱 131 (12/20 아침) — 기본 칸: [우리 장비] ─연결→ [물리는 Main Tool] 두 상자
- 사용자 지적(72 평가): 기본 칸이 다 일렬 · 가격이 중간에 낌 · 우리 장비와 Main Tool 경계가 안 보임 · 처음 보는 사람도 알게. 규칙 = user-rules.md 맨 끝 절.
- 55-pohead.js pohModsHtml 다시 씀: `.pomc`(모델 한 줄) = `.pomg`(우리 장비 상자) + `.poar`(연결 화살표) + `.pomt`(물리는 Main Tool 상자) + `.pohx`. 상자 = `.pomgt`(제목 띠: b + small 풀이) + `.pomhl`(첫 줄, 칸 = pohCell → `.poc` 이름표 위 · 값 아래) + `.pomdt`(아래 줄, `.pomck` 이름표 | `.pomcv` 값 두 열 grid). 칠러 채널 · 스크러버 가스 묶음(`.pomch`)은 display:contents로 같은 두 열에 들어감. 단가 줄 앞 `.pomsep`. 옛 표 머리 `.pomh` · 칸 묶음 `.g1 .g2` · 가지 `.br` 없앰.
- pohMtPrc = 첫 줄 칸 둘(Process · 공정), 같은 Main Tool이 윗줄에 있으면 읽기만 "Process · 공정" 한 칸. pohCapCell · pohMSlm = 아래 줄 한 줄. pohWSel = 괄호 없음 + 안 골랐으면 .need "확인 필요".
- 52-sjap.js pohBrFit: 두 상자가 `.pobc` 오른쪽 밖으로 나가면 `.pomods.st`(위아래). 65-pohead.css 4절 다시 씀, 66-duty.css 옛 `.pomw` 작은 글 규칙 뺌.
- 저장 칸 그대로(pjMods · pjTools 손 안 댐). 검사: 새 검사 '기본 칸 = 모델마다 상자 둘' + 키 순서 · 자리 검사 고침.

## 수주 76 · 원래 앱 134 (12/20 아침) — 모델 표 하나 + 번호 · 안 적은 칸 빨간 느낌표
사용자 말 = notes/user-rules.md 맨 끝 절. (수주 74 · 원래 앱 132는 다른 스레드의 목록 PO 번호 고침)
- 모델 표(55-pohead.js pohModsHtml): `.pomods > .pombx`(grid: auto 78px auto 24px) > `.pomhd`(머리 띠 둘 `.pomgt.g` · `.pomgt.t`) + 모델마다 `.pomc`(subgrid, 줄 사이 가는 선) = `.pomg`(번호 `.pomno` + `.pombd`: 첫 줄 `.pomhl` · 사양 `.pomdt` · 단가 `.pomdt.pomprw`) · `.poar`(연결 화살표) · `.pomt`(Main Tool) · `.pohx`. 안쪽 상자 테 없음, 두 쪽은 같은 줄이라 높이 같음.
- 아래 줄 짝 = `pohPair(cls, 이름표, 풀이, 값 class, 값 속성, 내용)` → `.pomdp`(이름표 `.pomck` + 값 `.pomcv`), 옆으로 흐름. 칠러 `.pomch` = 두 줄(`.pomdl`: 연결 · 확인 필요 메모 / 채널별 표), 스크러버 `.pomch.pomsc` = display:contents(최대 처리 용량과 같은 흐름).
- 폭: 두 쪽 열이 auto라 모자라면 칸이 쪽 안에서 줄바꿈(1280에서 스크러버 비고가 다음 줄). 그래도 넘치면 `.st`(pohBrFit) = 위아래.
- 빈 칸 느낌표(새 파일 50-bang.js): 그린 뒤 `bangScan`(30-core.js render 끝) → 빈 칸에 `.bang`, 없앤 칸에 `.nb`. 열쇠 = data-fk에서 id를 뺀 것, 저장 = 그 PO/항차 `pjOk {열쇠:1}`(새 칸). 온도 lo · hi는 한 짝(`…-chT`). 모델 빼기 = `bangShift`로 뒤 모델 열쇠 당김. 우클릭 = capture 리스너가 그 자리 원래 메뉴(pohlot · own · blk)를 고르고 `ui.pop.bang`을 얹음 → `popHtml`이 `bangInject`로 맨 위에 단추 한 줄(`ACT.bangTog`). 그림 = 토큰 `--sj-bang`(SVG).
- 줄 번호: 제품 스펙 `.specc.specno`(grid 맨 앞 44px 열) · 업무 분장 `.dutyc.n`(38px 열) · 표기 규칙 `.spno`.
- 선적 표: 판 폭 1300 밑에서 column-gap 8(느낌표만큼 칸이 넓어져서).
- 검사: "사용자 상시 규칙 지킴이"(test.js) = 화면에서 잴 수 있는 옛 규칙 묶음(금지 글 · 메뉴 머리글 · 삭제하기 · 굵기 · 폭). 느낌표 검사는 목록 PO 줄까지(업체를 먼저 펴야 줄이 보임: `.rail [data-a="goCo"]`).
- 잔손질: 첫 줄 "Process 먼저" 칸 높이 30(옆 고르는 칸과 같게, 이름표 2px 어긋남 고침).


- 77: 빈 칸 우클릭 = 메뉴만. 예전에 적은 값 목록(58-remember.js)은 우클릭 때 닫히고, 메뉴(ui.pop)가 떠 있는 동안 안 뜸(사용자 그림: 두 창 겹침).

## 수주 79 · 원래 앱 137 (12/20) — 프레젠테이션(61-pres.js · css/69-pres.css)
- 탭 줄 맨 오른쪽 .ctpres(data-tab 없음 = 끌기 대상 아님) → ui.pres = 1. 켜지면 sjTabStrip이 탭 대신 presBar(제목 · 읽기 전용 · 닫기 Esc), html.pres = .bpane 화면 전체 고정 + 어두운 덮개, .bscroll = 그 안 한 장.
- 막기 = capture 리스너(누르기 · 우클릭 · 끌기 · 붙여 넣기 · 입력 · 키), 굴리기만. 칸 readOnly · placeholder "—"(data-ph0에 원래 값), 닫으면 bangScan 앞에서 되돌림(30-core).
- presTrim: 빈 칸 = 이름표까지 .presh, 선적 줄 빈 칸 = .presv(열 자리), 빈 묶음 · 글 없는 줄 · 할 일 없는 Task 칸 · 빈 Task 카드 숨김. Task 카드 안은 줄 단위만(새 줄 칸 하나 때문에 목록째 숨던 것 막음).
- 81: 프레젠테이션 = .main 전체 고정 덮개(목록 + 판 두 장), 목록은 click만 통과(mousedown 막아 끌기 · 이름 고치기 X). 빈 해결할 문제 · 빈 Main Tool 쪽(화살표 · 머리 띠) 숨김.
- 83: 프레젠테이션 touchstart 막기 뺌(두 손가락 확대), touch-action manipulation, Ctrl +/- 통과.
- 84: 슬라이드 노트 = presNoteHtml(presBar 뒤, order 2), meta().presNote[all | co:id | po:id], 쓰는 대로 touch + persist(다시 그리기 X). 막기 리스너는 .presnote 통과.

## 수주 85 · 원래 앱 143
- 61-pres.js: presNoteH()/presDrag(.presng 손잡이, pointer 이벤트, hc_presnh), presRailBtn() + ACT.presRail(=railTog + 단추 글 바꿈), pres keydown Ctrl+\ → presRail, 목록 click 허용에서 .rsech · railFold 막음 뺌(.rfold .ud만 막음). 69-pres.css: .presrl · .presng · railoff gap 0.
- 86 · 144: 61-pres.js presFree(#app 밖 = 안 막음, __hcLocked면 keydown 손 뗌), 90-main.js verGate visualViewport 맞춤.
- 87 · 145: 61-pres.js presZoom/presPinch(두 손가락 touch → --presz zoom + --presw 1배 폭 고정, gesturestart 막음), 69-pres.css touch-action pan-x pan-y · 확대 중 붙박이 머리 static.
- 91 · 149: 55-pohead.js pohLotEff/pohAutoFill(20-store change 끝에서 호출, 같은 되돌리기), pohMQ 모델 = pohPick(data-c pohLotSet) 또는 .pomro, l.pjQm. 53-dates.js 날짜 칸 focus 때 요일 뗌(data-wd0). 50-bang.js 없앤 칸 placeholder '—'(data-bph). 61-pres.js 노트 = doc.meta 'pn:<열쇠>' 따로 된 기록. test '지우고 Ctrl+Z' · '선적 항차 모델 · 수량'.

## 수주 93 · 원래 앱 151 (12/20) — PO 합계 오른쪽 · 판매 구도 | Deliver to = 선적 맨 아래
- 55-pohead.js: pohSumHtml(M) = .posum(이름표 띠 .pobnd + .posr 총 수량 · 총 금액 + .poamtm 빠진 모델 번호). pohModsHtml 끝 = 표 .pombx + .posum + .pomft. 52-sjap.js pohBrFit: .pomods에서 표 오른쪽 끝 + 24 + .posum 폭 > 카드 안쪽이면 .sb(요약을 + 모델 추가 줄 오른쪽으로). 65-pohead.css .pomods = grid "tb . sum" / "ft . sum", .sb = "tb tb" / "ft sum".
- pohCust(c, live) = .popty [.posale 판매 구도(GST → 수요처 → End-user, pohArr 화살표 svg) | .posite Deliver to(pohSite4, › 구분)], pohShipHtml 맨 끝(선적 .pobc 마지막). pohTop(기본)에서 뺌.
- End-user: pohEuSel(select data-c="pohEu", 값 '' | 'same' | 'cur'(직접 적은 이름) | POH_OWN) → CHG.pohEu. 'same' = c.pjEuSame='1'. pjEuSame(c) = 플래그 또는 두 글 같음(예전 자료), pjEuName · pjTri(3자 무역) — sjRailPo도 씀. CHG.apSet: 수요처 고칠 때 예전에 같던 자료면 pjEuSame='1'로 굳힘, End-user를 직접 적으면 플래그 뗌.
- pohVal: select Esc = option[selected] 값(전엔 defaultValue undefined라 빈 칸처럼 보였음, 모든 pgi 드롭다운).
- 61-pres.js: 칸 오르기에 .posrow, 그룹 숨김 .posale/.posite, 수요처 없으면 판매 구도째 숨김, Deliver to 빈 칸 옆 › 숨김. 69-pres.css: 빈 .posr · 빈 .posum 숨김.
- test '합계(총 수량' 새로, 지킴이에 "기본 칸에 수요처 · Deliver to 없음" · "End-user 글 칸은 고를 때만".

## 수주 94 · 원래 앱 152
- 선적 항차 줄 `.pomq`(모델 × 수량 → Main Tool): 둘째 열 칸이 flex-wrap이라 1280 폭(모델 둘)에서 열 폭을 덜 재서 수량 칸이 다음 줄로 꺾임 → 경고 글 없을 땐 nowrap. 검사 "선적 항차 \"모델 × 수량 → Main Tool\" 한 줄"(1280 · 1536 · 1920 · 3440, 모델 하나 · 둘, 카드 밖으로 안 나감).

## 수주 95 · 원래 앱 153
- 55-pohead.js pohDaysFit(): 출하일 열(카드끼리 세로줄 맞추려고 --shmin 최소 폭)의 글 뒤 빈 곳만큼 .podays 칸을 왼쪽으로 늘림(marginLeft 음수 + width), 줄마다. 52-sjap.js apFitHead에서 pohBrFit 뒤에 부름.

## 수주 96 · 원래 앱 154
- 62-chlog.js · css/69-chlog.css: 탭 열쇠 'log'(TAB_KEYS 끝), ui.tplView 5, 41-lanes 분기. build.js가 changes.json 이 앱 몫을 app.js 안 `var HC_CHANGES`로 묶음(빌드 번호 이하만 보여 줌). 검사 "업데이트 내역 탭" + 탭 목록 기대값에 '업데이트 내역' 더함.
- 수주 97 · 원래 앱 155: pohSumHtml = .posum 상자(grid 4열 [번호 | 모델명 | 수량 | 금액], 행 = 띠 · .posl(1fr, subgrid) · .post 합계(subgrid)), 모델 줄 .posit(contents) 앞 .posgap. 52-sjap.js pohBrFit: 상자 폭 --posw = min(300, 남는 폭 - 4), 190 안 되면 .sb, 250 안 되면 .nn(모델명 뺌). pohFlow(m, on): 줄마다 금액(.pomprw .posub, 없으면 .pomprw) 높이 → .posgap 높이로 상자 줄을 맞추고 svg.posfl에 화살표(Main Tool 칸이 걸리면 연결 화살표 자리에서 꺾어 그 아래로, 상자 줄이 더 아래면 상자 앞에서 꺾음). 글꼴 다 오면 pohBrFit 다시.
- 98 · 156: 업데이트 내역 탭 TAB_KEYS에서 뺌 → sjTabStrip에서 presTab 뒤에 붙임(data-tab 없음 = 못 끔), 69-chlog.css 탭 색.
- 수주 99 · 원래 앱 157: pohFlow = 상자 모델 줄 높이 맞춤만(화살표 svg 없앰). 비고 = pohTa(textarea.pgi.pota.autoh, cols = 글 길이, 사파리 등은 input 때 cols 다시), 셀렉터(BANG_SEL · pohNavList · pohCellOf · pohGeo)에 textarea.pgi 더함. .pomhl align-items flex-start(비고가 두 줄이어도 옆 칸 그대로), .pox margin-top 18. test 합계 검사에 긴 비고(줄바꿈 · 안 잘림 · 옆 칸 이름표 줄).
- 100 · 158: 65-pohead .pnav::selection 투명, 53-dates dateEditStrip(고르기 땐 안 뺌, pohEdit에서 뺌), 프레젠테이션 단추 = 61-pres presHeadBtn → 51-sjproj pjTopHtml .pjbar 안, 69-chlog.css에 탭 · 단추 · 운송 칸 · 흰 칸 규칙.
- 수주 105 · 원래 앱 163: 63-wk.js · css/69-wk.css. 금주 변경사항 = change() · quietChange() 끝에서 wkLogAfter(undoStack 맨 위 = 바뀌기 전 JSON)로 companies · cases · items 견줌 → doc.meta 'wk:<uid>' 기록 하나 = 칸 하나 바뀜 {k, r, p(칸 경로 pjMods.0.up 등), l, a, b(보이는 글), at, ev(add|del|res), co, po, lot, …N 이름}. 이름표 사전 WK_CASE · WK_ITEM · WK_MOD · WK_TOOL(사전에 없는 칸 = 안 셈 → 새 칸 만들면 여기 더할 것). WK_HINT(바꿈 이벤트 난 칸)로 모델 줄 처음 저장 때 같이 저장되는 기본값 거름. 가져오기는 WK_SKIP. tplView 6 = 금주 변경사항, 7 = Memo(meta 'memo' 기록 L[{id,t,at}]). TAB_KEYS 끝에 chg · memo. 탭 이름 = tabLab(k) · tabWrap(k, html) · meta().tabN. 검사 dev/test.js "금주 변경사항" · "Memo 탭" · "탭 이름 바꾸기". 지우고 Ctrl+Z 검사의 자료 비교는 wk: 기록을 뺌(기록이지 자료가 아님)
- 수주 112 · 원래 앱 170: 하위 가지 = 55-pohead pohMChHtml/pohModsHtml 의 .pomdt.pombr > .pobrr(69-chlog.css ::before 세로선 top var(--brt) · ::after └), --brt 는 pohBrLineFit(위 칸 아래 끝까지, apFitHead 에서 호출). Task 하위 = 62-sjap.css .ln.subl/.ln.sjif margin-left + └ + 12px. 목록 = sjRailPo .rlpo > .rlpo1 + .rlmods > .rlmd. 공정 설명 = POH_PRC_INFO/FAM/PIC · pohPrcSvg · pohPrcPopHtml, 사진 suju/prc/. 직접 입력 = pohOwnOpen(fk) · pohOwnKey(window keydown capture) · pohOwnFresh, focusout 은 다시 그리느라 빠진 칸이면(초점 바닥) 안 닫음. 완료 글 = .powu.podnl. 지원 팀 = pohSuTeams() ['글로벌CS팀'] + pohOwnOpts.
- 수주 113 · 원래 앱 171: 운송장 = 55-pohead pohTkRow/pohTkInfo/CHG.pohTkSet/ACT.pohTkCopy(POH_CARR · POH_TRK), 저장 l.pjCarr · pjMawb · pjHawb · pjBl, 우클릭 = pohDoneCtx 가 .powb 면 f:'trk'. 떠 있는 창 = 33-win.js(localStorage hc_win, 끈 뒤 click 한 번 먹음). 공정 사진 = POH_PRC_PICOF(공정 → 사진 하나).
- 수주 115 · 원래 앱 173: Set-up 상세일정 = 65-sud.js · css/69-sud.css. 판 줄 = 55-pohead pohSetupHtml 이 sudBoardTeam/sudBoardPpl/sudBoardLink 부름(열 6개). 창 = ui.pop {type:'sud', id, menu?}(40-board popHtml0), 본문 .prcb.poh.sudet 라 .pgi 키 · 느낌표 · pohOwnOpen 그대로(Enter 줄 = .apr 없으면 .sudet, pohVert = .sudt 안). 저장 항차(단일 P\u004f) suRep · suRepAt · suBook · suCrew[{t,n,nm,lv}] · suPlan[{t,ok,lv}], 옛 suTeam/suPpl = suCrew 없을 때 첫 줄. 판 칸(pohSuSet)은 suCrew 있으면 suCrew[0]. 금주 = WK_SUC · WK_SUP(wkList, 옛 값 첫 줄로 견줌). 50-bang: .nobang 건너뜀 · .sudet 안 우클릭 = ui.pop.menu, bangTog 는 메뉴만 닫음, Esc 도 메뉴 먼저(30-core). 64-rfq: .sudet 건너뜀. 검사 "수주 115: Set-up 상세일정"(번호는 목록 정리가 114를 먼저 써서 115)
- 수주 117 · 원래 앱 175: 고객 회신 = 65-sud.js sudRepSel(판 pre 'posu' · 창 'sud' 같은 suRep), D+n = suRepWt, 받은 날 = suRepAt || suRepGt. 확정 = sudFixed/sudFixDone/sudFixShow(board면 data-a suOpen)/sudFixIn, CHG.sudSet 이 suFix0/1 을 parseDateIn(앞으로)로. 판 열 = 69-sud.css .posu 54px + 5칸. 프레젠테이션 61-pres presTrim 이 .sudfixed 있는 칸은 안 숨김
- 수주 121 · 원래 앱 179: 메일 · 회신 = 65-sud sudRepV(옛 wait→sent)/sudSentT/sudGotT/sudRepLab, CHG.sudSet 이 sent → suSentAt · got → suRepAt = ymd(now()) (비었을 때만). 안내 복사(sudMail · ACT.sudCopy · ACT.pohTkCopy) 코드째 지움
- 수주 125 · 원래 앱 183(12/20 사용자 "프레젠테이션 들어가면 느려 · 특히 아이패드"): 관리표 .aptb 가 한 격자라 "쓰고 → 재기"를 카드마다 번갈아 하면 매번 표 전체를 다시 잼(PO 수의 제곱). presTrim(61-pres) · pohBrFit/pohFlowAll(52-sjap, ①지우기 ②재기 ③쓰기 ④재기 ⑤쓰기 ⑥재기 ⑦선) · pohModeFit/pohBrLineFit/pohDaysFit(55-pohead) = 다 재고 → 한 번에 쓰기. 새 맞추기 코드도 이 순서로. 두 손가락 확대 = 움직이는 동안 .bscroll 아이 transform, 손 뗄 때만 presZoom(--presz zoom + ResizeObserver → apFitHead 한 번). 재는 값 → CSS px 는 fitZ()(ZM × 확대 중 presZoom.z)로 나눔. 잰 값(CPU 4배 · 터치 · 32 PO): 들어가기 12.4초 → 5.5초, 일반 전체 5.1 → 2.9초, 확대 한 번 움직임 5.7초 → 0.08초. 측정 스크립트는 저장소 밖(재현: 큰 가짜 자료 + CDP Emulation.setCPUThrottlingRate 4 + Input.dispatchTouchEvent)
- 수주 126 · 원래 앱 184: pohFlowAll ④ 모델 줄 높이 = 단가 칸(.pomprw) 이 숨으면(프레젠테이션 빈 칸) 모델 줄(.pomt) 가운데로. 전엔 그 줄 Y 가 없어 합계 상자 줄이 위로 붙고 왼쪽 줄 사이 선이 그 글을 긋고 지나감(취소선처럼)
- 수주 127 · 원래 앱 185(12/20 "프레젠테이션 들어가기 1초 안으로"): ① 판(.bscroll)이 크기 질의 그릇(container apb)이라 그리기 · 폭 바뀜마다 판 안 3만 요소 스타일을 배치 중 다시 셈(CPU 4배 1~4초) → build.js cqFlat 가 @container apb (…) 를 `규칙:where(html.q-le1300 .main.sj.ap .bscroll *)` 로 바꿔 묶고(소스는 @container 그대로), 52-sjap apbQ 가 판 안쪽 폭을 재서 html 칸 이름(q-ge601 · q-le1300 …, CQ_TH 는 build 가 넣음)을 켬(그리기 직후 + ResizeObserver). 새 판 폭 조건도 @container apb 로 쓰면 됨(min/max-width px 만). ② P\u004f 줄(.aptb .apr) content-visibility:auto + 맞추기 = apFitCards(줄들): presTrim(줄 · {cards}) → autoh → pohBrFit/ModeFit/DaysFit/BrLineFit(cards). 그리기 끝 apLzRun = 보이는 줄 바로, 나머지 IntersectionObserver(1500px) · requestIdleCallback(사파리 = setTimeout) 두 줄씩. 맞춘 줄 = .apfit, 높이 기억 apLz.H → contain-intrinsic-size. 맞추는 동안은 content-visibility:visible(건너뛴 줄은 글 · 크기를 못 읽어 빈 칸으로 숨겼음). 프레젠테이션 켜고 끄면 모든 줄 다시. 표 폭(확대 배수 뺌)이 바뀌면 다시. presTrim 은 화면 전체로 부르면 안 맞춘 줄 안은 건너뜀. presTxt = innerText 대신 글 조각 + checkVisibility. 검사 harness 는 window.__apSync(다 바로), 나중에 맞추기는 o.lazy(test '수주 127'). 잰 값(CPU 4배 · 터치 · 32 P\u004f, 클릭 → 첫 그림): 들어가기 4.1~4.6s → 1.0~1.3s, 나가기 4.5 → 1.0, 보통 속도 들어가기 1.0 → 0.2s. 남은 것: 들어간 직후 몇 초 화면 밖 줄 맞추기가 스크롤 중 한 번에 0.2s(4배)쯤 걸림
- 수주 132 · 원래 앱 190(12/21 "Task 칸이 밑으로 밀려 안 보여" → 시안 C): 오른쪽 할 일 판 = 66-tkp.js · css/69-tkp.css. boardHtml(41-lanes)이 그릴 때마다 TKP = tkpCalc()(판 자리 .bpane 폭 − 1088, 520~640, 모자라면 0) → main.tkpon + --tkp-w, .bpane 안을 .tkps > [.bscroll | aside.tkp]로. TKP 면 apRowHtml 은 Task 카드를 안 그리고(카드만) tkpHtml 이 P\u004f마다 section.apr.tkpo[data-id](머리 .tkpoh + .apg.tk4.tkst — 줄은 apC4 그대로)를 그림 → 상자에 .apr, 스크롤 요소(.tkpb)에 .bd 를 붙여 체크 · 끌기(47-sjdrag) · 방향키(sjCells) · 우클릭 · 복제가 그대로 먹음. 같은 P\u004f의 .apr 이 둘(왼쪽 카드 · 판 상자)이라: 카드 끌기 · 복제 대상은 :not(.tkpo), Tab/Enter 칸 순서는 apNavAll(카드 칸 → 판 칸). sjLay 는 창 폭 − TKP 로 봄. 그린 뒤 tkpAfter(30-core render): 보는 곳이 바뀌면 판 맨 위로 · tkpCur(왼쪽에 보이는 P\u004f = .tkpo.cur, 왼쪽 스크롤하면 판이 따라감 — 판에서 쓰는 중이면 강조만) · tkpFix(실제 폭으로 다시 따져 달라졌으면 한 번 더 그림: 목록 접기 · 목록 폭 끌기 · 창 크기 · 프레젠테이션 나오기). 꺼지는 곳: 좁은 창 · 폰(PC 버전 축소) · 프레젠테이션 · 간단히 보기 · 다른 탭 · 인쇄(beforeprint) · window.__tkpOff(검사 기본). 판 안은 .bscroll 밖이라 @container apb 규칙이 안 먹음(Task 세로 쌓기는 69-tkp.css 가 따로). 아주 넓은 화면은 [카드 | 판]을 한 덩어리로 가운데. 안 한 것: Task2~4 의 해결할 문제 칸은 줄을 하나 쓴 뒤에야 보임 · 전체 화면에서 접은 업체는 판에서도 머리만
- 수주 133 · 원래 앱 191(12/21 "왜 할일이 안보이냐?" · "그러면 대부분 컴에서 못써"): 66-tkp.js tkpCalc → { m, w, z, h }(tkpSet 이 TKPM · TKP · TKPZ · TKPH 에 넣음). 판 자리 폭 a: w = clamp(a − 1088, 420, 640), z = (a − w) / 1088. z ≥ 0.84 = 옆 판('s', main.tkpon + --tkp-w · --tkp-z, .tkps > .bscroll > * 에 zoom — 재는 코드는 52-sjap fitZ · apbQ 가 TKPZ 를 곱하고 나눔), 아니면 아래 판('d', main.tkpon.tkdock + --tkp-h, .tkp.dock: 상자 안 = apTk4 그대로 = 가로 4열, 전체 화면에선 업체 머리 대신 상자 머리에 업체 이름 .tkpco). 아래 판 높이 = 판 자리 높이의 42%(140 ~ 높이 − 200), .tkrz 끌기 = hc_tkph 에 기억 · 두 번 누르면 처음 값. 옆 판 480 미만(.tkp.nar) = 줄을 두 줄로(글 위 · 딱지 아래, flex-wrap + order — 딱지 · 누르기 그대로). 스크롤 계산(tkpGo · tkpCur)은 잰 값(화면 픽셀)을 window.ZM 으로 나눔(132 는 배율 110% 에서 자리가 어긋났음). 판에서 글 칸에 쓰는 중일 때만 왼쪽 스크롤을 안 따라감(132 는 머리 단추를 누른 뒤에도 안 따라갔음). 없음 = TOUCH · 판 자리 760 미만 · 높이 380 미만 · 프레젠테이션 · 간단히 보기 · 다른 탭 · 인쇄
- 수주 134 · 원래 앱 192(12/21 낮): 41-lanes.js railGripHtml(.rsz 옆 .rgrip, data-a railTog) · railPeek(html.railpeek, mouseover 120ms 뜸 / 나가면 220ms 숨음 / 목록 안 고르기 누르면 숨음 · railPk.hold) · applyRailW 가 --rail-wo(겹쳐 뜰 때 폭)도. CSS 60-suju.css 끝(html.sj.railoff:not(.pres) = --rail-w 14px). 66-tkp.js tkpPref(hc_tkpw, 기본 TKP_MAX 520) · .tkrw 끌기 · 두 번 누르기. 검사 '수주 134'
- 수주 136 · 원래 앱 194: build.js 수주 CSS 의 (hover:none) → 안 맞는 조건. 66-tkp.js TKP_LW 1144 · TKP_BOARD +24 · TKP_ZMIN 0.8 · 판 폭 = tkpPref 우선 · 아래 판도 --tkp-z. 69-tkp.css .tkps>.bscroll>* = width var(--tkp-lw) + zoom. 52-sjap apbQ 폭 = TKP_LW, fitZ = TKPZ(두 배치). 44-sjboard sjLay = TKPM 이면 'nb'. 60-suju.css html.sj body fixed. 검사 '수주 136'. 옛 폰 배치 검사 2개(좁은 창 712 · 폰 길게 누르기)는 main 에서도 실패
- 수주 137 · 원래 앱 195: 52-sjap apDoneHtml = .apdts(.apcd 작성일 · .apdar → · .apdd ✓ 완료일, 단추 data-a apDate) + ACT.apDate(숨은 input.apdpk type=date, showPicker, change → it.cday | it.doneAt). 날짜는 [연결] 단추(z 3) 위(z 4), ⋯ tail 은 z 5. 60-suju.css 목록 고른 줄 남색. 검사 '수주 137'
- 수주 138 · 원래 앱 196: 41-lanes TNAV(= SJ && !__tnOff, html.tnav) · railOff 는 TNAV 면 false · railHtml = TNAV 면 '' (railHtml0 = 예전 목록) · railTog = 겹친 목록(ui.tnList). 67-topnav.js tnHtml(.tn .tnr1/.tnr2, 겹친 목록 = .tn .rail.tnpop) · ACT.tnTrash. 40-board blkTarget '.tn [data-id]' · blkRename 이 겹친 목록 엶. css/69-tn.css. 66-tkp rw 0 · 높이에서 .tn 뺌. harness tn: true(기본은 예전 목록). 검사 '수주 138'
- 수주 139 · 원래 앱 197: 63-wk.js memoK()(ui.tplView 8 = 'scrap') · scrapTab · ACT.scrapView, TAB_KEYS 끝 'scrap', 68-pjt.css .scraptab. 검사 '수주 139'
- 수주 140 · 원래 앱 198: 63-wk.js memoList dn · ACT.memoChk, 69-wk.css .memot 4열(체크 30px). 검사 '수주 140'
- 수주 141 · 원래 앱 199: 67-topnav tnGroup 이름표(.tncap) · tnCoAll(2줄 업체 칸), 69-tn.css 2줄 = 밝은 띠 + 위 남색 선, --tnco/--tnpo/--tnlt
- 수주 142 · 원래 앱 200: 41-lanes 업체 머리 SJ = .bsub 없음, TNAV = .bcrumb hidden, 69-tn.css bhead padding · pjbar top 8px. 검사 '수주 142'
- 수주 143 · 원래 앱 201: 41-lanes TNAV = SJ && __tnOn(기본 끔), harness tn: true 일 때만 켬
- 수주 145 · 원래 앱 203: PR 153 revert(144 코드 · 검사 되돌림)
- 수주 146 · 원래 앱 204: 68-cofab.js · css/69-cofab.css. 단추 · 팝업은 #app 밖 body 에 한 번 만들고 render 끝(30-core cofabSync)에서 자리 · 내용만 맞춤. 처음 자리 = .tkp(옆 판) 왼쪽 34px, 세로 가운데(아래 판이면 화면 오른쪽 끝). 배율(ZM) 나눠 left · top. 검사 '수주 146'
- 수주 147 · 원래 앱 205: css/69-chead.css(업체 머리 한 줄 · 머리 띠 날짜 경고 옆으로), 53-dates dateWarnHtml(bad, sh) · dateBad .pohd 짧은 글, 41-lanes 경로 끝 .bcur, 68-cofab getBoundingClientRect 는 이미 화면 px. 검사 '수주 147'(배율 110%)
- 수주 148 · 원래 앱 206: 69-chead.css 항차 줄 .trkc 경고 nowrap 옆으로, 55-pohead pohDaysFit 화살표 시작 = 경고 글 뒤(경고도 잼), DATE_SHORT. 검사 '수주 148', 옛 '출하일 칸 바로 아래' 검사 → 오른쪽
- 수주 149 · 원래 앱 207: 30-core headerHtml SJ = '' · sjTools(톱니) · menuHtml sjmenu 맨 위 sync+zoom, 54-modtpl sjTabStrip 끝에 sjTools, css/69-ctools.css · 69-tone.css. 항차 줄 경고 옆 한 줄은 판 1500 미만이면 칸 밑(1280 카드 넘침 막음)
- 수주 150 · 원래 앱 208: 30-core SJ_THEMES · sjTheme, 68-cofab ACT.sjTheme, css/69-tone.css 테마 변수, 41-lanes hc_railfix150, 55-pohead pohDaysFit wbelow, changes.json sujuAt 144 채움

## 수주 151
- 66-tkp.js: TKP_MIN 300 · TKP_MAX 400 · TKP_ZLAST 0.55(이 위면 옆 판 유지, z 는 판 폭 빼고 계산). 52-sjap apMDs(올해 M/D). css/69-tkp.css 끝 = 판 안 간소화 + 꼬리 단추 바로 보이기(.tkp .ln:hover>.tail). 검사 '수주 151', 132 는 노트북 폭 옆 판 · 1100 아래 판.

## 수주 159
- 10-model tkMerge(normDoc 안, SJ 만): 맨 윗줄 it.tk 2~4 → sjo = sjoKey + (n-1)*1e6 · tk 지움, pjProb2~4 → pjProb. u 는 안 바꿈 = 어느 기기 · 구글 저장본을 언제 읽어도 같은 답(옛 빌드 기기가 다시 넣어도 다시 합쳐짐). nowItTk 는 남겨 두고 nowPins 가 차례로 봄. 예전 Task 번호는 sjo 백만 단위로 알 수 있음(되돌릴 때).
- 52-sjap apTaskHtml/apC4(칸 하나), 66-tkp tkpBlockHtml, css/69-tkp.css(종이 한 장). 42-suju ACT.sjSame(it.bl = 1 빈 줄, 글 쓰면 bl 지움) · sjBlankEd, 30-core Ctrl+Z 의 ebl. 검사 '수주 159' 3개.

## 수주 167
- 54-modtpl.js tplDoneBtn · ACT.mtDone: 틀(숨은 업체 PO) c.tdone = 켠 시각(0 = 미완성), 카드 .tcard.tdone. 색 = 97-ant --k-hd-ok, 모양 = 99-heads 끝. 48-dup dupCase 가 복제본 tdone 을 0 으로.
- 글씨 = 62-sjap `.main.sj.ap .apl .ln` 13/16 한 곳. 지운 것: 하위 · 만약 12px(62-sjap) · 할 일 판 12.5(69-tkp) · 머리 줄 13.5(61-sjproj) · 하위 PIC 10px. 카드 올림 단추 = 69-tkp 끝(.mapl). 겹쳐 비치던 원인 = --lnbg 가 Ant 층 뒤로 반투명(--sj-hover) → --sj-fill.

## 수주 168
- 54-modtpl.js tplNoHtml(select.tno) · CHG.mtNo: 번호 = tplList() 차례(order), 고르면 order 1..n 다시. 새 틀 tplAddCase 는 SJ 면 맨 끝. 끄는 동안 번호 = 46-mini mousemove. 검사 '수주 168'.
