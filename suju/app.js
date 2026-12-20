/* 수주 보드 · 소스는 dev/src/ 에 있어. 이 파일은 build.js 가 묶은 것 */
(function () {
'use strict';
window.HC_CONFIG = {"clientId":"834578695151-gafmlsms6nje66428kmftb45q2pvcpno.apps.googleusercontent.com","contact":"dankanlab@gmail.com","build":117,"variant":"suju"};
var HC_CHANGES = {"65":["End-user 칸에 업체 이름을 저절로 넣던 것 없앴어 (예전에 들어간 값도 비움)","고객사 · Deliver to를 테두리 박스로 묶었어","한 번 적은 이름은 다음에 같은 종류 칸을 누르면 목록에 떠","업무 분장 탭 · 표기 규칙 · 이상한 날짜는 저장 안 함","운송 옆 인코텀즈 · 모델 줄 단가 칸"],"66":["빨간 칸은 바로 밑에 이유 글이 늘 보여 (출하일 요일 등)","단가 · 금액을 GST 테두리 안으로 옮겼어","고객사: 같으면 = 수요처 직접 구매, 다르면 → 3자 무역","선적 도착지 = 위 Deliver to 값을 그대로 보여 줌 (입력 칸 없앰)","팹명은 비어도 경고 안 띄움"],"67":["모델 줄 '금액' → '총액', 아래 합은 'PO 합계'"],"68":["아래 Main Tool 띠 없앴어: Process · 공정은 위 [물리는 Main Tool] 박스 안에서 골라","스크러버: 처리 가스 앞에서 CVD | Etch 먼저 고르면 그쪽 가스만 떠","스크러버: 인렛 수 뒤 최대 처리 용량(SLM), 총 배기량은 Main Tool 박스 안. 용량 여유가 20% 미만이면 용량 칸 밑 빨간 글","모델 줄 총액 칸 뺌 → 단가 바로 밑에 작게 '= $금액' (수량 2 이상일 때)","왼쪽 목록 PO 줄: 3자 무역이면 번호 뒤에 '→ End-user'","업데이트 창에 바뀐 내역이 보여 (건너뛴 버전도 버전별로)"],"69":["새 탭 '제품 스펙': 엑셀처럼 [칠러 | 스크러버] · 모델명 · 방식 · 인렛/채널 수 · 최대 처리 용량 · 비고","메인에서 스펙 탭에 있는 모델명을 쓰면 빈 칸에 스펙 값이 따라 들어와 (그 PO에서 고치면 파란 점)","스펙 탭에 없는 모델은 모델명 옆 '스펙 탭에 추가'","스크러버 모델명 옆 (방식 ▾): Burn-Wet · Plasma-Wet · Heat-Wet · Wet · Dry · 직접 입력","Deliver to = 국가명 · 도시명 · 공장명 · 팹명 (국가명 새 칸, 예전 값은 그대로)","왼쪽 목록 PO 줄 끝에 'End-user(도시명)', 3자 무역이면 앞에 →","공정 · 처리 가스 = Process(CVD | Etch) 먼저 고르면 그 목록만, 안 고르면 흐린 \"Process 먼저\"","Process는 [물리는 Main Tool] 안 한 곳에서만 고름","왼쪽 목록 PO 줄 맨 앞에 CHI · SCR 딱지(항차 줄 딱지는 뺌)"],"70":["왼쪽 목록 오른쪽 경계를 누르면(두 번 눌러도) 글이 안 잘리는 가장 좁은 폭으로 맞춰","단가 밑 총액은 수량 1이어도 늘 보여","'스펙 탭에 추가' 단추 뺐어","업체 목표 칸 = 한 줄만(밑에 새 줄 칸 없음)","좁은 화면에서도 칸이 상자 밖으로 안 나가게(처리 가스 · Main Tool · 선적 줄 줄바꿈)","우클릭 메뉴 맨 위 이름(업체 · PO · 줄) 뺐어, 항목만","기본 띠 '고객사' 이름표 뺐어 (수요처 · End-user만)","고르는 칸(직접 입력 있는 칸)에서 바로 글자를 치면 그 글자부터 직접 입력"],"71":["도착 희망일이 이미 지났으면 칸 밑에 빨간 '지난 날짜 D+n'","연도 없이 적어서 다른 해로 읽었으면 칸 밑에 '연도 확인: 2027로 읽음'"],"72":["화면 디자인을 처음부터 다시 만들었어 (기능 · 칸 순서 · 문구는 그대로)","색은 상태에만: 확인 필요 = 주황, 출하일 남은 날 = 초록 · 노랑 · 빨강, 늦음 · 오류 = 빨강. 나머지는 회색","적는 칸 = 옅은 회색 면, 묶음 = 표 머리 + 줄 맞춤 + 간격 (상자 안 상자 없앰)","PO 카드: 머리에 PO No. · PO Date · 제품 · PO 종류, 그 아래 기본 · 선적 (왼쪽 회색 기둥이 구역 이름)","선적 줄: 카드가 달라도 출하일 · 도착 희망일 열이 같은 자리, 요일 틀린 출하일은 분홍 칸","Task: 할 일 적힌 칸이 더 넓게, 번호는 지금 할 일만 꽉 찬 색, 안 정한 PIC · 언제?는 회색 글","긴 우클릭 메뉴는 낮은 창에서도 안 잘리고 안에서 굴러가","앱 이름 '수주 보드' + 새 아이콘, 폰에서는 늘 PC 화면"],"73":["기본 칸: 모델마다 상자 둘로 나눔 = [우리 장비] ─연결→ [물리는 Main Tool], 상자마다 제목 띠","상자 첫 줄 = 모델명 · 방식 · 인렛(채널) 수 · 판매 수량만 크게. 용량 · 처리 가스 · 채널 사양 · 비고는 아래 줄에 하나씩","단가는 우리 장비 상자 맨 아래로 (모델과 Main Tool 사이에 안 낌)","스크러버 방식: 괄호 속 작은 글 → 이름표 '방식'이 붙은 칸, 안 골랐으면 '확인 필요'","창이 좁으면 두 상자가 위아래로 놓여"],"74":["왼쪽 목록 PO 줄: PO No.를 'Po'로 시작하는 글(예: Power …)로 적으면 앞 두 글자가 잘려 보이던 것 고침"],"75":["새 탭 'Major PJT' = 엑셀처럼 쓰는 표 (머리 줄 · 줄 번호 · 첫 열은 굴려도 그 자리)","칸 누르면 고른 상태 → 치면 새로 씀, F2 · 두 번 누르기 = 이어 씀, Enter 아래 · Tab 오른쪽, Delete = 칸 비우기, 엑셀에서 여러 칸 붙여 넣기","우클릭: 칸 = 행 추가 · 삭제하기, 머리 = 열 추가 · 삭제하기. 머리 오른쪽 끝을 끌면 열 폭(두 번 누르면 글에 맞춤)","위쪽 탭을 끌어서 좌우 순서를 바꿔 (순서 기억)","탭 모양: 고른 탭 = 흰 면 + 위 남보라 선, 안 고른 탭 사이에 가는 세로 선"],"76":["기본 칸: 모델 표를 하나로 묶음. 제목(우리 장비 | 물리는 Main Tool)은 한 번만, 모델마다 1 · 2 번호 줄, 줄 사이 가는 선","우리 장비 쪽과 Main Tool 쪽이 같은 줄 · 같은 높이. 비고는 판매 수량 옆으로, 맨 아래 줄엔 단가만 (세로 길이 줄임)","안 적은 칸마다 빨간 느낌표. 값을 적으면 사라져","빈 칸 우클릭 = '느낌표 없애기', 없앤 칸 우클릭 = '느낌표 다시 살리기' (없앤 칸은 기억)","제품 스펙 · 업무 분장 · 표기 규칙 표에 줄 번호"],"77":["빈 칸 우클릭 때 '예전에 적은 값' 목록과 메뉴가 겹쳐 뜨던 것 고침 (우클릭 = 메뉴만)"],"78":["Major PJT: 칸 안 내용을 할 일 줄처럼 한 줄씩 따로. 줄마다 눌러 고르고 고치고 지움(Delete)","칸마다 맨 아래 '여기에 입력하세요' 새 줄 칸. 쓰고 Enter = 줄 더하고 바로 다음 줄","':'로 시작하는 줄 = 위 줄의 하위(들여 씀). 줄 우클릭 = 위/아래에 줄 추가 · 하위 줄로 · 삭제하기","맨 위 탭 '판' 이름을 'Dashboard'로"],"79":["탭 줄 맨 오른쪽 '프레젠테이션': 발표용 읽기 전용 화면 (어두운 덮개 위 한 장, Esc로 닫기)","프레젠테이션에선 아무것도 못 고쳐: 누르기 · 쓰기 · 우클릭 · 붙여 넣기 막음, 굴리기만 됨","적힌 정보만 보여: 빈 칸은 이름표까지, 칸 테 · 느낌표 · + · 새 줄 칸 · 안 정한 PIC · 언제? · 안내 글은 뺌"],"80":["Major PJT만: '여기에 입력하세요' 칸 · 밑줄 · 줄 사이 점선 없앰 (칸 테만 보이게), 줄 간격 촘촘하게","새 줄은 마지막 줄에서 ↓ 또는 Enter, 아니면 줄 우클릭 '아래에 줄 추가'. 빈 칸은 그냥 눌러서 쓰면 돼"],"81":["프레젠테이션에서도 왼쪽 목록은 보이고 눌러서 업체를 고를 수 있어 (고치기 · 우클릭 · 끌기는 안 됨)","프레젠테이션: 빈 해결할 문제 · 빈 Main Tool 쪽 · 만들기 단추도 뺌"],"82":["Major PJT: '여기에 입력하세요' 새 줄 칸은 평소엔 안 보이고, 칸에 마우스를 올리면 나타나서 바로 입력"],"83":["프레젠테이션: 아이패드 · 폰에서 두 손가락으로 확대 · 축소가 돼 (PC는 Ctrl + / - 도 그대로)"],"84":["프레젠테이션 아래에 '슬라이드 노트' 칸: 여기만 쓸 수 있고, 보는 화면(전체 · 업체 · PO)마다 따로 기억해","노트에서 Esc = 노트에서만 나옴, 한 번 더 Esc = 프레젠테이션 닫기"],"85":["슬라이드 노트 높이 조절: 노트 맨 위 손잡이를 위아래로 끌기 (두 번 누르면 처음 높이, 이 기기에 기억)","프레젠테이션에서도 왼쪽 목록 접기 · 펴기: 위 띠 '목록 접기' 단추나 Ctrl+\\, 업체 ▸ 눌러 접기 · 펴기"],"86":["프레젠테이션 중에 뜬 업데이트 창의 '업데이트' 단추가 안 눌리던 것 고침","아이패드 · 폰에서 손가락으로 확대해 둔 상태여도 업데이트 창이 지금 보이는 곳 한가운데에 떠"],"87":["프레젠테이션: 아이패드 · 폰에서 두 손가락 확대 = 종이 안만 커져 (위 띠 · 슬라이드 노트 · 왼쪽 목록은 늘 그 자리)","확대한 채 한 손가락으로 밀면 종이 안에서 상하좌우로 움직여, 닫으면 원래 크기"],"88":["Major PJT: Customer · Product · Main Tool · Process · Item · Qty 빼고 모든 열의 줄마다 앞에 날짜 딱지","지금 있던 줄은 2026.12.20, 새로 쓰는 줄(붙여 넣기 포함)은 쓴 날이 자동으로 붙어. 글을 고쳐도 날짜는 그대로","날짜는 줄을 따라다녀 (줄 · 행 · 열 추가/삭제 · 하위 줄 · Ctrl+Z)"],"89":["Major PJT 날짜: 늘 글 왼쪽 같은 줄에. 글이 길면 글만 날짜 옆에서 줄바꿈","날짜 붙은 열은 날짜 폭만큼 한 번 넓힘 (좁은 열에서 글이 한 글자씩 꺾이지 않게)","날짜 색을 조금 더 진하게 (옅은 남색 면 + 진한 남색 글)"],"90":["되돌리기(Ctrl+Z · 뒤로) · 다시 하기(Ctrl+Y · 앞으로) 뒤에 고른 칸 글이 옛 글로 남아 보이던 것 고침 (자료는 돌아왔는데 화면만 안 바뀌던 것)","Major PJT: 새 줄 쓰고 Enter 친 바로 뒤 Ctrl+Z가 안 먹던 것 고침","Major PJT 지우기 · 덮기 14가지를 지우기 → Ctrl+Z → Ctrl+Y → Ctrl+Z로 매번 검사 (자동 검사로 넣음)"],"91":["지우고 Ctrl+Z · Ctrl+Y · 아래 '뒤로 · 앞으로' 단추가 업체 · PO · 항차 · Task 줄 · 하위 줄 · 모델 줄 · 칸 값 · 제품 스펙 · 업무 분장 · 표기 규칙 모두에서 맞게 되는지 검사 추가(모두 정상)","선적 항차 모델명 = 위 모델 줄에서 고르기만 (모델이 하나면 그대로 들어감, 치는 칸 없음)","선적 수량: 항차가 하나면 판매 수량 그대로, 여럿이면 마지막 항차 = 남은 대수(앞 항차를 바꾸면 따라 바뀜). 직접 고치면 그 값 그대로, 합이 안 맞으면 빨간 경고","선적 줄: 배송(운송 · 출하일 · 도착 희망일 · 도착지)을 오른쪽으로 띄우고 장비 쪽과 사이에 세로 선","출하일 → 도착 희망일: 소요일은 화살표 가운데, 화살표 길게, 항공 = 비행기 · 해운 = 배 그림","날짜 칸을 고치려고 누르면 요일 없이 '2027.3.2' 꼴로 (보여 줄 땐 요일 그대로)","느낌표 없앤 칸 = 흐린 '—'만 (예: 글 안 뜸), 다시 살리면 예: 글 다시","드롭다운의 '비우기' → '확인 필요'","슬라이드 노트를 따로 저장 (다른 기기에서 노트를 써도 제품 스펙 · 업무 분장이 되돌아가지 않게)"],"92":["프레젠테이션: 적힌 칸은 평소처럼 회색 상자 · 드롭다운 모양 그대로 (구분 그대로), 빈 칸만 뺌"],"93":["기본 칸: 총 수량 · 총 금액을 '+ 모델 추가'에서 떼어 모델 표 오른쪽 빈 곳 'PO 합계' 칸으로 (창이 좁으면 '+ 모델 추가' 줄 오른쪽)","PO 합계에 '모델 1~n번 합' 표시, 단가가 빈 모델은 번호로 '3번 모델 빠짐 (단가 없음)'","수요처 · Deliver to를 기본 칸에서 빼서 선적 칸 맨 아래로. '판매 구도' | 'Deliver to' 두 영역으로 따로","판매 구도 = 화살표로: GST → 수요처, 3자 무역이면 GST → 수요처 → End-user","End-user = 드롭다운 (수요처와 동일 | 직접 입력). 예전에 적은 값은 같으면 동일, 다르면 그 이름 그대로","고르는 칸에서 Esc 누르면 빈 칸처럼 보이던 것 고침"],"94":["선적 항차 줄: 좁은 창(1280)에서 \"모델 × 수량\"의 수량 칸이 다음 줄로 꺾이던 것 고침 (늘 한 줄)"],"95":["선적 항차 줄: 운송 그림 · +n일 · 화살표를 출하일과 도착 희망일 사이 한가운데로"],"96":["위쪽 탭에 '업데이트 내역' 추가: 버전마다 바뀐 것을 최신부터 글로 (번호 줄, 지금 버전 표시)"],"97":["PO 합계를 테 두른 상자로: 기본 칸 오른쪽 높이 전체 (표 머리 띠부터 '+ 모델 추가' 줄까지)","상자 안에 모델마다 한 줄(번호 · 모델명 · 수량 · 금액), 왼쪽 그 모델 금액(= $…)에서 화살표가 그 줄로 이어짐","맨 아래 가는 선 밑 합계: 총 수량은 수량 밑, 총 금액은 금액 밑 (더해지는 게 보이게)","단가가 빈 모델은 그 줄에 '단가 없음', 창이 좁으면 지금처럼 '+ 모델 추가' 줄 오른쪽 한 줄"],"98":["'업데이트 내역' 탭: 늘 맨 오른쪽에 고정(끌어 옮기지 않음), 다른 탭과 다른 색(옅은 남색)"],"99":["PO 합계: 왼쪽 금액에서 상자로 가던 화살표 없앰. 상자 안 모델 줄은 그 모델 금액과 같은 높이 그대로 (엑셀 합계처럼)","모델 줄 비고 칸: 긴 글이 '…구성 확'처럼 잘리던 것 고침. 칸 폭(최대 320px)에서 줄을 바꿔 다 보이고, 옆 칸 자리는 그대로"],"100":["PO 칸 고르기 = 엑셀 셀처럼: 방향키 · Enter로 고른 칸은 두꺼운 테만 (글자에 파란 바탕 · 커서 없음), 누르기 · F2 · 바로 치기로 고칠 때만 흰 칸 + 커서","날짜 칸은 고르기만 할 땐 요일 그대로, 고칠 때만 요일 빼고","프레젠테이션: 탭 줄에서 빼서 제목 줄 오른쪽(찾기 칸 옆) 큰 단추로. 이제 탭 줄 맨 오른쪽 = 업데이트 내역","선적 줄 이름표 '출하일' → '공장(GST) 출하일'","선적 줄 운송 · 인코텀즈 칸을 한 단계 작고 연하게 (확인 필요 느낌표는 그대로)","선적 줄 '→ Main Tool' 이름이 좁은 창에서 한 글자씩 세로로 꺾이던 것 고침"],"101":["프레젠테이션 단추: 진한 남색 면 + 흰 글로 (흰 찾기 칸과 다르게, 잘 보이게)"],"102":["선적 줄 운송 · 인코텀즈: 고른 값은 상자 · ▾ 없이 작은 회색 글로만, 마우스 올리거나 고를 때만 ▾ (확인 필요 칸은 그대로)"],"103":["선적 줄 운송 · 인코텀즈: 두 값 사이 가운데 점 '항공 · DAP', 고른 값은 회색 글만(▾는 마우스 올릴 때만)","'확인 필요' 칩의 ▾가 글자와 겹치던 것 고침","업데이트 내역 · 업데이트 창: 버전마다 배포 날짜 · 시간, 바뀐 것 번호 줄","삭제한 것: 번호 + 지운 날짜 · 시간"],"104":["'직접 입력'이 있는 고르는 칸에서 바로 글자를 치면 첫 글자가 사라지던 것 고침 ('Brown' → 'rown'). 예전에 그렇게 저장된 'rown'은 빈 칸(빨간 느낌표)으로","PO 합계: 왼쪽 모델 줄 사이 선을 오른쪽 상자에도 같은 높이로, 합계 위는 굵고 진한 선 · 합계 글 굵게","모델 줄 금액(= $…): 위에 짧은 선 + 굵게 (소계 표시)","제목 띠(우리 장비 · 물리는 Main Tool · PO 합계 · 판매 구도 · Deliver to · 기본/선적 · Task 머리 · 카드 머리)를 적는 칸보다 진한 남회색으로","PO 카드 · Task 칸 각각 접기 화살표 (머리 맨 왼쪽, 이 기기에 기억)"],"105":["새 탭 '금주 변경사항': 이번 주(목~수) Dashboard에서 바꾼 값을 업체 > PO > 항차별로, 칸마다 옛 값 → 새 값 · 날짜 · 시간 흐름 전부 + 번호. ‹ › 로 지난 주(12주), '글로 복사'","새 탭 'Memo': 한 줄씩 적는 메모, 줄마다 번호 · 쓴 날짜 · 시간, 우클릭 삭제하기","모든 위쪽 탭: 우클릭 → 이름 바꾸기(원래 이름으로 되돌리기도)"],"106":["Memo 탭: 줄 순서 = 번호 | 메모 | 쓴 시각(맨 뒤 작은 회색 글), 표 머리에 이름표, 새 줄 행엔 빈 날짜 칸 없음"],"107":["Memo 탭: 시각 칸 = 마지막 업데이트 시각(고친 줄은 앞에 작게 \"수정\", 처음 쓴 시각은 마우스 올리면), 새 줄 칸에 쓰고 Enter 없이 떠나도 줄로 남음"],"108":["PO 카드 머리 맨 앞 \"단계\" [RFQ | PO]: RFQ면 PO No. · Date 칸 대신 안내 글, 왼쪽 목록엔 번호 대신 RFQ 딱지","RFQ 단계에서 적은 값(바꾸는 순간 이미 적힌 값 포함)엔 칸 안 왼쪽에 작은 RFQ 딱지","PO로 바꾸면 RFQ 값 전부 빨간 느낌표(PO와 대조 필요) + 카드 머리 \"RFQ 때 적은 값 n개 PO와 대조 안 함\" + 목록 \"대조 n\". 값을 고치거나 우클릭 → PO와 같음 확인하면 풀림","금주 변경사항에 RFQ ↔ PO 단계 바꿈 · PO와 같음 확인도 한 줄씩"],"109":["글을 고치는 중 ↑ ↓ = 그 칸 안에서만: 한 줄 글은 ↑ = 맨 앞 · ↓ = 맨 끝, 여러 줄 글은 줄 사이 (Enter · Esc 뒤 고른 칸 상태에서만 칸 이동)","긴 글이 '…'로 잘리던 칸 고침: 칠러 '확인 필요' 메모 · Major PJT 새 줄 · 제품 스펙 모델명 · 비고 · 업무 분장 · 표기 규칙 · Memo 새 줄 = 칸 안에서 줄을 바꿔 다 보임","표기 규칙 빨간 글이 여러 줄 글 칸(업무 분장 새 줄 등)에선 치는 동안 안 뜨던 것 고침","왼쪽 목록에서 항차를 고를 때 보이는 줄이면 화면이 안 움직임. 고른 줄 = 남색 막대 + 진한 면, 판의 그 항차 줄 = 진한 테. 소요일(+n일)이 테와 안 겹치게","스크러버: Main Tool 장비명 다음에 '사용 챔버 수' (1~6챔버 · 직접 입력, 비면 느낌표)","공정 이름표 옆 '○○ 공정이란?' → 누르면 작은 창에 2~3줄 설명 (CVD · Etch 모든 공정)","스크러버 처리 가스 = Main Tool 공정에 따라 자동(예: TEOS Oxide → TEOS). 공정 전엔 '공정을 선택하세요 →', 공정 느낌표를 없애면 —. 세정 가스(NF3) 포함 체크는 그대로","항차 도착지가 비면 '↓ 공장명 입력' (누르면 Deliver to 공장명 칸으로, 느낌표 · 우클릭 없애기 그대로)","수요처 = 드롭다운(이름 목록 · 직접 입력 · ⚙ 수요처 관리). 관리 창에서 번호 목록 더하기 · 삭제하기","PO 카드 기본 · 선적: 두 판 사이 바닥색 틈 + 번호(1 기본 · 2 선적) + 무엇을 적는 곳인지 작은 풀이","좁은 창(1280)에서 선적 줄이 옆 칸 밑으로 깔리던 것 고침"],"110":["RFQ 단계 칸에 붙던 작은 RFQ 딱지 뺌 (여러 줄 칸에서 글과 겹쳤음). RFQ 때 적은 값은 기록만 해 두고, 카드 머리 단계 RFQ로 구분","PO로 바꾼 뒤 대조 필요 느낌표: 여러 줄 글 칸 · 좁은 칸 · 고르는 칸 · 선적 줄 운송 · 인코텀즈까지 모든 칸에서 글이 느낌표 오른쪽에서 시작 (겹침 · 가림 없음)","고르는 칸(위치 · 제어 · Switching · 채널 수 등)에서 고른 값도 RFQ 값으로 빠짐없이 기록. 온도 [낮은] ~ [높은]은 느낌표 하나"],"111":["선적 줄 이름표 '공장(GST) 출하일' → '공장(GST) 예상 출하일', '도착 희망일' → '희망 도착일'","출하 · 도착 확정 표시: 날짜 칸 우클릭 → '✓ 출하 완료로 표시' / '✓ 도착 완료로 표시'. 완료 칸 = 초록 칸 + ✓, D-n · 확인 딱지 · 빨간 경고 없음. 우클릭 → '예상으로 되돌리기'","출하 · 도착 완료 표시도 금주 변경사항에 기록, 프레젠테이션에도 초록 칸 그대로","PO 카드에 3번 판 'Set-up (현장 설치 지원)': 항차마다 한 줄 [시기 · 지원 팀 · 인원 · 상태(예정 | 완료)]. 지원 팀 = 업무 분장 탭의 팀 목록 + 직접 입력, 빈 칸은 빨간 느낌표","화면의 '수요처' → 전부 '고객사', '수취' → 전부 '접수'","왼쪽 목록 PO 줄 끝 이름이 그 업체 이름과 같으면 뺌 (3자 무역 · 다른 End-user만 보임)","좁은 창(1280) 실제 자료에서 선적 줄 도착지가 카드 밖으로 넘치던 것 고침"],"112":["모델 줄 밑에 딸린 것(연결 · 확인 필요 메모 · 채널별 · 처리 용량 · 처리 가스 · Main Tool 총 배기량)을 가지 선(└)으로 매달고 오른쪽으로 들여 + 글씨 한 단계 작게. 채널 1 · 2는 한 단계 더","Task 칸 하위 줄 · 만약 줄도 같은 규칙: 윗줄보다 오른쪽으로 들이고 가지 선 + 작은 글씨","왼쪽 목록 PO 줄: 오른쪽 '→ 도착지' 글을 빼고 PO 번호 밑 작은 글씨로 '모델(n대) → 고객사(도시)' (모델마다 한 줄, 고객사가 비면 업체 이름)","'○○ 공정이란?' 링크를 공정 드롭다운 아래로, 쨍한 파랑. 설명 창 = 쉬운 말 3줄(한 줄로 · 어디에 쓰나 · 배기) + 웨이퍼 단면 그림(전 → 후) + 참고 사진(공개 라이선스, 출처 · 라이선스 표시)","'직접 입력'을 고른 뒤 첫 글자가 사라지던 것('Brown' → 'rown') 모든 직접 입력 칸에서 뿌리부터 고침 (공통 코드 한 곳 + 72개 칸 자동 검사)","출하 · 도착 완료 칸 바로 밑에 초록 글 '출하 완료' · '도착 완료'","Set-up 지원 팀 = '글로벌CS팀' · 예전에 직접 적은 팀 · '직접 입력' (업무 분장 팀 목록은 안 씀). 직접 적은 팀은 기억해서 다음부터 목록에","금주 변경사항: '사용 챔버 수'를 바꾼 것도 이름 그대로 기록 (빠진 칸을 잡는 자동 검사 추가)","PO 카드 왼쪽 기둥 풀이 글('현장 설치 지원' 등)이 기둥 밖으로 나가 옆 글과 붙던 것 고침 (기둥 안에서 줄바꿈)"],"113":["출하 완료로 표시한 항차 바로 밑에 하위 줄 '운송장': 항공 = 운송사(DHL · FedEx · UPS · 직접 입력) · MAWB · HAWB, 해운 = 선사 · B/L 번호. 운송 방식을 안 골랐으면 안내 글","운송장 번호를 적으면 옆에 '추적 ↗'(새 창, 주소 틀이 없는 운송사는 검색) · '안내 복사'(메일에 붙일 글: 번호 + 추적 링크). 우클릭 '트래킹 안내 복사'도. 빈 칸은 빨간 느낌표, 바꾼 값은 금주 변경사항에","떠 있는 창(공정 설명 · 고객사 관리): 제목 줄을 잡고 끌어 옮기기(화면 밖으로 안 나감) · □ 단추나 제목 줄 두 번 누르기 = 최대화 ↔ 원래 크기 · 오른쪽 아래 모서리 끌어 크기. 자리 · 크기는 이 기기에 기억, Esc로 닫기 그대로","공정 설명 사진: 공정마다 그 공정 사진만 (TEOS Oxide = 열 CVD 장비, SiN = 플라즈마 CVD 챔버, Oxide 식각 = RIE 장비). 같은 사진 돌려쓰기 없앰, 맞는 사진이 없는 공정은 단면 그림만"],"114":["왼쪽 목록 PO 줄: 'PO No.' 이름표 빼고 번호만 (빈 번호 '확인 필요'는 그대로)","번호 밑 글 = 한 줄 '모델 ×n · 모델 ×n → 도착(도시)', 한 단계 연한 회색. 고객사가 업체 이름과 같으면 도시만, 3자 무역은 최종 받는 곳만","항차 줄이 있는 PO는 번호 밑 글 없음 (모델은 항차 줄에 보임)"],"115":["Set-up 줄 끝에 작은 글씨 '상세일정' → 누르면 떠 있는 창(옮기기 · 최대화 · 크기 · Esc). 줄 옆에 요약(예: 5명 · 계획 4개)","창 1 출장 일정: 시기(판과 같은 칸) · 고객사 일정 회신 [대기 | 받음 + 받은 날짜]. 받음이면 하위 줄 '항공권 · 호텔 예약' 체크. 회신 전인데 시기가 2주 안이면 빨간 '회신 대기 · D-n'(판 링크에도 빨간 !)","창 2 출장 인원: 팀 줄 번호 · 팀(글로벌CS팀 · 직접 적은 팀 · 직접 입력) · 인원 · 이름(선택). '+ 세부'로 팀 밑 하위 줄(예: 시스템 2 · 전장 1), 팀 인원이 비면 세부 합으로 셈, 다르면 빨간 '세부 합 n'. 맨 아래 합계 굵게","팀이 둘 이상이거나 세부 · 이름이 있으면 판의 지원 팀 · 인원 칸 = 상세에서 모은 값(예: 글로벌CS팀 외 1팀 · 5명, 누르면 창). 아니면 판 칸과 창 첫 줄이 같은 값","창 3 현장 대응 계획: 번호 줄 · 체크 · '+ 하위'. '틀 깔기' = 기본 4줄을 한 번에, '지금 목록을 틀로 저장' = 다음부터 내 목록","'Set-up 안내 복사' = 출장 일정 · 인원 · 현장 대응 계획을 메일 글로(판 Set-up 줄 우클릭에도). 줄 × 위에 마우스 = 지워질 줄(딸린 세부까지) 빨간 테, Ctrl+Z로 되살리기. 바꾼 값은 금주 변경사항에"],"116":["Set-up 줄 = 시기 · 인원 · 상태 + '상세일정'만. 지원 팀은 상세일정 창 안으로, 판 인원 = 상세 합계","상세일정 창 안 빈 칸 · 회신 대기 = 빨간 느낌표 없음(회신 대기는 회색 글), 안 고른 칸은 회색 '선택'. 판 '상세일정' 링크의 빨간 ! 뺌. 판에 남은 시기 · 인원 · 상태 빈 칸은 느낌표 그대로"]};
var HC_CHANGES_AT = {"1":"2026.12.16 23:11","2":"2026.12.17 00:13","3":"2026.12.17 00:15","4":"2026.12.17 00:21","5":"2026.12.17 00:27","7":"2026.12.17 00:41","8":"2026.12.17 00:46","9":"2026.12.17 00:53","10":"2026.12.17 01:35","11":"2026.12.17 02:43","12":"2026.12.17 03:04","13":"2026.12.17 03:20","14":"2026.12.17 03:34","15":"2026.12.17 03:48","16":"2026.12.17 06:13","17":"2026.12.17 06:32","18":"2026.12.17 13:41","19":"2026.12.17 14:12","20":"2026.12.17 14:54","21":"2026.12.17 16:42","22":"2026.12.17 17:13","23":"2026.12.17 19:58","24":"2026.12.17 20:14","25":"2026.12.17 20:35","26":"2026.12.17 21:23","27":"2026.12.17 21:29","28":"2026.12.17 21:48","29":"2026.12.17 22:08","30":"2026.12.17 22:26","31":"2026.12.17 23:34","32":"2026.12.17 23:59","33":"2026.12.18 08:08","34":"2026.12.18 10:16","35":"2026.12.18 10:36","36":"2026.12.18 10:40","37":"2026.12.18 11:01","38":"2026.12.18 11:04","39":"2026.12.18 11:52","40":"2026.12.18 12:51","41":"2026.12.18 13:18","42":"2026.12.18 13:27","43":"2026.12.18 15:22","44":"2026.12.18 19:57","45":"2026.12.18 20:37","46":"2026.12.18 22:31","47":"2026.12.18 22:49","48":"2026.12.19 00:15","49":"2026.12.19 10:09","50":"2026.12.19 14:30","51":"2026.12.19 15:28","52":"2026.12.19 15:31","53":"2026.12.19 15:39","54":"2026.12.19 15:53","55":"2026.12.19 16:32","56":"2026.12.19 18:43","57":"2026.12.19 18:56","58":"2026.12.19 19:08","59":"2026.12.19 19:17","60":"2026.12.19 22:44","61":"2026.12.19 23:33","62":"2026.12.19 23:45","63":"2026.12.19 23:56","64":"2026.12.20 00:01","65":"2026.12.20 00:50","66":"2026.12.20 01:00","67":"2026.12.20 01:05","68":"2026.12.20 01:25","69":"2026.12.20 01:43","70":"2026.12.20 02:08","71":"2026.12.20 02:10","72":"2026.12.20 04:17","73":"2026.12.20 09:49","74":"2026.12.20 10:17","75":"2026.12.20 10:32","76":"2026.12.20 10:34","77":"2026.12.20 10:47","78":"2026.12.20 10:53","79":"2026.12.20 10:56","80":"2026.12.20 10:59","81":"2026.12.20 11:00","82":"2026.12.20 11:03","83":"2026.12.20 11:05","84":"2026.12.20 11:15","85":"2026.12.20 11:20","86":"2026.12.20 11:26","87":"2026.12.20 11:32","88":"2026.12.20 11:40","89":"2026.12.20 11:45","90":"2026.12.20 12:11","91":"2026.12.20 12:17","92":"2026.12.20 12:20","93":"2026.12.20 12:32","94":"2026.12.20 12:38","95":"2026.12.20 12:45","96":"2026.12.20 12:50","97":"2026.12.20 12:55","98":"2026.12.20 12:58","99":"2026.12.20 13:05","100":"2026.12.20 13:13","101":"2026.12.20 13:23","102":"2026.12.20 13:25","103":"2026.12.20 13:33","104":"2026.12.20 14:17","105":"2026.12.20 14:35","106":"2026.12.20 14:45","107":"2026.12.20 14:51","108":"2026.12.20 14:57","109":"2026.12.20 15:11","110":"2026.12.20 15:33","111":"2026.12.20 15:42","112":"2026.12.20 16:35","113":"2026.12.20 16:59","114":"2026.12.20 17:16","115":"2026.12.20 17:32","116":"2026.12.20 17:59","117":"2026.12.20 18:09"};
/* ───────── 도구 ───────── */
var CFG = window.HC_CONFIG || {};
var SJ = CFG.variant === 'suju';   // 신규 수주 관리(../suju/): 같은 틀, 판만 '지금 상황 + 할 일' 두 칸 (연결선 · 선적 칸 없음). 42-suju.js
if (SJ && typeof document !== 'undefined') document.documentElement.classList.add('sj');   // 수주 앱만의 디자인 체계(00-tokens.css html.sj) · 뜨는 것(메뉴 · 창)까지 같은 색
var TOUCH = !!(window.matchMedia && matchMedia('(hover: none)').matches);
var DAY = 86400000, HOUR = 3600000, MIN = 60000;
var WD = '일월화수목금토';
function now() { return Date.now(); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function uid() { return now().toString(36) + Math.random().toString(36).slice(2, 8); }
function p2(n) { return (n < 10 ? '0' : '') + n; }
function d0(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
function dayDiff(a, b) { return Math.round((d0(a) - d0(b)) / DAY); }
function endOfDay(t) { var d = new Date(t); d.setHours(23, 59, 59, 0); return d.getTime(); }
function ymd(t) { var d = new Date(t); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function parseYmd(s) { var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]).getTime() : 0; }
function fmtHM(t) { var d = new Date(t); return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
function fmtMD(t) { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate(); }
function fmtYMD(t) { var d = new Date(t); return d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate(); }   // 수주 앱: 날짜는 연도까지 (사용자 12/17)
function fmtMDW(t) { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate() + ' (' + WD[d.getDay()] + ')'; }
function fmtFull(t) { var d = new Date(t); return d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate() + ' (' + WD[d.getDay()] + ')'; }
function dayWord(t) { var n = dayDiff(t, now()); return n === 0 ? '오늘' : n === 1 ? '내일' : n === -1 ? '어제' : fmtMDW(t); }
function fmtWhen(t) { return dayWord(t) + ' ' + fmtHM(t); }
function toLocalInput(t) { var d = new Date(t); return ymd(t) + 'T' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
function agoText(ms) {
  if (ms < HOUR) return Math.max(1, Math.floor(ms / MIN)) + '분';
  if (ms < DAY) { var h = Math.floor(ms / HOUR), m = Math.floor((ms % HOUR) / MIN); return h + '시간' + (m && h < 6 ? ' ' + m + '분' : ''); }
  return Math.floor(ms / DAY) + '일';
}
function clone(o) { return JSON.parse(JSON.stringify(o)); }

/* ───────── 자료 구조 ─────────
 * doc = { v, companies[], templates[], cases[], items[], logs[], meta[] }
 * 모든 줄(record)은 id, u(고친 시각), del(지움 표시)을 가져. 기기끼리 합칠 때 줄마다 u가 큰 쪽이 이겨. */
var COLLS = ['companies', 'templates', 'cases', 'items', 'logs', 'notes', 'meta', 'people'];
var KINDS = [
  { k: 'voy', name: 'PO', hint: '스팟 PO. 몇 번에 나눠 보낼지 쓰면 항차마다 따로 줄이 생겨 (항차마다 안건 · 단계 · 기록 따로)', tpl: 'tpl-order' },
  { k: 'past', name: '지난 납품 PO', hint: '이미 납품한 것의 수리 · 부품 · 보증', tpl: '' },
  { k: 'new', name: '신규 업체 준비', hint: '처음 거래하는 곳', tpl: 'tpl-new' },
  { k: 'misc', name: '종합', hint: '어느 PO에도 안 묶이는 일', tpl: '' },
  { k: 'lot', name: '항차', hint: 'PO를 나눠 보내는 한 번', tpl: 'tpl-lot', hide: 1 }
];
if (SJ) KINDS.forEach(function (k) { if (k.k !== 'voy') k.hide = 1; });
function kindName(k) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].k === k) return KINDS[i].name; return ''; }

function S(no, name, phase, star, note, defs) { return { id: 's' + no, no: String(no), name: name, phase: phase, star: star || '', note: note || '', defs: defs || [] }; }
function defaultTemplates() {
  var A = '팔기 전', B = '주문 받기', C = '보내기', D = '돈 받기', E = '판 다음';
  var all = [
    S(1, '잠재고객 등록', A), S(2, '영업기회', A), S(3, '사양 협의', A), S(4, '제안서', A), S(5, '원가 계산', A), S(6, '견적서 제출', A), S(7, '가격 협상', A),
    S(8, 'PO 접수', B, 'PO 접수'), S(9, '수주검토위원회', B, '', '신규 사양만 · 기존 모델이면 건너뜀'), S(10, 'SO 생성 · 수주보고', B, '수주보고'),
    S(11, '출하 준비', C), S(12, '수출 서류 (CI · P/L)', C), S(13, '선적', C, 'B/L 선적일'), S(14, '도착 · 통관 · 인수', C, 'POD'),
    S(15, '매출 확정', D, '매출 확정'), S(16, '입금 · 반제', D, '입금'),
    S(17, '설치 · 가동', E, 'FAT'), S(18, '수리 · 부품 · 재주문', E)
  ];
  function pick(a, b) { return clone(all.filter(function (s) { return +s.no >= a && +s.no <= b; })); }
  return [
    { id: 'tpl-order', u: 0, name: '주문 받기까지', order: 1, steps: pick(3, 10) },
    { id: 'tpl-lot', u: 0, name: '항차', order: 2, steps: pick(11, 17) },
    { id: 'tpl-voyage', u: 0, name: '장비 납품 전체 (한 줄로)', order: 3, steps: pick(3, 18) },
    { id: 'tpl-po', u: 0, name: '유상 부품 PO', order: 2, steps: pick(6, 16) },
    { id: 'tpl-warranty', u: 0, name: '무상 보증 고장', order: 3, steps: pick(18, 18) },
    { id: 'tpl-new', u: 0, name: '신규 업체 준비', order: 4, steps: pick(1, 2) }
  ];
}
function emptyDoc() {
  return { v: 1, companies: [], templates: defaultTemplates(), cases: [], items: [], logs: [], notes: [], meta: [{ id: 'meta', u: 0, ownDomains: '', lastExport: 0 }], people: [] };
}
function normDoc(d) {
  var o = { v: 1 };
  COLLS.forEach(function (c) { o[c] = Array.isArray(d && d[c]) ? d[c].filter(function (r) { return r && typeof r.id === 'string'; }) : []; });
  var out = mergeDocs(emptyDoc(), o);
  out.templates.forEach(function (t) { if (t.name === '항차 (장비 납품)' || t.name === '주문 (장비 납품)') t.name = '장비 납품 전체 (한 줄로)'; });
  if (SJ) { var CN = {}; out.companies.forEach(function (x) { CN[x.id] = String(x.name || '').trim().toLowerCase(); });
    out.cases.forEach(function (c) { sjNameFix(c); Object.keys(c).forEach(function (k) { if (/^pj/.test(k) && c[k] === 'rown') c[k] = ''; });   /* 수주 104: 첫 글자가 사라진 채 저장된 "rown"(직접 입력 칸 바로 치기 버그, 55-pohead.js) = 빈 칸으로(빨간 느낌표 → 다시 적기) */
      if (c.pjEndU && !c.pjEndUMe && CN[c.companyId] && String(c.pjEndU).trim().toLowerCase() === CN[c.companyId]) c.pjEndU = ''; }); }   // 예전에 업체 이름을 End-user 칸에 저절로 넣었던 값은 비움(사용자가 직접 적은 값 = pjEndUMe)
  return out;
}
/* 수주 12/19 밤 사용자: "제목에 날짜는 지우고 P\u004f No.만" · "우측에 대수 있는데 왜 필요해? 지워" → 자동 이름에서 날짜 · n대를 뺌(사람이 붙인 이름은 그대로) */
function sjNameFix(c) {
  var nm = String(c.name || ''), m;
  if (c.pjPo && (m = /^P\u004f (.+?) · \d[\d.\-\/ ]*$/.exec(nm)) && m[1] === String(c.pjPo).trim()) c.name = 'P\u004f ' + m[1];
  else if ((m = /^(\d+\s*차(?: .+?)?) (\d+(?:\.\d+)?)대$/.exec(nm)) && String(c.qty || '').replace(/[^0-9.]/g, '') === m[2]) c.name = m[1];
}
/* 줄 단위로 합치기: 같은 id면 u가 큰 쪽. 같으면 a(이 기기) 것. */
function mergeDocs(a, b) {
  var out = { v: 1 };
  COLLS.forEach(function (c) {
    var m = {}, order = [];
    (a[c] || []).forEach(function (r) { m[r.id] = r; order.push(r.id); });
    (b[c] || []).forEach(function (r) {
      if (!m[r.id]) { m[r.id] = r; order.push(r.id); }
      else if ((r.u || 0) > (m[r.id].u || 0)) m[r.id] = r;
    });
    out[c] = order.map(function (id) { return m[id]; });
  });
  return out;
}
function sameDoc(a, b) {
  return COLLS.every(function (c) {
    if ((a[c] || []).length !== (b[c] || []).length) return false;
    var m = {}; (b[c] || []).forEach(function (r) { m[r.id] = r.u || 0; });
    return (a[c] || []).every(function (r) { return m[r.id] === (r.u || 0); });
  });
}
/* 지운 지 90일 넘은 줄은 치움 */
function purge(d) {
  var lim = now() - 90 * DAY;
  COLLS.forEach(function (c) { d[c] = d[c].filter(function (r) { return !(r.del && (r.u || 0) < lim); }); });
}

/* ───────── 지금 자료 + 찾기 ───────── */
var doc = emptyDoc();
/* ───────── 빌드 70: 지운 업체 · PO · 항차는 7일 동안 "삭제한 것"에 보관 (사용자: "실수할 수 있으니 접혀 있는 삭제 탭에 7일간만 보관") ─────────
 * 지울 때 del = 1 + delAt(지운 때) + delBy(같이 지워진 묶음의 맨 윗것 id). 되살리기 = 그 묶음 전부의 del을 풂(원래 업체 · 원래 순서 그대로).
 * 줄(안건) · 기록은 건드리지 않음: 윗 PO가 지워지면 안 보이다가 되살리면 그대로 돌아옴.
 * 7일은 목록에 보이는 기간. 자료에서 실제로 빼는 것은 예전처럼 90일 뒤(purge: 다른 기기와 합칠 때 되살아나지 않게) */
var TRASH_DAYS = 7;
/* ───────── 빌드 71: 급한 정도 (사용자: "목록이나 메인 창에서 urgent한 거 표기하게. 빨강 노랑 초록") ─────────
 * 줄 · 항차 · PO · 업체에 urg = 'r'(빨강) | 'y'(노랑) | 'g'(초록) | ''(없음). 기한으로 자동 판정하지 않고 사람이 고름(우클릭 메뉴).
 * 윗단(항차 → PO → 업체)은 own = 자기 표시, eff = 자기 표시와 그 안의 열린 것 중 가장 급한 색. 체크한 줄 · 끝난 줄 · 끝난 PO는 세지 않음.
 * 화면: 꽉 찬 점 = 자기 표시, 테만 있는 점 = 안에 그 색 표시가 있음 */
var URGS = [['r', '빨강', '급함'], ['y', '노랑', '챙길 것'], ['g', '초록', '여유']];
function urgRank(v) { return v === 'r' ? 3 : v === 'y' ? 2 : v === 'g' ? 1 : 0; }
function urgMax(a, b) { return urgRank(b) > urgRank(a) ? b : a; }
function urgOwn(x) { return x && urgRank(x.urg) ? x.urg : ''; }
function urgName(v) { return v === 'r' ? '빨강' : v === 'y' ? '노랑' : v === 'g' ? '초록' : '없음'; }
function urgOfCase(c) {
  var own = urgOwn(c), eff = own;
  (IX.itemsBy[c.id] || []).forEach(function (it) { if (it.side !== 'done' && !it.ended) eff = urgMax(eff, urgOwn(it)); });
  if (!isLot(c)) lotsOfOrder(c).forEach(function (l) { if (!l.closed) eff = urgMax(eff, urgOfCase(l).eff); });
  if (SJ) eff = urgMax(eff, sjUrgExtra(c));   // 신규 수주: 배경 줄 색도
  return { own: own, eff: eff };
}
function urgOfCo(co) { var own = urgOwn(co), eff = own; casesOf(co.id, false).forEach(function (c) { if (!isLot(c)) eff = urgMax(eff, urgOfCase(c).eff); }); return { own: own, eff: eff }; }
/* 점 하나. u = { own, eff } */
/* 급한 정도 점. k · id를 주면 누를 수 있는 점(빌드 72, 사용자: "옆에 원 눌러서도 빨강 노랑 초록 없음 로테이트")
 * 표시가 없으면 빈 원(.u-0) 자리만 잡아 두고 마우스를 올렸을 때 보임 (자리는 늘 같아서 흔들리지 않음). 끝난 PO는 빈 원 없음 */
var URG_NEXT = { '': 'r', r: 'y', y: 'g', g: '' };
function urgDot(u, cls, k, id, noEmpty) {
  var eff = u && u.eff;
  if (!eff && (!k || noEmpty)) return '';
  var inh = !!eff && u.own !== eff, t = !eff ? '급한 정도 없음' : inh ? '안에 ' + urgName(eff) + ' 표시가 있어' : urgName(eff) + ' 표시';
  var c = 'ud u-' + (eff || '0') + (inh ? ' inh' : '') + (cls ? ' ' + cls : '');
  if (!k) return '<i class="' + c + '" role="img" title="' + t + '" aria-label="' + t + '"></i>';
  t += ' · 누르면 ' + urgName(URG_NEXT[u.own || ''] || '');
  return '<span class="' + c + '" role="button" data-a="urgCycle" data-k="' + k + '" data-id="' + id + '" title="' + t + ' (빨강 → 노랑 → 초록 → 없음)" aria-label="' + t + '"></span>';
}
/* 메뉴 안의 고르는 줄: 빨강 · 노랑 · 초록 · 없음 (줄 · 항차 · PO · 업체 메뉴가 모두 같은 줄을 씀) */
function urgRowHtml(k, id, cur) {
  var B = function (v, lab, tip) { return '<button type="button" data-a="urgSet" data-k="' + k + '" data-id="' + id + '" data-v="' + v + '" title="' + tip + '"' + (cur === v ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + (v ? '<i class="ud u-' + v + '" aria-hidden="true"></i>' : '') + lab + '</button>'; };
  return '<div class="psub purg"><span class="psl">급한 정도</span><span class="pseg">' + URGS.map(function (u) { return B(u[0], u[1], u[1] + ' = ' + u[2]); }).join('') + B('', '없음', '표시 지우기') + '</span></div>';
}
function trashMark(coll, r, root, t) { r.del = 1; r.delAt = t; r.delBy = root; touch(coll, r); }
function trashRoots() {
  var lim = now() - TRASH_DAYS * DAY, co = {}, cs = {}, out = [];
  doc.companies.forEach(function (r) { co[r.id] = r; }); doc.cases.forEach(function (r) { cs[r.id] = r; });
  doc.companies.forEach(function (r) { if (r.del && r.delBy === r.id && (r.delAt || 0) > lim) out.push({ k: 'co', r: r, n: doc.cases.filter(function (c) { return c.del && c.delBy === r.id && c.kind !== 'lot'; }).length }); });
  doc.cases.forEach(function (r) {
    if (!(r.del && r.delBy === r.id && (r.delAt || 0) > lim)) return;
    var c = co[r.companyId], lot = r.kind === 'lot', p = lot ? cs[r.parent] : null;
    if (!c || c.del || (lot && (!p || p.del))) return;   // 윗것(업체 · PO)이 지워져 있으면 윗것을 되살린 뒤에 보임
    out.push({ k: 'case', r: r, co: c, p: p, n: doc.cases.filter(function (x) { return x.del && x.delBy === r.id && x.id !== r.id; }).length });
  });
  return out.sort(function (a, b) { return (b.r.delAt || 0) - (a.r.delAt || 0); });
}
function trashRestore(k, id) {
  var un = function (coll, r) { r.del = 0; r.delAt = 0; r.delBy = ''; touch(coll, r); };
  if (k === 'co') doc.companies.forEach(function (r) { if (r.id === id && r.del) un('companies', r); });
  doc.cases.forEach(function (r) { if (r.del && r.delBy === id) un('cases', r); });
}
var IX = {};
function reindex() {
  if (SJ) sjMigrate();   // 신규 수주: 옛 플랜 B 글 → 만약 줄 (43-sjmodel.js, 원래 자료는 먼저 따로 보관)
  IX = { company: {}, tpl: {}, cs: {}, item: {}, itemsBy: {}, logsBy: {}, note: {}, person: {} };
  (doc.people || []).forEach(function (r) { if (!r.del) IX.person[r.id] = r; });
  doc.companies.forEach(function (r) { if (!r.del) IX.company[r.id] = r; });
  doc.templates.forEach(function (r) { if (!r.del) IX.tpl[r.id] = r; });
  doc.cases.forEach(function (r) { if (!r.del && IX.company[r.companyId]) IX.cs[r.id] = r; });
  doc.items.forEach(function (r) { if (!r.del && IX.cs[r.caseId]) { IX.item[r.id] = r; (IX.itemsBy[r.caseId] = IX.itemsBy[r.caseId] || []).push(r); } });
  doc.logs.forEach(function (r) { if (!r.del && IX.cs[r.caseId]) (IX.logsBy[r.caseId] = IX.logsBy[r.caseId] || []).push(r); });
  IX.kids = {};
  doc.items.forEach(function (r) { if (IX.item[r.id]) predIds(r).forEach(function (pid) { if (IX.item[pid] && IX.item[pid].caseId === r.caseId) (IX.kids[pid] = IX.kids[pid] || []).push(r.id); }); });
  doc.notes.forEach(function (r) { if (!r.del && IX.cs[r.caseId]) IX.note[r.id] = r; });
  if (SJ) sjIndex();   // 신규 수주: 이슈 묶음 목록 (43-sjmodel.js)
}
/* 앞 줄: it.ref(첫 앞 줄) + it.also(같은 줄로 모이는 다른 앞 줄들). 내 차례 여러 개 → 답 기다림 하나 가능 */
function predIds(it) { var a = []; if (it.ref) a.push(it.ref); (Array.isArray(it.also) ? it.also : []).forEach(function (x) { if (x && a.indexOf(x) < 0) a.push(x); }); return a; }
function hasPred(it, id) { return predIds(it).indexOf(id) >= 0; }
function dropPred(it, id) { if (it.ref === id) { var al = Array.isArray(it.also) ? it.also.filter(function (x) { return x !== id; }) : []; it.ref = al.shift() || ''; it.also = al; } else if (Array.isArray(it.also)) it.also = it.also.filter(function (x) { return x !== id; }); }
function addPred(it, id) { if (hasPred(it, id)) return; if (!it.ref) it.ref = id; else it.also = (Array.isArray(it.also) ? it.also : []).concat([id]); }
function meta() { return doc.meta.filter(function (r) { return r.id === 'meta'; })[0] || (doc.meta.push({ id: 'meta', u: 0, ownDomains: '', lastExport: 0 }), doc.meta[doc.meta.length - 1]); }
function companies() { return Object.keys(IX.company).map(function (k) { return IX.company[k]; }).filter(function (r) { return !r.hid; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0) || a.name.localeCompare(b.name); }); }
function templates() { return Object.keys(IX.tpl).map(function (k) { return IX.tpl[k]; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); }); }
var KORD = { voy: 0, lot: 0, 'new': 1, past: 2, misc: 3 };
function casesOf(companyId, closed) {
  var all = Object.keys(IX.cs).map(function (k) { return IX.cs[k]; }).filter(function (c) { return c.companyId === companyId && !!c.closed === !!closed; });
  var srt = function (a, b) { return (a.order || 0) - (b.order || 0) || (a.c || 0) - (b.c || 0); };   // 손으로 끌어 정한 순서(order) 그대로
  var tops = all.filter(function (c) { return !isLot(c) || !parentOf(c) || parentOf(c).companyId !== companyId; }).sort(srt), out = [];
  tops.forEach(function (c) { out.push(c); all.filter(function (x) { return isLot(x) && x.parent === c.id && tops.indexOf(x) < 0; }).sort(srt).forEach(function (x) { out.push(x); }); });
  all.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); });   // 주문은 접혔는데 항차만 열려 있는 경우 등
  return out;
}
function allCases(closed) { var out = []; companies().forEach(function (co) { out = out.concat(casesOf(co.id, closed)); }); return out; }
function itemsOf(caseId) { return IX.itemsBy[caseId] || []; }
function logsOf(caseId) { return IX.logsBy[caseId] || []; }
function put(coll, rec) {
  rec.u = now();
  var arr = doc[coll];
  for (var i = 0; i < arr.length; i++) if (arr[i].id === rec.id) { arr[i] = rec; return rec; }
  arr.push(rec); return rec;
}
function touch(coll, rec) { return put(coll, rec); }

/* ───────── 단계 ───────── */
function curStep(c) { var s = c.steps || []; for (var i = 0; i < s.length; i++) if (s[i].st === 'doing') return s[i]; return null; }
function stepById(c, id) { var s = c.steps || []; for (var i = 0; i < s.length; i++) if (s[i].id === id) return s[i]; return null; }
function nextTodo(c, from) {
  var s = c.steps || [], i = from ? s.indexOf(from) + 1 : 0;
  for (; i < s.length; i++) if (s[i].st === 'todo') return s[i];
  return null;
}
function stageState(c) {   // 'none'(단계 없음) | 'doing' | 'unknown'(시작 전·확인 필요) | 'next'(다음 고르기) | 'end'
  var s = c.steps || [];
  if (!s.length) return 'none';
  if (curStep(c)) return 'doing';
  var any = s.some(function (x) { return x.st === 'done' || x.st === 'skip'; });
  if (!any) return 'unknown';
  return s.every(function (x) { return x.st === 'done' || x.st === 'skip'; }) ? 'end' : 'next';
}
function stepsFromTpl(tpl) {
  return (tpl ? tpl.steps : []).map(function (t) { return { id: uid(), tid: t.id, no: t.no, name: t.name, phase: t.phase, star: t.star, note: t.note, st: 'todo' }; });
}
/* 단계가 '진행 중'이 될 때 틀의 기본 안건을 한 번만 넣음 */
function seedDefaults(c, st) {
  if (st.seeded) return;
  st.seeded = 1;
  var tpl = IX.tpl[c.tplId]; if (!tpl) return;
  var t = tpl.steps.filter(function (x) { return x.id === st.tid; })[0];
  (t && t.defs || []).forEach(function (d) {
    put('items', { id: uid(), caseId: c.id, stepId: st.id, text: d.text, side: d.side === 'wait' ? 'wait' : 'me', who: d.who || '', due: 0, c: now(), m: now() });
  });
}
function setStep(c, st, status) {
  st.st = status;
  if (status === 'doing') seedDefaults(c, st);
  touch('cases', c);
}
function sysLog(c, st, text) { put('logs', { id: uid(), caseId: c.id, stepId: st ? st.id : '', itemId: '', t: now(), from: 'sys', text: text }); }

/* ───────── 주문 · 분할 납품 항차 ─────────
 * 주문 = kind 'voy' 건. 항차 = kind 'lot' 건(parent = 주문 id, name '1차', qty 대수, date 희망 도착일).
 * 항차는 동시에 굴러가고 메일이 많아서 전체 판에서 자기 줄(안건 · 단계 · 기록 · 노트)을 따로 가짐. */
function lotNo(i) { return (i + 1) + '차'; }
function isLot(c) { return c && c.kind === 'lot'; }
function parentOf(c) { return isLot(c) ? IX.cs[c.parent] || null : null; }
function lotsOfOrder(o) { return Object.keys(IX.cs).map(function (k) { return IX.cs[k]; }).filter(function (c) { return c.parent === o.id && isLot(c); }).sort(function (a, b) { return (a.order || 0) - (b.order || 0) || (a.c || 0) - (b.c || 0); }); }
function hasKids(c) { return !isLot(c) && lotsOfOrder(c).length > 0; }
/* 항차: 주문 아래 항차와 같은 방식(kind 'lot' + parent)인데 윗 PO가 주문이 아닌 것. 이름은 자유(예: PO 2412) */
function isSubCase(c) { var p = parentOf(c); return !!(p && p.kind !== 'voy'); }
/* 항차는 자기 이름(PO 번호 등)을 앞에: 좁은 자리에서 잘려도 어느 줄인지 보이게 */
function caseTitle(c) { var p = parentOf(c); return !p ? c.name : p.kind === 'voy' ? p.name + ' ' + c.name : c.name + ' · ' + p.name; }
/* 희망 도착일: '' = 일정 확인 필요, 'YYYY-MM' = 그 달 중, 'YYYY-MM-DD' */
function parseRdd(v) {
  var m = /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/.exec(v || ''); if (!m) return null;
  if (m[3]) return { t: new Date(+m[1], +m[2] - 1, +m[3]).getTime(), month: false };
  return { t: new Date(+m[1], +m[2], 0).getTime(), month: true, m: +m[2] };
}
/* 칸에 쓴 날짜 → 'YYYY-MM-DD'. "3/21", "3.21", "3월 21일", "27-3-21", "2027-03-21" 모두. 연도가 없으면 오늘 90일 전부터 앞으로 9개월 안의 날짜로 봄.
 * 못 알아보면 null (칸 값 그대로 둠), 빈 칸은 '' */
/* 연도 없이 쓴 날짜(10/12)의 연도 (사용자 12/18 "그 년도는 어떻게 책정돼?"):
 * 앞으로 올 날 칸(출하일 · 희망 도착일 · 할 일 기한 · 승인 기한) = 올해, 그 날이 석 달(90일)보다 더 지났으면 내년. 막 지난 날(이미 출하한 날 등)은 올해로 남김
 * 지난 일 칸(past: PO 날짜 · 경과 · ◆ 일어난 날 · 끝난 단계 메모) = 올해, 그 날이 오늘보다 7일 넘게 뒤면 작년(12월에 1/15 → 올해 1월). 연도까지 쓰면 그대로 */
function parseDateIn(v, today, past) {
  v = String(v || '').trim().replace(/\s*(월|일)\s*/g, function (x, k) { return k === '월' ? '/' : ''; }).replace(/\s+/g, '');
  if (!v) return '';
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; }, mk = function (y, m, d) { var t = new Date(y, m - 1, d); return t.getFullYear() === y && t.getMonth() === m - 1 && t.getDate() === d ? y + '-' + p2(m) + '-' + p2(d) : null; };
  var m = /^(\d{4}|\d{2})[-.\/](\d{1,2})[-.\/](\d{1,2})\.?$/.exec(v);
  if (m) return mk(m[1].length === 2 ? 2000 + +m[1] : +m[1], +m[2], +m[3]);
  m = /^(\d{1,2})[-.\/](\d{1,2})\.?$/.exec(v); if (!m) return null;
  var t0 = today || Date.now(), y = new Date(t0).getFullYear(), r = mk(y, +m[1], +m[2]); if (!r) return null;
  var at = new Date(y, +m[1] - 1, +m[2]).getTime();
  if (past) { if (at > t0 + 7 * 864e5) r = mk(y - 1, +m[1], +m[2]); }
  else if (at < t0 - 90 * 864e5) r = mk(y + 1, +m[1], +m[2]);
  return r;
}
/* 글 맨 앞 날짜(10/12 · 10.12 · 26.10.12 · 2026-10-12, 뒤가 띄어쓰기나 끝)를 연도까지 2026.10.12로. 날짜가 아니면 그대로 */
function leadDate(v, past) {
  return String(v || '').replace(/^\s*('?\d{2,4}[.\/-])?\d{1,2}[.\/-]\d{1,2}\.?(?=\s|$)/, function (x) {
    var s = parseDateIn(x.trim().replace(/^'/, ''), now(), past), r = s && parseRdd(s);
    return r && !r.month ? x.match(/^\s*/)[0] + fmtYMD(r.t) : x;
  });
}
/* 고치는 칸에 넣어 둘 글: 날짜 범위 안이면 "M/D", 아니면 전체 */
function dateInText(v, today) {
  var r = parseRdd(v); if (!r || r.month) return v || '';
  var d = new Date(r.t), t0 = today || Date.now(), md = (d.getMonth() + 1) + '/' + d.getDate();
  return parseDateIn(md, t0) === v ? md : v;
}
/* 출하일(우리, c.ship)과 반입일(고객사, c.date). 반입이 출하보다 빠르거나 같으면 날짜가 꼬인 것 */
function dateClash(c) { var a = parseRdd(c.ship), b = parseRdd(c.date); return !!(a && b && !a.month && !b.month && d0(b.t) <= d0(a.t)); }
function passedStep(c, no) { var cur = curStep(c); return stageState(c) === 'end' || !!(cur && +cur.no > no) || (c.steps || []).some(function (s) { return s.no === String(no) && s.st === 'done'; }); }
function shipDone(c) { return passedStep(c, 13); }      // 선적 끝
function arrivedDone(c) { return passedStep(c, 14); }   // 도착 · 인수 끝
/* 운송 방식: c.mode 'air'(항공) | 'sea'(해운) | ''. 반입일은 고객이 정한 고정값, 출하일은 방식마다 걸리는 날(설정)만큼 앞으로.
 * 출하일을 손으로 고치면 shipAuto=0 이 되어 그 값을 지킴. dk = 반입일 키('date' 또는 대화창의 'rdd') */
var MODES = [['air', '항공'], ['sea', '해운']];
function modeName(m) { return m === 'air' ? '항공' : m === 'sea' ? '해운' : ''; }
/* PO = 업체 바로 아래 항목(kind voy · past …). 1차 · 2차 같은 항차(kind lot)은 윗 PO의 조건 · 운송 일수를 따름 */
function orderOf(c) { return (c && parentOf(c)) || c; }
/* 인코텀즈: 'FCA' = 출하(인도)일이 고객 약속, 'DAP' = 도착일이 고객 약속. 빈 값 = 아직 모름(둘 다 그냥 보여 줌) */
var TERMS = [['FCA', 'FCA'], ['DAP', 'DAP']];
function termOf(c) { var o = orderOf(c); return (o && o.term) || ''; }
function promiseKey(c) { var t = termOf(c); return t === 'FCA' ? 'ship' : t === 'DAP' ? 'date' : ''; }
/* 운송 일수: PO에 적은 값(목적지마다 다름)이 먼저, 없으면 설정값 */
function leadOwn(c, mode) { var o = orderOf(c), v = !o ? '' : mode === 'air' ? o.leadAir : mode === 'sea' ? o.leadSea : ''; v = parseInt(v, 10); return v >= 0 ? v : null; }
function leadDays(mode, c) { var own = c ? leadOwn(c, mode) : null; if (own != null) return own; var m = meta(), v = mode === 'air' ? m.leadAir : mode === 'sea' ? m.leadSea : ''; v = parseInt(v, 10); return v >= 0 ? v : null; }
/* 모델 · 코드는 항차마다. 항차에 없으면 윗 PO 값을 그대로 보여 줌(빌드 56에서 PO에 적어 둔 값) */
function lotVal(c, f) { var p = parentOf(c); return (c && c[f]) || (p && p[f]) || ''; }
/* PO 총 대수: 항차가 있으면 그 합, 없으면 PO에 적은 대수 */
function qtyNum(v) { var m = String(v || '').match(/\d+/); return m ? +m[0] : null; }
function qtyBare(v) { return String(v || '').replace(/\s+/g, ' ').trim().replace(/\s*대$/, ''); }   // '6대' → '6', '약 6' 그대로
function orderQty(o) { var ks = lotsOfOrder(o), n = 0; if (!ks.length) return qtyNum(o.qty) || 0; ks.forEach(function (k) { n += qtyNum(k.qty) || 0; }); return n; }
/* PO 줄에 보일 총 대수 글자: 항차 합(하나라도 '약 3'처럼 어림이면 '약'), 항차가 없으면 PO에 적은 글자 그대로 */
function orderQtyText(o) {
  var ks = lotsOfOrder(o);
  if (!ks.length) { var b = qtyBare(o.qty); return b ? b + '대' : ''; }
  var n = 0, any = false, approx = false;
  ks.forEach(function (k) { var b = qtyBare(k.qty), x = qtyNum(b); if (!b) return; if (x == null || !/^\d+$/.test(b)) approx = true; if (x != null) { n += x; any = true; } });
  return any ? (approx ? '약 ' : '') + n + '대' : '';
}
/* 한국 공휴일(대체공휴일 · 선거일 포함, 2026–2030). 출하일이 주말 · 공휴일이면 알려 주려고 씀 */
var HOLI_KR = {'260101':'신정','260216':'설날 전날','260217':'설날','260218':'설날 다음날','260301':'삼일절','260302':'삼일절 대체공휴일','260501':'노동절','260505':'어린이날','260524':'부처님오신날','260525':'부처님오신날 대체공휴일','260603':'지방선거일','260606':'현충일','260717':'제헌절','260815':'광복절','260817':'광복절 대체공휴일','260924':'추석 전날','260925':'추석','260926':'추석 다음날','261003':'개천절','261005':'개천절 대체공휴일','261009':'한글날','261225':'성탄절','270101':'신정','270206':'설날 전날','270207':'설날','270208':'설날 다음날','270209':'설날 대체공휴일','270301':'삼일절','270501':'노동절','270503':'노동절 대체공휴일','270505':'어린이날','270513':'부처님오신날','270606':'현충일','270717':'제헌절','270719':'제헌절 대체공휴일','270815':'광복절','270816':'광복절 대체공휴일','270914':'추석 전날','270915':'추석','270916':'추석 다음날','271003':'개천절','271004':'개천절 대체공휴일','271009':'한글날','271011':'한글날 대체공휴일','271225':'성탄절','271227':'성탄절 대체공휴일','280101':'신정','280126':'설날 전날','280127':'설날','280128':'설날 다음날','280301':'삼일절','280412':'국회의원 선거일','280501':'노동절','280502':'부처님오신날','280505':'어린이날','280606':'현충일','280717':'제헌절','280815':'광복절','281002':'추석 전날','281003':'개천절·추석','281004':'추석 다음날','281005':'추석 대체공휴일','281009':'한글날','281225':'성탄절','290101':'신정','290212':'설날 전날','290213':'설날','290214':'설날 다음날','290301':'삼일절','290501':'노동절','290505':'어린이날','290507':'어린이날 대체공휴일','290520':'부처님오신날','290521':'부처님오신날 대체공휴일','290606':'현충일','290717':'제헌절','290815':'광복절','290921':'추석 전날','290922':'추석','290923':'추석 다음날','290924':'추석 대체공휴일','291003':'개천절','291009':'한글날','291225':'성탄절','300101':'신정','300202':'설날 전날','300203':'설날','300204':'설날 다음날','300205':'설날 대체공휴일','300301':'삼일절','300327':'대통령 선거일','300501':'노동절','300505':'어린이날','300506':'어린이날 대체공휴일','300509':'부처님오신날','300606':'현충일','300612':'지방선거일','300717':'제헌절','300815':'광복절','300911':'추석 전날','300912':'추석','300913':'추석 다음날','301003':'개천절','301009':'한글날','301225':'성탄절'};
function dayOff(v) {
  var r = parseRdd(v); if (!r || r.month) return '';
  var d = new Date(r.t), k = String(d.getFullYear()).slice(2) + p2(d.getMonth() + 1) + p2(d.getDate());
  return HOLI_KR[k] || (d.getDay() === 0 ? '일요일' : d.getDay() === 6 ? '토요일' : '');
}
function autoShip(o, dk) {
  if (o.ship && !o.shipAuto) return false;
  if (termOf(o) === 'FCA') return false;   // FCA는 출하일이 고객이 정한 날이라 거꾸로 계산하지 않음
  var L = leadDays(o.mode, o), r = parseRdd(o[dk]);
  if (L == null || !r || r.month) return false;
  var t = r.t - L * DAY; o.ship = ymd(t); o.shipAuto = 1; return true;
}
/* 출하일 (빌드 57): 손으로 넣은 값만 진짜 출하일. 예전 자동 계산 값(shipAuto)은 없는 것으로 봄.
 * 비어 있으면 '늦어도 M/D'(도착 − 운송 일수)를 안내만 하고, 넣은 출하일 + 운송 일수가 도착을 넘으면 늦음 */
function shipVal(c) { return c && c.ship && !c.shipAuto ? c.ship : ''; }
function arrVal(c) { return termOf(c) === 'FCA' ? '' : (c && c.date) || ''; }
function latestShip(c) {
  if (shipVal(c) || termOf(c) === 'FCA') return '';
  var L = leadDays(c.mode, c), r = parseRdd(c.date); if (L == null || !r || r.month) return '';
  return ymd(r.t - L * DAY);
}
function shipLate(c) {
  if (termOf(c) === 'FCA') return null;
  var L = leadDays(c.mode, c), a = parseRdd(shipVal(c)), b = parseRdd(c.date); if (L == null || !a || !b || a.month || b.month) return null;
  var exp = a.t + L * DAY; return d0(exp) > d0(b.t) ? { exp: ymd(exp), lead: L, days: Math.round((d0(exp) - d0(b.t)) / DAY) } : null;
}
/* 모델 → 품번: 모델마다 품번이 하나라, 전에 같은 모델에 넣은 품번을 찾아 줌 */
function pnOfModel(model, except) {
  var k = String(model || '').trim().toUpperCase(), best = null; if (!k) return '';
  Object.keys(IX.cs).forEach(function (id) { var x = IX.cs[id]; if (x === except || x.del || !x.pn || String(x.model || '').trim().toUpperCase() !== k) return; if (!best || (x.u || 0) > (best.u || 0)) best = x; });
  return best ? best.pn : '';
}
function knownModels() { var seen = {}, out = []; Object.keys(IX.cs).forEach(function (id) { var m = String(IX.cs[id].model || '').trim(); if (m && !IX.cs[id].del && !seen[m.toUpperCase()]) { seen[m.toUpperCase()] = 1; out.push(m); } }); return out.sort(); }
function rddLabel(v, short) { var r = parseRdd(v); if (!r) return '일정 확인 필요'; return r.month ? r.m + '월 중' : short ? fmtMD(r.t) : fmtFull(r.t); }
/* 날짜 드롭다운(년 · 월 · 일). 월에서 '일정 확인 필요'를 고르면 날짜가 비어. key는 CHG.dsel이 값을 넣을 곳 */
function dateSelHtml(v, attrs, big) {
  var m = /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/.exec(v || ''), y = m ? +m[1] : 0, mo = m ? +m[2] : 0, d = m && m[3] ? +m[3] : 0;
  var ny = new Date().getFullYear(), ys = []; for (var i = ny - 1; i <= ny + 3; i++) ys.push(i); if (y && ys.indexOf(y) < 0) ys.push(y);
  var dim = mo ? new Date(y || ny, mo, 0).getDate() : 31, cls = 'inp sel' + (big ? ' lg' : '');
  var S = function (part, opts, val, lab) { return '<select class="' + cls + ' ds-' + part + '" data-c="dsel" data-part="' + part + '" aria-label="' + lab + '"' + (!mo && part !== 'm' ? ' disabled' : '') + '>' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (String(val) === String(o[0]) ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>'; };
  var mos = [['', '일정 확인 필요']]; for (var k = 1; k <= 12; k++) mos.push([k, k + '월']);
  var ds = [['', '일 미정']]; for (var j = 1; j <= dim; j++) ds.push([j, j + '일']);
  return '<span class="dsel" data-a="noop" ' + attrs + '>' + S('y', ys.map(function (x) { return [x, x + '년']; }), y || ny, '년') + S('m', mos, mo || '', '월') + S('d', ds, d || '', '일') + '</span>';
}
function dselValue(box) {
  var g = function (p) { var e = box.querySelector('.ds-' + p); return e ? e.value : ''; };
  var mo = +g('m'); if (!mo) return '';
  var y = +g('y') || new Date().getFullYear(), d = +g('d'), dim = new Date(y, mo, 0).getDate(); if (d > dim) d = dim;
  return y + '-' + p2(mo) + (d ? '-' + p2(d) : '');
}
function splitQty(total, n) {
  total = Math.max(0, parseInt(total, 10) || 0); n = Math.max(1, Math.min(20, parseInt(n, 10) || 1));
  var b = Math.floor(total / n), r = total - b * n, out = [];
  for (var i = 0; i < n; i++) out.push(total ? b + (i < r ? 1 : 0) : '');
  return out;
}

/* ───────── 안건 ───────── */
function isEsc(it) { return false; }   // 후속 알림(기한 지나면 내 차례로)은 뺌. 옛 자료의 due는 그대로 두고 안 씀
function isEscOld(it) { return it.side === 'wait' && it.due && now() > it.due; }          // 기다리던 답이 기한을 넘김 → 내 차례로 넘어옴
function isLate(it) { return false; }
function showSide(it) { return it.side === 'done' ? 'done' : (it.side === 'me' || isEsc(it)) ? 'me' : 'wait'; }
/* 칸: 'me'(내 차례) | 'cu'(고객 회신 대기) | 'in'(내부 회신 대기).
 * 누구 답인지 안 정한 옛 줄(it.who 빔)은 글을 보고 어림함: '내부'나 직함이 있으면 내부, 아니면 고객. 줄의 고객 / 내부 단추로 확정 */
function guessWho(it) { return /내부|차장|부장|과장|대리(?!점)|팀장|주임|상무|전무|실장|본부장/.test(it.text || '') ? 'in' : 'cu'; }
function whoOf(it) { return it.who === 'in' || it.who === 'cu' ? it.who : guessWho(it); }
function colKey(it) { var s = showSide(it); if (s === 'done') return it.prev === 'wait' ? whoOf(it) : 'me'; return s === 'me' ? 'me' : whoOf(it); }
function afterWord(it) { return it.after === 'call' ? '전화하기' : it.after === 'mail' ? '재촉 메일 보내기' : it.after ? it.after : '확인하기'; }
function retryWord(it) { return it.after === 'call' ? '전화함, 다시 기다림' : it.after === 'mail' ? '재촉함, 다시 기다림' : '다시 기다림'; }
function itemText(it) { return isEsc(it) ? afterWord(it) + ' · ' + it.text + ' 답 없음' : it.text; }
function dueFromKind(k) {
  var n = now();
  if (k === '1h') return { due: n + HOUR, day: 0 };
  if (k === 'today') return { due: endOfDay(n), day: 1 };
  if (k === 'tomorrow') return { due: endOfDay(n + DAY), day: 1 };
  if (k === '3d') return { due: endOfDay(n + 3 * DAY), day: 1 };
  return { due: 0, day: 0 };
}
/* 기한 딱지: {label, cls} 또는 null */
function dueChip(it) {
  return null;
  var n = now();
  if (it.side === 'done') return null;
  if (!it.due) {
    if (it.side === 'wait') { var q = Math.floor((n - (it.m || it.c || n)) / DAY); if (q >= 3) return { label: q + '일째 조용함', cls: '' }; }
    return null;
  }
  var wait = it.side === 'wait';
  if (n > it.due) return { label: (it.day ? dayDiff(n, it.due) + '일' : agoText(n - it.due)) + ' 지남', cls: 'red' };
  var dd = dayDiff(it.due, n), tm = it.day ? '' : ' ' + fmtHM(it.due), suf = wait ? '까지' : '';
  if (dd === 0) return { label: '오늘' + tm + suf, cls: 'amber' };
  if (dd === 1) return { label: '내일' + tm + suf, cls: wait ? 'line' : 'amber' };
  return { label: fmtMD(it.due) + tm + suf, cls: 'line' };
}
/* 손으로 끌어 정한 순서: it.ord(그 칸 안 순번) + it.os(그 순번을 정한 칸). 칸이 바뀌면 순번은 안 씀 */
function ordOf(it) { var k = colKey(it); return it.ord != null && (it.os === k || (it.os === 'wait' && k !== 'me' && showSide(it) === 'wait')) ? it.ord : null; }   // os 'wait' = 칸을 나누기 전에 정한 순서
function sortItems(a) {
  return a.slice().sort(function (x, y) {
    var ox = ordOf(x), oy = ordOf(y);
    if (ox != null && oy != null && ox !== oy) return ox - oy;
    if ((ox != null) !== (oy != null)) return ox != null ? -1 : 1;
    var lx = isLate(x) ? 0 : 1, ly = isLate(y) ? 0 : 1;
    if (lx !== ly) return lx - ly;
    var dx = x.due || 9e15, dy = y.due || 9e15;
    if (dx !== dy) return dx - dy;
    return (x.c || 0) - (y.c || 0);
  });
}
function caseItems(caseId) {
  var me = [], wait = [], done = [];
  itemsOf(caseId).forEach(function (it) { var s = showSide(it); (s === 'me' ? me : s === 'wait' ? wait : done).push(it); });
  done.sort(function (a, b) { return (b.doneAt || 0) - (a.doneAt || 0); });
  var W = function (a, k) { return a.filter(function (i) { return whoOf(i) === k; }); };
  var o = { me: sortItems(me), wait: sortItems(wait), done: done, meDone: done.filter(function (i) { return i.prev !== 'wait'; }), waitDone: done.filter(function (i) { return i.prev === 'wait'; }) };
  o.cu = W(o.wait, 'cu'); o.inn = W(o.wait, 'in'); o.cuDone = W(o.waitDone, 'cu'); o.inDone = W(o.waitDone, 'in');
  return o;
}
/* ───────── 고정 메모: 건마다 '이름: 값' 줄 (ETA · 코드 · 담당자처럼 종류가 그때그때 다른 것). c.facts = [{id, k, v}] ───────── */
function factsOf(c) { return Array.isArray(c && c.facts) ? c.facts.filter(function (f) { return f && f.id && ((f.k || '').trim() || (f.v || '').trim()); }) : []; }
var FACT_DEF = ['ETA', '코드', '담당자', 'END USER'];
/* 빌드 64 (사용자: "ETA 날짜가 지나면 왼쪽 목록에서 노란 음영"): 메모 이름이 ETA인 칸의 글에서 날짜를 읽음.
 * 260118 · 20260118 · 2026-01-18 · 26.1.18 · 1/18 · 1월 18일. 날짜가 여럿이면 마지막(가장 최근에 고친 값). 없으면 '' */
function etaOf(c, today) {
  var f = factsOf(c).filter(function (x) { return /^\s*eta\s*$/i.test(x.k || ''); }).pop(); if (!f) return '';
  var v = String(f.v || ''), out = '', m, re = /(\d{4}[-.\/]\d{1,2}[-.\/]\d{1,2}|\d{2}[-.\/]\d{1,2}[-.\/]\d{1,2}|\d{1,2}\s*월\s*\d{1,2}\s*일?|\d{1,2}\/\d{1,2}|\d{8}|\d{6})/g;
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; }, ok = function (y, mo, d) { var t = new Date(y, mo - 1, d); return t.getFullYear() === y && t.getMonth() === mo - 1 && t.getDate() === d ? y + '-' + p2(mo) + '-' + p2(d) : ''; };
  while ((m = re.exec(v))) {
    var x = m[1], r = '', pre = v.charAt(m.index - 1), post = v.charAt(m.index + x.length);
    if (/\d/.test(pre) || /\d/.test(post)) continue;
    if (/^\d{8}$/.test(x)) r = ok(+x.slice(0, 4), +x.slice(4, 6), +x.slice(6));
    else if (/^\d{6}$/.test(x)) r = ok(2000 + +x.slice(0, 2), +x.slice(2, 4), +x.slice(4));
    else r = parseDateIn(x, today) || '';
    if (r) out = r;
  }
  return out;
}
function etaPast(c, today) { var e = etaOf(c, today); if (!e) return false; var t = new Date(today || Date.now()); return e < t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }
/* END USER: 고정 메모에 'END USER: 이름'으로 적은 것. 적혀 있으면 그 건에서 업체는 AGENT(중간 상대)라는 뜻 */
function isEuKey(k) { return /^(end[\s-]*user|엔드\s*유저|최종\s*고객)$/i.test((k || '').trim()); }
function euOf(c) { var f = factsOf(c).filter(function (x) { return isEuKey(x.k) && (x.v || '').trim(); })[0]; return f ? f.v.trim() : ''; }
function factLabels() {
  var n = {}, out;
  Object.keys(IX.cs).forEach(function (k) { factsOf(IX.cs[k]).forEach(function (f) { var kk = (f.k || '').trim(); if (kk) n[kk] = (n[kk] || 0) + 1; }); });
  out = Object.keys(n).sort(function (a, b) { return n[b] - n[a] || a.localeCompare(b); });
  FACT_DEF.forEach(function (d) { if (out.indexOf(d) < 0) out.push(d); });
  return out.slice(0, 6);
}
/* "ETA: 1/18" → {k:'ETA', v:'1/18'}. 써 본 이름으로 시작하면 콜론 없이도 나눔. 못 나누면 이름 없는 메모 */
function parseFact(t) {
  t = keepText(t); if (!t) return null;
  var m = /^([^:：]{1,16})[:：]\s*(.*)$/.exec(t);
  if (m && !/^\d+$/.test(m[1].trim()) && !/^\/\//.test(m[2])) return { k: m[1].trim(), v: m[2].trim() };
  var ls = factLabels().sort(function (a, b) { return b.length - a.length; });
  for (var i = 0; i < ls.length; i++) if (t.length > ls[i].length + 1 && t.slice(0, ls[i].length).toLowerCase() === ls[i].toLowerCase() && t.charAt(ls[i].length) === ' ') return { k: ls[i], v: t.slice(ls[i].length + 1).trim() };
  return { k: '', v: t };
}
function isDim(c, ci) { return false; }

/* 글에서 날짜·시간 읽기: "수주검토 회의 내일 10:30" → {text:'수주검토 회의', due, day} */
function parseDue(text) {
  return null;   // 글에서 날짜를 읽어 기한으로 잡던 것: 기한을 빼면서 끔
  var n = now(), t = text, date = null, time = null, m;
  m = /(^|\s)(오늘|내일|모레)(?=\s|$)/.exec(t);
  if (m) { date = d0(n) + { '오늘': 0, '내일': 1, '모레': 2 }[m[2]] * DAY; t = t.replace(m[0], ' '); }
  else {
    m = /(^|\s)(\d{1,2})\/(\d{1,2})(?=\s|$)/.exec(t) || /(^|\s)(\d{1,2})월\s?(\d{1,2})일(?=\s|$)/.exec(t);
    if (m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31) {
      var d = new Date(n); d.setHours(0, 0, 0, 0); d.setMonth(+m[2] - 1, +m[3]);
      if (d.getTime() < d0(n) - 180 * DAY) d.setFullYear(d.getFullYear() + 1);
      date = d.getTime(); t = t.replace(m[0], ' ');
    }
  }
  m = /(^|\s)(오전|오후)?\s?(\d{1,2}):(\d{2})(?=\s|$)/.exec(t) || /(^|\s)(오전|오후)?\s?(\d{1,2})시(?:\s?(\d{1,2})분)?(?=\s|$)/.exec(t);
  if (m && +m[3] <= 24 && (+m[4] || 0) < 60) {
    var h = +m[3]; if (m[2] === '오후' && h < 12) h += 12; if (m[2] === '오전' && h === 12) h = 0;
    time = h * HOUR + (+m[4] || 0) * MIN; t = t.replace(m[0], ' ');
  }
  if (date == null && time == null) return null;
  t = t.replace(/\s+/g, ' ').trim();
  if (!t) return null;
  if (time == null) return { text: t, due: endOfDay(date), day: 1 };
  return { text: t, due: (date == null ? d0(n) : date) + time, day: 0 };
}
function dueLabel(due, day) { return day ? dayWord(due) : fmtWhen(due); }

/* ───────── 틀을 고쳤을 때 건에 반영 ───────── */
function usedRecords(c, stepId) {
  return itemsOf(c.id).some(function (i) { return i.stepId === stepId; }) || logsOf(c.id).some(function (l) { return l.stepId === stepId && l.from !== 'sys'; });
}
function applyTemplate(tpl, oldSteps) {
  var oldIds = {}; oldSteps.forEach(function (s) { oldIds[s.id] = 1; });
  var newIdx = {}; tpl.steps.forEach(function (s, i) { newIdx[s.id] = i; });
  Object.keys(IX.cs).forEach(function (k) {
    var c = IX.cs[k]; if (c.tplId !== tpl.id) return;
    var by = {}; c.steps.forEach(function (s) { if (s.tid) by[s.tid] = s; });
    // 틀 순서에서 가장 뒤에 있는 '지나간' 단계 위치
    var passed = -1; tpl.steps.forEach(function (t, i) { var s = by[t.id]; if (s && (s.st === 'done' || s.st === 'doing')) passed = i; });
    var out = tpl.steps.map(function (t, i) {
      var s = by[t.id];
      if (s) { if (!s.own) { s.no = t.no; s.name = t.name; s.phase = t.phase; s.star = t.star; s.note = t.note; } delete s.orphan; return s; }
      var st = 'todo';
      if (t.splitFrom && by[t.splitFrom]) { var o = by[t.splitFrom].st; st = (o === 'done' || o === 'skip') ? o : 'todo'; }
      else if (i < passed) st = 'skip';
      return { id: uid(), tid: t.id, no: t.no, name: t.name, phase: t.phase, star: t.star, note: t.note, st: st };
    });
    // 이 건에만 있던 단계와, 틀에서 빠졌지만 기록이 붙은 단계는 앞 이웃 뒤에 남김
    var prev = null;
    c.steps.forEach(function (s) {
      var linked = s.tid && newIdx[s.tid] != null;
      if (linked) { prev = s; return; }
      var gone = s.tid && oldIds[s.tid];
      if (gone) { if (!(usedRecords(c, s.id) || s.st === 'done' || s.st === 'doing')) return; s.orphan = 1; }
      var at = prev ? out.indexOf(prev) + 1 : 0;
      out.splice(at, 0, s); prev = s;
    });
    c.steps = out; touch('cases', c);
  });
}

/* ───────── 이 기기 저장소 ───────── */
function lsGet(k, def) { try { var v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }

var mode = lsGet('sj_mode', '');            // 'google' | 'local' | ''
var auth = lsGet('sj_auth', {}) || {};      // {token, exp, email, sub, scope, fail}
var syncInfo = {};                          // {fileId, rev, dirty}
var SY = { state: 'off', at: 0, msg: '' };  // 화면에 보이는 저장 상태
var saveFail = false;
function who() { return mode === 'google' && auth.sub ? auth.sub : 'local'; }
function docKey() { return 'sj_doc:' + who(); }
function loadLocal() {
  doc = normDoc(lsGet(docKey(), null));
  syncInfo = mode === 'google' && auth.sub ? (lsGet('sj_sync:' + auth.sub, {}) || {}) : {};
  reindex();
}
function saveSyncInfo() { if (mode === 'google' && auth.sub) lsSet('sj_sync:' + auth.sub, syncInfo); }
var mutSeq = 0;
function persist() {
  mutSeq++;
  saveFail = !lsSet(docKey(), doc);
  if (mode === 'google') { syncInfo.dirty = true; saveSyncInfo(); syncSoon(1500); }
}

/* ───────── 되돌리기 ───────── */
var undoStack = [], redoStack = [];
function snapshot() { undoStack.push(JSON.stringify(doc)); if (undoStack.length > 30) undoStack.shift(); redoStack = []; }
function undo() {
  var s = undoStack.pop(); if (!s) return false;
  redoStack.push(JSON.stringify(doc)); restoreDoc(s); return true;
}
function redo() {
  var s = redoStack.pop(); if (!s) return false;
  undoStack.push(JSON.stringify(doc)); restoreDoc(s); return true;
}
function restoreDoc(s) {
  var prev = JSON.parse(s), t = now();
  COLLS.forEach(function (c) {
    var pm = {}; prev[c].forEach(function (r) { pm[r.id] = r; });
    var cm = {}; doc[c].forEach(function (r) { cm[r.id] = r; });
    var out = prev[c].map(function (r) { var cur = cm[r.id]; if (!cur || JSON.stringify(cur) !== JSON.stringify(r)) { r.u = t; } return r; });
    doc[c].forEach(function (r) { if (!pm[r.id]) { r.del = 1; r.u = t; out.push(r); } });
    doc[c] = out;
  });
  reindex(); persist();
}
/* 자료를 바꾸는 모든 일은 여기로: change(function(){...}, '되돌릴 때 보일 말') */
function change(fn, label) {
  snapshot();
  fn();
  reindex(); if (typeof pohAutoFill === 'function' && pohAutoFill()) reindex();
  if (typeof wkLogAfter === 'function') wkLogAfter(undoStack[undoStack.length - 1]);   // 금주 변경사항(63-wk.js): 바뀌기 전 자료와 견줘 바뀐 칸을 기록(같은 되돌리기 한 번)
  persist();   // 선적 항차 모델 · 수량 자동(55-pohead.js), 같은 되돌리기 한 번에
  if (label) toast(label, true);
  render(); udShow();   // 3초 "뒤로 · 앞으로" (32-undobar.js)
}

/* ───────── 구글 로그인: 팝업(Google Identity Services 토큰 창) ─────────
 * 예전 '주소 이동 + 돌아올 때 주소에 #access_token' 방식은 크롬이 '위험한 사이트'로 막는 일이 생겨 바꿈(12/17).
 * 창이 열리려면 누름(클릭) 안에서 바로 불러야 해서, 구글 스크립트는 앱을 열 때 미리 받아 둠 */
var APP_URL = location.origin + location.pathname.replace(/index\.html$/, '');
var SCOPES = 'https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/userinfo.email';
var NEED_SCOPE = 'auth/drive.appdata';
function tokenOk() { return !!auth.token && now() < (auth.exp || 0) - 60000; }
function saveAuth() { lsSet('sj_auth', auth); }
function gisReady() { return !!(window.google && google.accounts && google.accounts.oauth2); }
function gisLoad(cb) {
  if (gisReady()) { if (cb) cb(true); return; }
  var s = document.querySelector('script[data-gis]');
  if (!s) { s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.setAttribute('data-gis', '1'); document.head.appendChild(s); }
  if (cb) { s.addEventListener('load', function () { cb(gisReady()); }); s.addEventListener('error', function () { cb(false); }); }
}
function authGo(prompt, hint, mark) {
  var go = function (ok) {
    if (!ok) { authBack({ error: 'network', mark: mark }); return; }
    var o = { client_id: CFG.clientId, scope: SCOPES, include_granted_scopes: true, prompt: prompt || '',
      callback: function (r) { authBack(r && r.access_token ? { access_token: r.access_token, expires_in: r.expires_in, scope: r.scope || '', mark: mark } : { error: (r && r.error) || 'fail', mark: mark }); },
      error_callback: function (e) { var t = e && e.type; authBack({ error: t === 'popup_closed' ? 'access_denied' : t === 'popup_failed_to_open' ? 'popup' : t || 'fail', mark: mark }); } };
    if (hint) o.login_hint = hint;
    try { google.accounts.oauth2.initTokenClient(o).requestAccessToken(); } catch (x) { authBack({ error: 'fail', mark: mark }); }
  };
  if (gisReady()) go(true); else gisLoad(go);
}
function login() { closeFloat(); lsSet('sj_mode_from', mode); authGo('select_account', '', 'login'); }
function relogin() { closeFloat(); authGo(auth.fail === 'scope' ? 'consent' : '', auth.email || '', 'login'); }
/* 구글 토큰은 1시간마다 끝남. 다시 받는 창(팝업)은 사람이 누른 순간에만 열려서, 누름 없이 부르면 막혀 '구글 연결이 끊겼어' 띠가 떴음(12/18 사용자 그림).
 * → 누름 없이 열지 않고(저장 대기로 둠), 끝났거나 10분 안에 끝날 때 다음 클릭(글 쓰는 칸 누름 제외)에서 조용히 다시 받음(prompt none: 고를 것이 없으면 창이 바로 닫힘).
 * 그래도 안 되면(구글이 다시 고르라 함 등) 그때만 띠 + "다시 로그인" */
function renewDue() { return mode === 'google' && !!auth.sub && auth.fail !== 'scope' && (!auth.token || now() > (auth.exp || 0) - 10 * MIN); }
document.addEventListener('pointerdown', function (e) {
  if (!renewDue() || !gisReady() || e.button > 0 || ui.modal) return;
  var t = e.target; if (t && t.closest && t.closest('textarea,input,select,[contenteditable],[data-a="relogin"],[data-a="login"],[data-a="logout"]')) return;
  var last = lsGet('sj_silent_at', 0); if (Date.now() - last < MIN) return;   // 실패해도 1분에 한 번만
  lsSet('sj_silent_at', Date.now()); saveUi();
  authGo('none', auth.email || '', 'none');
}, true);
function logout() {
  var t = auth.token;
  if (auth.sub && !syncInfo.dirty) { lsDel('sj_doc:' + auth.sub); lsDel('sj_sync:' + auth.sub); }
  auth = {}; saveAuth(); mode = ''; lsSet('sj_mode', '');
  if (t) { try { fetch('https://oauth2.googleapis.com/revoke?token=' + encodeURIComponent(t), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }).catch(function () {}); } catch (e) {} }
  undoStack = []; redoStack = []; loadLocal(); ui.sel = ''; SY.state = 'off'; render();
}
/* 예전 주소 이동 방식으로 돌아온 주소(#access_token=…)가 남아 있으면 읽고 바로 지움 */
function authReturn() {
  if (!/(^|[#&])(access_token|error)=/.test(location.hash)) return null;
  var h = {};
  location.hash.slice(1).split('&').forEach(function (p) { var i = p.indexOf('='); if (i > 0) h[decodeURIComponent(p.slice(0, i))] = decodeURIComponent(p.slice(i + 1).replace(/\+/g, ' ')); });
  history.replaceState(null, '', location.pathname + location.search);
  var st = null; try { st = sessionStorage.getItem('sj_state'); sessionStorage.removeItem('sj_state'); } catch (e) {}
  var ost = lsGet('sj_ost', null); lsDel('sj_ost');
  if (ost && !(ost.s && Date.now() - ost.t < 10 * MIN)) ost = null;
  var okState = h.state && ((st && h.state === st) || (ost && h.state === ost.s));
  if (!okState) return { error: 'state' };
  h.mark = ost ? ost.m : '';
  return h;
}
function userinfo() {
  return fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + auth.token } })
    .then(function (r) { if (!r.ok) throw { status: r.status }; return r.json(); });
}

/* ───────── 구글 드라이브 (숨은 앱 폴더의 파일 하나) ───────── */
var FILE_NAME = 'suju-board.json';
var DRIVE = 'https://www.googleapis.com/drive/v3/files';
var UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';
function gapi(url, opt) {
  opt = opt || {};
  opt.headers = opt.headers || {};
  opt.headers.Authorization = 'Bearer ' + auth.token;
  return fetch(url, opt).then(function (r) {
    if (r.ok) return r.status === 204 ? null : r.json();
    return r.text().then(function (t) {
      var j = null; try { j = JSON.parse(t); } catch (e) {}
      var reason = '', msg = '';
      try { reason = (j.error.errors && j.error.errors[0] && j.error.errors[0].reason) || j.error.status || ''; msg = j.error.message || ''; } catch (e) {}
      throw { status: r.status, reason: reason, msg: msg };
    });
  }, function () { throw { net: true }; });
}
function multipart(metaObj, content) {
  var b = 'hc' + uid();
  return {
    type: 'multipart/related; boundary=' + b,
    body: '--' + b + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + JSON.stringify(metaObj) + '\r\n--' + b + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + content + '\r\n--' + b + '--'
  };
}
function driveList() {
  return gapi(DRIVE + '?spaces=appDataFolder&pageSize=20&orderBy=createdTime&fields=' + encodeURIComponent('files(id,name,appProperties,createdTime)') + '&q=' + encodeURIComponent("name = '" + FILE_NAME + "' and trashed = false"))
    .then(function (j) { return j.files || []; });
}
function driveRead(id) { return gapi(DRIVE + '/' + id + '?alt=media'); }
function driveMeta(id) { return gapi(DRIVE + '/' + id + '?fields=id,appProperties,trashed'); }
function driveCreate(d, rev) {
  var m = multipart({ name: FILE_NAME, parents: ['appDataFolder'], appProperties: { rev: String(rev) } }, JSON.stringify(d));
  return gapi(UPLOAD + '?uploadType=multipart&fields=id,appProperties', { method: 'POST', headers: { 'Content-Type': m.type }, body: m.body });
}
function driveWrite(id, d, rev) {
  var m = multipart({ appProperties: { rev: String(rev) } }, JSON.stringify(d));
  return gapi(UPLOAD + '/' + id + '?uploadType=multipart&fields=id,appProperties', { method: 'PATCH', headers: { 'Content-Type': m.type }, body: m.body });
}
function driveDelete(id) { return gapi(DRIVE + '/' + id, { method: 'DELETE' }); }

var syncBusy = false, syncAgain = false, syncTimer = 0, lastPull = 0, backoff = 0;
function syncSoon(ms) { clearTimeout(syncTimer); syncTimer = setTimeout(syncNow, ms == null ? 0 : ms); }
function setSY(state, msg) { var was = SY.state; SY.state = state; SY.msg = msg || ''; if (state === 'ok') SY.at = now(); paintSync(); if (was !== state && (/^(auth|noapi|err)$/.test(state) || /^(auth|noapi|err)$/.test(was))) later(); }   // 위 알림 띠가 바뀌면 화면도 다시 그림
/* 받은 자료를 지금 자료에 합침. 화면이 바뀌면 true */
function absorb(remote) {
  var merged = mergeDocs(doc, normDoc(remote));
  var changed = !sameDoc(merged, doc);
  if (changed) { doc = merged; reindex(); lsSet(docKey(), doc); undoStack = []; redoStack = []; }
  return changed;
}
function syncNow() {
  if (mode !== 'google' || !auth.sub) return;
  if (syncBusy) { syncAgain = true; return; }
  if (!tokenOk()) {
    if (auth.fail && auth.fail !== 'popup') { setSY('auth'); return; }   // 'popup' = 누름 없이 창이 막힌 것(옛 빌드) → 띠 대신 저장 대기, 다음 클릭에 조용히 받음
    setSY(syncInfo.dirty ? 'wait' : SY.state === 'off' ? 'wait' : SY.state);
    return;
  }
  syncBusy = true; syncAgain = false;
  if (syncInfo.dirty) setSY('busy');
  var seq = mutSeq, redraw = false, sub = auth.sub;
  var p = syncInfo.fileId
    ? driveMeta(syncInfo.fileId).then(function (m) { if (m.trashed) throw { status: 404 }; return [m]; })
        .catch(function (e) { if (e.status === 404) { syncInfo.fileId = ''; syncInfo.rev = 0; return driveList(); } throw e; })
    : driveList();
  p.then(function (files) {
    if (auth.sub !== sub) throw { stale: true };
    if (!files.length) {
      purge(doc);
      return driveCreate(doc, 1).then(function (f) { syncInfo.fileId = f.id; syncInfo.rev = 1; });
    }
    var main = files[0], extra = files.slice(1);
    var rrev = Number(main.appProperties && main.appProperties.rev) || 0;
    var needRead = syncInfo.fileId !== main.id || rrev !== syncInfo.rev || extra.length;
    var chain = Promise.resolve();
    if (needRead) {
      [main].concat(extra).forEach(function (f) {
        chain = chain.then(function () { return driveRead(f.id); }).then(function (remote) { if (absorb(remote)) redraw = true; });
      });
      if (extra.length) chain = chain.then(function () { syncInfo.dirty = true; });
    }
    return chain.then(function () {
      if (auth.sub !== sub) throw { stale: true };
      syncInfo.fileId = main.id;
      if (!syncInfo.dirty && !redraw) { syncInfo.rev = rrev; return; }
      // 이 기기에만 있는 줄이 있을 때만 올림
      if (!syncInfo.dirty && needRead) { syncInfo.rev = rrev; return; }
      purge(doc);
      return driveWrite(main.id, doc, rrev + 1).then(function () {
        syncInfo.rev = rrev + 1;
        return Promise.all(extra.map(function (f) { return driveDelete(f.id).catch(function () {}); }));
      });
    });
  }).then(function () {
    if (seq === mutSeq) syncInfo.dirty = false;
    saveSyncInfo(); lastPull = now(); backoff = 0;
    syncBusy = false; setSY('ok');
    if (redraw) { if (typing()) pendingRender = true; else render(); }
    if (syncAgain || syncInfo.dirty) syncSoon(800);
    if (lsGet('sj_adopt', 0)) offerAdopt();
  }).catch(function (e) {
    syncBusy = false; saveSyncInfo();
    if (e && e.stale) return;
    if (e && e.net) { setSY('wait', '인터넷 연결을 기다리는 중'); backoff = Math.min((backoff || 15000) * 2, 5 * MIN); syncSoon(backoff); return; }
    if (e && e.status === 401) { auth.token = ''; saveAuth(); setSY('wait'); return; }   // 다음 클릭에 조용히 다시 받음
    if (e && e.status === 403 && /accessNotConfigured|SERVICE_DISABLED/i.test(e.reason + ' ' + e.msg) || (e && /has not been used|is disabled/i.test(e.msg || ''))) { setSY('noapi'); render(); return; }
    if (e && e.status === 403 && /insufficient|scope/i.test(e.reason + ' ' + e.msg)) { auth.fail = 'scope'; saveAuth(); setSY('auth'); render(); return; }
    if (e && (e.status === 429 || e.status >= 500 || e.status === 403)) { setSY('wait', '구글이 잠깐 바빠. 다시 해볼게'); backoff = Math.min((backoff || 15000) * 2, 5 * MIN); syncSoon(backoff); return; }
    setSY('err', '저장 중 문제가 생겼어' + (e && e.status ? ' (' + e.status + ')' : '')); render();
  });
}
/* 로그인 없이 쓰던 자료가 이 기기에 있으면 계정 자료에 합칠지 한 번 물음 */
function offerAdopt() {
  lsDel('sj_adopt');
  var loc = lsGet('sj_doc:local', null);
  if (!loc) return;
  loc = normDoc(loc);
  var n = loc.cases.filter(function (c) { return !c.del; }).length + loc.items.filter(function (c) { return !c.del; }).length;
  if (!n) return;
  ui.modal = { type: 'adopt', n: loc.cases.filter(function (c) { return !c.del; }).length };
  render();
}
function adoptLocal() {
  var loc = normDoc(lsGet('sj_doc:local', null));
  change(function () { doc = mergeDocs(doc, loc); }, '이 PC 자료를 합쳤어');
}

/* ───────── 내보내기 · 가져오기 ───────── */
function exportFile() {
  var d = new Date(now());
  var name = 'suju-' + ymd(now()).replace(/-/g, '') + '-' + p2(d.getHours()) + p2(d.getMinutes()) + '.json';
  var m = meta(); m.lastExport = now(); touch('meta', m); persist();
  var blob = new Blob([JSON.stringify({ app: 'hangcha', exportedAt: now(), doc: doc }, null, 1)], { type: 'application/json' });
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  toast('파일로 내보냈어: ' + name); render();
}
function readImport(file, cb) {
  if (!file) return;
  if (file.size > 20 * 1024 * 1024) { cb('파일이 너무 커 (20MB 넘음)'); return; }
  var fr = new FileReader();
  fr.onload = function () {
    try {
      var j = JSON.parse(fr.result), d = j && j.doc ? j.doc : j;
      if (!d || typeof d !== 'object' || !Array.isArray(d.cases) || !Array.isArray(d.companies)) throw 0;
      cb(null, normDoc(d));
    } catch (e) { cb('수주 보드에서 내보낸 파일이 아니야'); }
  };
  fr.onerror = function () { cb('파일을 못 읽었어'); };
  fr.readAsText(file);
}
function importMerge(d) { WK_SKIP = 1; try { change(function () { doc = mergeDocs(doc, d); }, '가져온 자료를 합쳤어'); } finally { WK_SKIP = 0; } }   // 가져오기는 금주 변경사항에 안 셈
function importReplace(d) {
  if (SJ) lsSet('sj_doc_backup_' + ymd(now()), doc);   // 신규 수주: 통째로 바꾸기 전 자료를 이 PC에 한 벌 남김
  WK_SKIP = 1; try { change(function () {
    var t = now();
    COLLS.forEach(function (c) {
      var keep = {}; d[c].forEach(function (r) { keep[r.id] = 1; r.u = t; });
      doc[c].forEach(function (r) { if (!keep[r.id] && !r.del && c !== 'meta') { r.del = 1; r.u = t; d[c].push(r); } });
    });
    doc = mergeDocs(emptyDoc(), d);
  }, '가져온 자료로 바꿨어'); } finally { WK_SKIP = 0; }   // 가져오기는 금주 변경사항에 안 셈
}

/* ───────── 화면 상태 ───────── */
var ui = { tab: 'board', sel: '', add: null, openItem: '', showDone: false, selStep: '', logFilter: 'all', modal: null, menu: false, pop: null, logAdd: { from: 'memo', text: '' }, showClosed: false };
var rendering = false, pendingRender = false, lastKey = 0, composing = false;
(function () { var s = lsGet('sj_ui', null); if (s) { ui.tab = 'board'; ui.sel = s.sel || ''; ui.sideTab = s.sideTab === 'notes' ? 'notes' : 'items'; ui.fold = s.fold && typeof s.fold === 'object' ? s.fold : {}; ui.coFold = s.coFold && typeof s.coFold === 'object' ? s.coFold : {}; ui.railOpen = s.railOpen && typeof s.railOpen === 'object' ? s.railOpen : {}; ui.zoom = +s.zoom || 0; } })();
function saveUi() { lsSet('sj_ui', { tab: ui.tab, sel: ui.sel, sideTab: ui.sideTab, fold: ui.fold || {}, coFold: ui.coFold || {}, railOpen: ui.railOpen || {}, zoom: ui.zoom || 0 }); }
function typing() {
  var a = document.activeElement;
  if (!a || !/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.type === 'checkbox') return false;
  return composing || Date.now() - lastKey < 20000;
}
function svgIco(d, sz, sw) { return '<svg class="ico" width="' + (sz || 16) + '" height="' + (sz || 16) + '" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
var CLOCK = svgIco('<circle cx="8" cy="8" r="6.25"></circle><path d="M8 4.5V8l2.25 1.5"></path>');
var ICO = {
  plus: svgIco('<path d="M8 3.5v9M3.5 8h9"></path>', 14, 1.7),
  minus: svgIco('<path d="M3.5 8h9"></path>', 14, 1.7),
  x: svgIco('<path d="M4 4l8 8M12 4l-8 8"></path>', 14, 1.6),
  trash: svgIco('<path d="M2.8 4.3h10.4M6.3 4.3V3a.9.9 0 0 1 .9-.9h1.6a.9.9 0 0 1 .9.9v1.3M4.2 4.3l.6 8.4a1.2 1.2 0 0 0 1.2 1.1h4a1.2 1.2 0 0 0 1.2-1.1l.6-8.4M6.7 7v4.2M9.3 7v4.2"></path>', 14, 1.4),
  more: '<svg class="ico" width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="3" cy="8" r="1.4"></circle><circle cx="8" cy="8" r="1.4"></circle><circle cx="13" cy="8" r="1.4"></circle></svg>',
  note: svgIco('<path d="M10.8 2.7l2.5 2.5L6 12.5l-3.2.7.7-3.2z"></path>', 14),
  memo: svgIco('<path d="M3 4.5h10M3 8h10M3 11.5h6"></path>', 14, 1.6),
  sub: svgIco('<path d="M3.5 2.5v6.5h5"></path><path d="M11.5 6.5v5M9 9h5"></path>', 14, 1.6),
  mail: svgIco('<rect x="2" y="3.5" width="12" height="9" rx="1.5"></rect><path d="M2.5 4.5L8 8.8l5.5-4.3"></path>'),
  pmP: '<svg class="ico" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5"></path></svg>',   // 접힘: ›
  pmM: '<svg class="ico" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"></path></svg>'    // 펼침: ⌄
};
var FROM = { cu: ['고객 → 우리', 'cu'], us: ['우리 → 고객', 'us'], 'in': ['내부', 'in'], memo: ['메모', 'memo'], sys: ['완료 표시', 'line'] };
function fromChip(f, short) { var x = FROM[f] || FROM.memo; return '<span class="chip ' + x[1] + '">' + (short && f === 'cu' ? '고객' : x[0]) + '</span>'; }
function whoChip(w) { return w === 'cu' ? '<span class="chip cu">고객</span>' : w === 'in' ? '<span class="chip in">내부</span>' : ''; }
function chipHtml(c) { return c ? '<span class="chip ' + c.cls + '">' + esc(c.label) + '</span>' : ''; }
function ddText(c) {
  if (c.kind === 'voy' && !isLot(c)) {
    var ls = lotsOfOrder(c).filter(function (x) { return !x.closed && stageState(x) !== 'end'; });
    if (lotsOfOrder(c).length) { if (!ls.length) return '모든 항차 끝'; var nx = ls[0]; var nr = parseRdd(nx.date); if (!nr) return '다음 ' + nx.name + ' 일정 확인 필요'; if (nr.month) return '다음 ' + nx.name + ' ' + nr.m + '월 중'; var nt = nr.t; var nd = dayDiff(nt, now()); return '다음 ' + nx.name + ' ' + (nd > 0 ? 'D-' + nd : nd === 0 ? 'D-day' : -nd + '일 지남'); }
  }
  if (isLot(c)) {
    if (dateClash(c)) return '반입이 출하보다 빠름';
    var rr = parseRdd(c.date); if (!rr) return '일정 확인 필요';
    var lt = rr.t, ld = dayDiff(lt, now());
    if (rr.month) return ld < 0 && stageState(c) !== 'end' ? rr.m + '월 지남' : '';
    return ld > 0 ? 'D-' + ld : ld === 0 ? 'D-day' : arrivedDone(c) ? '도착함' : -ld + '일 지남';
  }
  if (!c.date) return c.kind === 'voy' ? '일정 확인 필요' : '';
  var r0 = parseRdd(c.date); if (!r0) return ''; if (r0.month) return r0.m + '월 중';
  var t = r0.t;
  var n = dayDiff(t, now());
  return n > 0 ? 'D-' + n : n === 0 ? 'D-day' : '도착함';
}

/* ───────── 그리기 ───────── */
/* 초점이 있는 칸을 다시 그린 뒤에도 찾을 수 있게: data-fk가 없으면 그 칸을 가리키는 속성들로 */
function focusSel(a) {
  if (!a || !a.getAttribute || !/^(INPUT|TEXTAREA)$/.test(a.tagName) || a.type === 'checkbox') return '';
  var s = a.tagName.toLowerCase(), n = 0;
  ['data-c', 'data-e', 'data-i', 'data-id', 'data-f', 'data-case', 'data-k', 'data-p'].forEach(function (k) { var v = a.getAttribute(k); if (v != null && !/["\\\]]/.test(v)) { s += '[' + k + '="' + v + '"]'; if (k !== 'data-c' && k !== 'data-e' && k !== 'data-i') n++; } });
  return n ? s : '';
}
/* 초점 줄 때 화면을 끌어당기지 않음. 화면 밖이면 가장 가까운 만큼만 */
function focusQuiet(el) {
  el.focus({ preventScroll: true });
  var er = el.getBoundingClientRect(); if ((er.bottom > window.innerHeight || er.top < 0) && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
}
function render() {
  /* 누르는 중(mousedown ~ mouseup)에는 화면을 새로 그리지 않음: 그리면 누른 단추가 새 요소로 바뀌어 그 누름(click)이 통째로 사라짐.
   * (칸에 쓰고 바로 다른 ✕ · 체크 · 목록을 누르면 아무 일도 안 일어나던 원인) 미룬 그리기는 누름이 끝난 직후에 */
  if (ptrDown) { ptrRender = true; return; }
  ptrRender = false; NOWC = {};   // 지금 할 일은 그릴 때마다 다시 셈(40-board.js nowLineId)
  pendingRender = false;
  var root = document.getElementById('app');
  var a = document.activeElement, fk = a && a.getAttribute && a.getAttribute('data-fk'), val, s0, s1;
  var fsel = !fk && a && root.contains(a) ? focusSel(a) : '';
  if ((fk || fsel) && !(a.classList && a.classList.contains('pnav'))) { val = a.value; try { s0 = a.selectionStart; s1 = a.selectionEnd; } catch (e) {} }   // 고른 상태(pnav, 글 안 치는 중) 칸은 옛 글을 되살리지 않음 = 되돌리기 · 다시 하기 뒤 화면이 자료와 같게(12/20 사용자 "삭제하고 컨트롤지 하는데 복원이 안 되냐")
  var sc = {};
  [].forEach.call(root.querySelectorAll('[data-sc]'), function (el) { sc[el.getAttribute('data-sc')] = el.scrollTop; if (el.scrollLeft) sc['<' + el.getAttribute('data-sc')] = el.scrollLeft; });
  if (ui.sel && !IX.cs[ui.sel]) ui.sel = '';
  if (ui.openItem && !IX.item[ui.openItem]) ui.openItem = '';
  applyZoom();
  var fl = window.__flipPre || (window.__flip ? flipMeasure(root) : null); window.__flip = false; window.__flipPre = null;
  var html = appHtml(); rendering = true;
  var kept = null;
  try { if (SJ && !TOUCH) kept = patchKeep(root, html); else root.innerHTML = html; lastHtml = html; } finally { rendering = false; }
  /* 12/17 (사용자: "엔터 누를 때마다 화면이 이리 갔다 저리 갔다"): 늘어나는 칸 높이를 먼저 맞춘 뒤 스크롤 자리를 되돌림.
   * 거꾸로 하면 다시 그린 직후 칸이 한 줄 높이라 판이 짧아져 스크롤이 잘리고, 칸이 늘어난 뒤 화면이 튐 */
  if (!SJ && typeof laneFit === 'function') laneFit();   // 원래 앱 세 칸 폭 = 내용만큼 (41-lanes.js). 칸 높이 재기 전에(폭이 바뀌면 줄바꿈도 바뀜)
  autoHAll(root, kept);   // 12/17 버벅임: 칸마다 재고 쓰기를 번갈아 하면 칸 수만큼 화면 배치를 다시 계산함 → 한 번에 재고 한 번에 씀
  if (SJ && typeof apFitHead === 'function') apFitHead();   // 관리표 칸 머리 폭 = 표 칸 폭 (스크롤 되돌리기 전에)
  [].forEach.call(root.querySelectorAll('[data-sc]'), function (el) { var k = el.getAttribute('data-sc'); if (sc[k]) el.scrollTop = sc[k]; if (sc['<' + k]) el.scrollLeft = sc['<' + k]; });   // 가로 = Major PJT 표
  var want = (window.__noFocus ? '' : ui.focus) || fk; ui.focus = '';
  if (want) {
    var el = root.querySelector('[data-fk="' + want + '"]');
    if (el) {
      if (want === fk && val != null && !el.hasAttribute('data-m') && el.type !== 'checkbox' && el.tagName !== 'SELECT') el.value = val;
      focusQuiet(el);
      try { if (want === fk && s0 != null) el.setSelectionRange(s0, s1); else if (el.value != null && el.setSelectionRange) { var q = ui.focusAt != null ? Math.min(ui.focusAt, el.value.length) : el.value.length; el.setSelectionRange(q, q); } } catch (e) {}
      ui.focusAt = null;
    }
  } else if (fsel && !window.__noFocus) {   // data-fk 없는 칸(PO 정보 칸 등)도 다시 그린 뒤 쓰던 글 · 커서 그대로
    var fe = root.querySelector(fsel);
    if (fe) { if (val != null) fe.value = val; fe.focus(); try { if (s0 != null) fe.setSelectionRange(s0, s1); } catch (e) {} }
  }
  var late = 0; Object.keys(IX.item).forEach(function (k) { if (isLate(IX.item[k]) && !IX.cs[IX.item[k].caseId].closed && !tplIsCase(IX.item[k].caseId)) late++; });
  document.title = (late ? '(' + late + ') ' : '') + '수주 보드';
  popFit();
  drawLinks();
  if (typeof spellScan === 'function') spellScan(root);
  if (typeof presPaint === 'function' && !presOn()) presPaint(root);   // 프레젠테이션을 닫았으면 칸을 먼저 되돌림(읽기 전용이 남으면 느낌표가 안 붙음)
  if (typeof bangScan === 'function') bangScan(root);
  if (typeof presPaint === 'function') presPaint(root);   // 프레젠테이션(61-pres.js): 읽기 전용 · 빈 칸 숨김
  [].forEach.call(root.querySelectorAll('select'), function (s) { var o = s.querySelector('option[selected]'); if (o && !o.selected) o.selected = true; });   // 다시 그린 고르는 칸이 옛 선택을 붙잡고 있으면 그린 값으로(새 값이 안 보이던 것)
  delMarkBtn = null; ctxMark();   // 우클릭 메뉴가 열려 있으면 그 대상에 테 (40-board.js)
  if (fl && flipPlay(root, fl)) setTimeout(drawLinks, 230);
}
/* 떠 있는 메뉴가 화면 아래 · 오른쪽으로 넘치면 안으로. 줄 메뉴(data-ay = 그 줄 윗변)는 아래에 자리가 없으면 줄 위쪽에 띄움(대상 줄을 안 가림) */
function popFit() {
  var z = window.ZM || 1;
  [].forEach.call(document.querySelectorAll('.pop'), function (p) {
    var r = p.getBoundingClientRect(), ay = parseFloat(p.getAttribute('data-ay'));
    if (r.bottom > window.innerHeight - 8) p.style.top = Math.max(8, ay >= 0 && ay - r.height - 4 >= 8 ? ay - r.height - 4 : window.innerHeight - 8 - r.height) / z + 'px';
    if (r.right > window.innerWidth - 8) p.style.left = Math.max(8, window.innerWidth - 8 - r.width) / z + 'px';
  });
}
/* 접기 · 펴기 · 옮기기 때 줄들이 순간 이동하지 않고 스르륵 (FLIP: 그리기 전 자리 → 새 자리로 0.2초) */
var FLIP_SEL = '.bd .crow[data-id], .bd .cohr[data-id], .bd .mcard[data-id], .bd .ln[data-id]';
function flipKey(el) { return (el.classList.contains('cohr') ? 'c' : el.classList.contains('crow') ? 'r' : el.classList.contains('mcard') ? 'm' : 'l') + el.getAttribute('data-id'); }
function flipMeasure(root) {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  var m = {}; [].forEach.call(root.querySelectorAll(FLIP_SEL), function (el) { m[flipKey(el)] = el.getBoundingClientRect().top; }); return m;
}
function flipPlay(root, fl) {
  var z = window.ZM || 1, moved = [], trDy = new Map(), vh = innerHeight;
  [].forEach.call(root.querySelectorAll(FLIP_SEL), function (el) {
    var top = el.getBoundingClientRect().top, k = flipKey(el), old = fl[k];
    if (old == null) { if (top < vh + 40 && top > -400) el.classList.add('flin'); return; }
    var dy = old - top, tr = el.classList.contains('ln') ? el.closest('.crow') || el.closest('.mcard') : null;
    if (tr) dy -= trDy.get(tr) || 0; else trDy.set(el, dy);
    if (Math.abs(dy) < 1 || (top > vh + 40 && old > vh + 40)) return;
    el.style.transition = 'none'; el.style.transform = 'translateY(' + dy / z + 'px)'; moved.push(el);
  });
  if (!moved.length) return false;
  void document.body.offsetHeight;
  moved.forEach(function (el) {
    el.style.transition = 'transform .2s cubic-bezier(.2,.7,.2,1)'; el.style.transform = '';
    setTimeout(function () { el.style.transition = ''; }, 240);
  });
  return true;
}
/* 고치는 칸은 글 전체가 줄바꿈돼 한 번에 보이게: 글 길이만큼 높이를 늘림 (옆으로 스크롤 X) */
function autoH(el) { var sc = el.closest && el.closest('[data-sc]'), t = sc ? sc.scrollTop : 0; el.style.height = 'auto'; el.style.height = el.scrollHeight + 2 + 'px'; if (sc && sc.scrollTop !== t) sc.scrollTop = t; }   // 높이를 잠깐 줄였다 늘릴 때 판 스크롤이 튀지 않게
function autoHAll(root, kept) {
  var L = [].slice.call(root.querySelectorAll('textarea.autoh')); if (!L.length) return;
  if (kept && kept.length) L = L.filter(function (el) { for (var g = el.closest('[data-hh]'); g; g = g.parentNode && g.parentNode.closest ? g.parentNode.closest('[data-hh]') : null) if (kept.indexOf(g) >= 0) return false; return true; });   // 그대로 둔 카드(관리표 줄 포함)는 높이도 그대로
  L.forEach(function (el) { el.style.height = 'auto'; });
  var H = L.map(function (el) { return el.scrollHeight; });   // 화면 배치는 여기서 한 번만
  L.forEach(function (el, i) { el.style.height = H[i] + 2 + 'px'; });
}
/* ───────── 바뀐 카드만 다시 그리기 (신규 수주, 12/17 사용자 "추가하고 지우는데 왜 이리 버벅임") ─────────
 * 새 화면 글을 한 번 읽어 두고, 글 지문(data-hh)이 같은 카드는 원래 요소를 그 자리에 그대로 둠(화면 배치 다시 안 함). 나머지만 바꿔 끼움.
 * 창 폭 · 배율이 바뀌면 통째로 새로 그림(칸 높이를 다시 재야 해서) */
function strHash(s) { var h = 5381, i = s.length; while (i) h = (h * 33) ^ s.charCodeAt(--i); return (h >>> 0).toString(36) + s.length.toString(36); }
var pkSize = '';
function patchKeep(root, html) {
  var size = window.innerWidth + 'x' + (window.ZM || 1);
  if (size !== pkSize || !root.querySelector('[data-hh]')) { pkSize = size; root.innerHTML = html; return null; }
  var t = document.createElement('div'); t.innerHTML = html;
  var kept = [];
  try { sync(root, t); } catch (x) { root.innerHTML = html; return null; }   // 지우는 칸의 blur 처리 등으로 꼬이면 통째로
  return kept;
  function sync(o, n) {
    var oc = [].slice.call(o.childNodes), nc = [].slice.call(n.childNodes);
    if (oc.length !== nc.length) { o.replaceChildren.apply(o, nc); return; }
    for (var i = 0; i < nc.length; i++) {
      var a = oc[i], b = nc[i];
      if (a.nodeType !== 1 || b.nodeType !== 1) { if (a.nodeType === b.nodeType && a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; } else o.replaceChild(b, a); continue; }
      var hh = b.getAttribute('data-hh');
      if (hh && a.getAttribute('data-hh') === hh) { kept.push(a); continue; }
      if (!hh && a.tagName === b.tagName && b.querySelector('[data-hh]') && a.querySelector('[data-hh]')) {
        [].slice.call(a.attributes).forEach(function (x) { if (!b.hasAttribute(x.name)) a.removeAttribute(x.name); });
        [].slice.call(b.attributes).forEach(function (x) { if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value); });
        sync(a, b);
      } else o.replaceChild(b, a);
    }
  }
}
/* 저장하면서 글을 다듬은 칸(날짜 10/12 → 2026.10.12, Qty 2대 → 2, 1234 → PO1234): 화면 칸도 바로 그 글로 (사용자 12/18 "창 나갔다 들어와야 바뀜").
 * 원인: Enter · Tab으로 저장하면 render가 쓰던 칸의 친 글을 되살리고, 다음엔 저장값이 같아 다시 그리지도 않아서 친 글이 그대로 남았음 */
function showSaved(sel, v) {
  if (!sel) return;
  [].forEach.call(document.querySelectorAll(sel), function (x) {
    if (x.value == null || x.value === v) return;
    var foc = document.activeElement === x; x.value = v; x.defaultValue = v;
    if (x.classList.contains('autoh')) autoH(x);
    if (foc) try { x.setSelectionRange(v.length, v.length); } catch (e) {}
  });
}
function oneLine(v) { return (v || '').replace(/\s*\n\s*/g, ' ').trim(); }
/* 신규 수주: 줄 글은 Shift+Enter로 넣은 줄바꿈을 살림(원래 앱은 한 줄) */
/* 두 앱 공통: 친 글 그대로 저장(사용자 12/18 "스페이싱 저절로 없애지 마"). 앞뒤 공백 · 연속 공백 · 빈 줄 · 줄바꿈 다 살림, 공백뿐이면 빈 글 */
function keepText(v) { v = String(v == null ? '' : v).replace(/\r\n?/g, '\n'); return v.trim() ? v : ''; }
function lineText(v) { return keepText(v); }
function keepLine(v) { return keepText(String(v == null ? '' : v).replace(/\r?\n/g, ' ')); }   // 이름처럼 한 줄 칸: 붙여 넣은 줄바꿈만 공백으로, 나머지 공백은 그대로
function appHtml() { return !mode ? loginHtml() : headerHtml() + barsHtml() + boardHtml() + (ui.menu ? menuHtml() : '') + (ui.pop ? popHtml() : '') + (ui.modal ? modalHtml() : ''); }
var lastHtml = '';
/* 시간이 흘러서 다시 그릴 때: 쓰는 중이면 미루고, 바뀐 게 없으면 화면을 건드리지 않음 */
function later() { if (typing()) pendingRender = true; else if (appHtml() !== lastHtml) render(); }

/* ───────── 머리줄 ───────── */
function syncHtml() {
  if (mode === 'local') return '<button class="sync off" data-a="menu" title="로그인하면 구글 드라이브에도 저장돼"><i></i>이 PC에만 저장</button>';
  var st = SY.state, cls = st === 'ok' ? '' : st === 'err' || st === 'auth' || st === 'noapi' ? 'err' : 'wait';
  var tx = st === 'ok' ? '저장됨 ' + fmtHM(SY.at) : st === 'busy' ? '저장 중' : st === 'auth' ? '구글 연결 끊김' : st === 'noapi' ? '드라이브 저장 꺼짐' : st === 'err' ? '저장 문제' : (syncInfo.dirty ? '저장 대기' : '확인 중');
  return '<button class="sync ' + cls + '" data-a="menu" title="' + esc(SY.msg || auth.email || '') + '"><i></i>' + tx + '</button>';
}
function paintSync() { var el = document.getElementById('sync'); if (el) el.innerHTML = syncHtml(); }
/* 수주 앱 그림(12/20 새로): 남보라 바탕 + 할 일 세 줄, 맨 위 = 지금 할 일 주황 점 (아이콘 파일은 dev/icons.js가 같은 그림으로 만듦) */
var LOGO = SJ ? '<svg class="logo" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#3730AA"/><circle cx="138" cy="164" r="36" fill="#FF7A45"/><rect x="206" y="140" width="204" height="48" rx="24" fill="#fff"/><circle cx="138" cy="256" r="27" fill="none" stroke="#fff" stroke-width="14" opacity=".78"/><rect x="206" y="232" width="158" height="48" rx="24" fill="#fff" opacity=".78"/><circle cx="138" cy="348" r="27" fill="none" stroke="#fff" stroke-width="14" opacity=".5"/><rect x="206" y="324" width="112" height="48" rx="24" fill="#fff" opacity=".5"/></svg>'
  : '<svg class="logo" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#16115E"/><circle cx="150" cy="176" r="54" fill="#fff"/><circle cx="362" cy="336" r="54" fill="#FF653F"/><path d="M204 176 C270 176 270 336 276 336" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/><path d="M244 300 L284 336 L244 372" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function headerHtml() {
  var n = new Date(now());
  return '<header class="hd"><button class="home" data-a="home" title="처음 화면으로" aria-label="수주 보드, 처음 화면으로">' + LOGO + '<h1>수주 보드</h1></button>' + (SJ ? railTogHtml() : '') +
    '<div class="hr"><span id="sync">' + syncHtml() + '</span>' +
    zoomCtl() + '<button class="btn" data-a="menu" aria-label="더보기" title="더보기">더보기</button></div></header>';
}
function barsHtml() {
  var h = '';
  if (saveFail) h += '<div class="bar red"><strong>이 PC에 저장을 못 했어.</strong><span>브라우저 저장 공간이 꽉 찼거나 막혀 있어. 지금 바로 내보내기로 파일을 받아 둬.</span><button class="btn sp" data-a="export">내보내기</button></div>';
  if (mode === 'google' && SY.state === 'auth') h += '<div class="bar"><strong>구글 연결이 끊겼어.</strong><span>' + (auth.fail === 'scope' ? '드라이브 저장 권한이 빠져 있어. 다시 로그인할 때 체크해 줘.' : '쓰던 내용은 이 PC에 그대로 있어. 다시 로그인하면 드라이브에도 저장돼.') + '</span><button class="btn sp" data-a="relogin">다시 로그인</button></div>';
  if (mode === 'google' && SY.state === 'noapi') h += '<div class="bar"><strong>구글 드라이브 저장이 아직 꺼져 있어.</strong><span>구글 설정에서 Google Drive API를 켜야 해. 그때까지는 이 PC에만 저장돼.</span><button class="btn sp" data-a="syncRetry">다시 해보기</button></div>';
  if (mode === 'google' && SY.state === 'err') h += '<div class="bar red"><strong>' + esc(SY.msg) + '</strong><span>쓰던 내용은 이 PC에 그대로 있어.</span><button class="btn sp" data-a="syncRetry">다시 해보기</button></div>';
  return h;
}
function menuHtml() {
  var ex = meta().lastExport;
  return '<div class="menu" data-stop="1">' +
    (mode === 'google' ? '<div class="mi">' + esc(auth.email || '') + ' 로 로그인함</div>' : '<div class="mi">로그인 없이 이 PC에만 저장 중</div>') +
    (mode === 'local' ? '<button data-a="login">구글로 로그인해서 드라이브에도 저장</button>' : '') +
    '<hr>' +
    '<button data-a="caseNew">PO 추가</button>' +
    '<button data-a="coNew">업체 추가</button>' +
    '<button data-a="people">사람 목록</button>' +
    '<button data-a="companies">업체 관리</button>' +
    '<hr><button data-a="export">파일로 내보내기 <span class="mut">' + (ex ? '마지막 ' + fmtMD(ex) : '내보낸 적 없음') + '</span></button>' +
    '<button data-a="import">파일에서 가져오기</button>' +
    '<button data-a="install">앱으로 설치 <span class="mut">주소창 없이 열기</span></button>' + pcvMenu() +
    (mode === 'google' ? '<hr><button data-a="syncRetry">지금 드라이브와 맞추기</button><button data-a="logout">로그아웃</button>' : '') +
    '<hr><div class="mi"><a href="privacy.html" target="_blank" rel="noopener">개인정보 처리방침</a> · <a href="terms.html" target="_blank" rel="noopener">이용약관</a> · 문의 ' + esc(CFG.contact || '') + '<br>버전 ' + esc(CFG.build) + '</div></div>';
}
function loginHtml() {
  var err = ui.loginErr ? '<div class="chip red err">' + esc(ui.loginErr) + '</div>' : '';
  return '<div class="login"><div class="bx"><h1>' + LOGO + '수주 보드</h1>' +
    '<p class="mut">업체별 PO마다 내 차례와 회신 대기를 한 화면에서 챙기는 판이야.</p>' + err +
    '<button class="btn pri" data-a="login">구글로 로그인</button>' +
    '<p class="tip">구글 로그인은 자료 백업용이야. 자료는 네 구글 드라이브의 숨은 앱 폴더와 이 브라우저에만 저장되고, 비밀번호는 받지 않아.</p>' +
    '<p class="tip">처음 로그인할 때 \'확인되지 않은 앱\' 화면이 나오면 고급 → 이동을 누르면 돼. 구글 심사를 안 받은 개인 앱이라 나오는 화면이야.</p>' +
    '<button class="btn" data-a="localMode">로그인 없이 이 PC에만 저장</button>' +
    '<p class="tip"><a href="privacy.html" target="_blank" rel="noopener">개인정보 처리방침</a> · <a href="terms.html" target="_blank" rel="noopener">이용약관</a> · 문의 ' + esc(CFG.contact || '') + '</p></div></div>';
}

/* ───────── 알림 띠 ───────── */
var toastTimer = 0;
function toast(msg, canUndo) {
  return;   // 사용자 규칙(빌드 35~): 아래 알림은 띄우지 않음. 되돌리기는 Ctrl+Z
  var el = document.getElementById('toast');
  el.innerHTML = '<div class="toast" role="status"><span>' + esc(msg) + '</span>' + (canUndo ? '<button data-a="undo">되돌리기</button>' : '') + '</div>';
  clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.innerHTML = ''; }, canUndo ? 7000 : 3500);
}

/* ───────── 누름·입력 처리 ───────── */
var ACT = {}, CHG = {}, ENT = {};
function closeFloat() { var had = ui.menu || ui.pop; ui.menu = false; ui.pop = null; return had; }
/* 빈 채로 만든 새 줄을 글 없이 두고 나가면 그 빈 줄만 없앰 */
function dropBlankEdit() { var it = IX.item[ui.editItem], el = document.querySelector('[data-fk="tedit"]'); if (!it || it.text || (el && el.value.trim())) return false; ui.editItem = ''; change(function () { removeLine(it, true); }); return true; }
document.addEventListener('click', function (e) {
  var t = e.target;
  if (window.__lpAt && Date.now() - window.__lpAt < 450) { e.preventDefault(); e.stopPropagation(); return; }   // 길게 누른 뒤 따라오는 클릭은 무시
  if (ui.menu || ui.pop) { if (!t.closest('.menu,.pop,.factin,.comemoin') && !t.closest('[data-a="menu"],[data-a="stepPop"],[data-a="logPop"],[data-a="efOpen"],[data-a="factOpen"],[data-a="newCaseOpen"],[data-a="coMemo"],#toast,#udbar')) { closeFloat(); render(); return; } }
  var wasEdit = false;
  if (ui.waitPick && !t.closest('.lwait')) { ui.waitPick = ''; if (!t.closest('[data-a]')) { render(); return; } }
  if (ui.mailIt && !t.closest('.mbox,.lmail')) { ui.mailIt = ''; if (!t.closest('[data-a]')) { render(); return; } }
  if ((ui.pPick || ui.howPick) && !t.closest('.pbox,.pw')) { ui.pPick = ''; ui.howPick = ''; if (!t.closest('[data-a]')) { render(); return; } }
  if (ui.coAdd && !t.closest('.coadd2')) { var ci = document.querySelector('.coinp'); if (ci && ci.value.trim()) { ENT.coAddSave(ci); return; } ui.coAdd = false; if (!t.closest('[data-a]')) { render(); return; } }
  if (ui.editCase && !t.closest('.cedit')) { ui.editCase = ''; wasEdit = true; if (!t.closest('[data-a]')) { render(); return; } }
  if (ui.editItem && !t.closest('.tedit') && !t.closest('input[type=checkbox]') && dropBlankEdit()) return;   // 빌드 72 (사용자: 체크와 칸 만들기는 별개): 체크 칸을 눌렀을 땐 막 만든 빈 줄도 안 없앰
  if (ui.editItem && !t.closest('.tedit')) { ui.editItem = ''; wasEdit = true; if (!t.closest('[data-a]')) { render(); return; } }
  /* 빈 새 줄 쓰는 칸(하위 항목 · 새 줄)이 열린 채 다른 데를 누르면 그 칸은 사라짐. 글이 있으면 위 공통 규칙대로 저장되고 닫힘 */
  if (ui.add && !t.closest('.add,.subadd')) { var ab = document.querySelector('[data-fk="add"]'); if (!ab || !ab.value.trim()) { ui.add = null; if (!t.closest('[data-a]')) { render(); return; } } }
  if (ui.linkFrom && !t.closest('.ln.ltgt,.lnew,.linkbar')) { e.preventDefault(); e.stopPropagation(); ui.linkFrom = ''; render(); return; }   // 연결 모드: 점 말고 다른 데 누르면 바로 끝
  /* 12/17 (사용자: "칠해졌다가도 클릭 한 번 하면 커서로 돌아와야"): 쓰고 있는 칸 안을 누르면 앱은 아무것도 안 함.
   * 바깥 칸(data-a)의 동작이 화면을 다시 그리면 골라 둔 글이 그대로 다시 칠해져 커서가 안 찍혔음 */
  if (!wasEdit && t === document.activeElement && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && t.type !== 'checkbox'))) return;
  var el = t.closest('[data-a]');
  if (!el) { if (blankHit(t)) clearSel(); return; }   // 빈 자리(판 안·밖 어디든) → 고른 줄 풀기
  if (el.classList.contains('crow') && el.getAttribute('data-a') === 'select') { if (blankHit(t, true)) clearSel(); return; }   // 줄의 빈 자리는 고르지 않고 풀기만 (고르기는 이름을 눌러서)
  var fn = ACT[el.getAttribute('data-a')];
  if (fn) { if (el.tagName === 'A') e.preventDefault(); fn(el, e); }
  if (wasEdit && document.querySelector('.tedit,.cedit')) render();   // 다른 곳을 누르면 고치던 칸은 그대로 확정되고 닫힘
});
document.addEventListener('change', function (e) {
  var el = e.target.closest('[data-c]'); if (!el) return;
  var fn = CHG[el.getAttribute('data-c')]; if (fn) fn(el, e);
});
function setPath(path, v) { var p = path.split('.'), o = ui; for (var i = 0; i < p.length - 1; i++) { o = o[p[i]]; if (o == null) return; } o[p[p.length - 1]] = v; }
document.addEventListener('input', function (e) {
  lastKey = Date.now();
  var el = e.target, m = el.getAttribute && el.getAttribute('data-m');
  if (el.classList && el.classList.contains('autoh')) autoH(el);
  if (m) setPath(m, el.type === 'checkbox' ? el.checked : el.value);
  var oi = el.getAttribute && el.getAttribute('data-i'); if (oi && ACT[oi]) ACT[oi](el, e);
});
/* 한글: 마지막 글자를 조합하는 중에 Enter를 치면 브라우저가 그 Enter를 '조합 확정'으로만 넘겨줘(keyCode 229).
 * 그래서 조합이 끝나는 순간에 저장을 대신 실행함. (사파리는 순서가 반대: 조합 끝 → Enter 229) */
/* 앱 전체 규칙: 입력칸에 쓰다가 다른 곳을 누르면(또는 Tab · 창 전환) 그대로 저장 = Enter와 같음. Esc만 취소.
 * 누르는 중에 바로 저장하면 화면이 다시 그려져 누른 단추가 사라지므로, 클릭이 끝난 다음에 저장함. 창(대화상자) 안 칸과 사람 찾기 칸은 제외 */
var pendingCommit = null, escAt = 0, ptrDown = false, ptrRender = false;
function ptrFlush() { if (ptrRender && !ptrDown) render(); }
document.addEventListener('mousedown', function (e) { if (e.button === 0) ptrDown = true; }, true);
document.addEventListener('mouseup', function () { ptrDown = false; setTimeout(function () { commitPending(); ptrFlush(); }, 0); }, true);
/* 창 밖에서 단추를 놓아 mouseup을 못 받은 경우: 단추가 안 눌린 채 움직이거나 창이 초점을 잃으면 풀어 줌 (그리기가 계속 미뤄지지 않게) */
document.addEventListener('mousemove', function (e) { if (ptrDown && !(e.buttons & 1)) { ptrDown = false; ptrFlush(); } }, true);
window.addEventListener('blur', function () { if (ptrDown) { ptrDown = false; setTimeout(ptrFlush, 0); } });
document.addEventListener('focusout', function (e) {
  var el = e.target;
  if (rendering || Date.now() - escAt < 300 || !el.matches || !el.matches('input[data-e],textarea[data-e]')) return;
  if (el.closest('.dlg,.pbox,.mbox') || !(el.value || '').trim()) return;
  var box = el.closest('.add,.pop'); if (box && e.relatedTarget && box.contains(e.relatedTarget)) return;
  pendingCommit = el;
  if (!ptrDown) setTimeout(commitPending, 0);
});
function commitPending() {
  var el = pendingCommit; pendingCommit = null; if (!el) return;
  if (document.contains(el) && document.activeElement === el) return;   // 다시 그 칸으로 돌아옴
  var en = el.getAttribute('data-e'), m = el.getAttribute('data-m'); if (!ENT[en]) return;
  if (m) setPath(m, el.value);
  window.__noFocus = true; try { ENT[en](el); } finally { window.__noFocus = false; ui.focus = ''; }
}
var imeEnter = null, imeTimer = 0, imeFire = 0, compEndAt = 0, entAt = 0;
function fireEnter(el, e) {
  if (!el || !document.contains(el)) return;
  var en = el.getAttribute('data-e'), m = el.getAttribute('data-m');
  if (!en || !ENT[en]) return;
  if (m) setPath(m, el.value);
  ENT[en](el, e);
}
document.addEventListener('compositionstart', function () { composing = true; });
document.addEventListener('compositionend', function (e) {
  composing = false; compEndAt = Date.now();
  var el = imeEnter; imeEnter = null; clearTimeout(imeTimer);
  if (el && el === e.target) imeFire = setTimeout(function () { entAt = Date.now(); fireEnter(el); }, 0);
});
document.addEventListener('keydown', function (e) {
  lastKey = Date.now();
  var el = e.target;
  if (e.key === 'Enter' && el.classList && (el.classList.contains('bin') || el.classList.contains('rin') || el.classList.contains('fin'))) { e.preventDefault(); el.blur(); return; }
  if (e.key === 'Escape' && el.classList && (el.classList.contains('bin') || el.classList.contains('fin'))) { el.value = el.defaultValue; escAt = Date.now(); el.blur(); return; }
  if (e.key === 'Escape' && ui.railEdit) { escAt = Date.now(); if (el.setAttribute) el.setAttribute('data-esc', '1'); var rnc = ui.railEdit.k === 'case' && IX.cs[ui.railEdit.id]; ui.railEdit = null; if (rnc && dropNewCase(rnc)) return; render(); return; }
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && el.classList && el.classList.contains('bmemo') && !el.closest('.comemoin')) { e.preventDefault(); el.blur(); return; }
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && el.closest && el.closest('.pop,.factin,.comemoin')) {   // 메모: Ctrl+Enter = 저장하고 닫기
    e.preventDefault();
    var fe = el.getAttribute && el.getAttribute('data-e'); if (fe && ENT[fe] && (el.value || '').trim()) ENT[fe](el);
    closeFloat(); render(); return;
  }
  if (e.key === 'Escape') {
    escAt = Date.now(); pendingCommit = null;
    if (ui.editItem) { if (dropBlankEdit()) return; ui.editItem = ''; render(); return; }
    if (ui.editCase) { var ec = IX.cs[ui.editCase]; ui.editCase = ''; if (dropNewCase(ec)) return; render(); return; }
    if (ui.coAdd) { ui.coAdd = false; render(); return; }
    if (ui.pPick || ui.howPick) { ui.pPick = ''; ui.howPick = ''; render(); return; }
    if (ui.mailIt) { ui.mailIt = ''; render(); return; }
    if (ui.waitPick) { ui.waitPick = ''; render(); return; }
    if (ui.linkFrom) { ui.linkFrom = ''; render(); return; }
    if (ui.pop && ui.pop.menu) { delete ui.pop.menu; render(); return; }   // 창 위 작은 메뉴(Set-up 상세일정 창 안 느낌표 메뉴)만 먼저
    if (closeFloat()) { render(); return; }
    if (ui.modal) { if (ui.modal.type !== 'tpl' && ui.modal.type !== 'mail') { ui.modal = null; render(); } return; }
    if (ui.add) { ui.add = null; render(); return; }
    if (ui.sel && !(el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) { ui.sel = ''; ui.openItem = ''; ui.drawer = false; saveUi(); render(); return; }
    if (el && el.blur) el.blur();
    return;
  }
  // Ctrl+Z 되돌리기 · Ctrl+Y(또는 Ctrl+Shift+Z) 다시 하기. 글 쓰는 칸 안에서는 브라우저 기본(글자 되돌리기)
  var k = (e.key || '').toLowerCase();
  if ((e.ctrlKey || e.metaKey) && !e.altKey && (k === 'z' || k === 'y') && mode && !ui.modal) {
    var tg = el && el.tagName;
    if ((tg === 'INPUT' && el.type !== 'checkbox' || tg === 'TEXTAREA' || tg === 'SELECT') && !(el.classList && el.classList.contains('pnav'))) return;   // 엑셀식 "고른 상태" 칸(pnav, 글 안 치는 중)에선 앱 되돌리기(사용자 12/19 "+ 누르자마자 Ctrl+Z 안 되잖아")
    e.preventDefault();
    var isRedo = k === 'y' || e.shiftKey;
    if (isRedo ? redo() : undo()) { render(); var tt = document.getElementById('toast'); if (tt) tt.innerHTML = ''; udSync(); }   // 사용자: 단축키 땐 아무 알림도 띄우지 말 것(떠 있는 뒤로 · 앞으로는 상태만 맞춤)
    return;
  }
  var isEnter = e.key === 'Enter' || e.code === 'Enter' || e.code === 'NumpadEnter';
  if (!isEnter) { imeEnter = null; return; }
  if (!el.getAttribute || !el.getAttribute('data-e')) return;
  if ((e.shiftKey || e.altKey) && el.hasAttribute('data-nl')) {   // data-nl 칸: Shift+Enter · Alt+Enter = 같은 칸 안 줄바꿈 (Enter는 저장)
    imeEnter = null;
    if (e.altKey && !e.isComposing) { e.preventDefault(); el.setRangeText('\n', el.selectionStart, el.selectionEnd, 'end'); el.dispatchEvent(new Event('input', { bubbles: true })); }   // 브라우저는 Alt+Enter로 줄을 안 넣어 줌
    return;
  }
  if (e.isComposing || e.keyCode === 229) {
    if (!e.isComposing && Date.now() - compEndAt < 120) { e.preventDefault(); compEndAt = 0; fireEnter(el, e); return; }   // 조합이 방금 끝난 뒤 온 Enter
    imeEnter = el; clearTimeout(imeTimer); imeTimer = setTimeout(function () { imeEnter = null; }, 700); return;   // 조합이 끝나면 compositionend 에서 저장
  }
  e.preventDefault(); clearTimeout(imeFire);   // 조합 끝 뒤에 진짜 Enter가 한 번 더 오는 브라우저: 이쪽에서 한 번만
  if (Date.now() - entAt < 120) return;   // 조합 확정으로 이미 저장한 바로 그 Enter
  fireEnter(el, e);
});
document.addEventListener('focusout', function () { if (pendingRender) setTimeout(function () { if (pendingRender && !typing()) render(); }, 50); });
/* 고르는 단추를 눌러도 쓰던 칸의 커서가 안 빠지게 */
document.addEventListener('mousedown', function (e) { if (e.target.closest && e.target.closest('[data-keep]')) e.preventDefault(); });

ACT.tab = function (el) { ui.tab = el.getAttribute('data-v'); ui.add = null; closeFloat(); saveUi(); render(); };
ACT.menu = function () { ui.pop = null; ui.menu = !ui.menu; render(); };
ACT.undo = function () { undo(); document.getElementById('toast').innerHTML = ''; render(); };
ACT.export = function () { closeFloat(); exportFile(); };
ACT.login = function () { if (!CFG.clientId) { ui.loginErr = '로그인 설정이 아직 없어.'; render(); return; } login(); };
ACT.relogin = function () { relogin(); };
ACT.localMode = function () { mode = 'local'; lsSet('sj_mode', mode); loadLocal(); render(); };
ACT.logout = function () { closeFloat(); ui.modal = { type: 'confirm', title: '로그아웃할까?', body: syncInfo.dirty ? '아직 드라이브에 못 올린 내용이 있어서 이 PC의 사본은 남겨 둘게. 다시 로그인하면 이어서 올라가.' : '이 PC에 있던 사본은 지워. 자료는 구글 드라이브에 그대로 있어서 다시 로그인하면 나와.', ok: '로그아웃', act: 'doLogout' }; render(); };
ACT.doLogout = function () { ui.modal = null; logout(); };
ACT.syncRetry = function () { closeFloat(); backoff = 0; auth.fail = auth.fail === 'scope' ? auth.fail : ''; if (SY.state === 'noapi' || SY.state === 'err') SY.state = 'wait'; lsSet('sj_silent_at', 0); syncNow(); render(); };
ACT.closeModal = function () { ui.modal = null; render(); };
ACT.ovClick = function (el, e) { if (e.target === el && ui.modal && ui.modal.type !== 'tpl' && ui.modal.type !== 'mail') { ui.modal = null; render(); } };
/* 빈 자리 = 단추·입력칸·글자 줄이 아닌 곳. 전체 판일 때만 (건 작업판은 고른 건을 보는 화면이라 안 풂) */
function blankHit(t, inRow) { return !!(ui.sel && ui.tab === 'board' && !ui.modal && !t.closest('input,textarea,select,a,button,label,.menu,.pop,.modal,#toast,#upd') && (inRow || !t.closest('[data-a]'))); }
function clearSel() { ui.sel = ''; ui.openItem = ''; ui.drawer = false; ui.add = null; saveUi(); render(); }
ACT.select = function (el) { var id = el.getAttribute('data-id'); if (ui.sel === id && !ui.editCase) { clearSel(); return; } selectCase(id); };
function selectCase(id, keepItem, noDrawer) {
  ui.drawer = !noDrawer;
  if (ui.sel !== id) { ui.showDone = false; ui.selStep = ''; ui.logAdd.text = ''; if (!keepItem) ui.openItem = ''; }
  ui.sel = id; saveUi(); render();
}

/* 앱으로 설치: 크롬·엣지는 설치 창을 바로 띄우고, 안 되면 방법을 알려줌 */
var bip = null;
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); bip = e; });
ACT.install = function () {
  ui.menu = false; render();
  if (window.matchMedia && matchMedia('(display-mode: standalone)').matches) { toast('이미 앱으로 열려 있어'); return; }
  if (bip) { var e = bip; bip = null; e.prompt(); return; }
  var ua = navigator.userAgent;
  toast(/SamsungBrowser/i.test(ua) ? '아래 ≡ 메뉴 → 현재 페이지 추가 → 홈 화면' : /iPhone|iPad/i.test(ua) ? 'Safari 아래 공유 버튼(□↑) → 홈 화면에 추가' : /Android/i.test(ua) ? '크롬 오른쪽 위 ⋮ → 홈 화면에 추가 → 설치' : '크롬: 오른쪽 위 ⋮ → 전송, 저장, 공유 → 페이지를 앱으로 설치. 엣지: … → 앱 → 이 사이트를 앱으로 설치'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { document.getElementById('toast').innerHTML = ''; }, 12000);
};

/* 이름(로고)을 누르면 처음 화면: 전체 판, 고른 건·펼친 칸·연결 모드·쓰기 칸 모두 닫음 */
ACT.home = function () {
  closeFloat(); ui.tab = 'board'; ui.co = ''; ui.sel = ''; ui.openItem = ''; ui.drawer = false; ui.add = null; ui.linkFrom = ''; ui.modal = null; ui.sideTab = 'items';
  saveUi(); render();
  var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0; window.scrollTo(0, 0);
};

/* 화면 배율: 0 = 자동(넓은 화면일수록 작게), 나머지는 고른 값 */
/* 빌드 67: 자동 = 늘 100% (본문 11pt 그대로. 넓은 모니터는 글을 줄이는 대신 판이 넓어짐). 크게(110 · 125 · 150%)도 고를 수 있음 */
var ZOOMS = [1.5, 1.25, 1.1, 1, 0.9, 0.8, 0.75, 0.67];
function autoZoom() { return 1; }
function curZoom() { return window.innerWidth <= 900 ? 1 : (ui.zoom || autoZoom()); }
function applyZoom() { var z = curZoom(), d = document.documentElement; if (String(d.style.zoom || '1') !== String(z)) { d.style.zoom = z === 1 ? '' : z; d.style.setProperty('--zm', z); } window.ZM = z; }   // --zm = 화면 배율(뜨는 메뉴 최대 높이 계산용)
function zoomCtl() {
  if (window.innerWidth <= 900) return '';
  var z = curZoom();
  return '<span class="zm" title="화면 배율 (작게 하면 한 화면에 더 많이 보임)"><button class="btn" data-a="zoomStep" data-d="1" aria-label="작게">' + ICO.minus + '</button><button class="btn zv" data-a="zoomAuto" title="자동으로 되돌리기">' + Math.round(z * 100) + '%' + (ui.zoom ? '' : ' 자동') + '</button><button class="btn" data-a="zoomStep" data-d="-1" aria-label="크게">' + ICO.plus + '</button></span>';
}
ACT.zoomStep = function (el) { var z = curZoom(), d = +el.getAttribute('data-d'), i = 0; ZOOMS.forEach(function (v, k) { if (Math.abs(v - z) < Math.abs(ZOOMS[i] - z)) i = k; }); i = Math.max(0, Math.min(ZOOMS.length - 1, i + d)); ui.zoom = ZOOMS[i]; saveUi(); applyZoom(); render(); };
ACT.zoomAuto = function () { ui.zoom = 0; saveUi(); applyZoom(); render(); };
/* 전체 판을 몇 단으로 나눌지: 넓은 화면(QHD · 4K)은 업체를 2~3단으로 나란히 놓아 한 화면에 더 많이 보이게 */
var COL_MIN = 1320;   // 한 단 = 건 칸 + 고객 답 · 내 차례 · 내부 답 세 칸
function boardCols() {
  return 1;   // 업체를 여러 단으로 나누던 것은 뺌 (왼쪽 목록 + 한 단)
  var w = window.innerWidth; if (w <= 1700) return 1;
  var avail = w / curZoom() - 40;   // 오른쪽 창이 없어서 판이 화면 전체 폭을 씀
  return Math.max(1, Math.min(3, Math.floor(avail / COL_MIN)));
}
var lastCols = 0;
window.addEventListener('resize', function () { applyZoom(); if (mode && ui.tab === 'board' && boardCols() !== lastCols) { if (typing()) pendingRender = true; else render(); } });

/* ── 글을 고치는 중 ↑ ↓ = 칸 안에서만(수주 105, 12/20 사용자 "방향키 위 눌렀는데 왜 앞에 칸으로 옮겨짐? 이 텍스트 내에서 제일 앞으로 가야지 HOME버튼처럼") ──
 * 커서가 첫 줄에서 ↑ = 글 맨 앞(Home), 끝 줄에서 ↓ = 글 맨 끝(End). 한 줄 글 = 늘 그 줄. 여러 줄 글 가운데 = 브라우저가 줄 사이로. Shift = 거기까지 고르기.
 * 돌려주는 값: 'move' = 커서를 맨 앞 · 맨 끝으로 옮김(키 막음) / 'in' = 글 안 줄 이동(브라우저에 맡김) / 'edge' = 이미 맨 앞 · 맨 끝.
 * 칸 사이 이동은 고른 칸 상태(엑셀처럼 테만, pnav)에서만. 고른 상태가 없는 칸(스펙 · 업무 분장 · 할 일 줄 등)만 'edge'에서 한 번 더 누르면 옆 칸 */
function txtWrapped(el, at, dir) {   // 칸 폭에서 접힌 줄이 커서 위 · 아래에 더 있는지(커서 자리 높이로 봄)
  if (!el.value || el.tagName !== 'TEXTAREA') return false;
  var cs = getComputedStyle(el), lh = parseFloat(cs.lineHeight) || 20, pad = parseFloat(cs.paddingTop) || 0;
  var m = document.createElement('div');
  m.style.cssText = 'position:absolute;visibility:hidden;white-space:pre-wrap;overflow-wrap:anywhere;word-break:keep-all;box-sizing:border-box;width:' + el.clientWidth + 'px;font:' + cs.font + ';letter-spacing:' + cs.letterSpacing + ';padding:' + cs.padding;
  m.textContent = el.value.slice(0, at); var sp = document.createElement('span'); sp.textContent = '\u200b'; m.appendChild(sp); document.body.appendChild(m);
  var y = sp.offsetTop - pad, total = el.scrollHeight - pad * 2; document.body.removeChild(m);
  return dir < 0 ? y >= lh - 2 : y + lh < total - 2;
}
function txtArrow(el, e) {
  var up = e.key === 'ArrowUp'; if (!up && e.key !== 'ArrowDown') return '';
  var s = el.selectionStart, t = el.selectionEnd, v = String(el.value || ''), n = v.length; if (s == null) return 'edge';
  var back = el.selectionDirection === 'backward', head = e.shiftKey ? (back ? s : t) : (up ? s : t);
  var line = el.tagName !== 'TEXTAREA' || (up ? head === 0 || v.lastIndexOf('\n', head - 1) < 0 && !txtWrapped(el, head, -1) : v.indexOf('\n', head) < 0 && !txtWrapped(el, head, 1));
  if (!line) return 'in';
  var to = up ? 0 : n; e.preventDefault();
  if (s === to && t === to) return 'edge';
  if (e.shiftKey) { var anc = back ? t : s; el.setSelectionRange(Math.min(anc, to), Math.max(anc, to), to < anc ? 'backward' : 'forward'); }
  else el.setSelectionRange(to, to);
  return 'move';
}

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

/* ───────── 작업 뒤 3초 "뒤로 · 앞으로" (사용자 12/19 "핸드폰이든 PC든 작업하고 나면 뒤로 가기 · 앞으로 버튼이 3초간 뜨게" · "되돌리기") ─────────
 * 되돌릴 수 있는 일(change)을 손으로 하면 화면 아래 가운데에 [뒤로][앞으로]가 3초 떴다 사라짐. 뒤로 = 되돌리기(Ctrl+Z), 앞으로 = 다시 하기(Ctrl+Y).
 * 누를 때마다 3초 다시 셈(연달아 여러 번). 단축키로 되돌릴 땐 새로 띄우지 않음(사용자: 단축키 땐 아무 알림 없이), 떠 있으면 단추 상태만 맞춤.
 * 판 위에 떠 있을 뿐 자리 · 크기를 밀지 않고, 단추 말고는 아래를 그대로 누를 수 있음. 쓰던 칸의 커서를 안 뺏음(data-keep).
 * 방금 손댄 곳(누른 자리 · 쓰는 칸)이 화면 맨 아래면 덮지 않게 위(머리 띠 바로 밑)에 띄움 */
var UD_MS = 3000, udTimer = 0, udHandAt = 0, udHandY = -1, udUp = false;
var UD_ICO = {
  u: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 3.5 2.5 6.5l3 3M3 6.5h6.5a3.5 3.5 0 0 1 0 7H7.5"/></svg>',
  r: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 3.5l3 3-3 3M13 6.5H6.5a3.5 3.5 0 0 0 0 7h2"/></svg>'
};
if (typeof document !== 'undefined') ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { document.addEventListener(t, function (e) {
  udHandAt = Date.now(); var pt = e.touches && e.touches[0] || e;
  if (t !== 'keydown' && typeof pt.clientY === 'number' && !(e.target && e.target.closest && e.target.closest('#udbar'))) udHandY = pt.clientY;
}, true); });
function udEl() {
  var d = document.getElementById('udbar');
  if (!d) { d = document.createElement('div'); d.id = 'udbar'; d.className = 'udbar'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', '되돌리기 · 다시 하기'); document.body.appendChild(d); }
  return d;
}
function udHtml() {
  return '<button type="button" data-a="udUndo" data-keep="1" title="되돌리기 (Ctrl+Z)"' + (undoStack.length ? '' : ' disabled') + '>' + UD_ICO.u + '<span>뒤로</span></button><i aria-hidden="true"></i>' +
    '<button type="button" data-a="udRedo" data-keep="1" title="다시 하기 (Ctrl+Y)"' + (redoStack.length ? '' : ' disabled') + '><span>앞으로</span>' + UD_ICO.r + '</button>';
}
function udShow(force) {
  if (typeof document === 'undefined' || !document.body || !mode) return;
  if (!force && Date.now() - udHandAt > 4000) return;   // 손으로 한 일 뒤에만(불러오기 · 맞추기 같은 저절로 된 변경엔 안 뜸)
  var d = udEl(), on = d.classList.contains('on'); d.innerHTML = udHtml(); d.classList.add('on');
  if (!force || !on) udUp = udBusyLow();   // 뒤로 · 앞으로를 누르는 동안엔 자리 그대로
  udPlace();
  clearTimeout(udTimer); udTimer = setTimeout(udHide, UD_MS);
}
/* 자리 · 크기 = 지금 눈에 보이는 화면(visualViewport) 아래 가운데, 늘 같은 실제 크기.
 * 폰에서 화면을 벌려 키웠거나 PC 버전으로 작게 볼 때도(고정 자리는 확대 전 화면 기준이라 화면 밖으로 나가거나 아주 작아짐) */
function udBusyLow() {
  var v = window.visualViewport, s = v && v.scale > 0 ? v.scale : 1, vb = v ? v.offsetTop + v.height : window.innerHeight, zone = 84 / s;
  var ys = [], a = document.activeElement;
  if (udHandY >= 0) ys.push(udHandY);
  if (a && a !== document.body && a.matches && a.matches('input,textarea,select,[contenteditable="true"]')) { var r = a.getBoundingClientRect(); if (r.height) ys.push(r.bottom); }
  return ys.some(function (y) { return y > vb - zone && y < vb + 4; });
}
function udPlace() {
  var d = document.getElementById('udbar'), v = window.visualViewport; if (!d || !d.classList.contains('on')) return;
  var s = v && v.scale > 0 ? v.scale : 1;
  d.style.fontSize = s !== 1 ? Math.round(1300 / s) / 100 + 'px' : '';
  d.classList.toggle('up', udUp);
  var ox = v ? v.offsetLeft : 0, oy = v ? v.offsetTop : 0, w = v ? v.width : window.innerWidth, h = v ? v.height : window.innerHeight;
  var top = oy + h - 16 / s;
  if (udUp) { var hd = document.querySelector('.hd'), hb = hd ? hd.getBoundingClientRect().bottom : 0; top = Math.max(oy, hb > 0 ? hb : 0) + 8 / s; }
  d.style.left = Math.round(ox + w / 2) + 'px'; d.style.top = Math.round(top) + 'px'; d.style.bottom = 'auto';
}
if (typeof window !== 'undefined' && window.visualViewport) { window.visualViewport.addEventListener('resize', udPlace); window.visualViewport.addEventListener('scroll', udPlace); }
function udHide() { clearTimeout(udTimer); var d = document.getElementById('udbar'); if (d) d.classList.remove('on'); }
function udSync() { var d = document.getElementById('udbar'); if (d && d.classList.contains('on')) d.innerHTML = udHtml(); }
ACT.udUndo = function () { closeFloat(); if (undo()) render(); udShow(true); };
ACT.udRedo = function () { closeFloat(); if (redo()) render(); udShow(true); };

/* 떠 있는 창 공통(수주 113, 12/20 사용자 공정 설명 창 그림 "이거 대가리 잡고 움직일 수 있어야지. esc로 꺼지는 건 좋고. 최대화도 돼야 하고"):
 * 창 = .pop[data-win="열쇠"] + 제목 줄 .prch. 창을 여는 html에 winAttr(열쇠, x, y) · 제목 줄 닫기 단추 앞에 winBtns(열쇠)만 넣으면 됨(공정 설명 · 고객사 관리).
 * - 제목 줄 잡고 끌기 = 옮기기(제목 줄이 화면 밖으로 안 나감)
 * - □ 단추 · 제목 줄 두 번 누르기 = 최대화 ↔ 원래 크기
 * - 오른쪽 아래 모서리 끌기 = 크기(css resize)
 * - 자리 · 크기 · 최대화 = 이 기기에 기억(localStorage hc_win, 창 종류마다). Esc · × 닫기는 그대로 */
var WIN_K = 'sj_win';
function winAll() { try { return JSON.parse(localStorage.getItem(WIN_K) || '{}') || {}; } catch (x) { return {}; } }
function winGet(k) { return winAll()[k] || {}; }
function winPut(k, o) { var A = winAll(); A[k] = Object.assign({}, A[k] || {}, o); try { localStorage.setItem(WIN_K, JSON.stringify(A)); } catch (x) {} }
function winClamp(x, y, w) { var W = window.innerWidth, H = window.innerHeight; return [Math.round(Math.max(0, Math.min(x, W - Math.min(w, W)))), Math.round(Math.max(0, Math.min(y, H - 40)))]; }   // 화면 좌표(보이는 px)
function winAttr(k, x, y) {
  var S = winGet(k), z = window.ZM || 1;
  if (S.max) return ' data-win="' + k + '" data-max="1" style="left:' + zx(8) + 'px;top:' + zx(8) + 'px;width:' + zx(window.innerWidth - 16) + 'px;height:' + zx(window.innerHeight - 16) + 'px;max-width:none;max-height:none"';
  var p = S.x != null ? winClamp(S.x, S.y, (S.w || 300) * z) : [x, y];
  return ' data-win="' + k + '" style="left:' + zx(p[0]) + 'px;top:' + zx(p[1]) + 'px' + (S.w ? ';width:' + S.w + 'px' : '') + (S.h ? ';height:' + S.h + 'px;max-height:none' : '') + '"';
}
function winBtns(k) { var m = winGet(k).max; return '<button type="button" class="winmax" data-a="winMax" data-win="' + k + '" aria-label="' + (m ? '원래 크기로' : '최대화') + '" title="' + (m ? '원래 크기로' : '최대화') + ' (제목 줄을 두 번 눌러도 돼)">' + (m ? '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 1.5h7v7M1.5 3.5h7v7h-7z"/></svg>' : '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 1.5h9v9h-9z"/></svg>') + '</button>'; }
function winTog(k) { winPut(k, { max: !winGet(k).max }); render(); }
ACT.winMax = function (el, e) { if (e) e.stopPropagation(); winTog(el.getAttribute('data-win')); };
if (typeof document !== 'undefined') {
  var winDrag = null, winEat = 0;
  document.addEventListener('pointerdown', function (e) {
    var w = e.target && e.target.closest && e.target.closest('.pop[data-win]'); if (!w || e.button !== 0) return;
    var r = w.getBoundingClientRect(), k = w.getAttribute('data-win');
    if (r.right - e.clientX < 18 && r.bottom - e.clientY < 18 && !w.hasAttribute('data-max')) { winDrag = { k: k, el: w, rs: [w.offsetWidth, w.offsetHeight] }; return; }   // 모서리 = 크기 바꾸기(브라우저가 함, 끝나면 기억)
    if (!e.target.closest('.prch') || e.target.closest('button, a, input, select, textarea') || w.hasAttribute('data-max')) return;
    e.preventDefault(); winDrag = { k: k, el: w, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width }; w.classList.add('windrag');
  }, true);
  document.addEventListener('pointermove', function (e) {
    var D = winDrag; if (!D || D.rs) return; var p = winClamp(e.clientX - D.dx, e.clientY - D.dy, D.w); D.p = p;
    D.el.style.left = zx(p[0]) + 'px'; D.el.style.top = zx(p[1]) + 'px';
  }, true);
  document.addEventListener('pointerup', function () {
    var D = winDrag; winDrag = null; if (!D) return; D.el.classList.remove('windrag');
    if (D.rs) { if (D.el.offsetWidth !== D.rs[0] || D.el.offsetHeight !== D.rs[1]) { var r = D.el.getBoundingClientRect(); winPut(D.k, { w: D.el.offsetWidth, h: D.el.offsetHeight, x: Math.round(r.left), y: Math.round(r.top) }); } return; }
    if (D.p) { winPut(D.k, { x: D.p[0], y: D.p[1] }); winEat = 1; setTimeout(function () { winEat = 0; }, 0); }   // 끈 뒤 마우스를 창 밖에서 놓으면 생기는 click = 창 밖 누르기로 닫히지 않게 한 번 먹음
  }, true);
  document.addEventListener('click', function (e) { if (winEat) { winEat = 0; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  document.addEventListener('dblclick', function (e) {
    var h = e.target && e.target.closest && e.target.closest('.pop[data-win] .prch'); if (!h || e.target.closest('button, a, input, select, textarea')) return;
    e.preventDefault(); winTog(h.closest('.pop[data-win]').getAttribute('data-win'));
  }, true);
}

/* ───────── 전체 판 (처음 E안) ───────── */
function caseBadge(c, ci) {
  var st = stageState(c), cur = curStep(c), late = ci.me.concat(ci.wait).some(isLate);
  if (st === 'doing') return '<span class="pn' + (late ? ' late' : '') + '">' + esc(cur.no) + '</span>';
  if (st === 'none') return '<span class="pn flat' + (late ? ' late' : '') + '">–</span>';
  if (st === 'end') return '<span class="pn end">✓</span>';
  return '<span class="pn none" aria-hidden="true"></span>';
}
function hasShipDates(c) { return isLot(c) || (c.kind === 'voy' && !lotsOfOrder(c).length); }
/* 전체 판에서 바로 눌러 고치는 칸: 대수 · 운송 · 출하 · 반입 */
function efsHtml(c) {
  if (c.kind !== 'voy' && !isLot(c)) return '';
  var B = function (k, label, cls, tip) { return '<button type="button" class="ef' + (cls ? ' ' + cls : '') + '" data-a="efOpen" data-case="' + c.id + '" data-k="' + k + '" title="' + tip + ' · 눌러서 바로 고치기">' + label + '</button>'; };
  var sub = isSubCase(c);   // 항차(PO 줄 등)은 대수 · 운송을 값이 있을 때만 보임
  var h = sub && !c.qty ? '' : B('qty', c.qty ? (isLot(c) ? '' : '총 ') + esc(c.qty) + '대' : '대수 ?', c.qty ? '' : 'q', '대수');
  if (hasShipDates(c)) {
    if (!sub || c.mode) h += B('mode', c.mode ? modeName(c.mode) : '운송 ?', c.mode ? '' : 'q', '운송 방식');
    h += B('ship', '출하 ' + (c.ship ? esc(rddLabel(c.ship, 1)) : '?'), (c.ship ? 'in' : 'q') + (dateClash(c) ? ' bad' : ''), '출하일 (우리)' + (c.shipAuto ? ' · 자동' : ''));
    h += B('date', '반입 ' + (c.date ? esc(rddLabel(c.date, 1)) : '?'), (c.date ? 'cu' : 'q') + (dateClash(c) ? ' bad' : ''), '반입일 (고객사)');
  }
  return '<span class="efs">' + h + '</span>';
}
ACT.efOpen = function (el, e) {
  if (e) e.stopPropagation();
  var r = el.getBoundingClientRect(), k = el.getAttribute('data-k'), cid = el.getAttribute('data-case');
  if (ui.pop && ui.pop.type === 'ef' && ui.pop.caseId === cid && ui.pop.k === k) { ui.pop = null; render(); return; }
  ui.menu = false;
  var z = window.ZM || 1, pw = (k === 'note' ? 600 : k === 'stage' ? 560 : 340) * z, ph = (k === 'note' ? 330 : 200) * z, cc = IX.cs[cid], cu0 = cc && curStep(cc);
  ui.pop = { type: 'ef', caseId: cid, k: k, x: Math.max(8, Math.min(r.left, window.innerWidth - pw)), y: Math.max(8, Math.min(r.bottom + 6, window.innerHeight - ph)), step: cu0 ? cu0.id : '' };
  ui.focus = k === 'qty' || k === 'name' ? 'efIn' : k === 'note' ? 'nt-p-us' : ''; render();
};
function efPopHtml(p) {
  var c = IX.cs[p.caseId]; if (!c) return '';
  var k = p.k, t = caseTitle(c), body;
  if (k === 'qty') body = '<div class="pb"><input type="number" min="0" inputmode="numeric" class="inp" style="width:110px" data-fk="efIn" data-c="efQty" data-e="efDone" data-case="' + c.id + '" value="' + esc(c.qty || '') + '"><span class="mut s14">대</span></div>';
  else if (k === 'name') body = '<div class="pb"><input type="text" class="inp" style="width:260px" data-fk="efIn" data-c="efName" data-e="efDone" data-case="' + c.id + '" value="' + esc(c.name) + '"></div>';
  else if (k === 'mode') body = '<div class="pb c">' + modeBtns(c.mode, 'data-case="' + c.id + '"') + leadHint(c.mode) + '</div>';
  else if (k === 'stage') body = '<div class="pb c stgp">' + dotsHtml(c) + stepLineHtml(c) + '<div class="row"><span class="hint tx">숫자를 누르면 그 단계의 상태를 정할 수 있어.</span><button class="btn sm" data-a="caseSteps" data-id="' + c.id + '" title="이 PO의 단계만 바꿔. 틀은 그대로야">단계 수정</button></div></div>';
  else if (k === 'note') {
    var cur = curStep(c), sid = p.step && stepById(c, p.step) ? p.step : '', st = sid ? stepById(c, sid) : null;
    var others = (c.steps || []).filter(function (x) { return x.id !== (cur && cur.id) && hasNote(c, x.id); });
    var T = function (id, lab) { return '<button type="button" class="flt' + (sid === id ? ' on' : '') + '" data-a="notePick" data-id="' + id + '">' + lab + (hasNote(c, id) ? '<i class="nd"></i>' : '') + '</button>'; };
    body = '<div class="pb c ntp"><div class="row wrap" style="gap:6px">' + (cur ? T(cur.id, '지금 단계 (' + esc(cur.no) + ' ' + esc(cur.name) + ')') : '') + T('', 'PO 전체') + others.map(function (x) { return T(x.id, esc(x.no) + ' ' + esc(x.name)); }).join('') + '</div>' +
      noteBoxHtml(c, sid, 'p') + '<small class="hint">' + (st ? esc(st.no + ' ' + st.name) + ' 단계의 노트야.' : '단계와 상관없이 이 PO 전체에 대한 노트야.') + ' 쓰는 대로 저장돼. 다른 단계 노트는 자세히에서.</small></div>';
  }
  else body = '<div class="pb c" style="width:320px">' + dateSelHtml(c[k], 'data-case="' + c.id + '" data-k="' + k + '"') + (k === 'ship' && c.shipAuto ? '<small class="hint">지금은 반입일에서 자동으로 계산한 값이야. 고르면 그 값으로 고정돼.</small>' : '') + (dateClash(c) ? '<small class="hint" style="color:var(--red-t)">반입이 출하보다 빠르거나 같아.</small>' : '') + '</div>';
  var lab = { qty: '대수', name: '이름', mode: '운송 방식', ship: '출하일 (우리)', date: '반입일 (고객사)', stage: '단계', note: '노트' }[k];
  return '<div class="pop efp" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph">' + esc(t) + ' · ' + lab + '</div>' + body + '</div>';
}
CHG.efQty = function (el) { var c = IX.cs[el.getAttribute('data-case')]; if (!c) return; var v = el.value.replace(/[^\d]/g, ''); if (v === (c.qty || '')) return; change(function () { c.qty = v; touch('cases', c); }, '대수를 바꿨어'); };
CHG.efName = function (el) { var c = IX.cs[el.getAttribute('data-case')]; if (!c) return; var v = keepLine(el.value); if (!v || v === c.name) return; change(function () { c.name = v; touch('cases', c); }, '이름을 바꿨어'); };
ENT.efDone = function (el) { var f = CHG[el.getAttribute('data-c')]; if (f) f(el); ui.pop = null; render(); };
function caseSub(c, noDates, noStage) {
  var st = stageState(c), cur = curStep(c), a = [];
  if (c.kind === 'voy') { var ks = lotsOfOrder(c); if (ks.length && noDates) { /* 전체 판: 이름 옆 '항차 n'이 이미 말해 줌 */ } else if (ks.length) a.push((c.qty && !noDates ? c.qty + '대 · ' : '') + (ks.length > 1 ? ks.length + '번 나눠 납품' : '한 번에 납품')); else if (c.qty && !noDates) a.push(c.qty + '대'); }
  if (!noDates && hasShipDates(c)) { a.push((isLot(c) && c.qty ? c.qty + '대 · ' : '') + (c.mode ? modeName(c.mode) + ' · ' : '') + '출하 ' + (c.ship ? rddLabel(c.ship, 1) : '확인 필요') + ' · 반입 ' + (c.date ? rddLabel(c.date, 1) : '확인 필요')); }
  if (c.kind === 'past') a.push('지난 납품 PO'); else if (c.kind === 'misc') a.push('종합'); else if (c.kind === 'new') a.push('신규 업체 준비');
  if (noStage) { /* 단계는 옆의 단계 단추가 말해 줌 */ } else if (st === 'doing') a.push(cur.name); else if (st === 'unknown') a.push(isLot(c) ? '시작 전' : '단계 확인 필요'); else if (st === 'next') a.push('다음 단계 고르기'); else if (st === 'end') a.push('모든 단계 끝');
  var dd = ddText(c); if (dd && !(isLot(c) && dd === '일정 확인 필요')) a.push(dd);
  return a.join(' · ');
}
/* 주문 접기: 접으면 항차 줄이 숨고, 주문 줄에 항차들 숫자를 모아 보여줌 */
function isFolded(c) { return !!(ui.fold && ui.fold[c.id]); }
ACT.fold = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var id = el.getAttribute('data-id'); ui.fold = ui.fold || {}; if (ui.fold[id]) delete ui.fold[id]; else ui.fold[id] = 1; saveUi(); render(); };
ACT.coFold = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var id = el.getAttribute('data-id'); ui.coFold = ui.coFold || {}; if (ui.coFold[id]) delete ui.coFold[id]; else ui.coFold[id] = 1; saveUi(); render(); };
/* 접은 줄에 남길 숫자 */
function sumOf(cs) {
  var o = { me: 0, wait: 0, cu: 0, inn: 0, late: 0, soon: 0 }, n = now();
  cs.forEach(function (x) { if (x.closed) return; var ci = caseItems(x.id); o.me += ci.me.length; o.wait += ci.wait.length; o.cu += ci.cu.length; o.inn += ci.inn.length; ci.me.concat(ci.wait).forEach(function (it) { if (isLate(it)) o.late++; else if (it.due && (dayDiff(it.due, n) <= 0 || it.due - n < 3 * HOUR)) o.soon++; }); });
  return o;
}

/* ───────── 하위 항목: it.parent = 윗줄 id ─────────
 * 빌드 69 (사용자: "하위 항목은 모든 모듈에 필요"): 어떤 줄이든(칸 · 체크 · 흐름 · 하위 여부와 상관없이) 하위 항목을 가질 수 있고,
 * 하위마다 자기 칸(내부 회신 대기 · 내 차례 · 고객 회신 대기)과 자기 흐름(넘기기 · 잇기 · 끝)을 따로 가짐.
 * 윗줄과 같은 칸이면 윗줄 바로 밑에 └ 가지로 들여 그리고, 다른 칸이면 그 칸에 놓고 "└ 윗줄 글" 꼬리표 + 점선으로 윗줄과 이음.
 * 윗줄과 따로 체크하고 따로 지움(윗줄을 지우면 하위는 한 단계 위로 올라감) */
function parentOf2(it) {
  var p = it && it.parent && IX.item[it.parent];
  if (!p || p.del || p.caseId !== it.caseId || p.id === it.id) return null;
  for (var x = p, n = 0; x && n < 40; n++) {   // 서로가 서로의 윗줄(고리)이면 윗줄 없는 것으로
    if (x.id === it.id) return null;
    x = x.parent ? IX.item[x.parent] : null; if (x && (x.del || x.caseId !== it.caseId)) x = null;
  }
  return p;
}
function subsOf(it) { return itemsOf(it.caseId).filter(function (x) { return x.parent === it.id && !x.del && !!parentOf2(x); }).sort(function (a, b) { return (a.c || 0) - (b.c || 0); }); }
/* 그 줄 아래 전부(하위의 하위까지) */
function subTree(it) { var out = [], q = subsOf(it), n = 0; while (q.length && n++ < 3000) { var x = q.shift(); out.push(x); q = q.concat(subsOf(x)); } return out; }
function isUnder(x, top) { for (var p = parentOf2(x), n = 0; p && n < 40; p = parentOf2(p), n++) if (p.id === top.id) return true; return false; }
/* 윗줄 바로 밑에 붙어 그려지는 하위(= 윗줄과 같은 칸)의 윗줄 */
function nestedIn(x) { var p = parentOf2(x); return p && colKey(p) === colKey(x) ? p : null; }
/* 그 줄 밑에 붙어 그려지는 하위 전부(같은 칸으로만 이어진 것) */
function nestTree(it) { var out = [], q = [it], n = 0; while (q.length && n++ < 3000) { var u = q.shift(); subsOf(u).forEach(function (s) { if (colKey(s) === colKey(u)) { out.push(s); q.push(s); } }); } return out; }
function subFolded(it) { return false; }
/* 부모 바로 밑에 하위를 붙여서 순서 정리 */
function nestItems(list) {
  var ids = {}; list.forEach(function (x) { ids[x.id] = 1; });
  var out = [];
  list.forEach(function (x) {
    var p = parentOf2(x); if (p && ids[p.id]) return;   // 부모 밑에서 나옴
    out.push(x);
    if (!x.parent && !subFolded(x)) list.forEach(function (y) { if (y.parent === x.id && parentOf2(y)) out.push(y); });
  });
  return out;
}
ACT.subFold = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var id = el.getAttribute('data-id'); ui.subFold = ui.subFold || {}; if (ui.subFold[id]) delete ui.subFold[id]; else ui.subFold[id] = 1; render(); };
/* 하위 항목 달기: 줄 꼬리의 "+ 하위 항목 추가"(그 줄과 같은 칸) · 우클릭 메뉴(칸을 골라서). data-col = 'in' | 'me' | 'cu' */
ACT.addSub = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  var col = el.getAttribute('data-col') || colKey(it); if (col !== 'in' && col !== 'cu') col = 'me';
  ui.pop = null; ui.editItem = '';
  ui.add = { caseId: it.caseId, side: col === 'me' ? 'me' : 'wait', ref: '', parent: it.id, text: '', who: col === 'me' ? '' : col, until: '', after: '', afterText: '', noParse: false };
  ui.focus = 'add'; selectCase(it.caseId, true, true);
};
ACT.addNoParent = function () { if (ui.add) { ui.add.parent = ''; ui.focus = 'add'; render(); } };
ACT.unSub = function (el) { var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { it.parent = ''; touch('items', it); }, '하위에서 뺐어'); };
var ICO_L = '<svg class="harr" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3m4-4L3 8l4 4"/></svg>', ICO_R = '<svg class="harr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
/* o = { d: 윗줄 밑에 몇 단계 들여 그릴지(0 = 따로 선 줄), tie: 다른 칸에 있는 윗줄(있으면 "└ 윗줄 글" 꼬리표) }. 판(41-lanes.js)이 넘겨 줌 */
/* ── 지금 할 일 (사용자 12/18 "체크 안 된 것 중 제일 위가 지금 할 일", 두 앱 · P/O(카드)마다 하나) ──
 * 순서 = 화면 순서(윗줄 → 그 하위 → 다음 윗줄, 모듈은 층 순서, 만약 · 끝낸 · 안 됨 줄은 건너뜀). 체크 안 된 첫 줄이 지금.
 * 틀리면 우클릭 "지금 할 일로 지정"(c.nowIt, 그 줄을 체크하면 저절로 풀림) · "자동으로 되돌리기". 표시 = 주황 동그라미(번호 줄은 번호가 주황) */
var NOWC = {};
/* Task 칸(수주 관리표 Task1~4, 사용자 12/19 "1행 4열 Task1~Task4"): 맨 윗줄의 it.tk('' = Task1 · '2' · '3' · '4'), 하위 · 모듈 층은 맨 윗줄을 따라감 */
var TKS = ['', '2', '3', '4'];
function tkOf(it) { var t = it, n = 0; while (t && parentOf2(t) && n++ < 40) t = parentOf2(t); return (t && t.tk) || ''; }
function tkSet(it, tk) { if (tk && tk !== '1') it.tk = String(tk); else delete it.tk; }
function nowPin(c, tk) { return !c ? '' : tk ? (c.nowItTk && c.nowItTk[tk]) || '' : c.nowIt || ''; }
function nowPinSet(c, tk, id) {
  if (!tk) { if (id) c.nowIt = id; else delete c.nowIt; return; }
  var m = c.nowItTk || {}; if (id) m[tk] = id; else delete m[tk];
  if (Object.keys(m).length) c.nowItTk = m; else delete c.nowItTk;
}
function nowOrder(cid, tk) {
  var out = [];
  if (SJ) {
    var walk = function (x) { if (x.ended || sjK(x) === 'ev') return; out.push(x); sjSubs(x).forEach(walk); };
    sjTops(cid).forEach(function (t) {
      if (t.ended || (t.tk || '') !== (tk || '')) return;
      if (!sjIsHead(t)) { walk(t); return; }
      sjLayers(t).forEach(function (ly) { if (ly.items) ly.items.forEach(walk); });
    });
    return out;
  }
  var ci = caseItems(cid);
  [ci.me, ci.inn, ci.cu].forEach(function (L) { nestItems(L).forEach(function (x) { if (!x.ended) out.push(x); }); });
  return out;
}
function nowOpen(x) { return x && !x.del && !x.ended && showSide(x) !== 'done' && !(SJ && (sjDone(x) || x.fail || sjRole(x) === 'if')); }
function nowLineId(cid, tk) {   // Task 칸마다 하나(tk), 원래 앱은 늘 ''
  if (!cid || tplIsCase(cid)) return '';   // 모듈 틀(54-modtpl.js) 안은 '지금 할 일' 칠하지 않음
  tk = SJ ? tk || '' : ''; var key = cid + '|' + tk;
  if (NOWC[key] != null) return NOWC[key];
  var c = IX.cs[cid], pid = nowPin(c, tk), pin = pid && IX.item[pid], id = '';
  if (pin && pin.caseId === cid && nowOpen(pin) && (!SJ || tkOf(pin) === tk)) id = pin.id;
  else { var L = nowOrder(cid, tk); for (var i = 0; i < L.length; i++) if (nowOpen(L[i])) { id = L[i].id; break; } }
  return (NOWC[key] = id);
}
function nowTk(it) { return SJ ? tkOf(it) : ''; }
function nowPinned(it) { var c = it && IX.cs[it.caseId]; return !!(c && nowPin(c, nowTk(it)) === it.id && nowOpen(it)); }
ACT.nowSet = function (el, e) {
  if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], c = it && IX.cs[it.caseId]; ui.pop = null; if (!it || !c || !nowOpen(it)) { render(); return; }
  change(function () { nowPinSet(c, nowTk(it), it.id); touch('cases', c); }, '지금 할 일로 지정했어 (Ctrl+Z로 되돌리기)');
};
ACT.nowAuto = function (el, e) {
  if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], c = it && IX.cs[it.caseId]; ui.pop = null; if (!c || !nowPin(c, nowTk(it))) { render(); return; }
  change(function () { nowPinSet(c, nowTk(it), ''); touch('cases', c); }, '지금 할 일을 자동으로 되돌렸어');
};
function nowMenuHtml(it) {
  if (!nowOpen(it)) return '';
  var c = IX.cs[it.caseId], on = nowLineId(it.caseId, nowTk(it)) === it.id;
  return '<div class="psub"><span class="psl">지금 할 일</span><span class="pseg">' +
    '<button type="button" data-a="nowSet" data-id="' + it.id + '"' + (on ? ' class="on" aria-pressed="true"' : '') + '>' + (on ? '지금 할 일' + (nowPinned(it) ? ' (직접 지정)' : ' (자동)') : '이 줄을 지금 할 일로 지정') + '</button>' +
    (c && nowPin(c, nowTk(it)) ? '<button type="button" data-a="nowAuto" data-id="' + it.id + '">자동으로 되돌리기</button>' : '') + '</span></div>';
}
function lineHtml(it, where, o) {
  var s = showSide(it), late = isLate(it), open = ui.openItem === it.id && where === 'board';
  var nestD = o && typeof o === 'object' ? (o.d || 0) : (parentOf2(it) ? 1 : 0), tie = o && typeof o === 'object' && o.tie ? o.tie : null, isSub = nestD > 0;
  var hideUrg = '';
  var chips = '';
  var txt = esc(itemText(it));
  var LF = ui.linkFrom && IX.item[ui.linkFrom], lkCls = LF ? (LF.id === it.id ? ' lsrc' : LF.caseId === it.caseId ? ' ltgt' + (linked(LF, it) ? ' lon' : '') : '') : '';
  var past = where === 'board' && (IX.kids[it.id] || []).some(function (k) { var x = IX.item[k]; return x && !x.del; });
  var lcc = SJ ? '' : linkColor(it), ht = lcc ? chainHeight(it) : 0;
  var sty = (lcc ? '--lc:' + lcc + ';' : '') + (nestD > 1 ? '--sd:' + Math.min(nestD, 3) + ';' : '');
  var nTk = where === 'board' ? nowTk(it) : '', isNow = where === 'board' && nowLineId(it.caseId, nTk) === it.id;
  var h = '<div class="ln' + (isNow ? ' isnow' : '') + (lcc ? ' inch t' + (ht === 0 ? 3 : ht <= 2 ? 2 : 1) : '') + (isSub ? ' subl' : '') + (tie ? ' subx' : '') + (!(SJ && o && o.ap) && pwHtml(it) ? ' haspw' : '') + (hideUrg ? ' ' + hideUrg : '') + (past ? ' cpast' : '') + (late ? ' late' : '') + (s === 'done' ? ' done' : urgOwn(it) ? ' u-' + it.urg : '') + (open ? ' open' : '') + lkCls + (SJ ? sjLnCls(it) : '') + '"' + (sty ? ' style="' + sty + '"' : '') + ' draggable="false"' + (SJ ? ' data-sdg="1"' : ' data-dg="1"') + ' data-a="itemOpen" data-id="' + it.id + '"' + (tie ? ' data-up="' + tie.id + '"' : '') + '>';
  if (tie) h += suprHtml(tie);   // 다른 칸에 있는 윗줄 이름 (하위 항목이라는 표시)
  if (lkCls.indexOf('ltgt') >= 0) { var opp = colOf(LF) !== colOf(it); if (!opp) h = h.replace('class="ln', 'class="ln lsame'); h += '<span class="cdot' + (opp ? '' : ' sm') + '" aria-label="여기에 연결"></span>'; }
  if (isNow && !(SJ && o && o.ap && o.ap.n)) h += '<i class="nowdot' + (nTk ? ' tk' + nTk : '') + '" title="지금 할 일' + (nowPinned(it) ? ' (직접 지정)' : '') + '" aria-label="지금 할 일"></i>';   // 번호 줄은 번호가 주황
  h += '<input type="checkbox" data-c="itemDone" data-id="' + it.id + '"' + (s === 'done' ? ' checked' : '') + ' aria-label="' + (s === 'done' ? '다시 열기' : s === 'wait' ? '회신 받음' : '끝으로 표시') + '">';   // 회신 대기 줄도 체크 = 회신 받음
  // 하위 줄은 늘 윗줄 밑에 보이고, 끝난 하위는 끝난 줄 규칙대로 접힘 (숫자 딱지 없음)
  /* 고치는 줄 = 글 자리만 쓰는 칸으로 바뀜. 앞뒤 딱지(번호 · PIC · 날짜 · 시점 · 사람)는 그대로 둬서 글 폭 · 줄바꿈 · 높이가 안 바뀜
   * (12/19 사용자 "작성하고 있는데 화면이 위아래로 왔다갔다": 딱지가 빠지며 글 폭이 달라져 줄 수가 바뀌고, 아래 줄들이 들썩였음) */
  if (ui.editItem === it.id) return h + (SJ ? sjLnPre(it, o) : '') + lnDateHtml(it, o) + '<textarea rows="1" class="inp tedit autoh" data-nl="1" data-fk="tedit" data-c="itemRename" data-e="teditDone" data-id="' + it.id + '" aria-label="안건 고치기">' + esc(it.text) + '</textarea>' + (SJ ? sjLnPost(it, o) : '') + planbChip(it) + (SJ && o && o.ap ? '' : pwHtml(it)) + '</div>';
  if (s === 'wait' || (s === 'done' && it.prev === 'wait')) txt = txt.replace(/^\[답변대기\]\s*/, '');
  /* 누구 답인지 안 정한 옛 줄: 어림한 칸에 두고, 고객 / 내부 단추로 확정 */
  var wtag = '';   // 칸(왼쪽 내부 / 오른쪽 고객)이 곧 구분이라 따로 묻지 않음
  h += (SJ ? sjLnPre(it, o) : '') + lnDateHtml(it, o) + '<span class="tx" title="' + txt + '">' + txt + '</span>' + wtag + (SJ ? sjLnPost(it, o) : '') + planbChip(it) + (SJ && o && o.ap ? '' : pwHtml(it));   // 관리표 줄: 담당자는 앞 PIC 딱지로. SJ: 체크 칸 바로 옆에 누구 차례 딱지
  var hasWait = liveKids(it).some(function (k) { return showSide(IX.item[k]) === 'wait'; });
  /* 내 차례 → 답 기다림으로 넘기기: 방향이 곧 칸 (왼쪽 = 고객 칸, 오른쪽 = 내부 칸). 이 일은 끝으로, 그 칸에 화살표로 이어진 줄이 생김 */
  var toMeB = colKey(it) === 'me' || TOUCH ? '' : colKey(it) === 'in' ? '<button type="button" class="lwait me hov" data-a="itToMe" data-id="' + it.id + '" title="이 회신을 받고 할 일을 가운데 내 차례에 화살표로 이어 만들어" aria-label="내 차례로">' + tlab('r', '내 차례 →') + '</button>' : '<button type="button" class="lwait me hov" data-a="itToMe" data-id="' + it.id + '" title="이 회신을 받고 할 일을 가운데 내 차례에 화살표로 이어 만들어" aria-label="내 차례로">' + tlab('l', '← 내 차례') + '</button>';   // 회신 대기 줄 → 내 차례 (끝난 줄도, 몇 번이든)
  var toW = ''; if (colKey(it) === 'me' && !TOUCH) toW = '<button type="button" class="lwait in hov" data-a="itWait" data-who="in" data-id="' + it.id + '" title="회사 내부 답을 기다리는 줄을 왼쪽 칸에 화살표로 이어 만들어" aria-label="내부 답 기다리기">' + tlab('l', '← 내부') + '</button><button type="button" class="lwait cu hov" data-a="itWait" data-who="cu" data-id="' + it.id + '" title="고객 답을 기다리는 줄을 오른쪽 칸에 화살표로 이어 만들어" aria-label="고객 답 기다리기">' + tlab('r', '고객 →') + '</button>';
  /* 줄에 올리면 딱지 자리에 뜨는 단추. 자리를 미리 잡아 둬서 글을 가리거나 밀지 않음 */
  var Q = function (a, label, tip, ic) { return '<button data-a="' + a + '" data-id="' + it.id + '" title="' + tip + '"' + (ic ? ' aria-label="' + label.replace(/^\+ /, '') + '">' + tlab(ic, label) : '>' + label) + '</button>'; }, qa = '';
  /* "종료"는 뺌: 체크(끝냄)·우클릭 "끝"과 같은 일이라 겹침 */
  /* 꼬리 첫 묶음은 모든 줄 같은 함수: + 담당자 + 방식 + 하위 항목 추가.
   * 빌드 69: 하위 항목 추가는 모든 줄에 (칸 · 체크 · 흐름 · 하위 줄 가리지 않음). 누르면 그 줄 바로 밑(같은 칸)에 쓰는 칸. 다른 칸에 달려면 줄 우클릭 메뉴 */
  qa += pwQa(it) + lnDateQa(it, o);   // + 날짜 (12/18 "모든 항목에 날짜를 적을 수 있어야 해")
  qa += '<button class="tsub" data-a="addSub" data-id="' + it.id + '" title="이 줄 밑에 하위 항목 달기 (다른 칸에 달려면 줄을 우클릭)" aria-label="하위 항목 추가">' + tlab('sub', '+ 하위 항목 추가') + '</button>';

  /* 줄에 올렸을 때만 뜨는 단추들: 글 위에 겹쳐서 뜨므로 글 자리를 안 먹음.
   * 묶음 셋을 칸막이로 나눔: [이 줄 정보·구조: 회색 작은 글씨] | [흐름 이어 가기: 강조색] | [지우기] */
  var SEP = '<span class="tsep" aria-hidden="true"></span>', grp = [];
  if (qa) grp.push('<span class="tg tinfo">' + qa + '</span>');
  if (SJ) { toMeB = ''; toW = TOUCH ? '' : sjLinkBtn(it); }
  if (toMeB + toW) grp.push('<span class="tg tflow">' + toMeB + toW + '</span>');
  if (!TOUCH) grp.push('<button class="xdel" data-a="itDelete" data-id="' + it.id + '" title="' + (SJ ? '삭제하기' : '삭제하기') + ' (Ctrl+Z로 되돌리기)" aria-label="' + (SJ ? '삭제하기' : '삭제하기') + '">' + ICO.x + '</button>');
  var tail = grp.join(SEP);
  return h + (tail ? '<span class="tail">' + tail + '</span>' : '') + (SJ && !TOUCH ? '<span class="sjlkw">' + sjLinkBtn(it) + '</span>' : '') + '</div>' + pwBoxHtml(it);
}
/* 다른 칸에 있는 윗줄 이름: 하위 줄 맨 위에 작게 "└ 윗줄 글" */
function suprHtml(p) { var t = esc(itemText(p)); return '<span class="supr" title="윗줄: ' + t + '">' + t + '</span>'; }
/* ───────── 안건마다 메일 붙이기: 줄의 ✉ 단추 → 줄 바로 밑에 붙여넣는 칸 (창 없음). 붙여넣는 순간 저장 ───────── */
function itemMails(it) { return logsOf(it.caseId).filter(function (l) { return l.itemId === it.id && l.from !== 'sys' && !l.del; }).sort(function (a, b) { return a.t - b.t; }); }
var FROM_WORD = { us: '보냄', cu: '받음', in: '내부', memo: '메모' };
function mailBoxHtml(it) {
  var ms = itemMails(it);
  return '<div class="mbox" data-a="noop">' +
    (ms.length ? '<div class="mlist">' + ms.map(function (l) { return '<div class="mrow"><span class="mt">' + fmtMD(l.t) + ' ' + fmtHM(l.t) + '</span><span class="chip ' + (l.from === 'cu' ? 'cu' : l.from === 'us' ? 'us' : '') + '">' + (FROM_WORD[l.from] || '메모') + '</span><span class="tx">' + esc(l.text) + '</span>' + bodyBtn(l) + '</div>' + bodyBlock(l); }).join('') + '</div>' : '') +
    '<textarea class="inp mpaste" data-fk="mbox" data-mbox="' + it.id + '" rows="3" placeholder="이 일에서 보낸 메일을 여기에 통째로 붙여넣어 (Ctrl+V). 붙여넣는 순간 저장되고 위에 바로 보여" aria-label="메일 붙여넣기"></textarea>' +
    '<div class="row"><span class="sp"></span><button type="button" class="btn sm" data-a="itMailClose">닫기</button></div></div>';
}
ACT.itMail = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var id = el.getAttribute('data-id'); ui.mailIt = ui.mailIt === id ? '' : id; ui.editItem = ''; ui.add = null;
  if (ui.mailIt) ui.focus = 'mbox'; render();
};
ACT.itMailClose = function (el, e) { if (e) e.stopPropagation(); ui.mailIt = ''; render(); };
/* 제목이 없으면 본문에서 인사말(Dear … / Hi … / 안녕하세요)을 건너뛴 첫 줄 */
function mailTitle(raw) {
  var ls = String(raw || '').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
  var g = /^(dear|hi|hello|hey|good (morning|afternoon|evening)|to|cc|안녕|수신|참조)\b|^(dear|hi|hello)|^.{0,40}(님|께|team|팀)\s*[,，]?$|[,，]$/i;
  var s = ls.filter(function (x) { return !g.test(x); })[0] || ls[0] || '(제목 없음)';
  return s.length > 90 ? s.slice(0, 90) + '…' : s;
}
function itMailSave(it, raw) {
  raw = String(raw || ''); if (!raw.trim() || !it) return;
  var rows = parseMails(raw, it.caseId), out;
  if (rows.length) out = rows.map(function (r) { var t = new Date(r.t).getTime(); return { t: isNaN(t) ? now() : t, from: r.unsure && r.unsure.from ? 'us' : r.from, text: (r.title || '').trim() || mailTitle(r.body), body: (r.body || '').trim() }; });
  else out = [{ t: now(), from: 'us', text: mailTitle(raw), body: raw.trim() }];
  ui.logOpen = ui.logOpen || {};
  change(function () {
    out.forEach(function (o) { var l = put('logs', { id: uid(), caseId: it.caseId, stepId: it.stepId || '', itemId: it.id, t: o.t, from: o.from, text: o.text, body: o.body, sum: '', shared: o.from === 'cu' ? 'n' : '' }); if (l && out.length === 1) ui.logOpen[l.id] = 1; });
    it.m = now(); touch('items', it);
  }, '메일 ' + out.length + '통을 붙였어: ' + itemText(it));
}
document.addEventListener('paste', function (e) {
  var ta = e.target && e.target.closest && e.target.closest('textarea[data-mbox]'); if (!ta) return;
  setTimeout(function () { var v = ta.value; ta.value = ''; itMailSave(IX.item[ta.getAttribute('data-mbox')], v); }, 0);
});
document.addEventListener('keydown', function (e) {
  var ta = e.target && e.target.closest && e.target.closest('textarea[data-mbox]'); if (!ta) return;
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); var v = ta.value; ta.value = ''; itMailSave(IX.item[ta.getAttribute('data-mbox')], v); }
});
function pickRow(label, key, opts, val, act, id) {
  return '<div class="pick"><span class="pl">' + label + '</span>' + opts.map(function (o) {
    return '<button type="button" class="fl ' + (o[2] || '') + (val === o[0] ? ' on' : '') + '" data-keep="1" data-a="' + act + '" data-k="' + key + '" data-v="' + o[0] + '"' + (id ? ' data-id="' + id + '"' : '') + '>' + o[1] + '</button>';
  }).join('') + '</div>';
}
var WHO_OPTS = [['cu', '고객', 'cu'], ['in', '내부', 'in']];
var UNTIL_WAIT = [['1h', '1시간'], ['today', '오늘 안'], ['tomorrow', '내일'], ['3d', '3일'], ['', '없음']];
var UNTIL_ME = [['today', '오늘'], ['tomorrow', '내일'], ['3d', '3일'], ['', '없음']];
var AFTER_OPTS = [['mail', '재촉 메일'], ['call', '전화'], ['custom', '직접 쓰기']];
function addPreview() {
  var a = ui.add; if (!a || a.until || a.noParse) return a && a.noParse ? '<span class="hint">날짜로 안 읽고 글자 그대로 넣어.</span>' : '';
  var p = parseDue(a.text || ''); if (!p) return '';
  return '<button type="button" class="chip amber" data-keep="1" data-a="addNoParse" title="누르면 날짜로 안 읽어">' + esc(dueLabel(p.due, p.day)) + (a.side === 'wait' ? '까지' : '') + '로 잡힘 ✕</button>';
}
function addBoxHtml() {
  var a = ui.add, h = '<div class="add" data-a="noop">', par = a.ref && IX.item[a.ref];
  var pa = a.parent && IX.item[a.parent];
  if (pa) h += '<div class="row addref"><span class="tx">└ ' + esc(itemText(pa)) + '의 하위로</span><button type="button" class="lnk" data-keep="1" data-a="addNoParent">따로 쓰기</button></div>';
  if (par) h += '<div class="row addref"><i class="lk" style="background:' + (linkColor(par) || LINK_COLORS[0]) + '"></i><span class="tx">↳ ' + esc(itemText(par)) + '에 이어서</span><button type="button" class="lnk" data-keep="1" data-a="addNoRef" aria-label="잇지 않기">✕</button></div>';
  h += '<input type="text" data-fk="add" data-m="add.text" data-e="addSave" value="' + esc(a.text) + '" placeholder="여기에 입력하세요" aria-label="' + (a.side === 'wait' ? '답 기다리는 것 쓰기' : '내 차례 쓰기') + '">';
  return h + '</div>';
}
/* 하위 항목 쓰는 칸: 상자 · 안내 없이 긴 밑줄 하나. Enter = 저장하고 다음 줄, 바깥 클릭 = 저장(빈 채면 사라짐), Esc = 취소 */
/* d = 들여 그릴 단계(윗줄과 같은 칸), tie = 다른 칸에 있는 윗줄(그 칸에 따로 선 자리 + 윗줄 이름) */
function subAddHtml(d, tie) {
  return '<div class="ln ' + (tie ? 'subx' : 'subl') + ' subadd" data-a="noop"' + (!tie && d > 1 ? ' style="--sd:' + Math.min(d, 3) + '"' : '') + (tie ? ' data-up="' + tie.id + '"' : '') + '>' + (tie ? suprHtml(tie) : '') +
    '<textarea rows="1" class="subin autoh" data-fk="add" data-m="add.text" data-e="addSave" data-nl="1" aria-label="하위 항목 쓰기">' + esc(ui.add.text || '') + '</textarea></div>';
}
function unfoldTo(c) { if (!c) return; if (ui.coFold) delete ui.coFold[c.companyId]; var p = parentOf(c); if (ui.fold) { delete ui.fold[c.id]; if (p) delete ui.fold[p.id]; } }
ACT.goCase = function (el, e) {
  if (e && e.detail > 1 && el.closest('.rail')) return;
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || !IX.company[c.companyId]) return;
  // 왼쪽 목록에서 건을 누르면 그 건(과 그 아래 항차 · 항차)만 크게
  closeFloat(); ui.miniView = 0; ui.miniPick = 0; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = '';
  var top = c; while (parentOf(top) && parentOf(top).companyId === c.companyId) top = parentOf(top);
  var moved = ui.co !== c.companyId || ui.only !== top.id;
  ui.co = c.companyId; ui.only = top.id; ui.railOpen = ui.railOpen || {}; ui.railOpen[c.companyId] = 1;
  if (moved) { try { history.pushState({ hcCo: c.companyId, hcOnly: top.id }, ''); } catch (x) {} }
  unfoldTo(c); ui.sel = c.id; saveUi(); render();
  if (SJ && c === top) { var sb = document.querySelector('[data-sc="board"]'); if (sb) sb.scrollTop = 0; return; }   // 수주 앱: 고른 PO의 머리 · 업체 배경이 맨 위에 보이게
  var tr = document.querySelector('.bd .crow[data-id="' + c.id + '"]') || (SJ && document.querySelector('.poh .trkr[data-id="' + c.id + '"]')); if (tr && tr.scrollIntoView) { var sbx = SJ && document.querySelector('[data-sc="board"]'), R = tr.getBoundingClientRect(), V = sbx ? sbx.getBoundingClientRect() : { top: 0, bottom: window.innerHeight }; if (!SJ || R.top < V.top || R.bottom > V.bottom) tr.scrollIntoView({ block: SJ ? 'nearest' : 'center' }); }   // 수주 105 사용자 "선택할 때 화면 안 움직이게": 보이는 줄이면 그대로   // 수주: \ud56d\ucc28 = P\u004f 머리 선적 띠의 그 줄(12/19 밤, 아래 옛 판 없음)
};
ACT.caseWork = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); if (!IX.cs[id]) return; closeFloat(); ui.sel = id; ui.selStep = ''; ui.tab = 'work'; ui.add = null; saveUi(); render(); };
/* 건 칸의 단계 단추: 누르면 그 자리에서 단계를 정하는 작은 칸이 열림 */
function stageBtn(c) {
  var st = stageState(c), cur = curStep(c); if (st === 'none') return '';
  var lab = st === 'doing' ? esc(cur.name) : st === 'unknown' ? (isLot(c) ? '시작 전' : '단계 확인 필요') : st === 'next' ? '다음 단계 고르기' : '모든 단계 끝';
  return '<button type="button" class="stg ' + st + '" data-a="efOpen" data-case="' + c.id + '" data-k="stage" title="' + (st === 'doing' ? esc(cur.no + ' ' + cur.name) + ' 진행 중' : lab) + ' · 눌러서 바로 단계 정하기">' + lab + '<span class="car" aria-hidden="true">▾</span></button>';
}
function anyNote(c) { return hasNote(c, '') || (c.steps || []).some(function (s) { return hasNote(c, s.id); }); }
/* END USER: 고정 메모의 'END USER: 이름'을 눈에 띄는 딱지로. 적혀 있으면 이 건에서 업체는 AGENT */
function euHtml(c) {
  var eu = euOf(c); if (!eu) return '';
  var co = IX.company[c.companyId];
  return '<div class="eur"><button type="button" class="euc" data-a="factOpen" data-case="' + c.id + '" title="END USER(최종 고객) · 눌러서 고치기"><b>END USER</b>' + esc(eu) + '</button><span class="agt" title="이 PO는 ' + esc(co.name) + '을(를) 거쳐서 END USER에게 가">' + esc(co.name) + ' = AGENT</span></div>';
}
/* 노트: 건 전체 / 단계마다. 우리 쪽 · 고객 쪽 칸. 쓰는 대로 저장 */
function noteBoxHtml(c, sid, w) {
  var n = noteOf(c, sid) || {}, A = function (k) { return 'data-fk="nt-' + w + '-' + k + '" data-i="noteIn" data-a="noop" data-case="' + c.id + '" data-step="' + (sid || '') + '" data-k="' + k + '"'; };
  return '<div class="notes"><div class="col"><span class="chip us">우리</span><textarea class="inp note" ' + A('us') + ' aria-label="우리 쪽 노트" placeholder="우리가 할 일 · 준비 · 규칙">' + esc(n.us || '') + '</textarea></div>' +
    '<div class="col"><span class="chip cu">고객</span><textarea class="inp note" ' + A('cu') + ' aria-label="고객 쪽 노트" placeholder="고객이 할 일 · 고객 반응">' + esc(n.cu || '') + '</textarea></div></div>';
}
ACT.noteIn = function (el) {
  var c = IX.cs[el.getAttribute('data-case')]; if (!c) return;
  var sid = el.getAttribute('data-step') || '', id = c.id + '|' + sid, k = el.getAttribute('data-k') === 'cu' ? 'cu' : 'us';
  var n = IX.note[id] || { id: id, caseId: c.id, stepId: sid, us: '', cu: '' };
  n[k] = el.value; put('notes', n); IX.note[id] = n; persist();
};
ACT.notePick = function (el) { if (ui.pop && ui.pop.type === 'ef') { ui.pop.step = el.getAttribute('data-id') || ''; ui.focus = 'nt-p-us'; render(); } };

/* ───────── 오른쪽: 고른 건 ───────── */
function logRowHtml(l, c, short) {
  var t = short ? (dayDiff(l.t, now()) === 0 ? fmtHM(l.t) : fmtMD(l.t)) : (dayDiff(l.t, now()) === 0 ? '오늘 ' + fmtHM(l.t) : fmtMDW(l.t) + ' ' + fmtHM(l.t));
  var share = l.shared === 'n' ? '<button class="chip amber" data-a="logShare" data-id="' + l.id + '" title="누르면 공유함으로">' + (l.from === 'cu' ? '내부 공유 안 함' : '고객 회신 안 함') + '</button>' : l.shared === 'y' ? '<button class="chip" data-a="logShare" data-id="' + l.id + '">' + (l.from === 'cu' ? '내부 공유함' : '고객 회신함') + '</button>' : '';
  if (l.from === 'sys') return '<div class="rc' + (short ? ' short' : '') + '"><span class="tm' + (short ? ' short' : '') + '">' + t + '</span>' + (short ? '' : fromChip('sys')) + '<span class="tx mut">' + esc(l.text) + '</span></div>';
  return '<div class="rc lg-row' + (short ? ' short' : '') + '" data-a="logEdit" data-id="' + l.id + '"><span class="tm' + (short ? ' short' : '') + '">' + t + '</span>' + fromChip(l.from) + '<span class="tx" title="' + esc(l.text + (l.sum ? ' · ' + l.sum : '')) + '">' + esc(l.text) + (l.sum ? ' <span class="mut">· ' + esc(l.sum) + '</span>' : '') + '</span>' + share + bodyBtn(l) + '</div>' + bodyBlock(l);
}
/* 메일 본문: 줄의 "본문 보기"를 누르면 그 밑에 펼침 */
function bodyBtn(l) { return l.body ? '<button type="button" class="bodyb' + (ui.logOpen && ui.logOpen[l.id] ? ' on' : '') + '" data-a="logBody" data-id="' + l.id + '">' + (ui.logOpen && ui.logOpen[l.id] ? '본문 접기 ▴' : '본문 보기 ▾') + '</button>' : ''; }
function bodyBlock(l) { return l.body && ui.logOpen && ui.logOpen[l.id] ? '<div class="mbody" data-a="noop">' + esc(l.body) + '</div>' : ''; }
ACT.logBody = function (el, e) { if (e) { e.stopPropagation(); e.preventDefault(); } var id = el.getAttribute('data-id'); ui.logOpen = ui.logOpen || {}; if (ui.logOpen[id]) delete ui.logOpen[id]; else ui.logOpen[id] = 1; render(); };
var LOG_FROM = [['memo', '메모', ''], ['cu', '고객 → 우리', 'cu'], ['us', '우리 → 고객', 'us'], ['in', '내부', 'in']];
function logAddHtml(key, ph) {
  var st = ui[key];
  return '<div class="row wrap" style="gap:6px">' + LOG_FROM.map(function (o) { return '<button type="button" class="fl ' + o[2] + (st.from === o[0] ? ' on' : '') + '" data-keep="1" data-a="logFrom" data-key="' + key + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>' +
    '<input type="text" class="qline" data-fk="' + key + '" data-m="' + key + '.text" data-e="logSave" data-key="' + key + '" value="' + esc(st.text) + '" placeholder="' + ph + '" aria-label="메일이나 메모 한 줄 쓰기">';
}
function itemCardHtml(it, c) {
  var s = showSide(it), esc_ = isEsc(it), late = isLate(it);
  var logs = logsOf(c.id).filter(function (l) { return l.itemId === it.id; }).sort(function (a, b) { return a.t - b.t; });
  var h = '<div class="card' + (late ? ' late' : '') + '" data-a="noop" data-card="' + it.id + '">';
  h += '<div class="row"><input type="text" class="inp ttl" style="flex:1" data-fk="ttl-' + it.id + '" data-c="itemRename" data-e="blur" data-id="' + it.id + '" value="' + esc(it.text) + '" aria-label="안건 이름">' + (it.side === 'wait' ? whoChip(it.who) : '') + chipHtml(esc_ ? { label: '답 없음 ' + dueChip(it).label, cls: 'red' } : dueChip(it)) + '<button class="btn txt sm" data-a="itemClose">접기</button></div>';
  if (esc_) h += '<div class="rc short"><span class="tm short">' + fmtHM(it.due) + '</span><span class="tx" style="color:var(--red-t)">답 없음. 내 차례로 넘어옴: ' + esc(afterWord(it)) + '</span></div>';
  var lcol = linkColor(it) || LINK_COLORS[0], chipOf = function (o, unlinkId) { return '<span class="chip line" style="gap:4px;max-width:100%"><i class="lk" style="background:' + lcol + '"></i><span class="tx">' + esc(itemText(o)) + '</span><button class="lnk" style="color:var(--t3);text-decoration:none" data-a="unlink" data-id="' + unlinkId + '" aria-label="끊기">✕</button></span>'; };
  var nexts = (IX.kids[it.id] || []).map(function (k) { return IX.item[k]; }).filter(Boolean);
  var cands = itemsOf(c.id).filter(function (x) { return x.id !== it.id && !x.del && !isAncestor(it, x); });
  var curRef = predOf(it) ? it.ref : '';
  h += '<div class="pick"><span class="pl">앞 줄</span><select class="inp sel" style="flex:1;min-width:0" data-c="itemRef" data-id="' + it.id + '" aria-label="이 줄 바로 앞 줄"><option value="">없음 (흐름의 시작)</option>' + cands.map(function (x) { return '<option value="' + x.id + '"' + (x.id === curRef ? ' selected' : '') + '>' + (colOf(x) === 'wait' ? (whoOf(x) === 'in' ? '[내부 답] ' : '[고객 답] ') : '[내 차례] ') + esc(itemText(x)) + '</option>'; }).join('') + '</select></div>';
  if (parentOf2(it)) h += '<div class="row wrap" style="gap:6px"><span class="pl">하위</span><span class="tx">' + esc(itemText(parentOf2(it))) + '의 하위</span><button class="btn sm" data-a="unSub" data-id="' + it.id + '">하위에서 빼기</button></div>';
  if (nexts.length) h += '<div class="row wrap" style="gap:6px"><span class="pl">다음 줄</span>' + nexts.map(function (o) { return chipOf(o, o.id); }).join('') + '</div>';
  h += logs.map(function (l) { return logRowHtml(l, c, true); }).join('');
  if (it.side === 'wait') {
    var aft = it.after === 'call' || it.after === 'mail' || !it.after ? it.after : 'custom';
    h += pickRow('누구 답', 'who', WHO_OPTS, it.who, 'itPick', it.id) +
      '<div class="pick"><span class="pl">언제까지</span>' + UNTIL_WAIT.map(function (o) { return '<button type="button" class="fl' + ((it.due ? it.wk : '') === o[0] && (o[0] || !it.due) ? ' on' : '') + '" data-a="itPick" data-k="until" data-v="' + o[0] + '" data-id="' + it.id + '">' + o[1] + '</button>'; }).join('') + dueInput(it) + '</div>' +
      pickRow('지나면', 'after', AFTER_OPTS, aft || '', 'itPick', it.id);
    if (aft === 'custom') h += '<input type="text" class="inp" data-fk="aft-' + it.id + '" data-c="itemAfter" data-e="blur" data-id="' + it.id + '" value="' + esc(it.after === 'custom' ? '' : it.after) + '" placeholder="기한이 지나면 할 일" aria-label="지나면 할 일">';
  } else if (it.side === 'me') {
    h += '<div class="pick"><span class="pl">언제까지</span>' + UNTIL_ME.map(function (o) { return '<button type="button" class="fl' + ((it.due ? it.wk : '') === o[0] && (o[0] || !it.due) ? ' on' : '') + '" data-a="itPick" data-k="until" data-v="' + o[0] + '" data-id="' + it.id + '">' + o[1] + '</button>'; }).join('') + dueInput(it) + '</div>';
  }
  h += '<div class="row wrap">';
  var B = function (a, t, cls) { return '<button class="btn md ' + (cls || '') + '" data-a="' + a + '" data-id="' + it.id + '">' + t + '</button>'; };
  if (esc_) h += B('itReply', '회신 필요') + B('itRetry', retryWord(it)) + B('itDone', '종료');
  else if (s === 'wait') h += B('itReply', '회신 필요', 'edit') + B('itDone', '종료') + B('itToMe', '내 차례로');
  else if (s === 'me') h += B('itDone', '끝') + '<button class="btn md edit" data-a="itAsk" data-who="cu" data-id="' + it.id + '">+ 고객 회신 대기</button><button class="btn md edit" data-a="itAsk" data-who="in" data-id="' + it.id + '">+ 내부 회신 대기</button>' + (it.parent ? '' : B('addSub', '+ 하위'));
  else h += B('itReopen', '다시 열기');
  if (s !== 'done') h += '<button class="btn md" data-a="linkStart" data-id="' + it.id + '">연결하기</button>';
  h += '<button class="btn md txt danger sp" data-a="itDelete" data-id="' + it.id + '">삭제하기</button></div>';
  if (s !== 'done') h += logAddHtml('itLog', '여기에 입력하세요');
  return h + '</div>';
}
function dueInput(it) {
  return '<input type="datetime-local" class="inp due" data-c="itemDue" data-id="' + it.id + '" value="' + (it.due ? toLocalInput(it.due) : '') + '" aria-label="날짜와 시간 직접 고르기">';
}
/* 안건 번호: 열린 줄 1, 2, 3 … / 하위 일 1-1, 1-2 … (끝난 줄은 번호 없음) */
function itemNums(ordered) {
  var out = {}, n = 0, k = {};
  ordered.forEach(function (it) { if (showSide(it) === 'done') return; var p = parentOf2(it); if (p && out[p.id]) { k[p.id] = (k[p.id] || 0) + 1; out[it.id] = out[p.id] + '-' + k[p.id]; } else out[it.id] = String(++n); });
  return out;
}
function sideListHtml(list, c) {
  var ordered = nestItems(list), nums = itemNums(ordered);
  return ordered.map(function (it) { return lineHtml(it, 'side', nums[it.id]); }).join('');
}
function stepLineHtml(c) {
  var st = stageState(c), cur = curStep(c);
  if (st === 'none') return '';
  if (st === 'doing') {
    var nx = nextTodo(c, cur);
    return '<div class="stepln"><span class="pn">' + esc(cur.no) + '</span><strong class="tx" title="' + esc(cur.name + (cur.note ? ' · ' + cur.note : '')) + '">' + esc(cur.name) + '</strong><span class="chip blue">진행 중</span>' +
      '<button class="btn md pri" data-a="stepDone" data-id="' + c.id + '">' + (nx ? '완료하고 ' + esc(nx.no) + '번으로' : '완료') + '</button><button class="btn md" data-a="stepSkip" data-id="' + c.id + '">건너뜀</button></div>';
  }
  if (st === 'end') return '<div class="stepln"><span class="pn end">✓</span><strong class="tx">모든 단계가 끝났어</strong><button class="btn md" data-a="caseClose" data-id="' + c.id + '">끝난 PO로 접기</button></div>';
  return '<div class="stepln"><strong class="nw">' + (st === 'unknown' ? '지금 단계 확인 필요' : '다음 단계를 골라줘') + '</strong><span class="hint tx">위 숫자를 눌러 지금 단계로 정해.</span></div>';
}
function dotsHtml(c) {
  if (!(c.steps || []).length) return '';
  return '<div class="dots">' + c.steps.map(function (s) {
    return '<button class="d ' + (s.st === 'done' ? 'done' : s.st === 'doing' ? 'now' : s.st === 'skip' ? 'skip' : '') + '" data-a="stepPop" data-case="' + c.id + '" data-id="' + s.id + '" title="' + esc(s.no + ' ' + s.name) + '" aria-label="' + esc(s.no + ' ' + s.name) + '">' + esc(s.no) + '</button>';
  }).join('') + '</div>';
}
function caseHeadHtml(c, big) {
  var co = IX.company[c.companyId], tpl = IX.tpl[c.tplId], dd = ddText(c), t = parseYmd(c.date);
  var info = [t ? fmtFull(t).replace(/^(\d+)\.(\d+)\.(\d+)/, '$1.$2.$3') + (c.kind === 'voy' ? ' 납품' : '') : '', c.desc || '', c.ref || ''].filter(Boolean).join(' · ');
  var par = parentOf(c);
  var kn = par ? co.name + ' · ' + par.name + ' 의 항차' : co.name + ' · ' + kindName(c.kind) + (tpl ? ' · ' + tpl.name : '');
  if (par || c.kind === 'voy') info = [c.qty ? c.qty + '대' : '', par || (c.kind === 'voy' && !lotsOfOrder(c).length) ? '출하 ' + (c.ship ? rddLabel(c.ship) : '확인 필요') + ' · 반입 ' + (c.date ? rddLabel(c.date) : '확인 필요') : '', c.desc || ''].filter(Boolean).join(' · ');
  return '<div class="chead"><div class="crumb"><span class="tx" title="' + esc(kn) + '">' + esc(kn) + '</span>' +
    (par ? '<button class="btn sm" data-a="select" data-id="' + par.id + '">' + (par.kind === 'voy' ? 'PO 보기' : '윗 항목 보기') + '</button>' : '') + (big ? '' : '<button class="btn sm" data-a="tab" data-v="work" title="PO 작업판에서 크게 보기">크게 보기</button>') +
    '<button class="btn sm" data-a="caseSteps" data-id="' + c.id + '" title="이 PO의 단계만 바꿔. 틀은 그대로야">단계 수정</button>' +
    '<button class="btn sm edit" data-a="caseEdit" data-id="' + c.id + '" title="PO 이름 · 종류 · 날짜 · 설명">수정</button></div>' +
    '<div class="ctitle"><h2>' + esc(c.name) + '</h2>' + (dd ? '<span class="chip' + (/지남|빠름/.test(dd) ? ' red' : '') + '">' + dd + '</span>' : '') + '</div>' +
    (info ? '<div class="cinfo">' + esc(info) + '</div>' : '') + '</div>';
}
function doneTail(list, c) { return list.slice(0, 30).map(function (it) { return lineHtml(it, 'side'); }).join(''); }
function itemsSecHtml(c, ci, lg) {
  var S = function (col, name, list, done, tip, first) {
    return '<div class="sh shc-' + col + '"' + (first ? '' : ' style="margin-top:8px"') + '><span>' + name + '</span><span class="n">' + list.length + '</span></div>' + sideListHtml(list, c) + doneTail(done, c) +
      '<input type="text" class="qline' + (lg ? ' lg' : '') + '" data-fk="qa-' + col + '" data-m="qadd.' + col + '" data-e="quickAdd" data-col="' + col + '" value="' + esc(ui.qadd[col] || '') + '" placeholder="여기에 입력하세요" title="' + tip + '을 쓰고 Enter" aria-label="' + name + ' 쓰기">';
  };
  return S('me', '내 차례', ci.me, ci.meDone, '내가 할 일', 1) + S('cu', '고객 회신 대기', ci.cu, ci.cuDone, '고객에게서 기다리는 답') + S('in', '내부 회신 대기', ci.inn, ci.inDone, '회사 내부에서 기다리는 답');
}
function noteOf(c, stepId) { return IX.note[c.id + '|' + (stepId || '')] || null; }
function hasNote(c, stepId) { var n = noteOf(c, stepId); return !!(n && ((n.us || '').trim() || (n.cu || '').trim())); }
/* 납품 항차: 한 줄에 하나. 대수 · 운송 · 출하 · 반입은 전체 판과 같은 딱지를 눌러 그 자리에서 고침 */
function lotListHtml(o) {
  if (isLot(o)) return '';
  var ks = lotsOfOrder(o), sum = ks.reduce(function (a, x) { return a + (parseInt(x.qty, 10) || 0); }, 0);
  var rowOf = function (x) {
    var ci = caseItems(x.id), st = stageState(x), cur = curStep(x), dd = ddText(x), late = /지남/.test(dd) && st !== 'end';
    return '<div class="lr" data-a="select" data-id="' + x.id + '" title="' + esc(x.name + (st === 'none' ? '' : ' · ' + (st === 'end' ? '끝' : cur ? cur.name : '시작 전')) + (dd ? ' · ' + dd : '')) + '">' + caseBadge(x, ci) + '<strong class="lrn">' + esc(x.name) + '</strong>' + efsHtml(x) +
      (dateClash(x) ? '<span class="chip red nw">반입이 출하보다 빠름</span>' : late ? '<span class="chip red nw">' + esc(dd) + '</span>' : '') +
      '<span class="lrc">' + [ci.me.length ? '내 ' + ci.me.length : '', ci.wait.length ? '기다림 ' + ci.wait.length : ''].filter(Boolean).join(' · ') + '</span></div>';
  };
  if (o.kind !== 'voy') {   // 항차: PO처럼 메일 · 메모 · 단계를 따로 굴릴 것마다 한 줄
    return '<div class="sec" style="gap:2px"><div class="sh"><span>항차</span><span class="n">' + ks.length + '</span></div>' + ks.map(rowOf).join('') +
      '<input type="text" class="qline" data-fk="sub-' + o.id + '" data-id="' + o.id + '" data-e="subAdd" placeholder="여기에 입력하세요" title="따로 챙길 항차마다 한 줄. 전체 판에서 이 PO 아래에 줄이 생겨" aria-label="항차 추가"></div>';
  }
  var h = '<div class="sec" style="gap:2px"><div class="row" style="margin-bottom:4px"><div class="sh"><span>납품 항차</span><span class="n">' + (o.qty ? '총 ' + esc(o.qty) + '대' + (sum && sum !== +o.qty ? ' · 항차 합 ' + sum + '대' : '') : ks.length ? '항차 합 ' + sum + '대' : '') + '</span></div><button class="btn sm sp" data-a="lotAdd" data-id="' + o.id + '">' + ICO.plus + '항차</button></div>';
  if (!ks.length) return h + '<span class="hint">한 번에 보내는 PO야. 나눠 보내게 되면 + 항차를 눌러. 누를 때마다 한 줄씩(1차, 2차 …) 생기고, 1차는 지금 날짜 · 대수를 그대로 가져가.</span></div>';
  return h + ks.map(rowOf).join('') + '</div>';
}
function x0msg(o) { if (SJ) return '장비 줄을 더했어'; return lotsOfOrder(o).length ? lotNo(lotsOfOrder(o).length) + '를 더했어' : '1차를 만들었어. 나눠 보내면 + 항차를 한 번 더'; }
ACT.lotAdd = function (el) {
  var o = IX.cs[el.getAttribute('data-id')]; if (!o) return;
  var x; change(function () {
    var n = lotsOfOrder(o).length;
    /* 한 번 누르면 딱 한 줄. 처음엔 지금 날짜 · 대수를 그대로 가진 1차, 그다음부터 2차 · 3차 … */
    x = n ? addLotCase(o, n, '', '', '') : addLotCase(o, 0, o.qty || '', o.date || '', o.ship || '', o.mode || '', o.shipAuto);
    if (SJ) { x.name = ''; touch('cases', x); }   // 장비 이름은 사람이 씀 (1차 · 2차 아님)
    o.closed = false; touch('cases', o);
  }, x0msg(o));
  if (x) { if (ui.fold) delete ui.fold[o.id]; ui.editCase = x.id; ui.newCase = x.id; ui.focus = 'cedit'; selectCase(x.id, false, true); var inp = document.querySelector('[data-fk="cedit"]'); if (inp) inp.select(); }   // 새 항차 줄 이름칸에 바로 커서 (n차 선택된 채)
};

/* ───────── 안건 동작 ───────── */
ui.qadd = { me: '', cu: '', 'in': '' }; ui.itLog = { from: 'memo', text: '' };
ACT.noop = function () {};
ACT.addOpen = function (el, e) {
  if (el.classList.contains('cell') && el.querySelector('.qline')) { if (ui.sel && ui.tab === 'board') clearSel(); return; }   // 입력줄이 늘 있는 칸의 빈 자리 = 빈 자리: 고르지 않고 풀기만
  var id = el.getAttribute('data-id'), side = el.getAttribute('data-side'), who = side === 'wait' ? (el.getAttribute('data-who') === 'in' ? 'in' : 'cu') : '';
  if (ui.add && ui.add.caseId === id && ui.add.side === side && (ui.add.who || '') === who) return;
  ui.add = { caseId: id, side: side, text: '', who: who, until: '', after: '', afterText: '', noParse: false };
  ui.focus = 'add';
  selectCase(id, true, true);
};
ACT.addPick = function (el) {
  var k = el.getAttribute('data-k'), v = el.getAttribute('data-v'), a = ui.add; if (!a) return;
  a[k] = a[k] === v && k !== 'who' ? '' : v;
  ui.focus = k === 'after' && a.after === 'custom' ? 'addAfter' : 'add';
  render();
};
ACT.addPrev = function () { var el = document.getElementById('addPrev'); if (el) el.innerHTML = addPreview(); };
ACT.addNoParse = function () { if (ui.add) { ui.add.noParse = true; ui.focus = 'add'; render(); } };
function newItem(caseId, side, text, o) {
  var c = IX.cs[caseId], cur = c && curStep(c), stepId = (o && o.stepId) || (cur ? cur.id : '');
  var due = 0, day = 0, wk = (o && o.until) || '';
  if (wk) { var d = dueFromKind(wk); due = d.due; day = d.day; }
  else if (!(o && o.noParse)) { var p = parseDue(text); if (p) { text = p.text; due = p.due; day = p.day; } }
  var it = { id: uid(), caseId: caseId, stepId: stepId, text: text, side: side, who: side === 'wait' ? ((o && o.who) === 'in' ? 'in' : 'cu') : '', due: due, day: day, wk: wk, after: side === 'wait' ? (o && o.after) || '' : '', c: now(), m: now() };
  var par = o && o.ref && IX.item[o.ref];
  if (par && par.caseId === caseId) { it.ref = par.id; if (par.stepId && !(o && o.stepId)) it.stepId = par.stepId; }
  var pp = o && o.parent && IX.item[o.parent];
  if (pp && !pp.del && pp.caseId === caseId) it.parent = pp.id;   // 빌드 69: 하위 항목은 어느 줄 밑에든, 어느 칸으로든
  put('items', it);
  return it;
}
ENT.addSave = function () {
  var a = ui.add; if (!a) return;
  var text = lineText(a.text); if (!text) return;
  var after = a.after === 'custom' ? (a.afterText || '').trim() : a.after;
  /* 다른 곳을 눌러 저장된 거면(초점 빠짐) 쓰는 칸은 닫음. Enter로 저장했을 때만 바로 다음 빈 칸 (12/17 사용자: "빈 공간 클릭하면 그냥 없어지게") */
  ui.add = window.__noFocus ? null : { caseId: a.caseId, side: a.side, ref: a.ref || '', parent: a.parent || '', text: '', who: a.who || '', until: '', after: '', afterText: '', noParse: false };
  ui.focus = ui.add ? 'add' : '';
  change(function () { newItem(a.caseId, a.side, text, { who: a.who, until: a.until, after: after, noParse: a.noParse, ref: a.ref, parent: a.parent }); });
};
ENT.quickAdd = function (el) {
  var col = el.getAttribute('data-col'), side = col === 'me' ? 'me' : 'wait', text = (ui.qadd[col] || '').trim(); if (!text || !IX.cs[ui.sel]) return;
  ui.qadd[col] = ''; ui.focus = 'qa-' + col;
  change(function () { newItem(ui.sel, side, text, { stepId: ui.tab === 'work' ? ui.selStep : '', who: col }); });
};
ENT.blur = function (el) { el.blur(); };
/* 12/17 (사용자: "커서를 저기 두고 클릭하면 저기에 커서가 생겨야지"): 줄 글을 누른 글자 자리 = 고치기 시작할 때 커서 자리. 글 밖(빈 곳)을 누르면 글 끝 */
function clickCaret(e, tx, full) {
  if (!e || !tx || !tx.contains(e.target)) return null;
  var node, off;
  if (document.caretRangeFromPoint) { var r = document.caretRangeFromPoint(e.clientX, e.clientY); if (r) { node = r.startContainer; off = r.startOffset; } }
  else if (document.caretPositionFromPoint) { var q = document.caretPositionFromPoint(e.clientX, e.clientY); if (q) { node = q.offsetNode; off = q.offset; } }
  if (!node || !tx.contains(node)) return null;
  var n = 0, w = document.createTreeWalker(tx, NodeFilter.SHOW_TEXT), t;
  while ((t = w.nextNode())) { if (t === node) { n += off; break; } n += t.nodeValue.length; }
  var shown = tx.textContent, lead = (full || '').length - shown.length;   // 앞에 떼어 보인 말이 있으면 그만큼 밀기
  return Math.max(0, Math.min((full || '').length, n + (lead > 0 && full.slice(lead) === shown ? lead : 0)));
}
ACT.itemOpen = function (el, e) {
  if (ui.linkFrom) { e.preventDefault(); linkClick(el.getAttribute('data-id')); return; }
  if (e.target.tagName === 'INPUT') return;
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  if (el.classList.contains('ln')) {   // 줄을 누르면 그 자리에서 바로 글 고치기 (펼쳐지는 상자 없음)
    ui.editItem = it.id; ui.focus = 'tedit'; ui.focusAt = clickCaret(e, el.querySelector('.tx'), it.text); render(); return;
  }
  goItem(it);   // 챙길 것 목록 등에서 누르면 그 줄로 가서 잠깐 반짝
};
ENT.teditDone = function (el) { var it = IX.item[ui.editItem]; CHG.itemRename(el); ui.editItem = ''; if (it && it.side !== 'done' && ui.tab === 'board') ui.focus = 'ql-' + it.caseId + '-' + (SJ ? 'me' : colKey(it)); render(); };
function goItem(it) {
  var c = IX.cs[it.caseId]; if (!c) return;
  if (ui.tab === 'board') unfoldTo(c);
  if (it.side === 'done') { ui.doneOpen = ui.doneOpen || {}; ui.doneOpen[c.id + ':' + colKey(it)] = 1; }
  ui.sel = c.id; saveUi(); render();
  var ln = document.querySelector('.ln[data-id="' + it.id + '"]'); if (!ln) return;
  if (ln.scrollIntoView) ln.scrollIntoView({ block: 'center' });
  ln.classList.add('flash'); setTimeout(function () { ln.classList.remove('flash'); }, 1400);
}
ACT.itemClose = function () { ui.openItem = ''; render(); };
function itemLog(it, text) { put('logs', { id: uid(), caseId: it.caseId, stepId: it.stepId || '', itemId: it.id, t: now(), from: 'sys', text: text }); }
function setSide(it, side, note) {
  it.prev = it.side === 'done' ? it.prev : showSide(it); it.side = side; it.m = now(); delete it.stay; delete it.ended;
  if (side === 'done') { it.doneAt = now(); var nc = IX.cs[it.caseId], ntk = nowTk(it); if (nc && nowPin(nc, ntk) === it.id) { nowPinSet(nc, ntk, ''); touch('cases', nc); } }   // 지금 할 일로 직접 지정한 줄을 끝내면 다시 자동
  if (note) itemLog(it, note);
  touch('items', it);
}
function doneItem(id) { var it = IX.item[id]; if (!it) return; change(function () { setSide(it, 'done', '끝'); if (ui.openItem === id) ui.openItem = ''; }, '끝으로 옮겼어: ' + it.text); }
CHG.itemDone = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  if (el.checked) doneItem(it.id);
  else change(function () { setSide(it, it.prev === 'wait' ? 'wait' : 'me', '다시 열음'); }, '다시 열었어: ' + it.text);
};
ACT.itDone = function (el) { doneItem(el.getAttribute('data-id')); };
ACT.itReopen = function (el) { var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { setSide(it, it.prev === 'wait' ? 'wait' : 'me', '다시 열음'); }); };
ACT.itAnswered = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  change(function () { it.due = 0; it.day = 0; it.wk = ''; setSide(it, 'me', '답 옴. 내 차례로'); }, '답 옴으로 표시했어. 내 차례로 넘어왔어');
};
ACT.itRetry = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  change(function () {
    var d = dueFromKind(it.wk || '1h'); it.due = d.due; it.day = d.day; it.wk = it.wk || '1h'; it.m = now();
    itemLog(it, (it.after === 'call' ? '전화함' : it.after === 'mail' ? '재촉 메일 보냄' : '다시 확인함') + '. ' + dueLabel(it.due, it.day) + '까지 다시 기다림'); touch('items', it);
  }, dueLabel(dueFromKind(it.wk || '1h').due, dueFromKind(it.wk || '1h').day) + '까지 다시 기다려');
};
ACT.itToWait = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  ui.openItem = it.id; ui.sel = it.caseId;
  change(function () { it.due = 0; it.day = 0; it.wk = ''; setSide(it, 'wait', '답 기다림으로'); });
};
ACT.itToMe = function (el) { var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { it.due = 0; it.day = 0; it.wk = ''; setSide(it, 'me', '내 차례로'); }); };
/* 지우기 = 누른 그 줄 하나만. 이어진 앞뒤 줄은 화살표만 끊기고 그대로 남음. 이 줄을 만들면서 자동으로 끝낸 앞 줄은 원래대로 되돌림 */
function removeLine(it, undoMake) {
  var preds = predsOf(it), up = parentOf2(it);
  subsOf(it).forEach(function (x) { x.parent = up ? up.id : ''; touch('items', x); });   // 하위 항목은 안 지워지고 한 단계 위로 (누른 줄 하나만 지움)
  it.del = 1; it.ref = ''; it.also = []; touch('items', it);
  itemsOf(it.caseId).forEach(function (x) { if (x.id !== it.id && (x.ref === it.id || (x.also || []).indexOf(it.id) >= 0)) { dropPred(x, it.id); touch('items', x); } });
  preds.forEach(function (pv) {
    if (!pv || pv.del) return;
    if (undoMake && pv.id === it.reopen && showSide(pv) === 'done') { setSide(pv, pv.prev === 'wait' ? 'wait' : 'me', '다시 기다림'); return; }   // 막 만들다 그만둔 빈 줄: 누르기 전 그대로
    if (showSide(pv) === 'done') { pv.stay = 1; touch('items', pv); }   // 앞 줄은 체크 · 자리 · 글 그대로 보이게 (화살표만 끊김)
  });
  if (ui.openItem === it.id) ui.openItem = ''; ui.pop = null; ui.editItem = '';
}
ACT.itDelete = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { removeLine(it); }, '줄을 지웠어' + (it.text ? ': ' + it.text : '')); };
ACT.itPick = function (el) {
  var it = IX.item[el.getAttribute('data-id')], k = el.getAttribute('data-k'), v = el.getAttribute('data-v'); if (!it) return;
  change(function () {
    if (k === 'who') it.who = v === 'in' ? 'in' : 'cu';   // 누구 답 = 어느 칸. 끄는 건 없고 바꾸기만
    else if (k === 'until') { var d = dueFromKind(v); it.due = d.due; it.day = d.day; it.wk = v; if (it.side === 'wait') it.m = now(); }
    else if (k === 'after') { var cur = it.after === 'call' || it.after === 'mail' || !it.after ? it.after : 'custom'; it.after = cur === v ? '' : v; if (it.after === 'custom') ui.focus = 'aft-' + it.id; }
    touch('items', it);
  });
};
CHG.itemDue = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  var t = el.value ? new Date(el.value).getTime() : 0; if (el.value && isNaN(t)) return;
  change(function () { it.due = t || 0; it.day = 0; it.wk = ''; touch('items', it); });
};
CHG.itemRename = function (el) {
  if (el.classList.contains('tedit')) ui.editItem = '';   // 그 자리 고치기는 저장하면서 끝
  var it = IX.item[el.getAttribute('data-id')], v = lineText(el.value);
  if (it && !v && !it.text) { change(function () { removeLine(it, true); }); return; }   // 빈 채로 두고 나가면 그 빈 줄만 없앰
  if (!it || !v || v === it.text) { render(); return; }
  change(function () { var blank = !it.text; it.text = v; if (SJ && blank && apOn()) { apFillNew(it); el.value = it.text; } touch('items', it); });   // 수주 관리표: 새로 넣은 행도 "부서 할 일 (언제)"를 알아들음
};
CHG.itemAfter = function (el) { var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { it.after = el.value.trim() || 'custom'; touch('items', it); }); };
ACT.toggleDone = function () { ui.showDone = !ui.showDone; render(); };
ACT.showDone = function (el) { ui.showDone = true; selectCase(el.getAttribute('data-id')); };

/* 끌어서 옮기기: 다른 칸·다른 건으로 옮기기 + 같은 칸 안에서 순서 바꾸기(줄의 위/아래 가장자리에 놓기) + 하위로 넣기(내 차례 줄 가운데에 놓기)
 * 브라우저 기본 끌기는 커서·표시를 못 바꿔서 마우스로 직접 처리함: 누르고 5px 넘게 움직이면 끌기 시작(주먹 커서 + 따라오는 줄 + 놓을 자리 표시) */
var dg = null, dropAt = null, dragJustEnded = 0;
function clearDropMarks(keepTd) {
  [].forEach.call(document.querySelectorAll('.cell.drop'), function (x) { if (x !== keepTd) x.classList.remove('drop'); });
  [].forEach.call(document.querySelectorAll('.ln.dbefore,.ln.dafter,.ln.dinto'), function (x) { x.classList.remove('dbefore', 'dafter', 'dinto'); });
}
/* 줄을 다른 줄의 하위로 넣기: 어느 칸이든, 하위가 달린 줄이든. 자기 자신 · 자기 아래 줄 밑으로는 못 넣음 */
function canNest(dr, tgt) { return !!(tgt && dr && tgt.id !== dr.id && tgt.caseId === dr.caseId && !isUnder(tgt, dr) && !(dr.parent === tgt.id && parentOf2(dr))); }
function dgEl(id, cls, html) { var el = document.getElementById(id); if (!el) { el = document.createElement('div'); el.id = id; el.className = cls; el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el); } if (html != null) el.innerHTML = html; return el; }
function dgStop() {
  clearDropMarks(); document.documentElement.classList.remove('dragging');
  [].forEach.call(document.querySelectorAll('.cbefore,.cafter'), function (x) { x.classList.remove('cbefore', 'cafter'); });
  [].forEach.call(document.querySelectorAll('.dsrc,.dsib'), function (x) { x.classList.remove('dsrc', 'dsib'); x.style.transform = ''; });
  [].forEach.call(document.querySelectorAll('.lanes.ldrop'), function (x) { x.classList.remove('ldrop'); });
  ['dghost', 'dlabel'].forEach(function (id) { var el = document.getElementById(id); if (el) el.remove(); });
  dg = null; dropAt = null;
}
/* 마우스와 폰(길게 누른 뒤 움직이기, 아래 터치 처리)이 같은 함수를 씀 */
function dgDown(e) {
  if (e.button !== 0 || ui.linkFrom || ui.editItem || ui.editCase || (TOUCH && !e.fromTouch)) return;
  if (!e.target.closest) return;
  /* PO 정보 칸(모델 · 날짜 · 해운처럼 글자로 보이는 칸)도 카드의 일부: 잡고 끌면 카드째, 그냥 누르면 그 칸 고치기 */
  var fxIn = e.target.closest('.ifo .fx'), inInfo = e.target.closest('.ifo button,.ln .tail button') || (fxIn && fxIn !== document.activeElement);   // 꼬리 단추를 잡고 끌어도 줄째
  if (e.target.closest('input,button,textarea,select,a') && !inInfo) return;
  var bg = e.target.closest('.bgrip');   // 띠 왼쪽 색 막대 = 흐름 통째로 끌기
  if (bg) { var bd = bg.parentNode, lz = bd.closest('.lanes'); dg = { band: 1, id: bd.getAttribute('data-ids'), ids: bd.getAttribute('data-ids').split(','), cid: lz.getAttribute('data-id'), el: bd, x: e.clientX, y: e.clientY, on: false }; e.preventDefault(); return; }
  var ln = e.target.closest('.ln[data-dg]');
  if (ln) { dg = { id: ln.getAttribute('data-id'), el: ln, x: e.clientX, y: e.clientY, on: false }; return; }
  var tr0 = e.target.closest('.bd .crow[data-id]') || (SJ && e.target.closest('.apr[data-id]'));   // 건 카드의 빈 자리 어디든 잡으면 카드째 순서 바꾸기 (줄 · 입력칸은 제외). 수주 관리표: P\u004f 한 줄의 빈 자리
  if (tr0 && !e.target.closest('.qrow,.ln,.band,.sji,.apl,.sjsr,.apdet,.appl,.apcobg')) { var tr = tr0; dg = { id: tr.getAttribute('data-id'), el: tr, x: e.clientX, y: e.clientY, on: false, cs: 1 }; if (fxIn && inInfo) { e.preventDefault(); dg.focus = fxIn; } }
}
document.addEventListener('mousedown', dgDown);
/* PO · 항차끼리 순서: 같은 업체 · 같은 단계(PO끼리, 같은 PO의 아래 줄끼리)만 */
function caseSibs(c) { var p = parentOf(c); return casesOf(c.companyId, !!c.closed).filter(function (x) { var q = parentOf(x); return (q ? q.id : '') === (p ? p.id : ''); }); }
function caseDrop(at) {
  var dr = IX.cs[dg ? dg.id : ''] || IX.cs[at && at.dr], t = at && IX.cs[at.id]; if (!dr || !t) return;
  var list = caseSibs(dr).filter(function (x) { return x.id !== dr.id; }), i = list.indexOf(t); if (i < 0) return;
  list.splice(at.pos === 'after' ? i + 1 : i, 0, dr);
  change(function () { list.forEach(function (x, k) { if (x.order !== k + 1) { x.order = k + 1; touch('cases', x); } }); }, '순서를 바꿨어');
}
/* 끌기 = 정렬 목록처럼: 잡은 줄이 반투명하게 손을 따라오고, 같은 칸(건이면 같은 업체)의 다른 줄들이 위아래로 밀려나며 들어갈 자리가 열림.
 * 다른 칸 · 다른 건으로 옮길 땐 놓을 자리에 파란 선. 다른 줄 한가운데에 겹치면 그 줄의 하위로 넣기 */
function caseBlockRows(tr, id) {
  var rows = [tr], n = tr.nextElementSibling;
  while (n && n.matches('.crow[data-id]')) { var x = IX.cs[n.getAttribute('data-id')], q = x, inside = false; while (q && (q = parentOf(q))) if (q.id === id) { inside = true; break; } if (!inside) break; rows.push(n); n = n.nextElementSibling; }
  var g = tr.parentNode;   // 건과 그 아래 줄이 카드 하나를 다 채우면 카드째로 움직임
  if (g && g.classList.contains('cgrp') && g.firstElementChild === tr && g.children.length === rows.length) return [g];
  return rows;
}
function dgSetup(e) {
  var z = window.ZM || 1, r0 = dg.el.getBoundingClientRect(), g = dgEl('dghost', 'dghost2', '');
  dg.gx = dg.x - r0.left; dg.gy = dg.y - r0.top; dg.r0 = r0;
  if (dg.band) {
    var lz = dg.el.closest('.lanes'), bandEls = function (b) { var ids = b.getAttribute('data-ids').split(','); return [b].concat(ids.map(function (id) { var l = lz.querySelector('.ln[data-id="' + id + '"]'); return l && l.closest('.lu'); }).filter(Boolean)); };
    dg.rows = bandEls(dg.el); dg.h = r0.height + 10 * z;
    var gb = document.createElement('div'); gb.className = 'band gband'; gb.style.cssText = dg.el.getAttribute('style') + ';position:absolute;left:0;top:0;width:100%;height:100%;margin:0';
    g.appendChild(gb); g.style.width = r0.width / z + 'px'; g.style.height = r0.height / z + 'px'; g.classList.add('gbandw');
    dg.rows.slice(1).forEach(function (lu) { var r = lu.getBoundingClientRect(), cl = lu.cloneNode(true); cl.style.cssText = 'position:absolute;left:' + (r.left - r0.left) / z + 'px;top:' + (r.top - r0.top) / z + 'px;width:' + r.width / z + 'px;margin:0'; g.appendChild(cl); });
    dg.sibs = [].filter.call(lz.querySelectorAll('.band[data-ids]'), function (b) { return b !== dg.el; }).map(function (b) { var r = b.getBoundingClientRect(); return { id: b.getAttribute('data-ids'), els: bandEls(b), top: r.top, h: r.height + 10 * z, mid: r.top + r.height / 2 }; });
    dg.rows.forEach(function (x) { x.classList.add('dsrc', 'dsib'); });
  } else if (dg.cs) {
    dg.rows = caseBlockRows(dg.el, dg.id);
    var tb = document.createElement('div'); tb.className = 'bd dgt';
    if (dg.el.classList.contains('apr')) { var c1 = dg.el.querySelector('.apt'), t1 = document.createElement('div'); t1.className = 'apdgt'; t1.textContent = c1 ? c1.textContent.replace(/\s+/g, ' ').trim() : ''; tb.appendChild(t1); g.appendChild(tb); g.style.width = 'auto'; }   // 관리표 한 줄: 모델 이름표가 따라옴
    else { dg.rows.forEach(function (tr) { var cl = tr.cloneNode(true); cl.removeAttribute('data-id'); [].forEach.call(cl.querySelectorAll('.crow[data-id]'), function (x) { x.removeAttribute('data-id'); }); tb.appendChild(cl); });
    g.appendChild(tb); g.style.width = r0.width / z + 'px'; }
    var first = dg.rows[0].getBoundingClientRect(), last = dg.rows[dg.rows.length - 1].getBoundingClientRect(), gap = dg.rows[0].classList.contains('cgrp') ? 8 * z : 0; dg.h = last.bottom - first.top + gap;
    var dr = IX.cs[dg.id], sib = caseSibs(dr).filter(function (x) { return x.id !== dr.id; });
    dg.sibs = sib.map(function (x) { var tr = document.querySelector('.bd .crow[data-id="' + x.id + '"]') || (SJ && document.querySelector('.apr[data-id="' + x.id + '"]')); if (!tr) return null; var rows = caseBlockRows(tr, x.id), a = rows[0].getBoundingClientRect(), b = rows[rows.length - 1].getBoundingClientRect(); return { id: x.id, els: rows, top: a.top, h: b.bottom - a.top + gap, mid: (a.top + b.bottom) / 2 }; }).filter(Boolean);
    dg.rows.forEach(function (x) { x.classList.add('dsrc', 'dsib'); });
  } else {
    var cl = dg.el.cloneNode(true); cl.classList.remove('sel'); g.appendChild(cl); g.style.width = r0.width / z + 'px';
    dg.td = dg.el.closest('.cell'); dg.h = r0.height;
    var all = [].filter.call(dg.td.querySelectorAll('.ln[data-dg]'), function (x) { return x.closest('.cell') === dg.td && !x.classList.contains('done'); }), i0 = all.indexOf(dg.el);
    var nb = all[i0 + 1] || all[i0 - 1]; if (nb) { var rb = nb.getBoundingClientRect(); dg.h += nb === all[i0 + 1] ? rb.top - r0.bottom : r0.top - rb.bottom; }
    dg.sibs = all.filter(function (x) { return x !== dg.el; }).map(function (x) { var r = x.getBoundingClientRect(); return { id: x.getAttribute('data-id'), els: [x], top: r.top, h: r.height, mid: r.top + r.height / 2, el: x }; });
    dg.el.classList.add('dsrc', 'dsib');
  }
  dg.sibs.forEach(function (sb) { sb.above = sb.mid < dg.r0.top + dg.r0.height / 2; sb.els.forEach(function (x) { x.classList.add('dsib'); }); });
  dgGhost(e);
}
function dgGhost(e) { var g = document.getElementById('dghost'), z = window.ZM || 1; if (g) { g.style.left = (e.clientX - dg.gx) / z + 'px'; g.style.top = (e.clientY - dg.gy) / z + 'px'; } }
function dgShift(cy) {   // cy = 잡은 블록의 가운데(화면 좌표). null이면 전부 제자리
  var z = window.ZM || 1, srcDy = 0, down = null, up = null;
  dg.sibs.forEach(function (sb) {
    var d = 0;
    if (cy != null) {   // 마우스가 옆 블록 안으로 조금(최대 48px)만 들어가도 밀려남: 키 큰 PO 카드도 끝까지 안 끌어도 됨
      var k = Math.min(sb.h / 2, 48);
      if (sb.above && cy < sb.top + sb.h - k) d = dg.h; else if (!sb.above && cy > sb.top + k) d = -dg.h;
    }
    var blk = dg.cs || dg.band;
    if (d > 0) { srcDy -= sb.h + (blk ? 0 : dg.h - dg.r0.height); if (!down || sb.top < down.top) down = sb; }
    if (d < 0) { srcDy += sb.h + (blk ? 0 : dg.h - dg.r0.height); if (!up || sb.top > up.top) up = sb; }
    sb.els.forEach(function (x) { x.style.transform = d ? 'translateY(' + d / z + 'px)' : ''; });
  });
  (dg.cs || dg.band ? dg.rows : [dg.el]).forEach(function (x) { x.style.transform = srcDy ? 'translateY(' + srcDy / z + 'px)' : ''; });
  return down ? { id: down.id, pos: 'before', sort: 1 } : up ? { id: up.id, pos: 'after', sort: 1 } : null;
}
function dgMove(e) {
  if (!dg) return;
  if (!(e.buttons & 1)) { dgStop(); return; }
  if (!dg.on) {
    if (Math.abs(e.clientX - dg.x) + Math.abs(e.clientY - dg.y) < 5) return;
    var it0 = dg.band ? IX.cs[dg.cid] : dg.cs ? IX.cs[dg.id] : IX.item[dg.id]; if (!it0) { dgStop(); return; }
    dg.on = true; document.documentElement.classList.add('dragging');
    try { window.getSelection().removeAllRanges(); } catch (x) {}
    dgSetup(e);
  }
  e.preventDefault(); dgGhost(e);
  var z = window.ZM || 1, lab = dgEl('dlabel', 'dlabel'), cy = dg.cs || dg.band ? e.clientY : e.clientY - dg.gy + dg.r0.height / 2;
  clearDropMarks(); dropAt = null; lab.style.display = 'none';
  var under = document.elementFromPoint(e.clientX, e.clientY);
  [].forEach.call(document.querySelectorAll('.lanes.ldrop'), function (x) { x.classList.remove('ldrop'); });
  if (dg.band) {   // 흐름 띠: 같은 PO 안이면 다른 띠가 밀려나고, 다른 PO 위면 그 PO로 옮김
    var lz2 = under && under.closest && (under.closest('.lanes') || (under.closest('.bd .crow[data-id]') && under.closest('.bd .crow[data-id]').querySelector('.lanes')));
    if (lz2 && lz2.getAttribute('data-id') === dg.cid) { var a2 = dgShift(cy); dropAt = a2 ? { ids: a2.id, pos: a2.pos, cid: dg.cid } : null; return; }
    dgShift(null);
    if (lz2 && IX.cs[lz2.getAttribute('data-id')]) {
      lz2.classList.add('ldrop'); var bu = under.closest('.band[data-ids]'), br = bu && bu.getBoundingClientRect();
      dropAt = { cid: lz2.getAttribute('data-id'), ids: bu ? bu.getAttribute('data-ids') : '', pos: br && e.clientY < br.top + br.height / 2 ? 'before' : 'after' };
      var lr = lz2.getBoundingClientRect(); lab.textContent = '이 PO로 옮기기'; lab.style.display = ''; lab.style.top = (e.clientY - 11) / z + 'px'; lab.style.left = (lr.right - 8) / z + 'px';
    }
    return;
  }
  if (dg.cs) {   // 건: 같은 업체 · 같은 층 안에서만
    var tr = under && under.closest && (under.closest('.bd .crow[data-id]') || (SJ && under.closest('.apr[data-id]'))), t = tr && IX.cs[tr.getAttribute('data-id')];
    var inGroup = t ? (t.id === dg.id || dg.rows.some(function (x) { return x.contains(tr); }) || dg.sibs.some(function (sb) { return sb.els.some(function (x) { return x.contains(tr); }); })) : !!(under && under.closest && under.closest('.cog') && under.closest('.cog') === dg.el.closest('.cog'));
    dropAt = dgShift(inGroup ? cy : null); return;
  }
  var td = cellAt(under, e.clientX);
  if (td === dg.td) {
    var ln = under.closest('.ln[data-id]'), tgt = ln && IX.item[ln.getAttribute('data-id')], dr = IX.item[dg.id];
    /* 12/17 (사용자: "끌어서 다른 블록에 겹치는 듯하면 그 밑으로 휙 들어가게, 안팎으로도 빼게"): 마우스가 다른 줄 한가운데(위아래 30~70%)에 오면 = 그 줄의 하위로.
     * 자리는 끌기 시작할 때 잰 원래 자리로 봄(밀려난 모양에 휘둘리지 않게). 그 밖은 전처럼 순서 바꾸기 · 하위를 밖으로 빼기 */
    var my = e.clientY, nz = null; dg.sibs.forEach(function (sb) { if (my >= sb.top + sb.h * 0.3 && my <= sb.top + sb.h * 0.7) nz = sb; });   // 마우스 자리로 봄(가장자리 = 순서 바꾸기)
    if (nz && nz.el && canNest(dr, IX.item[nz.id])) { ln = nz.el; tgt = IX.item[nz.id]; }
    else tgt = null;   // (옛 '오른쪽으로 48px 끌면 하위'는 없앰: 옆으로 끌다 뜻밖에 하위로 들어가서)
    var gh = document.getElementById('dghost'); if (gh) gh.classList.toggle('gnest', !!(tgt && canNest(dr, tgt)));
    if (tgt && canNest(dr, tgt)) { dgShift(null); ln.classList.add('dinto'); dropAt = { id: tgt.id, pos: 'into' }; var rr = ln.getBoundingClientRect(); lab.textContent = '하위로 넣기'; lab.style.display = ''; lab.style.top = (rr.top + rr.height / 2 - 11) / z + 'px'; lab.style.left = (rr.right - 4) / z + 'px'; return; }
    dropAt = dgShift(cy); return;
  }
  dgShift(null);
  if (!td) return;
  td.classList.add('drop');
  var dr2 = IX.item[dg.id], ln2 = under.closest('.ln[data-id]'), tg2 = ln2 && IX.item[ln2.getAttribute('data-id')], side = td.getAttribute('data-side'), r, txt;
  if (tg2 && dr2 && tg2.id !== dr2.id && showSide(tg2) !== 'done') {
    r = ln2.getBoundingClientRect(); var pos = (e.clientY - r.top) / Math.max(1, r.height) < .5 ? 'before' : 'after';
    ln2.classList.add('d' + pos); dropAt = { id: tg2.id, pos: pos };
    txt = (side === 'wait' ? '회신 대기로' : '내 차례로') + ' 이동';
    lab.style.top = ((pos === 'before' ? r.top : r.bottom) - 11) / z + 'px'; lab.style.left = (r.right - 4) / z + 'px';
  } else {
    r = td.getBoundingClientRect(); txt = (side === 'wait' ? '회신 대기' : '내 차례') + ' 맨 아래로 이동';
    lab.style.top = (e.clientY - 11) / z + 'px'; lab.style.left = (r.right - 8) / z + 'px';
  }
  lab.textContent = txt; lab.style.display = '';
}
document.addEventListener('mousemove', dgMove);
function dgUp(e) {
  if (!dg) return;
  var on = dg.on, at = dropAt, cs = dg.cs, id = dg.id, srcTd = dg.td, band = dg.band, bandIds = dg.ids, bandCid = dg.cid;
  if (!on) { var f = dg.focus; dgStop(); if (f && f.isConnected) { f.focus(); try { f.setSelectionRange(f.value.length, f.value.length); } catch (x) {} } return; }
  dragJustEnded = Date.now();
  var under = document.elementFromPoint(e.clientX, e.clientY), td = at && at.sort ? srcTd : cellAt(under, e.clientX);
  [].forEach.call(document.querySelectorAll('.dghost2'), function (x) { x.remove(); });
  if (at) window.__flipPre = flipMeasure(document.getElementById('app'));   // 밀려난 자리 그대로에서 새 자리로 스르륵
  dgStop();
  if (cs) { if (at) { at.dr = id; caseDrop(at); } else render(); return; }
  if (band) { if (at) bandDrop(bandIds, bandCid, at); else render(); return; }
  var it = IX.item[id];
  if (td && it) dropItem(td, it, at); else render();
}
document.addEventListener('mouseup', dgUp);
/* 끌기를 놓은 자리에 따라오는 클릭은 무시 (줄이 열리거나 글 고치기가 켜지지 않게) */
document.addEventListener('click', function (e) { if (Date.now() - dragJustEnded < 300) { e.preventDefault(); e.stopPropagation(); } }, true);
window.addEventListener('blur', function () { if (dg) dgStop(); });
document.addEventListener('keydown', function (e) { if (dg && e.key === 'Escape') { dgStop(); dragJustEnded = Date.now(); } }, true);
/* 흐름 띠 통째로 놓기: 띠 순서 = 화면의 띠 순서. 놓은 뒤 그 PO의 모든 줄에 띠 순서대로 번호(ord = 띠 번호×100 + 띠 안 순서)를 매김.
 * 다른 PO로 옮기면 띠의 줄(과 하위 줄 · 메일)을 그 PO로 옮기고, 띠 안 화살표는 그대로 */
function bandDrop(ids, srcCid, at) {
  var cid = at.cid, tc = IX.cs[cid]; if (!tc) { render(); return; }
  var mv = ids.map(function (id) { return IX.item[id]; }).filter(Boolean); if (!mv.length) { render(); return; }
  var lz = document.querySelector('.bd .lanes[data-id="' + cid + '"]');
  var blocks = lz ? [].map.call(lz.querySelectorAll('.band[data-ids]'), function (b) { return b.getAttribute('data-ids'); }) : [];
  var me = ids.join(','); blocks = blocks.filter(function (x) { return x !== me; });
  var i = at.ids ? blocks.indexOf(at.ids) : -1;
  blocks.splice(i < 0 ? blocks.length : at.pos === 'after' ? i + 1 : i, 0, me);
  change(function () {
    if (cid !== srcCid) {
      var set = {}, all = [];
      mv.forEach(function (it) { [it].concat(subTree(it)).forEach(function (x) { if (all.indexOf(x) < 0) all.push(x); }); });   // 하위 항목(그 아래 전부)도 같이
      all.forEach(function (it) { set[it.id] = 1; });
      var cur = curStep(tc);
      all.forEach(function (it) {
        it.caseId = cid; it.stepId = cur ? cur.id : '';
        if (it.ref && !set[it.ref]) it.ref = '';
        if (it.also) it.also = it.also.filter(function (x) { return set[x]; });
        if (it.parent && !set[it.parent]) it.parent = '';
        touch('items', it);
        doc.logs.forEach(function (l) { if (l.itemId === it.id && !l.del) { l.caseId = cid; l.stepId = it.stepId; l.u = now(); } });
      });
    }
    blocks.forEach(function (b, k) {
      var its = b.split(',').map(function (id) { return IX.item[id]; }).filter(Boolean);
      its.forEach(function (x, j) { var col = colKey(x), o = k * 100 + j; if (x.ord !== o || x.os !== col) { x.ord = o; x.os = col; touch('items', x); } });
    });
    ui.sel = cid;
  }, cid !== srcCid ? '흐름을 다른 PO로 옮겼어' : '흐름 순서를 바꿨어');
}
/* 줄 놓기. 하위 항목 규칙(빌드 69):
 *  · 다른 칸으로 옮겨도 윗줄은 그대로(하위마다 내 차례 · 내부 · 고객을 끌어서 정함)
 *  · 윗줄 밑에 들여 그려진 하위 사이에 놓으면 그 윗줄의 하위가 됨. 들여 그려진 하위를 밖(따로 선 줄 옆)으로 끌어내면 하위에서 빠짐
 *  · 다른 PO · 항차로 옮기면 그 줄에 딸린 하위(그 아래 전부)도 같이 감 */
function dropItem(td, it, at) {
  var tgt = at && IX.item[at.id];
  if (tgt && at.pos === 'into' && canNest(it, tgt)) {
    change(function () { it.parent = tgt.id; touch('items', it); if (ui.subFold) delete ui.subFold[tgt.id]; }, '하위로 넣었어: ' + it.text); return;
  }
  var side = td.getAttribute('data-side'), who = side === 'wait' ? (td.getAttribute('data-who') === 'in' ? 'in' : 'cu') : '', col = who || 'me', cid = td.getAttribute('data-id'), same = colKey(it) === col && it.caseId === cid;
  if (same && !tgt) { render(); return; }
  change(function () {
    var wasNested = !!nestedIn(it);
    if (it.caseId !== cid) {
      var cur = curStep(IX.cs[cid]), kids = subTree(it), set = {}; set[it.id] = 1; kids.forEach(function (x) { set[x.id] = 1; });
      it.ref = ''; it.also = []; it.parent = '';
      [it].concat(kids).forEach(function (x) {
        x.caseId = cid; x.stepId = cur ? cur.id : '';
        if (x !== it) { if (x.ref && !set[x.ref]) x.ref = ''; if (x.also) x.also = x.also.filter(function (y) { return set[y]; }); touch('items', x); }
        doc.logs.forEach(function (l) { if (l.itemId === x.id && !l.del) { l.caseId = cid; l.stepId = x.stepId; l.u = now(); } });
      });
      wasNested = false;
    }
    if (showSide(it) === 'done' && colKey(it) === col) { if (who) it.who = who; touch('items', it); }   // 끝난 줄은 같은 칸이면 끝난 채로 옮김
    else if (showSide(it) !== side) { it.due = 0; it.day = 0; it.wk = ''; if (who) it.who = who; setSide(it, side, side === 'wait' ? (who === 'in' ? '내부 회신 대기으로' : '고객 회신 대기으로') : '내 차례로'); }
    else { if (who) it.who = who; touch('items', it); }
    if (tgt) {   // 놓은 자리에 끼워 넣고 그 칸의 순번을 다시 매김
      var tp = nestedIn(tgt);
      if (tp && tp.id !== it.id && !isUnder(tp, it)) it.parent = tp.id;                 // 들여 그려진 하위 사이 → 같은 윗줄의 하위
      else if (!tp && (wasNested || (it.parent && IX.item[it.parent] && colKey(IX.item[it.parent]) === col))) it.parent = '';   // 따로 선 줄 옆 → 놓은 자리에 따로 섬
      reindex();
      var CI2 = caseItems(cid), list = sortItems(CI2[col === 'in' ? 'inn' : col].concat(CI2[col === 'in' ? 'inDone' : col === 'cu' ? 'cuDone' : 'meDone'])).filter(function (x) { return x.id !== it.id; }), i = list.indexOf(tgt);
      list.splice(i < 0 ? list.length : at.pos === 'after' ? i + 1 : i, 0, it);
      list.forEach(function (x, k) { if (x.ord !== k || x.os !== col) { x.ord = k; x.os = col; touch('items', x); } });
    } else { delete it.ord; delete it.os; }
    ui.sel = cid;
  }, same ? '순서를 바꿨어' : '옮겼어: ' + it.text);
}

/* ───────── 기록 ───────── */
ACT.logFrom = function (el) { var k = el.getAttribute('data-key'); ui[k].from = el.getAttribute('data-v'); ui.focus = k; render(); };
ENT.logSave = function (el) {
  var k = el.getAttribute('data-key'), st = ui[k], text = (st.text || '').trim(), c = IX.cs[ui.sel]; if (!text || !c) return;
  var it = k === 'itLog' ? IX.item[ui.openItem] : null;
  var stepId = it ? it.stepId || '' : (ui.tab === 'work' && ui.selStep ? ui.selStep : (curStep(c) || {}).id || '');
  var from = st.from; st.text = ''; ui.focus = k;
  change(function () { put('logs', { id: uid(), caseId: c.id, stepId: stepId, itemId: it ? it.id : '', t: now(), from: from, text: text, sum: '', shared: from === 'cu' ? 'n' : '' }); if (it && it.side === 'wait') { it.m = now(); touch('items', it); } });
};
ACT.logShare = function (el, e) {
  var l = doc.logs.filter(function (x) { return x.id === el.getAttribute('data-id'); })[0]; if (!l) return;
  change(function () { l.shared = l.shared === 'n' ? 'y' : 'n'; touch('logs', l); });
};
ACT.logEdit = function (el, e) {
  if (e.target.closest('[data-a="logShare"]')) return;
  var l = doc.logs.filter(function (x) { return x.id === el.getAttribute('data-id'); })[0]; if (!l) return;
  ui.modal = { type: 'log', id: l.id, t: toLocalInput(l.t), from: l.from, text: l.text, sum: l.sum || '', stepId: l.stepId || '', shared: l.shared || '', body: l.body || '' };
  render();
};

/* ───────── 단계 동작 ───────── */
ACT.stepDone = function (el) { advance(el.getAttribute('data-id'), 'done'); };
ACT.stepSkip = function (el) { advance(el.getAttribute('data-id'), 'skip'); };
function advance(caseId, how) {
  var c = IX.cs[caseId], cur = c && curStep(c); if (!cur) return;
  var nx = nextTodo(c, cur);
  change(function () {
    cur.st = how;
    if (nx) setStep(c, nx, 'doing'); else touch('cases', c);
    sysLog(c, cur, cur.no + '번 ' + (how === 'done' ? '완료' : '건너뜀') + (nx ? ', ' + nx.no + '번 시작' : ''));
    if (ui.selStep === cur.id && nx) ui.selStep = nx.id;
  }, cur.no + '번 ' + (how === 'done' ? '완료' : '건너뜀') + (nx ? ' → ' + nx.no + '번 ' + nx.name : ''));
}
ACT.stepPop = function (el, e) {
  var r = el.getBoundingClientRect();
  ui.menu = false;
  ui.pop = { type: 'step', caseId: el.getAttribute('data-case'), stepId: el.getAttribute('data-id'), x: Math.min(r.left, window.innerWidth - 250), y: r.bottom + 6 };
  if (ui.tab === 'work') ui.selStep = ui.pop.stepId;
  render();
};
function popHtml() {   // 빈 칸 우클릭(50-bang.js): 느낌표 없애기 · 다시 살리기 한 줄을 그 자리 메뉴 맨 위에
  if (ui.pop.type === 'bang') { var hb = bangPopHtml(ui.pop); return ui.pop.done ? pohDoneInject(hb, ui.pop) : hb; }
  if (ui.pop.type === 'done') return pohDoneInject('', ui.pop);   // 출하 · 도착 완료 표시만(수주 110)
  if (ui.pop.type === 'rfq') return rfqPopHtml(ui.pop);   // RFQ 때 적은 값 "P\u004f와 같음 확인"(64-rfq.js)
  var h = ui.pop.bang ? bangInject(popHtml0(), ui.pop) : popHtml0();
  if (ui.pop.done && typeof pohDoneInject === 'function') h = pohDoneInject(h, ui.pop);   // 출하 · 도착 완료 표시 한 줄(수주 110) = 그 자리 메뉴 맨 위
  return ui.pop.rfq ? rfqInject(h, ui.pop) : h;
}
function popHtml0() {
  if (ui.pop.type === 'ef') return efPopHtml(ui.pop);
  if (ui.pop.type === 'coMemo' || ui.pop.type === 'fact') return '';   // 빌드 62: 업체 메모 · 고정 메모는 떠 있는 상자 없이 그 자리에서 (41-lanes.js factsSpot · comemoin)
  if (ui.pop.type === 'newcase') return newCasePopHtml(ui.pop);
  if (ui.pop.type === 'blk') return blkPopHtml(ui.pop);
  if (ui.pop.type === 'duty') return dutyPopHtml(ui.pop);
  if (ui.pop.type === 'memo') return memoPopHtml(ui.pop);   // Memo 줄 우클릭 · 탭 우클릭 이름 바꾸기 (63-wk.js)
  if (ui.pop.type === 'tabn') return tabPopHtml(ui.pop);
  if (ui.pop.type === 'spec') return specPopHtml(ui.pop);
  if (ui.pop.type === 'pjt') return pjtPopHtml(ui.pop);   // Major PJT 표 우클릭 (59-pjt.js)
  if (ui.pop.type === 'own') return pohOwnPopHtml(ui.pop);
  if (ui.pop.type === 'prc') return pohPrcPopHtml(ui.pop);
  if (ui.pop.type === 'agmgr') return pohAgMgrHtml(ui.pop);
  if (ui.pop.type === 'sud') return sudPopHtml(ui.pop);   // Set-up 상세일정(65-sud.js, 수주 114)
  if (ui.pop.type === 'sudctx') return sudCtxHtml(ui.pop);   // 고객사 관리(55-pohead.js, 수주 105)   // 공정 설명(55-pohead.js, 수주 105)
  if (ui.pop.type === 'spell') return spellPopHtml(ui.pop);   // 표기 규칙 줄(57-spell.js)   // 직접 입력한 값 목록(55-pohead.js)   // 업무 분장 줄 우클릭 (56-duty.js)
  if (ui.pop.type === 'sjs') return sjsPop();
  if (ui.pop.type === 'pjpokind') return pjPoKindPop();
  if (ui.pop.type === 'pohlot') return pohLotPop(ui.pop);
  if (ui.pop.type === 'planb') return planbPopHtml();
  if (ui.pop.type === 'pic') return picPopHtml();
  if (ui.pop.type === 'item') {
    var it = IX.item[ui.pop.id]; if (!it) return '';
    if (SJ) return sjItemPop(it);
    var g = groupIds(it).length, own = colKey(it);
    /* 빌드 69: 하위 항목 추가 = 모든 줄의 메뉴에. 놓을 칸을 판과 같은 자리(왼쪽 내부 · 가운데 내 차례 · 오른쪽 고객)의 단추로 고름 */
    var SB = function (col, lab, tip) { return '<button type="button" data-a="addSub" data-col="' + col + '" data-id="' + it.id + '" title="하위 항목을 ' + tip + ' 칸에 달기"' + (own === col ? ' class="own"' : '') + '>' + lab + '</button>'; };
    return '<div class="pop ipop" data-ay="' + (ui.pop.ay != null ? ui.pop.ay : -1) + '" style="left:' + zx(ui.pop.x) + 'px;top:' + zx(ui.pop.y) + 'px"><div class="ph tx" style="max-width:260px">' + esc(itemText(it)) + '</div>' + urgRowHtml('item', it.id, urgOwn(it)) +   // 급한 정도는 블록 메뉴와 같은 자리(이름 바로 밑): 줄을 우클릭하면 색 단추가 손 바로 밑에
      (showSide(it) === 'done' ? '' : it.side === 'me' ? '<button data-a="itWait" data-who="in" data-id="' + it.id + '">← 내부 회신 대기로 넘기기</button><button data-a="itWait" data-who="cu" data-id="' + it.id + '">고객 회신 대기로 넘기기 →</button>' : '<button data-a="itToMe" data-id="' + it.id + '">내 차례로 잇기</button>') +
      '<div class="psub"><span class="psl">하위 항목 추가</span><span class="pseg">' + SB('in', '← 내부', '내부 회신 대기') + SB('me', '내 차례', '내 차례') + SB('cu', '고객 →', '고객 회신 대기') + '</span></div>' +
      nowMenuHtml(it) + lnDateMenuBtn(it) + planbBtn(it) + '<button data-a="itEnd" data-id="' + it.id + '">끝 (이 흐름을 끝난 것으로)</button>' +
      '<button data-a="linkStart" data-id="' + it.id + '">연결하기</button>' +
      (it.ref && IX.item[it.ref] ? '<button data-a="unlink" data-id="' + it.id + '">연결 끊기</button>' : g ? '<button data-a="unlinkAll" data-id="' + it.id + '">이 줄에 이어진 것 모두 끊기</button>' : '') + tplSaveBtn(it) + dupBtn('itDup', it.id) + '<button class="pdel" data-a="itDelete" data-id="' + it.id + '">삭제하기 <span class="mut">(Ctrl+Z로 되돌리기)</span></button></div>';
  }
  var p = ui.pop, c = IX.cs[p.caseId], s = c && stepById(c, p.stepId); if (!s) return '';
  var B = function (v, t) { return '<button data-a="stepSet" data-v="' + v + '">' + t + '</button>'; };
  return '<div class="pop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph">' + esc(s.no + ' ' + s.name) + (s.orphan ? ' · 틀에서 빠짐' : '') + '</div>' +
    (s.note ? '<div class="ph" style="font-weight:400;padding-top:0">' + esc(s.note) + '</div>' : '') +
    B('now', '여기가 지금 단계 (앞은 완료로)') + (s.st !== 'doing' ? B('doing', '진행 중으로만') : '') + (s.st !== 'done' ? B('done', '완료로') : '') + (s.st !== 'skip' ? B('skip', '건너뜀으로') : '') + (s.st !== 'todo' ? B('todo', '안 함으로') : '') + '</div>';
}
ACT.stepSet = function (el) {
  var p = ui.pop, c = p && IX.cs[p.caseId], s = c && stepById(c, p.stepId), v = el.getAttribute('data-v'); ui.pop = null; if (!s) { render(); return; }
  change(function () {
    if (v === 'now') {
      var i = c.steps.indexOf(s);
      c.steps.forEach(function (x, j) { if (j < i && (x.st === 'todo' || x.st === 'doing')) x.st = 'done'; if (j > i && x.st === 'doing') x.st = 'todo'; });
      setStep(c, s, 'doing'); sysLog(c, s, s.no + '번을 지금 단계로 정함');
    } else setStep(c, s, v);
  }, s.no + '번 ' + s.name + ': ' + ({ now: '지금 단계', doing: '진행 중', done: '완료', skip: '건너뜀', todo: '안 함' })[v]);
};
ACT.caseClose = function (el) { var c = IX.cs[el.getAttribute('data-id')]; if (c) change(function () { c.closed = true; touch('cases', c); if (ui.sel === c.id) ui.sel = ''; }, '끝난 PO로 접었어: ' + c.name); };

/* ───────── 안건 잇기 (내가 한 것 하나 ↔ 기다리는 답 여러 개) ─────────
 * 자식 안건의 ref 가 부모 안건 id. 선은 평소엔 안 그리고, 줄에 마우스를 올리거나 펼쳤을 때 그 묶음만 그림 → 안 꼬임.
 * 평소에는 줄 앞의 색 점으로 묶음만 표시. */
// 흐름 색: 의미 색(고객 보라·우리 파랑·내부 청록·메모 회색)과 겹치지 않게
/* 갈래 색 (줄 왼쪽 막대 = 화살표): Radix Colors 11단계 blue · orange · grass · plum · teal · amber · iris · crimson. 빨강(지우기 · 늦음)과 강조색(고른 것)은 피함 */
var LINK_COLORS = ['#3730AA', '#008573', '#AB6400', '#953EA3', '#0D74CE', '#2A7E3B', '#CC4E00', '#CB1D63'];   // 갈래 색: 남보라를 앞에, 깊고 차분한 색만. 주황(FF653F)은 'PO 전' 신호에만 써서 여기엔 없음
/* 흐름(체인): it.ref = 바로 앞 줄. 앞 → 뒤로 화살표. 한 줄 뒤에 여러 줄이 올 수 있음 */
function predOf(it) { var p = it && it.ref && IX.item[it.ref]; return p && !p.del && p.caseId === it.caseId ? p : null; }
function topOf(it) { var x = it, n = 0, p; while ((p = predOf(x)) && n++ < 60) x = p; return x; }
function predsOf(it) { return predIds(it).map(function (id) { return IX.item[id]; }).filter(function (p) { return p && !p.del && p.caseId === it.caseId; }); }
function linkRoot(it) { if (!predsOf(it).length && !IX.kids[it.id]) return null; return topOf(it); }
/* 이 줄 뒤로 몇 줄이 더 이어지는지(0 = 흐름의 맨 끝, 지금 차례) */
function chainHeight(it, n) { n = n || 0; if (n > 60) return 0; var m = -1; (IX.kids[it.id] || []).forEach(function (k) { var x = IX.item[k]; if (x && !x.del) m = Math.max(m, chainHeight(x, n + 1)); }); return m + 1; }
function isAncestor(a, b) { var q = predsOf(b), seen = {}, n = 0; while (q.length && n++ < 300) { var x = q.shift(); if (x.id === a.id) return true; if (seen[x.id]) continue; seen[x.id] = 1; q = q.concat(predsOf(x)); } return false; }
function colOf(x) { var v = showSide(x); return v === 'done' ? (x.prev === 'wait' ? 'wait' : 'me') : v; }
function liveKids(it) { return (IX.kids[it.id] || []).filter(function (k) { var x = IX.item[k]; return x && !x.del; }); }
/* 갈래의 머리: 한 줄 뒤에 줄이 둘 이상 이어지면(내부 담당자 / 고객처럼 갈라짐) 거기서부터 갈래마다 색이 따로 */
function isHead(x) { var p = predOf(x); return p ? liveKids(p).length > 1 : liveKids(x).length > 0; }
function branchHead(it) { var x = it, n = 0, p; while ((p = predOf(x)) && n++ < 60) { if (liveKids(p).length > 1) return x; x = p; } return x; }
var lcMemo = { at: null, m: {} };
/* 줄기: 앞 줄 없이 바로 둘 이상으로 갈라지는 첫 줄. 어느 갈래에도 안 속하므로 색 대신 회색 (빌드 67: 화살표와 짝이 없는 색 막대가 생기던 것) */
var LINK_TRUNK = '#80838D';
function isTrunk(x) { return !predOf(x) && liveKids(x).length > 1; }
function linkColor(it) {
  if (!linkRoot(it)) return '';
  if (lcMemo.at !== IX) lcMemo = { at: IX, m: {} };
  var bh = branchHead(it); if (isTrunk(bh)) return LINK_TRUNK;
  var hs = lcMemo.m[it.caseId] || (lcMemo.m[it.caseId] = itemsOf(it.caseId).filter(function (x) { return !x.del && isHead(x) && !isTrunk(x); }).sort(function (a, b) { return (a.c || 0) - (b.c || 0); }).map(function (x) { return x.id; }));
  return LINK_COLORS[Math.max(0, hs.indexOf(bh.id)) % LINK_COLORS.length];
}
function linked(a, b) { return hasPred(b, a.id) || hasPred(a, b.id); }
function linkClick(id) {
  var src = IX.item[ui.linkFrom], t = IX.item[id];
  if (!src || !t || t.id === src.id) { ui.linkFrom = ''; render(); return; }
  if (t.caseId !== src.caseId) { toast('같은 PO 안의 안건끼리만 이을 수 있어'); return; }
  if (!linked(src, t) && isAncestor(t, src)) { toast('그 줄은 이미 이 흐름의 앞쪽이야'); return; }
  ui.linkFrom = '';   // 하나 이으면 바로 끝 (완료 안 눌러도 됨)
  change(function () {
    if (hasPred(t, src.id)) { dropPred(t, src.id); touch('items', t); return; }
    if (hasPred(src, t.id)) { dropPred(src, t.id); touch('items', src); return; }
    addPred(t, src.id); touch('items', t);   // 고른 줄(앞) → 누른 줄(뒤). 이미 앞 줄이 있으면 하나 더 모임
  });
}
ACT.linkStart = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; } ui.linkFrom = it.id; ui.add = null; ui.openItem = ''; render(); };
ACT.linkEnd = function () { ui.linkFrom = ''; render(); };
ACT.unlink = function (el) { var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (it) change(function () { it.ref = ''; it.also = []; touch('items', it); }, '연결을 끊었어'); else render(); };
ACT.unlinkAll = function (el) { var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; } change(function () { (IX.kids[it.id] || []).forEach(function (k) { var x = IX.item[k]; if (x) { dropPred(x, it.id); touch('items', x); } }); }, '연결을 모두 끊었어'); };
/* 우클릭 '끝': 이 줄과 같은 색 화살표(같은 갈래)로 이어진 줄을 끝난 것으로 보냄. 다른 색 화살표로 아직 열린 다른 갈래에 이어진 줄은 남김.
 * 끝난 것을 펼치면 줄 배치와 화살표가 원래 모양 그대로 보임. 체크로는 절대 끝난 것에 안 들어감 */
function endBranch(it) {
  var bh = linkRoot(it) ? branchHead(it).id : '', S = bh ? itemsOf(it.caseId).filter(function (x) { return !x.del && linkRoot(x) && branchHead(x).id === bh; }) : [it], inS = {};
  S.forEach(function (x) { inS[x.id] = 1; });
  return S.filter(function (x) { return !liveKids(x).some(function (k) { var y = IX.item[k]; return y && !inS[y.id] && !y.ended; }); });
}
/* 빌드 69: 끝나는 줄에 딸린 하위 항목 중 '다 체크한 흐름'은 같이 끝난 것으로. 아직 안 끝난 하위는 판에 그대로 남음(열린 일은 안 치움) */
function endSet(it) {
  var out = endBranch(it), seen = {}; out.forEach(function (x) { seen[x.id] = 1; });
  for (var i = 0; i < out.length && i < 3000; i++) subsOf(out[i]).forEach(function (sb) {
    if (seen[sb.id] || sb.ended) return;
    var es = endBranch(sb); if (es.indexOf(sb) < 0 || !es.every(function (y) { return showSide(y) === 'done'; })) return;
    es.forEach(function (y) { if (!seen[y.id]) { seen[y.id] = 1; out.push(y); } });
  });
  return out;
}
ACT.itEnd = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; }
  var go = endSet(it);
  if (!go.length) { render(); return; }
  var t = now();
  change(function () { go.forEach(function (x) { if (showSide(x) !== 'done') setSide(x, 'done', '끝'); x.ended = t; touch('items', x); }); });
};
/* 줄 우클릭(폰은 길게 누르기) → 연결하기 메뉴 */
document.addEventListener('contextmenu', function (e) {
  var ln = e.target.closest && e.target.closest('.ln[data-id]'); if (!ln || ui.linkFrom) return;
  if (e.target.closest('input,textarea')) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var lr = ln.getBoundingClientRect();   // 메뉴는 누른 점이 아니라 늘 그 줄 바로 밑 왼쪽에
  ui.pop = { type: 'item', id: ln.getAttribute('data-id'), x: Math.max(8, Math.min(lr.left, window.innerWidth - 280)), y: Math.max(8, lr.bottom + 4), ay: lr.top, ap: SJ && ln.closest('.apl') ? 1 : 0 };   // ap = 관리표 줄(부서 · 시점 · 출처 · 누구 차례 고르기). 아래에 자리가 없으면 그린 뒤 줄 위로 옮김(30-core.js popFit)
  render();
});
/* 빌드 66 (사용자 요청): 블록 우클릭 → 삭제. 업체 · PO · 항차(왼쪽 목록 · 판 둘 다) · 흐름 띠.
 * 묻지 않고 누른 블록만 지움(Ctrl+Z로 그대로). 목록에선 '이름 바꾸기'도 같이 (예전 우클릭 = 이름 바꾸기) */
function blkDelCo(co) {
  var t = now(); trashMark('companies', co, co.id, t);
  doc.cases.forEach(function (c) { if (c.companyId === co.id && !c.del) trashMark('cases', c, co.id, t); });
  if (ui.sel && (IX.cs[ui.sel] || {}).companyId === co.id) ui.sel = ''; if (ui.co === co.id) { ui.co = ''; ui.only = ''; } ui.trashHot = Date.now();
}
function blkDelCase(c) {
  var t = now(), kids = !isLot(c) ? lotsOfOrder(c) : [];
  trashMark('cases', c, c.id, t); kids.forEach(function (x) { trashMark('cases', x, c.id, t); });
  if (ui.sel === c.id || kids.some(function (x) { return x.id === ui.sel; })) ui.sel = '';
  if (ui.only === c.id || kids.some(function (x) { return x.id === ui.only; })) ui.only = '';
  ui.editCase = ''; ui.trashHot = Date.now();
}
function blkTarget(t) {
  if (!t.closest || t.closest('input,textarea,.pop,.menu,.dlg')) return null;
  var b;
  if ((b = t.closest('.band[data-ids]'))) return { k: 'band', id: b.getAttribute('data-ids'), el: b };
  if ((b = t.closest('.rail .ri[data-id]:not(.rall)'))) return { k: b.getAttribute('data-a') === 'goCase' ? 'case' : 'co', id: b.getAttribute('data-id'), el: b, rail: 1 };
  if ((b = t.closest('.crow[data-id]'))) return { k: 'case', id: b.getAttribute('data-id'), el: b.querySelector('.cs') || b };
  if ((b = t.closest('.bd .mcard[data-id]'))) return { k: 'case', id: b.getAttribute('data-id'), el: b };   // 간단히 보기 카드(줄 밖 자리)
  if (SJ && (b = t.closest('.apr[data-id]:not(.apnew)')) && t.closest('.poh') && !t.closest('button,.ln')) return { k: 'case', id: b.getAttribute('data-id'), el: b };   // 수주 관리표: P\u004f 한 줄의 머리 · 사양 · 진행 칸(간단히 보기로 보내기 · 삭제 등)
  if ((b = t.closest('.cohr[data-id]'))) return { k: 'co', id: b.getAttribute('data-id'), el: b };
  return null;
}
document.addEventListener('contextmenu', function (e) {
  if (ui.linkFrom || ui.modal) return;
  var T = blkTarget(e.target); if (!T) return;
  var ok = T.k === 'co' ? IX.company[T.id] : T.k === 'case' ? IX.cs[T.id] : T.id; if (!ok) return;
  e.preventDefault();
  var z = window.ZM || 1, mx = Math.max(8, Math.min(e.clientX, window.innerWidth - 240 * z)), my = Math.max(8, Math.min(e.clientY, window.innerHeight - 120 * z));
  ui.menu = false; ui.pop = { type: 'blk', k: T.k, id: T.id, rail: T.rail ? 1 : 0, x: mx, y: my };
  render();
});
function blkPopHtml(p) {
  if (p.k === 'case' && tplIsCase(p.id)) return tplPopHtml(p);   // 모듈 틀 카드: 이름 바꾸기 · 복제 · 틀 삭제
  var name = '', what = '', urg = '';
  if (p.k === 'co') { var co = IX.company[p.id]; if (!co) return ''; name = co.name; what = '업체'; urg = urgRowHtml('co', co.id, urgOwn(co)); }
  else if (p.k === 'case') { var c = IX.cs[p.id]; if (!c) return ''; name = c.name; what = isLot(c) ? '항차' : 'PO'; urg = urgRowHtml('case', c.id, urgOwn(c)); }
  else { var n = bandLines(p.id).length; if (!n) return ''; name = '흐름 띠 (줄 ' + n + '개)'; what = '흐름'; }
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(name) + '</div>' +
    (SJ && p.rail && p.k === 'case' && !isLot(IX.cs[p.id]) && !IX.cs[p.id].closed ? '<button data-a="railAddSub" data-id="' + p.id + '">+ \ud56d\ucc28 추가하기</button>' : '') +
    (SJ && p.k === 'co' ? '<button data-a="railAdd" data-id="' + p.id + '">+ P\u004f 추가하기</button>' : '') + urg +   // 수주 업체(목록 · 판 업체 띠) 우클릭 첫 줄(사용자 12/19 밤 "+ 없애라, 우클릭해서 추가하게")   // 수주 목록 P\u004f 줄(사용자 12/19 "+ 없애자 · 우클릭하면 첫 번째를 + 항차 추가하기")
    (p.rail ? '<button data-a="blkRename">이름 바꾸기</button>' : '') + (p.k === 'case' ? miniMenuBtn(IX.cs[p.id]) + coMoveHtml(p) : '') + (p.k !== 'band' ? '<button data-a="blkDup">복제 <span class="mut">Ctrl+D</span></button>' : '') +
    (SJ && !p.rail && p.k !== 'band' ? '' : '<button class="pdel" data-a="blkDel">삭제하기 <span class="mut">(' + (p.k === 'band' ? 'Ctrl+Z' : 'Ctrl+Z · 7일 보관') + ')</span></button>') + '</div>';   // 수주 앱(사용자 12/17): 판의 머리(업체 · PO · 항차 헤딩)는 못 지움. 지우기는 왼쪽 목록에서
}
/* 빌드 71: 급한 정도 고르기 (줄 · 항차 · PO · 업체 공통). 같은 값을 다시 고르면 그대로 닫힘 */
ACT.urgSet = function (el, e) {
  if (e) e.stopPropagation();
  var k = el.getAttribute('data-k'), id = el.getAttribute('data-id'), v = el.getAttribute('data-v') || '';
  var x = k === 'item' ? IX.item[id] : k === 'case' ? IX.cs[id] : IX.company[id]; ui.pop = null;
  if (!x || urgOwn(x) === v) { render(); return; }
  change(function () { x.urg = v; touch(k === 'item' ? 'items' : k === 'case' ? 'cases' : 'companies', x); }, '급한 정도: ' + urgName(v));
};
/* 빌드 72: 점을 누르면 빨강 → 노랑 → 초록 → 없음 (그 블록 자기 표시만 바꿈. 목록 이동 · PO 고르기 · 이름 바꾸기는 안 함). Ctrl+Z로 한 단계씩 */
ACT.urgCycle = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var k = el.getAttribute('data-k'), id = el.getAttribute('data-id'), x = k === 'case' ? IX.cs[id] : IX.company[id]; if (!x) return;
  var v = URG_NEXT[urgOwn(x)] || '';
  change(function () { x.urg = v; touch(k === 'case' ? 'cases' : 'companies', x); }, '급한 정도: ' + urgName(v));
};
ACT.blkRename = function () {
  var p = ui.pop; ui.pop = null; if (!p) { render(); return; }
  var el = document.querySelector('.rail .ri[data-id="' + p.id + '"]'); if (!el || !railEditStart(el)) render();
};
ACT.blkDel = function () {
  var p = ui.pop; ui.pop = null; if (!p) { render(); return; }
  if (p.k === 'co') { var co = IX.company[p.id]; if (co) change(function () { blkDelCo(co); }, '지웠어: ' + co.name + ' (Ctrl+Z로 되돌리기)'); else render(); return; }
  if (p.k === 'case') { var c = IX.cs[p.id]; if (c) change(function () { blkDelCase(c); }, '지웠어: ' + c.name + ' (Ctrl+Z로 되돌리기)'); else render(); return; }
  var its = bandLines(p.id);
  if (!its.length) { render(); return; }
  change(function () { its.forEach(function (it) { it.del = 1; it.ref = ''; it.also = []; touch('items', it); }); if (ui.openItem && its.some(function (it) { return it.id === ui.openItem; })) ui.openItem = ''; }, '흐름 띠를 지웠어 (Ctrl+Z로 되돌리기)');
};
/* ───────── 빌드 67: 지울 범위 미리 보기 ─────────
 * 사용자: "✕를 누르면 바로 앞의 것이 지워질 줄 알았는데 엉뚱한 게 지워졌다. 마우스를 올리면 뭐가 지워질지 테두리라도 보여 줘."
 * ✕ · 메뉴의 "삭제" · "끝"에 마우스를 올리면 실제로 지워질(치워질) 것 전부에 빨간 테(.delmark). 판과 왼쪽 목록 둘 다.
 * 우클릭 메뉴가 떠 있는 동안에는 그 메뉴가 가리키는 대상에 회색 테(.ctxmark). 지우는 코드와 같은 규칙으로 대상을 셈 */
/* 흐름 띠에 든 줄 전부: 띠의 줄 + 그 밑에 들여 그려진 하위 항목 (띠 안에 보이는 것 = 지워지는 것) */
function bandLines(ids) {
  var out = [];
  String(ids).split(',').forEach(function (x) { var it = IX.item[x]; if (!it || it.del) return; [it].concat(nestTree(it)).forEach(function (y) { if (out.indexOf(y) < 0) out.push(y); }); });
  return out;
}
function markEls(kind, id) {
  var q = function (sel) { return [].slice.call(document.querySelectorAll(sel)); }, out = [];
  if (kind === 'item') out = q('.bd .ln[data-id="' + id + '"]');
  else if (kind === 'items') String(id).split(',').forEach(function (x) { out = out.concat(q('.bd .ln[data-id="' + x + '"]')); });
  else if (kind === 'band') { out = q('.bd .band[data-ids="' + id + '"]'); bandLines(id).forEach(function (x) { out = out.concat(q('.bd .ln[data-id="' + x.id + '"]')); }); }
  else if (kind === 'case') {
    var c = IX.cs[id]; if (!c) return [];
    var ids = [c.id].concat(isLot(c) ? [] : lotsOfOrder(c).map(function (x) { return x.id; })), rows = [];
    ids.forEach(function (x) { rows = rows.concat(q('.bd .crow[data-id="' + x + '"]')); out = out.concat(q('.rail .ri[data-id="' + x + '"]')); });
    out = out.concat(q('.bd .mcard[data-id="' + c.id + '"]'));   // 간단히 보기 카드째
    var g = rows[0] && rows[0].parentNode;   // 카드 안의 줄이 전부 지워지면 카드째로 표시
    if (g && g.classList.contains('cgrp') && g.querySelectorAll('.crow').length === rows.length && rows.every(function (r) { return r.parentNode === g; })) out.push(g); else out = out.concat(rows);
  }
  else if (kind === 'co') {   // 판: 업체 구역 전체. 목록: 업체 줄 + 그 아래 PO · 항차 줄 전부
    out = q('.bd .cog[data-co="' + id + '"]').concat(q('.rail .ri[data-a="goCo"][data-id="' + id + '"]'));
    doc.cases.forEach(function (c) { if (c.companyId === id && !c.del) out = out.concat(q('.rail .ri[data-id="' + c.id + '"]')); });
  }
  return out;
}
/* 이 단추를 누르면 지워질 것들 */
function delTargets(b) {
  var a = b.getAttribute('data-a'), id = b.getAttribute('data-id'), it;
  if (SJ && (a === 'itDelete' || a === 'sjIssueDel' || a === 'itEnd')) return sjDelEls(id);   // 수주 앱: 그 줄 + 딸린 하위 · 만약 (머리줄이면 이슈째)
  if (a === 'itDelete') return markEls('item', id);
  if (a === 'sjsDel') { var sr = b.closest('.sjsr') || document.querySelector('.sjsr [data-id="' + id + '"][data-i="' + b.getAttribute('data-i') + '"]'); return sr ? [sr.closest('.sjsr') || sr] : []; }
  if (a === 'pohLotDel') return pohLotDelEls(id, parseInt(b.getAttribute('data-k'), 10));
  if (a === 'caseDelQuick') return markEls('case', id);
  if (a === 'coDelQuick') return markEls('co', id);
  if (a === 'blkDel' && ui.pop && ui.pop.type === 'blk') return markEls(ui.pop.k, ui.pop.id);
  if (a === 'itEnd' && (it = IX.item[id])) return markEls('items', endSet(it).map(function (x) { return x.id; }).join(','));   // '끝' = 같은 갈래(같은 색 화살표) 줄 + 거기 딸린 다 끝난 하위
  if (a === 'pOut') { var w = b.closest('.whow'); return w ? [w] : []; }
  if (a === 'factDel') { var fr = b.closest('.fr'); return fr ? [fr] : []; }
  if (a === 'pDel') { var pw = b.closest('.popw'); return pw ? [pw] : []; }
  if (a === 'coMemoClr') { var mw = b.closest('.mwrap'); return mw ? [mw.querySelector('.bmemo') || mw] : []; }
  return [];
}
var delMarkBtn = null;
function delMarkClear() { delMarkBtn = null; [].forEach.call(document.querySelectorAll('.delmark'), function (x) { x.classList.remove('delmark'); }); }
function delMarkAt(t) {
  var b = t && t.closest ? t.closest('[data-a="sjsDel"],[data-a="sjIssueDel"],[data-a="itDelete"],[data-a="caseDelQuick"],[data-a="coDelQuick"],[data-a="blkDel"],[data-a="pohLotDel"],.pop [data-a="itEnd"],[data-a="pOut"],[data-a="factDel"],[data-a="pDel"],[data-a="coMemoClr"]') : null;
  if (b === delMarkBtn) return;
  delMarkClear(); if (!b) return;
  delMarkBtn = b; delTargets(b).forEach(function (x) { x.classList.add('delmark'); });
}
document.addEventListener('mouseover', function (e) { delMarkAt(e.target); });
document.addEventListener('focusin', function (e) { delMarkAt(e.target); });
document.addEventListener('mouseleave', delMarkClear);
/* 우클릭 메뉴가 가리키는 대상 표시 (그릴 때마다) */
function ctxMark() {
  var p = ui.pop; if (p && p.type === 'pohlot') { pohLotDelEls(p.id, p.k).forEach(function (x) { x.classList.add('ctxmark'); }); return; }
  var p = ui.pop; if (!p || (p.type !== 'blk' && p.type !== 'item')) return;
  (p.type === 'item' ? markEls('item', p.id) : markEls(p.k, p.id)).forEach(function (x) { x.classList.add('ctxmark'); });
}
var hoverGroup = '';
function groupIds(it) { var r = linkRoot(it); if (!r) return []; var out = [], q = [r.id], seen = {}; while (q.length) { var k = q.shift(); if (seen[k] || !IX.item[k]) continue; seen[k] = 1; out.push(k); (IX.kids[k] || []).forEach(function (c) { q.push(c); }); predsOf(IX.item[k]).forEach(function (p) { q.push(p.id); }); } return out; }
function drawLinks() {
  if (SJ) return;
  var box = document.querySelector('[data-sc="board"]'); if (!box) return;
  var svg = box.querySelector('svg.links');
  if (!svg) { svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'links'); svg.setAttribute('aria-hidden', 'true'); box.appendChild(svg); }
  // 이어진 선은 항상 그림. 마우스를 올렸거나 펼친(또는 연결 중인) 묶음만 진하게
  var gid = hoverGroup || (ui.linkFrom && IX.item[ui.linkFrom] ? (linkRoot(IX.item[ui.linkFrom]) || IX.item[ui.linkFrom]).id : '') || (ui.openItem && IX.item[ui.openItem] && linkRoot(IX.item[ui.openItem]) ? linkRoot(IX.item[ui.openItem]).id : '');
  svg.innerHTML = '';
  [].forEach.call(box.querySelectorAll('.ln.hl'), function (x) { x.classList.remove('hl'); });
  var B = zr(box), ox = box.scrollLeft - B.left, oy = box.scrollTop - B.top;
  svg.setAttribute('width', box.scrollWidth); svg.setAttribute('height', box.scrollHeight);
  var lo = '', hi = '';
  Object.keys(IX.kids).forEach(function (rid) {
    var root = IX.item[rid]; if (!root || root.del) return;
    var pEl = box.querySelector('.ln[data-id="' + rid + '"]'); if (!pEl || pEl.closest('.mcard')) return;   // 간단히 보기 카드 안은 화살표 없이(번호 목록)
    var on = topOf(root).id === gid, pcol = linkColor(root), P = zr(pEl), html = '';
    if (on) pEl.classList.add('hl');
    IX.kids[rid].forEach(function (k) {
      var cEl = box.querySelector('.ln[data-id="' + k + '"]'); if (!cEl || cEl.closest('.mcard')) return; if (on) cEl.classList.add('hl');
      var C = zr(cEl), sameCol = Math.abs(C.left - P.left) < 4, col = linkColor(IX.item[k]) || pcol;   // 화살표는 뒤 줄(갈래) 색
      var x1, y1 = P.top + P.height / 2 + oy, x2, y2 = C.top + C.height / 2 + oy, d, dir = 1;
      if (sameCol) { x1 = P.left + ox + 2; x2 = C.left + ox + 2; var bx = x1 - 16; d = 'M' + x1 + ' ' + y1 + ' C' + bx + ' ' + y1 + ' ' + bx + ' ' + y2 + ' ' + (x2 - 6) + ' ' + y2; }
      else { var lr = C.left > P.left; dir = lr ? 1 : -1; x1 = (lr ? P.right : P.left) + ox; x2 = (lr ? C.left : C.right) + ox; var m = (x1 + x2) / 2; d = 'M' + x1 + ' ' + y1 + ' C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + (x2 - 6 * dir) + ' ' + y2; }
      var op = on ? 1 : .8, a = on ? 7 : 6;   // 화살촉: 뒤 줄 쪽
      html += '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (on ? 2.4 : 1.8) + '" stroke-linecap="round" opacity="' + op + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + (on ? 3 : 2.2) + '" fill="' + col + '" opacity="' + op + '"/>' +
        '<path d="M' + x2 + ' ' + y2 + ' L' + (x2 - a * dir) + ' ' + (y2 - a * .6) + ' L' + (x2 - a * dir) + ' ' + (y2 + a * .6) + ' Z" fill="' + col + '" opacity="' + op + '"/>';
    });
    if (on) hi += html; else lo += html;
  });
  /* 빌드 69: 다른 칸에 놓인 하위 항목 ↔ 윗줄 = 화살촉 없는 회색 점선(흐름 화살표 = 색 실선 + 화살촉 과 구분). 화살표보다 조금 아래를 지나 겹치지 않음.
   * 줄에 올리면 그 줄의 윗줄 · 하위 항목에 테(.fam), 그 점선만 진하게 */
  [].forEach.call(box.querySelectorAll('.ln.fam'), function (x) { x.classList.remove('fam'); });
  var HV = hoverFam && IX.item[hoverFam], famIds = {};
  if (HV) { var hp = parentOf2(HV); if (hp) famIds[hp.id] = 1; subsOf(HV).forEach(function (x) { famIds[x.id] = 1; }); if (hp || Object.keys(famIds).length) famIds[HV.id] = 1; }
  Object.keys(famIds).forEach(function (id) { var el = box.querySelector('.ln[data-id="' + id + '"]'); if (el) el.classList.add('fam'); });
  var tlo = '', thi = '';
  [].forEach.call(box.querySelectorAll('.ln.subx[data-up]'), function (cEl) {
    var pEl = box.querySelector('.ln[data-id="' + cEl.getAttribute('data-up') + '"]'); if (!pEl || cEl.closest('.mcard')) return;
    var P = zr(pEl), C = zr(cEl), cid = cEl.getAttribute('data-id'), on = !!(HV && (HV.id === cid || HV.id === cEl.getAttribute('data-up')));
    if (Math.abs(C.left - P.left) < 4) return;
    var lr = C.left > P.left, x1 = (lr ? P.right : P.left) + ox, x2 = (lr ? C.left : C.right) + ox, y1 = P.top + Math.min(P.height - 7, P.height / 2 + 8) + oy, y2 = C.top + 13 + oy, m = (x1 + x2) / 2;
    var seg = '<path class="tie" d="M' + x1 + ' ' + y1 + ' C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="' + (on ? '#60646C' : '#8B8D98') + '" stroke-width="' + (on ? 1.8 : 1.4) + '" stroke-dasharray="2 4" stroke-linecap="round"/>';
    if (on) thi += seg; else tlo += seg;
  });
  svg.innerHTML = tlo + lo + thi + hi;
}
var hoverFam = '';
document.addEventListener('mouseover', function (e) {
  var ln = e.target.closest && e.target.closest('[data-sc="board"] .ln'); var it = ln && IX.item[ln.getAttribute('data-id')];
  var g = it && linkRoot(it) ? linkRoot(it).id : '', f = it && (parentOf2(it) || subsOf(it).length) ? it.id : '';
  if (g !== hoverGroup || f !== hoverFam) { hoverGroup = g; hoverFam = f; drawLinks(); }
});
window.addEventListener('resize', function () { drawLinks(); });

/* 칸에서 다른 데를 누르면(포커스가 빠지면) 쓰던 안건을 바로 저장 */
function quietChange(fn) { snapshot(); fn(); reindex(); if (typeof wkLogAfter === 'function') wkLogAfter(undoStack[undoStack.length - 1]); persist(); setTimeout(function () { if (!typing()) render(); else pendingRender = true; }, 250); }
document.addEventListener('focusout', function (e) {
  if (rendering) return;   // 화면을 다시 그리느라 빠진 것은 무시
  var el = e.target, fk = el.getAttribute && el.getAttribute('data-fk'), to = e.relatedTarget;
  if (fk === 'cedit' && ui.newCase && !(el.value || '').trim()) {   // 새 항차를 빈 채로 나가면 그 줄은 사라짐
    var nc = IX.cs[el.getAttribute('data-case')];
    setTimeout(function () {
      var ae = document.activeElement;   // 같은 이름 칸이 다시 그려져 커서가 그대로 거기 있으면 나간 게 아님
      if (ae === el || (ae && ae.getAttribute && ae.getAttribute('data-fk') === 'cedit' && ae.getAttribute('data-case') === el.getAttribute('data-case'))) return;
      ui.editCase = ''; if (!dropNewCase(nc)) render();
    }, 0);
    return;
  }
  if (fk === 'add' || fk === 'addAfter') {
    var a = ui.add; if (!a) return;
    if (to && to.closest && to.closest('.add')) return;          // 같은 상자 안 (지나면 직접 쓰기 칸 등)
    var text = (a.text || '').trim(); ui.add = null;
    if (!text) { setTimeout(function () { if (!typing()) render(); }, 250); return; }
    var after = a.after === 'custom' ? (a.afterText || '').trim() : a.after;
    quietChange(function () { newItem(a.caseId, a.side, text, { who: a.who, until: a.until, after: after, noParse: a.noParse, ref: a.ref, parent: a.parent }); });
    toast('저장했어: ' + text, true);
  } else if (fk === 'qa-me' || fk === 'qa-cu' || fk === 'qa-in') {
    var col = fk.slice(3), t = (ui.qadd[col] || '').trim(); if (!t || !IX.cs[ui.sel]) return;
    ui.qadd[col] = ''; var sel = ui.sel, st = ui.tab === 'work' ? ui.selStep : '';
    quietChange(function () { newItem(sel, col === 'me' ? 'me' : 'wait', t, { stepId: st, who: col }); });
    toast('저장했어: ' + t, true);
  }
});

/* 빌드 72 (사용자: "다음 단계로 넘길 때 자동으로 체크 완료 되지 않게. 미리 전체 플로우 그리려고"): 다음 줄을 만들어도 앞 줄은 그대로. 체크는 사람이 직접.
 * 답 기다림 → 회신 필요: 내 차례 맨 아래에 "회신:" 안건을 새로 만들어 선으로 이음 */
ACT.itReply = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  var nw;
  change(function () {
    nw = newItem(it.caseId, 'me', '회신: ' + it.text.replace(/^(회신|확인 요청): /, '').replace(/\s*(회신|답변|답)$/, ''), { stepId: it.stepId, noParse: true });
    nw.ref = it.id; nw.c = now() + 1; touch('items', nw);
    if (ui.openItem === it.id) ui.openItem = '';
  }, '내 차례에 회신 안건을 넣었어');
};
ACT.itAnswered = ACT.itReply;
/* 내 차례 → 물어보기: 내부(또는 다른 곳)에 새로 묻는 답 기다림을 만들어 선으로 이음. 이름은 바로 고칠 수 있게 펼침 */
ACT.itAsk = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  var nw;
  change(function () {
    nw = newItem(it.caseId, 'wait', it.text.replace(/^(회신|확인 요청): /, '') + ' 답', { stepId: it.stepId, noParse: true, who: el.getAttribute('data-who') || 'cu' });
    nw.ref = it.id; touch('items', nw);
    ui.sel = it.caseId; ui.openItem = nw.id; ui.focus = 'ttl-' + nw.id;
  }, '답 기다림에 넣고 이었어. 이름 · 누구 답 · 기한을 바로 고쳐');
};

/* 내 차례 줄의 "→ 답 대기": 답 기다림 칸에(앞 줄은 그대로, 빌드 72) 같은 내용을 화살표로 이어 만들고, 바로 이름을 고칠 수 있게 */
ACT.waitPick = function (el, e) { if (e) { e.stopPropagation(); e.preventDefault(); } var id = el.getAttribute('data-id'); ui.waitPick = ui.waitPick === id ? '' : id; render(); };
ACT.whoSet = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')], w = el.getAttribute('data-who') === 'in' ? 'in' : 'cu'; if (!it) return;
  change(function () { it.who = w; touch('items', it); });
};
ACT.whoCycle = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  change(function () { it.who = it.who === 'cu' ? 'in' : 'cu'; it.m = now(); touch('items', it); });
};
ACT.itWait = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')], nw; if (!it) return; ui.waitPick = ''; ui.pop = null;
  change(function () {
    nw = newItem(it.caseId, 'wait', '', { stepId: it.stepId, noParse: true, ref: it.id, who: el.getAttribute('data-who') || '' });   // 빈 줄로 만들고 바로 입력. 앞 줄은 체크하지 않음(빌드 72)
    ui.editItem = nw.id; ui.focus = 'tedit';
  }, '회신 대기로 넘겼어: ' + it.text);
};
/* 내 차례 줄의 "+ 답 기다림": 같은 건의 답 기다림 칸에 쓰기 상자를 열고, 쓰는 것마다 이 줄에 자동으로 이음 (여러 개 연달아 가능) */
ACT.addReply = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  ui.add = { caseId: it.caseId, side: 'wait', ref: it.id, text: '', who: 'cu', until: '', after: '', afterText: '', noParse: false };   // 고객 칸에 열림. 상자의 '누구 답'에서 내부를 고르면 내부 칸으로 옮겨 감
  ui.focus = 'add';
  selectCase(it.caseId, true, true);
};
ACT.addNoRef = function () { if (ui.add) { ui.add.ref = ''; ui.focus = 'add'; render(); } };
CHG.itemRef = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return; var v = el.value, p = v && IX.item[v];
  if (p && isAncestor(it, p)) { toast('그 줄은 이 줄 뒤에 있어서 앞으로 둘 수 없어'); render(); return; }
  change(function () { it.ref = p ? p.id : ''; touch('items', it); }, p ? '이었어' : '이음을 풀었어');
};

/* 폰·폴드: 길게 누르면 연결하기 메뉴. 손을 떼지 않고 그대로 움직이면 메뉴가 닫히고 끌기(PC 마우스 끌기와 같은 함수:
 * 다른 칸 · 순서 · 하위로 넣기 · 다른 카드). 끄는 동안 화면은 안 움직이고, 손가락이 위 · 아래 끝에 가면 저절로 넘어감 */
var lpT = 0, lpX = 0, lpY = 0, lpId = '', tdg = null;
function tdEv(x, y, el) { return { button: 0, buttons: 1, clientX: x, clientY: y, target: el || document.elementFromPoint(x, y) || document.body, fromTouch: 1, preventDefault: function () {} }; }
function tdMove(x, y) { tdg.x = x; tdg.y = y; var ev = tdEv(x, y); if (tdg.sj) sgMove(ev); else dgMove(ev); }
function tdScroller(el) {
  for (var p = el && el.parentElement; p && p !== document.body; p = p.parentElement) { var o = getComputedStyle(p).overflowY; if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight + 1) return p; }
  return document.scrollingElement || document.documentElement;
}
function tdTick() {
  if (!tdg) return;
  var y = tdg.y, H = window.innerHeight, sc = tdg.sc, d = y < 70 ? -Math.ceil((70 - y) / 5) : y > H - 70 ? Math.ceil((y - (H - 70)) / 5) : 0;
  if (d) {
    var b0 = sc.scrollTop; sc.scrollTop = b0 + d; var dy = sc.scrollTop - b0;
    if (dy) { if (dg && dg.sibs) dg.sibs.forEach(function (sb) { sb.top -= dy; sb.mid -= dy; }); tdMove(tdg.x, y); }
  }
  tdg.raf = requestAnimationFrame(tdTick);
}
function tdStart(x, y) {
  var el = document.querySelector('.ln[data-id="' + lpId + '"][data-dg],.ln[data-id="' + lpId + '"][data-sdg]'); if (!el) return false;
  var r = el.getBoundingClientRect(), px = Math.max(r.left + 2, Math.min(lpX, r.right - 2)), py = Math.max(r.top + 2, Math.min(lpY, r.bottom - 2));
  var sj = SJ && el.hasAttribute('data-sdg'), ev = tdEv(px, py, el);
  if (sj) sgDown(ev); else dgDown(ev);
  if (!(sj ? sg : dg)) return false;
  tdg = { sj: sj, x: x, y: y, sc: tdScroller(el) };
  tdMove(x, y); tdg.raf = requestAnimationFrame(tdTick);
  return true;
}
function tdEnd(cancel) {
  if (!tdg) return; var t = tdg; tdg = null; cancelAnimationFrame(t.raf);
  if (cancel) { if (t.sj) sgStop(); else dgStop(); dragJustEnded = Date.now(); render(); return; }
  var ev = tdEv(t.x, t.y); if (t.sj) sgUp(ev); else dgUp(ev);
}
/* 메뉴를 그리면 누른 줄이 새로 그려져서, 그 뒤 손가락 이벤트는 문서까지 안 올라옴 → 누른 자리(옛 줄)에 직접 붙여 받음 */
function lpMove(e) {
  var t = e.touches[0]; if (!t) return;
  if (tdg) { if (e.cancelable) e.preventDefault(); tdMove(t.clientX, t.clientY); return; }
  var far = Math.abs(t.clientX - lpX) > 8 || Math.abs(t.clientY - lpY) > 8;
  if (lpT > 0 && far) { clearTimeout(lpT); lpT = 0; return; }
  if (lpT === -1 && far && e.touches.length === 1 && !ui.editItem && !ui.editCase) {   // 길게 누른 뒤 움직임 = 끌기
    if (e.cancelable) e.preventDefault();
    ui.pop = null; render(); lpT = 0; tdStart(t.clientX, t.clientY);
  }
}
function lpEnd(e) {
  lpOff();
  if (tdg) { if (e.cancelable) e.preventDefault(); window.__lpAt = Date.now(); tdEnd(e.type === 'touchcancel'); return; }
  if (lpT === -1 && e.type === 'touchend') { window.__lpAt = Date.now(); if (e.cancelable) e.preventDefault(); lpT = 0; return; }
  clearTimeout(lpT); lpT = 0;
}
var lpEl = null;
function lpOff() { if (!lpEl) return; lpEl.removeEventListener('touchmove', lpMove); lpEl.removeEventListener('touchend', lpEnd); lpEl.removeEventListener('touchcancel', lpEnd); lpEl = null; }
document.addEventListener('touchstart', function (e) {
  if (tdg) return;
  lpOff(); clearTimeout(lpT); lpT = 0;
  var ln = e.target.closest && e.target.closest('.ln[data-id]');
  if (!ln || ui.linkFrom || e.touches.length > 1 || e.target.closest('input,textarea,select,a,.pop')) return;   // 줄 안 딱지 · 단추 위를 길게 눌러도 그 줄
  var t = e.touches[0]; lpX = t.clientX; lpY = t.clientY; lpId = ln.getAttribute('data-id');
  lpEl = e.target; lpEl.addEventListener('touchmove', lpMove, { passive: false }); lpEl.addEventListener('touchend', lpEnd); lpEl.addEventListener('touchcancel', lpEnd);
  lpT = setTimeout(function () {
    var lr = ln.getBoundingClientRect();
    ui.pop = { type: 'item', id: lpId, x: Math.max(8, Math.min(lr.left, window.innerWidth - 280)), y: Math.max(8, lr.bottom + 4), ay: lr.top };
    lpT = -1; window.__lpAt = Date.now(); render();
  }, 550);
}, { passive: true });
document.addEventListener('touchmove', function () {}, { passive: false });   // 줄 위에서 시작한 손가락 움직임을 막을 수 있게(빈 처리. 실제 처리는 lpMove)

/* 연결 모드에서 반대쪽 칸이 비었거나 맞는 줄이 없을 때: 그 자리에서 새로 쓰고 바로 이음 */
ACT.linkNew = function (el, e) {
  if (e) e.stopPropagation();
  var src = IX.item[ui.linkFrom]; if (!src) return;
  var side = el.getAttribute('data-side');
  ui.linkFrom = '';
  ui.add = { caseId: src.caseId, side: side, ref: src.id, text: '', who: side === 'wait' ? (el.getAttribute('data-who') === 'in' ? 'in' : 'cu') : '', until: '', after: '', afterText: '', noParse: false };
  ui.focus = 'add';
  selectCase(src.caseId, true, true);
};
/* 이름은 한 번 누르면 그 줄을 고르면서 그 자리에서 바로 고침 (창 없이). 누른 글자 자리에 커서 */
document.addEventListener('click', function (e) {
  var nm = e.target.closest && e.target.closest('.bd .crow[data-id] .nm'); if (!nm || ui.linkFrom || TOUCH || window.innerWidth <= 700) return;
  if (dragJustEnded && Date.now() - dragJustEnded < 300) return;
  var id = nm.closest('.crow[data-id]').getAttribute('data-id'), c = IX.cs[id]; if (!c) return;
  e.preventDefault(); e.stopPropagation();
  var at = c.name.length;
  try { var rg = document.caretRangeFromPoint && document.caretRangeFromPoint(e.clientX, e.clientY); if (rg && nm.contains(rg.startContainer)) at = rg.startOffset; } catch (x) {}
  closeFloat(); ui.editItem = ''; ui.editCase = c.id; ui.focus = 'cedit';
  selectCase(c.id);
  var inp = document.querySelector('[data-fk="cedit"]'); if (inp) { inp.focus(); try { inp.setSelectionRange(at, at); } catch (x) {} }
}, true);

ACT.doneMore = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var k = el.getAttribute('data-k'); ui.doneOpen = ui.doneOpen || {}; if (ui.doneOpen[k]) delete ui.doneOpen[k]; else ui.doneOpen[k] = 1; render(); };

/* 화면 배율(zoom) 보정: 화면 좌표 → 배율 안 좌표 */
function zx(v) { return Math.round(v / (window.ZM || 1)); }
function zr(el) { var r = el.getBoundingClientRect(), z = window.ZM || 1; return { left: r.left / z, right: r.right / z, top: r.top / z, bottom: r.bottom / z, width: r.width / z, height: r.height / z }; }

ENT.qlineSave = function (el) {
  var text = lineText(el.value), cid = el.getAttribute('data-case'), side = el.getAttribute('data-side'); if (!text || !IX.cs[cid]) return;
  el.value = ''; ui.focus = el.getAttribute('data-fk');
  change(function () { newItem(cid, side, text, { who: el.getAttribute('data-who') || '' }); });
};

/* ───────── 고정 메모 (건마다 '이름: 값') ───────── */
function factsBoardHtml(c, full) {
  var fs = factsOf(c).filter(function (f) { return !(isEuKey(f.k) && (f.v || '').trim()); }); if (!fs.length) return '';
  var show = full ? fs : fs.length > 3 ? fs.slice(0, 2) : fs;
  return '<button type="button" class="fxs" data-a="factOpen" data-case="' + c.id + '" title="고정 메모 · 눌러서 고치기">' + show.map(function (f) {
    return (f.k ? '<span class="fk">' + esc(f.k) + '</span>' : '') + '<span class="fv' + (f.k ? '' : ' solo') + '">' + esc(f.v || '') + '</span>';
  }).join('') + (!full && fs.length > 3 ? '<span class="fmore">메모 ' + (fs.length - 2) + '개 더</span>' : '') + '</button>';
}
function factsEditHtml(c, w) {
  var fs = factsOf(c), fa = 'fa-' + w + '-' + c.id;
  var A = function (f, k) { return 'data-fk="f' + k + '-' + w + '-' + f.id + '" data-c="factSet" data-e="blur" data-k="' + k + '" data-case="' + c.id + '" data-id="' + f.id + '"'; };
  return '<div class="fed" data-a="noop">' + fs.map(function (f) {
    return '<div class="fr"><input type="text" class="fki" ' + A(f, 'k') + ' value="' + esc(f.k || '') + '" placeholder="이름" aria-label="메모 이름"><input type="text" class="fvi" ' + A(f, 'v') + ' value="' + esc(f.v || '') + '" placeholder="내용" aria-label="' + esc(f.k || '메모') + ' 내용">' +
      '<button type="button" class="qi fdel" data-a="factDel" data-case="' + c.id + '" data-id="' + f.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button></div>';
  }).join('') +
    (SJ ? '<textarea rows="1" class="qline autoh" data-fk="' + fa + '" data-case="' + c.id + '" data-e="factAdd" placeholder="여기에 입력하세요" title="이름: 내용 으로 쓰고 Enter" aria-label="고정 메모 더하기"></textarea>' :
    '<input type="text" class="qline" data-fk="' + fa + '" data-case="' + c.id + '" data-e="factAdd" placeholder="여기에 입력하세요" title="이름: 내용 으로 쓰고 Enter" aria-label="고정 메모 더하기">') +
    '<div class="flabs">' + factLabels().map(function (l) { return '<button type="button" class="fl" data-keep="1" data-a="factLabel" data-t="' + fa + '" data-v="' + esc(l) + '">' + esc(l) + '</button>'; }).join('') + '</div></div>';
}
function factsSecHtml(c) {
  return '<div class="sec fsec"><div class="row"><div class="sh"><span>고정 메모</span><span class="n">' + factsOf(c).length + '</span></div><span class="hint tx">이 PO에서 계속 볼 것. 전체 판의 PO 이름 아래에도 보여.</span></div>' + factsEditHtml(c, 's') + '</div>';
}
function factPopHtml(p) {
  var c = IX.cs[p.caseId]; if (!c) return '';
  return '<div class="pop factp" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph">' + esc(caseTitle(c)) + ' · 고정 메모</div><div class="pb c">' + factsEditHtml(c, 'p') + '<div class="pkey">Ctrl+Enter 저장</div></div></div>';
}
ACT.factOpen = function (el, e) {
  if (e) e.stopPropagation();
  var cid = el.getAttribute('data-case'), r = el.getBoundingClientRect();
  if (ui.pop && ui.pop.type === 'fact' && ui.pop.caseId === cid) { ui.pop = null; render(); return; }
  ui.menu = false;
  ui.pop = { type: 'fact', caseId: cid, x: Math.max(8, Math.min(r.left, window.innerWidth - 400 * (window.ZM || 1))), y: Math.max(8, Math.min(r.bottom + 6, window.innerHeight - 330 * (window.ZM || 1))) };
  ui.focus = 'fa-p-' + cid; render();
};
ENT.factAdd = function (el) {
  var c = IX.cs[el.getAttribute('data-case')], f = parseFact(el.value); if (!c || !f) return;
  el.value = ''; ui.focus = el.getAttribute('data-fk');
  change(function () { c.facts = factsOf(c).concat([{ id: uid(), k: f.k, v: f.v }]); touch('cases', c); });
};
CHG.factSet = function (el) {
  var c = IX.cs[el.getAttribute('data-case')], id = el.getAttribute('data-id'), k = el.getAttribute('data-k') === 'k' ? 'k' : 'v'; if (!c) return;
  var f = factsOf(c).filter(function (x) { return x.id === id; })[0], v = keepText(el.value); if (!f || (f[k] || '') === v) return;
  quietChange(function () { f[k] = v; c.facts = factsOf(c); touch('cases', c); });   // 둘 다 비우면 그 줄은 사라짐
};
ACT.factDel = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-case')], id = el.getAttribute('data-id'); if (!c) return;
  change(function () { c.facts = factsOf(c).filter(function (x) { return x.id !== id; }); touch('cases', c); }, '메모를 지웠어');
};
ACT.factLabel = function (el) {
  var inp = document.querySelector('[data-fk="' + el.getAttribute('data-t') + '"]'); if (!inp) return;
  var rest = (parseFact(inp.value) || { v: '' }).v; inp.value = el.getAttribute('data-v') + ': ' + rest; inp.focus();
  try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (x) {}
};

/* ───────── 건 빨리 만들기: 이름만 쓰고 Enter (업체 줄의 + 건 추가, 건 줄의 + 항차) ───────── */
function addSubCase(p, name) {
  var tplId = p.kind === 'voy' ? 'tpl-lot' : (p.tplId && IX.tpl[p.tplId] ? p.tplId : '');
  return put('cases', { id: uid(), companyId: p.companyId, kind: 'lot', parent: p.id, tplId: tplId, name: name, qty: '', date: '', ship: '', mode: '', shipAuto: 0, desc: '', ref: '', order: lotsOfOrder(p).length + 1, closed: false, steps: stepsFromTpl(IX.tpl[tplId]), c: now() });
}
function addTopCase(coId, kind, name) {
  var K = KINDS.filter(function (x) { return x.k === kind && !x.hide; })[0] || KINDS[0], tplId = K.k === 'voy' ? 'tpl-voyage' : K.tpl || '';
  if (!IX.tpl[tplId]) tplId = K.k === 'voy' && IX.tpl['tpl-order'] ? 'tpl-order' : '';
  var max = 0; doc.cases.forEach(function (x) { if (x.companyId === coId && !x.del && (x.order || 0) > max) max = x.order; });
  return put('cases', { id: uid(), companyId: coId, kind: K.k, tplId: tplId, name: name, po: '', qty: '', date: '', ship: '', mode: '', shipAuto: 0, desc: '', ref: '', order: max + 1, closed: false, steps: stepsFromTpl(IX.tpl[tplId]), c: now() });
}
/* + 건 추가 / + 하위: 누르면 바로 빈 줄이 생기고 그 자리에서 이름을 씀 (안 써도 줄은 남음, Ctrl+Z로 취소) */
ACT.newCaseOpen = function (el, e) {
  if (e) e.stopPropagation();
  var co = el.getAttribute('data-co') || '', par = IX.cs[el.getAttribute('data-parent') || ''], x;
  if (!par && !IX.company[co]) return;
  var kind = 'voy';
  if (co) { var tops = casesOf(co, false).filter(function (c) { return !isLot(c); }).sort(function (a, b) { return (b.c || 0) - (a.c || 0); }); if (tops[0]) kind = tops[0].kind; }
  closeFloat(); ui.editItem = '';
  change(function () {
    if (par) { x = addSubCase(par, ''); ui.newCase = x.id; if (par.closed) { par.closed = false; touch('cases', par); } if (ui.fold) delete ui.fold[par.id]; if (ui.coFold) delete ui.coFold[par.companyId]; }
    else { x = addTopCase(co, kind, '새 PO'); if (ui.coFold) delete ui.coFold[co]; }
    ui.editCase = x.id; ui.focus = 'cedit'; saveUi();
  }, par ? '항차를 한 줄 만들었어' : 'PO를 한 줄 만들었어');
  var inp = document.querySelector('[data-fk="cedit"]'); if (inp) { inp.select(); if (inp.scrollIntoView) inp.scrollIntoView({ block: 'nearest' }); }
};
/* 방금 만든 항차: 이름칸을 비운 채 나가거나 Esc면 그 줄은 없앰 */
function dropNewCase(c) {
  var nw = ui.newCase; ui.newCase = '';
  if (!c || c.id !== nw) return false;
  change(function () { c.del = 1; touch('cases', c); if (ui.sel === c.id) ui.sel = ''; });
  return true;
}
CHG.caseRename = function (el) {
  var c = IX.cs[el.getAttribute('data-case')], v = keepLine(el.value); ui.editCase = '';
  if (c && !v && dropNewCase(c)) return;
  ui.newCase = '';
  if (!c || !v || v === c.name) { render(); return; }
  change(function () { c.name = v; touch('cases', c); });
};
ENT.caseRenameDone = function (el) { CHG.caseRename(el); };
function newCasePopHtml(p) {
  var par = IX.cs[p.parent], co = IX.company[p.co]; if (!par && !co) return '';
  var h = '<div class="pop ncp" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph">' + esc(par ? caseTitle(par) + ' · 항차 추가' : co.name + ' · PO 추가') + '</div><div class="pb c">';
  if (!par) h += '<div class="row wrap" style="gap:6px">' + KINDS.filter(function (k) { return !k.hide; }).map(function (k) { return '<button type="button" class="fl' + (p.kind === k.k ? ' on' : '') + '" data-keep="1" data-a="ncKind" data-v="' + k.k + '" title="' + esc(k.hint) + '">' + k.name + '</button>'; }).join('') + '</div>';
  h += '<input type="text" class="inp" data-fk="ncIn" data-e="ncSave" placeholder="이름 쓰고 Enter' + (par ? (SJ ? ' (예: 스크러버)' : ' (예: 1차)') : !SJ && (p.kind === 'voy' || p.kind === 'past') ? ' (예: PO 2412)' : '') + '" aria-label="' + (par ? '항차 이름' : 'PO 이름') + '">' +
    '<div class="row"><span class="hint tx">' + (par ? '따로 챙길 것마다 한 줄. Enter로 연달아 만들 수 있어.' : 'Enter로 연달아 만들 수 있어.') + '</span>' + (par || SJ ? '' : '<button type="button" class="lnk" data-a="caseNew" data-co="' + p.co + '" title="항차 나누기 · 날짜 · 설명까지 한 번에 쓰기">자세히 쓰기</button>') + '</div>';
  return h + '</div></div>';
}
ACT.ncKind = function (el) { if (ui.pop && ui.pop.type === 'newcase') { var inp = document.querySelector('[data-fk="ncIn"]'); ui.pop.kind = el.getAttribute('data-v'); ui.pop.keep = inp ? inp.value : ''; ui.focus = 'ncIn'; render(); var n = document.querySelector('[data-fk="ncIn"]'); if (n && ui.pop.keep) n.value = ui.pop.keep; } };
ENT.ncSave = function (el) {
  var p = ui.pop, name = keepLine(el.value); if (!p || p.type !== 'newcase' || !name) return;
  var par = IX.cs[p.parent]; if (!par && !IX.company[p.co]) return;
  el.value = ''; ui.focus = 'ncIn';
  change(function () {
    if (par) { addSubCase(par, name); if (par.closed) { par.closed = false; touch('cases', par); } if (ui.fold) delete ui.fold[par.id]; if (ui.coFold) delete ui.coFold[par.companyId]; }
    else { addTopCase(p.co, p.kind, name); if (ui.coFold) delete ui.coFold[p.co]; }
    saveUi();
  }, (par ? '항차를 만들었어: ' : 'PO를 만들었어: ') + name);
};
ENT.subAdd = function (el) {
  var par = IX.cs[el.getAttribute('data-id')], name = keepLine(el.value); if (!par || isLot(par) || !name) return;
  el.value = ''; ui.focus = el.getAttribute('data-fk');
  change(function () { addSubCase(par, name); if (ui.fold) delete ui.fold[par.id]; saveUi(); }, '항차를 만들었어: ' + name);
};

/* 업체 추가: 판 왼쪽 위(칸 머리의 건 칸)에서 바로. 누르면 그 자리가 입력칸이 되고 Enter로 맨 위에 업체가 생김 (창 없음) */
function coAddHtml() {
  if (ui.coAdd) return '<span class="coadd2"><input class="inp coinp" data-fk="coAddName" data-e="coAddSave" placeholder="업체 이름을 입력하세요" aria-label="새 업체 이름"></span>';
  return '<button type="button" class="coplus" data-a="coAddOpen" title="업체 추가">' + ICO.plus + '업체</button>';
}
ACT.coAddOpen = function (el, e) { if (e) e.stopPropagation(); closeFloat(); ui.coAdd = true; if (SJ && railSecOff('main')) { var so = lsGet('sj_railsec', null) || {}; delete so.main; lsSet('sj_railsec', so); }   // 접힌 본 버전 목록이면 펴서 이름 칸 보이게
  ui.focus = 'coAddName'; render(); };
ENT.coAddSave = function (el) {
  var name = keepLine(el.value);
  if (!name) { ui.coAdd = false; render(); return; }
  var ex = companies().filter(function (x) { return x.name.toLowerCase() === name.toLowerCase(); })[0];
  if (ex) { toast('이미 있는 업체야: ' + ex.name); return; }
  ui.coAdd = false;
  var last = companies().reduce(function (a, x) { return Math.max(a, x.order || 0); }, 0);   // 사용자 12/17: 새 업체는 맨 아래(건 · 항차 추가와 같은 규칙)
  change(function () { put('companies', { id: uid(), name: name, full: '', contact: '', order: last + 1, domains: '' }); }, '업체를 만들었어: ' + name);
  setTimeout(function () { var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = b.scrollHeight; }, 50);
};

/* 업체 머리줄 ✕: 묻지 않고 업체째 지움(건 · 안건도 같이 안 보임). Ctrl+Z로 그대로 살아남 */
ACT.coDelQuick = function (el, e) {
  if (e) e.stopPropagation();
  var co = IX.company[el.getAttribute('data-id')]; if (!co) return;
  change(function () { blkDelCo(co); }, '지웠어: ' + co.name + ' (Ctrl+Z로 되돌리기)');
};

/* 업체 메모: 업체 이름 줄의 '메모' → 작은 창. 치는 즉시 저장, ✕ · Esc로 닫힘 */
ACT.coMemo = function (el, e) {
  if (e) e.stopPropagation();
  var id = el.getAttribute('data-id'); if (ui.pop && ui.pop.type === 'coMemo' && ui.pop.id === id) { closeFloat(); render(); return; }
  var r = el.getBoundingClientRect(), z = window.ZM || 1;
  closeFloat(); ui.pop = { type: 'coMemo', id: id, x: Math.max(8, Math.min(r.left, window.innerWidth - 420 * z)), y: Math.max(8, Math.min(r.bottom + 6, window.innerHeight - 300 * z)) };
  ui.focus = 'coMemoTx'; render();
};
function coMemoPopHtml(p) {
  var co = IX.company[p.id]; if (!co) return '';
  return '<div class="pop cmpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="cmh"><b>' + esc(co.name) + ' 메모</b><span class="mut" id="cmSaved"></span><span class="sp"></span><button type="button" class="qi" data-a="popClose" aria-label="닫기" title="닫기 (Esc)">' + ICO.x + '</button></div>' +
    '<textarea class="inp cmtx" data-fk="coMemoTx" data-i="coMemoIn" data-id="' + co.id + '" rows="9" placeholder="여기에 입력. 치는 순간 저장돼" aria-label="업체 메모">' + esc(co.memo || '') + '</textarea><div class="pkey">Ctrl+Enter 저장</div></div>';
}
ACT.coMemoIn = function (el) {
  var co = IX.company[el.getAttribute('data-id')]; if (!co) return;
  co.memo = el.value; touch('companies', co); persist();
  var s = document.getElementById('cmSaved'); if (s) s.textContent = '저장됨';
  var b = document.querySelector('.comemo[data-id="' + co.id + '"]'); if (b) { var has = !!el.value.trim(); b.classList.toggle('has', has); if (has && !b.querySelector('.nd')) b.insertAdjacentHTML('beforeend', '<i class="nd"></i>'); if (!has) { var d = b.querySelector('.nd'); if (d) d.remove(); } }
};
/* 업체 메모 지우기 (빌드 64): 메모 칸에 마우스를 올리면 오른쪽 위에 빨간 ✕, 누르면 메모를 비움(Ctrl+Z로 되돌리기) */
ACT.coMemoClr = function (el, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  var co = IX.company[el.getAttribute('data-id')]; if (!co || !co.memo) return;
  change(function () { co.memo = ''; touch('companies', co); }, '업체 메모를 지웠어');
};
ACT.popClose = ACT.popClose || function (el, e) { if (e) e.stopPropagation(); closeFloat(); render(); };

/* 회신 대기 줄 → 내 차례: 내 차례에 화살표로 이어진 줄이 생기고(앞 줄은 그대로, 빌드 72) 바로 이름을 고침. 끝난 줄에서도 몇 번이든 */
ACT.itToMe = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')], nw; if (!it) return; ui.pop = null;
  change(function () {
    nw = newItem(it.caseId, 'me', '', { stepId: it.stepId, noParse: true, ref: it.id });   // 빈 줄로 만들고 바로 입력. 앞 줄은 체크하지 않음(빌드 72)
    nw.c = now() + 1; touch('items', nw);
    ui.editItem = nw.id; ui.focus = 'tedit';
  }, '내 차례로 이었어: ' + it.text);
};

/* ───────── 안 되면 (플랜 B) — 두 앱 공통 (12/17 사용자: "만일 불발되거나 문제가 안 풀리면 ~~ 하겠다, 그런 거 브레인스토밍 가능한 창도 만들자. 우클릭해서")
 * 줄마다 대안 여러 개(it.planb = 글 목록). 줄 우클릭 → "안 되면 (플랜 B)" 창: 대안 쓰고 Enter(연달아), 고치기, ✕, "할 일로" = 그 줄의 하위 항목으로 바꿈.
 * 대안이 있으면 줄 글 뒤에 "플랜 B n" 딱지 → 누르면 같은 창 */
function planbList(it) { return (it && it.planb || []).filter(function (x) { return x && String(x).trim(); }); }
function planbBtn(it) { var n = planbList(it).length; return '<button data-a="planbOpen" data-id="' + it.id + '">안 되면 (플랜 B)' + (n ? ' <span class="mut">' + n + '</span>' : '') + '</button>'; }
function planbChip(it) { var n = planbList(it).length; return n ? '<button type="button" class="pbchip" data-a="planbOpen" data-id="' + it.id + '" title="안 되면 할 대안 ' + n + '개 보기 · 쓰기">플랜 B ' + n + '</button>' : ''; }
ACT.planbOpen = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var id = el.getAttribute('data-id'), it = IX.item[id]; if (!it) return;
  var ln = document.querySelector(SJ ? '.main.sj .sjbody .ln[data-id="' + id + '"]' : '.lanes .ln[data-id="' + id + '"], .mcard .ln[data-id="' + id + '"]'), r = ln ? ln.getBoundingClientRect() : { left: (ui.pop && ui.pop.x) || 200, bottom: (ui.pop && ui.pop.y) || 200, top: 0 };
  closeFloat(); ui.editItem = '';
  ui.pop = { type: 'planb', id: id, x: Math.max(8, Math.min(r.left, window.innerWidth - 470)), y: Math.max(8, r.bottom + 4), ay: r.top };
  ui.focus = 'pb-n'; render();
};
function planbPopHtml() {
  var P = ui.pop, it = IX.item[P.id]; if (!it) return '';
  var L = planbList(it), h = '<div class="pop pbpop" data-ay="' + (P.ay != null ? P.ay : -1) + '" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px">' +
    '<div class="ph"><b>안 되면 (플랜 B)</b><span class="tx">' + esc(itemText(it)) + '</span></div><div class="pbl">';
  L.forEach(function (x, i) {
    h += '<div class="pbr"><span class="pbn">' + (i + 1) + '</span><textarea rows="1" class="pbt autoh" data-fk="pb-' + i + '" data-id="' + it.id + '" data-i="' + i + '" data-c="planbSet" data-e="blur" data-nl="1" aria-label="대안 ' + (i + 1) + '">' + esc(x) + '</textarea>' +
      '<button type="button" class="lnk pbto" data-a="planbToItem" data-id="' + it.id + '" data-i="' + i + '" title="이 대안을 이 줄의 하위 할 일로 바꾸기">할 일로</button>' +
      '<button type="button" class="xdel pbx" data-a="planbDel" data-id="' + it.id + '" data-i="' + i + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button></div>';
  });
  return h + '</div><textarea rows="1" class="qline pbq autoh" data-fk="pb-n" data-id="' + it.id + '" data-e="planbAdd" data-nl="1" placeholder="여기에 입력하세요" aria-label="대안 쓰기"></textarea></div>';
}
ENT.planbAdd = function (el) {
  var it = IX.item[el.getAttribute('data-id')], v = lineText(el.value); if (!it || !v) return;
  el.value = ''; ui.focus = window.__noFocus ? '' : 'pb-n';
  change(function () { it.planb = planbList(it).concat([v]); touch('items', it); }, '플랜 B를 적었어');
};
CHG.planbSet = function (el) {
  var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), v = lineText(el.value), L = planbList(it); if (!it || i >= L.length || L[i] === v) return;
  change(function () { if (v) L[i] = v; else L.splice(i, 1); it.planb = L; touch('items', it); });
};
ACT.planbDel = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), L = planbList(it); if (!it || i >= L.length) return;
  change(function () { L.splice(i, 1); it.planb = L; touch('items', it); }, '플랜 B 하나를 지웠어 (Ctrl+Z로 되돌리기)');
};
ACT.planbToItem = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), L = planbList(it); if (!it || i >= L.length) return;
  var t = L[i], side = showSide(it) === 'done' ? (it.prev === 'wait' ? 'wait' : 'me') : it.side;
  change(function () { L.splice(i, 1); it.planb = L; touch('items', it); newItem(it.caseId, side, t, { who: side === 'wait' ? it.who : '', parent: it.id }); if (ui.subFold) delete ui.subFold[it.id]; }, '할 일로 바꿨어: ' + t);
};

/* ───────── 판: 왼쪽 고객사 목록 + (전체 | 업체 안) + 흐름 띠 ─────────
 * 화면은 둘: 전체(ui.co = '')와 업체 안(ui.co = 업체 id). 업체 안에서는 흐름이 처음부터(끝난 단계 포함) 보임.
 * 띠: 화살표로 이어진 줄들은 같은 가로 줄에 나란히 놓음. 그래서 화살표는 칸 사이 틈에서만 짧게 그려짐.
 * 건 하나 = .crow (왼쪽 이름 칸 .cs + 오른쪽 .lanes). .lanes는 3칸 격자이고, 칸(.cell)은 상자 없이(display:contents) 줄만 격자에 올림 */
var COLS = [['in', 'wait', 'in', '내부 회신 대기'], ['me', 'me', '', '내 차례'], ['cu', 'wait', 'cu', '고객 회신 대기']];

/* 흐름 띠 바탕: 붙은 띠끼리 확 다르게 (파랑 · 초록 · 주황 · 보라 · 청록 · 분홍 · 노랑 · 회청) */
/* 흐름 띠 바탕: Radix Colors 3단계 (blue · grass · orange · plum · cyan · crimson · gold · iris). 서로 다른 색상이되 같은 밝기라 차분함 */
var BAND_COLORS = ['#3451B2', '#C2410C', '#2F7D3A', '#8E3B9B', '#A27A1E', '#B4233C', '#1F6F7A'], BAND_I = 0;
/* 줄마다 놓일 가로 줄 번호를 정함 */
function laneLayout(c, ci, full) {
  var open = { 'in': ci.inn, me: ci.me, cu: ci.cu }, doneBy = { 'in': ci.inDone, me: ci.meDone, cu: ci.cuDone };
  /* 체크한 줄은 늘 그 자리에 (끝난 것으로 안 감). 끝난 것 = 우클릭 '끝'으로 치운 줄(ended)만. 펼치면 흐름 모양 그대로 다시 보임 */
  var showEnded = !!(ui.doneOpen && ui.doneOpen[c.id]), keep = {}, rest = { 'in': [], me: [], cu: [] }, shown = [];
  ci.done.forEach(function (d) { if (!d.ended || showEnded) keep[d.id] = 1; });
  ['in', 'me', 'cu'].forEach(function (k) {
    rest[k] = doneBy[k].filter(function (d) { return d.ended; });
    shown = shown.concat(sortItems(open[k].concat(doneBy[k].filter(function (d) { return keep[d.id]; }))));   // 체크해도 순서 그대로: 끝난 줄을 칸 맨 뒤로 보내지 않음
  });
  rest.all = rest['in'].length + rest.me.length + rest.cu.length; rest.open = showEnded;
  var S = {}; shown.forEach(function (x) { S[x.id] = x; });
  /* 하위 항목(빌드 69: 어느 줄 밑에든, 몇 단계든). up = 보이는 윗줄. 윗줄과 같은 칸이면 윗줄 덩어리 안에 └ 로 들여 그리고(nested),
   * 다른 칸이면 자기 칸에 따로 서되(unit) 윗줄과 같은 블록 · 같은 가로 줄에 놓음 */
  var up = {}, nested = {};
  shown.forEach(function (x) { var p = parentOf2(x); if (p && S[p.id]) { up[x.id] = p; if (colKey(p) === colKey(x)) nested[x.id] = 1; } });
  var rootOf = function (x) { var n = 0; while (nested[x.id] && n++ < 40) x = up[x.id]; return x; };
  var units = shown.filter(function (x) { return !nested[x.id]; });
  /* 다른 칸에 하위 항목을 쓰는 중이면: 저장됐을 때 놓일 바로 그 자리에 쓰는 칸 */
  var A = ui.add, AP = A && A.parent && A.caseId === c.id ? S[A.parent] : null;
  if (AP) { var acol = A.side === 'me' ? 'me' : A.who === 'in' ? 'in' : 'cu'; if (colKey(AP) !== acol) { var fk = { id: '__subadd', fake: 1, caseId: c.id, side: A.side, who: A.who, parent: AP.id, text: '', c: 9e15 }; units.push(fk); up[fk.id] = AP; } }
  var U = {}, par = {}, P = {}, mem = {};
  units.forEach(function (u) { U[u.id] = u; par[u.id] = u.id; mem[u.id] = [u]; });
  shown.forEach(function (x) { if (nested[x.id]) { var r = rootOf(x); if (mem[r.id]) mem[r.id].push(x); } });
  var find = function (a) { var n = 0; while (par[a] !== a && n++ < 500) a = par[a]; return a; };
  units.forEach(function (u) {
    var ps = [];
    mem[u.id].forEach(function (m) { if (!m.fake) predsOf(m).forEach(function (p) { if (S[p.id]) ps.push(rootOf(p)); }); });   // 덩어리 안 하위 항목에 이어진 줄도 같은 블록에
    if (up[u.id]) ps.push(rootOf(up[u.id]));                                                                                    // 다른 칸의 윗줄
    P[u.id] = ps.filter(function (p, i, a) { return U[p.id] && p.id !== u.id && a.indexOf(p) === i; });
    P[u.id].forEach(function (p) { var a = find(u.id), b = find(p.id); if (a !== b) par[a] = b; });
  });
  var groups = {}, order = [];
  units.forEach(function (u) { var r = find(u.id); if (!groups[r]) { groups[r] = []; order.push(r); } groups[r].push(u); });
  var minC = function (g) { return Math.min.apply(null, g.map(function (u) { return u.c || 0; })); };
  var flows = order.map(function (r) { return groups[r]; }).filter(function (g) { return g.length > 1; }).sort(function (a, b) { return minC(a) - minC(b); });
  /* 블록(흐름 띠) 쌓기: 화살표로 이어진 줄 묶음 = 한 블록, 이어진 데 없는 줄 = 한 줄짜리 블록. 모든 블록이 같은 규칙으로 자기 띠 색을 받음.
   * 블록은 자기가 쓰는 칸만 가로로 차지하고, 칸마다 비어 있는 맨 위 자리부터 채움 (다른 칸 띠 때문에 아래로 밀리지 않음) */
  var CI = { 'in': 0, me: 1, cu: 2 }, row = {}, inBand = {}, bands = [], top = [1, 1, 1];
  var singles = units.filter(function (u) { return !flows.some(function (g) { return g.indexOf(u) >= 0; }); }).map(function (u) { return [u]; });
  /* 블록 순서 = 칸 안 줄 순서(체크·잇기와 무관하게 고정). 줄을 이어도 그 블록이 다른 블록 위로 튀어 오르지 않음 */
  var rank = {}, cnt = { 'in': 0, me: 0, cu: 0 }; units.forEach(function (u) { rank[u.id] = cnt[colKey(u)]++; });
  var key = function (g) {   // 흐름의 첫 줄 자리. 띠를 통째로 끌어 정한 순서(모든 줄에 ord)가 있으면 그 값(칸을 넘어 공통)
    if (g.every(function (u) { return ordOf(u) != null; })) return Math.min.apply(null, g.map(ordOf));
    var r = g.filter(function (u) { return !P[u.id].length; }); return 1e6 + Math.min.apply(null, (r.length ? r : g).map(function (u) { return rank[u.id]; }));
  };
  flows.concat(singles).map(function (g, i) { return [key(g), i, g]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; }).forEach(function (g) {
    var depth = {}, dep = function (u, n) {
      if (depth[u.id] != null) return depth[u.id];
      depth[u.id] = 0; if (n > 60) return 0;
      var m = 0; P[u.id].forEach(function (p) { m = Math.max(m, dep(p, n + 1) + 1); });
      return (depth[u.id] = m);
    };
    g.forEach(function (u) { dep(u, 0); });
    g.sort(function (a, b) { return depth[a.id] - depth[b.id] || (a.c || 0) - (b.c || 0); });
    var occ = {}, loc = {}, h = 0, c0 = 2, c1 = 0;
    g.forEach(function (u) {   // 앞 줄과 칸이 다르면 같은 가로 줄, 같으면(또는 자리가 찼으면) 아래 줄
      var k = colKey(u), r = 0;
      P[u.id].forEach(function (p) { if (loc[p.id] != null) r = Math.max(r, loc[p.id] + (colKey(p) === k ? 1 : 0)); });
      while (occ[r + k]) r++;
      occ[r + k] = 1; loc[u.id] = r; h = Math.max(h, r + 1); c0 = Math.min(c0, CI[k]); c1 = Math.max(c1, CI[k]);
    });
    var at = 1; for (var i = c0; i <= c1; i++) at = Math.max(at, top[i]);
    for (var j = c0; j <= c1; j++) top[j] = at + h;
    g.forEach(function (u) { row[u.id] = at + loc[u.id]; inBand[u.id] = 1; });
    var real = g.filter(function (u) { return !u.fake; });
    if (real.length) bands.push({ ids: real.map(function (u) { return u.id; }), one: real.length === 1, a: at, b: at + h, c0: c0 + 1, c1: c1 + 2, color: BAND_COLORS[(BAND_I++) % BAND_COLORS.length] });
  });
  var next = Math.max.apply(null, top), nL = 0;
  return { units: units, shown: shown, row: row, inBand: inBand, bands: bands, last: next + nL, tops: top.slice(), rest: rest, up: up, nested: nested };   // tops: 칸마다 비어 있는 첫 가로 줄 = 새 줄 입력칸 자리
}
/* ── 칸 폭 = 내용만큼 (12/18 저녁 사용자 3440 와이드: "좌우 여백 너무 많아. 지금 폭은 최대로, 시작은 훨씬 작게") ──
 * 세 칸(내부 · 내 차례 · 고객) 폭 = 모든 PO 줄에서 그 칸의 가장 긴 줄 길이, 단 예전 폭(판을 셋으로 나눈 폭)을 넘지 않음. 카드 · 칸 머리도 그 합만큼만.
 * 줄마다 따로인 격자라 한 번 재서(.lmeas: 칸 = max-content) 같은 값을 모두에 넣음(.lfit + --lw1~3). PO 정보가 옆에 있는 넓은 배치에서만(좁으면 그대로) */
function laneFit() {
  if (SJ || TOUCH || typeof document === 'undefined') return;
  var bd = document.querySelector('.main.board .bscroll.bd'); if (!bd) return;
  bd.classList.remove('lfit', 'lmeas');
  var L = [].slice.call(bd.querySelectorAll('.crow > .lanes')); if (!L.length) return;
  var row = L[0].parentNode, rc = getComputedStyle(row).gridTemplateColumns.split(' ');
  if (rc.length !== 2) return;   // PO 정보가 위로 올라간 좁은 배치
  var cap = getComputedStyle(L[0]).gridTemplateColumns.split(' ').map(parseFloat);
  if (cap.length !== 3) return;
  bd.classList.add('lmeas');
  var mx = [0, 0, 0];
  L.forEach(function (el) { getComputedStyle(el).gridTemplateColumns.split(' ').map(parseFloat).forEach(function (w, i) { if (i < 3 && w > mx[i]) mx[i] = w; }); });
  bd.classList.remove('lmeas');
  var W = mx.map(function (m, i) { return Math.ceil(Math.min(cap[i], Math.max(m, Math.min(cap[i], 190)))); });
  if (W[0] + W[1] + W[2] >= cap[0] + cap[1] + cap[2] - 1) return;   // 이미 꽉 참 = 예전 그대로
  W.forEach(function (w, i) { bd.style.setProperty('--lw' + (i + 1), w + 'px'); });
  bd.classList.add('lfit');
}
if (!SJ && typeof window !== 'undefined') window.addEventListener('resize', function () { laneFit(); if (typeof drawLinks === 'function') drawLinks(); });
function lanesHtml(c, ci, full) {
  if (SJ) return sjLanesHtml(c, ci, full);
  var L = laneLayout(c, ci, full), live = !c.closed, LF = ui.linkFrom && IX.item[ui.linkFrom];
  var h = '<div class="lanes" data-id="' + c.id + '">';
  /* 칸 홈: 줄이 있는 칸만, 그 칸의 첫 줄부터 마지막 줄까지만 옅은 면으로 감쌈. 빈 칸은 흰 종이 그대로(빈 회색 상자를 그리지 않음) */
  /* 홈 모양: 첫 줄 ~ 마지막 줄 바로 앞까지는 격자 조각(.well), 마지막 줄은 그 줄 자신(.lu.wl)이 자기 키만큼만 칠함 → 옆 칸 줄이 길어도 홈이 헛되이 늘어나지 않음 */
  var WI = { 'in': 0, me: 1, cu: 2 }, W = [null, null, null], WL = {};
  L.units.forEach(function (u) { var i = WI[colKey(u)], r = L.row[u.id]; if (i == null || r == null) return; if (!W[i]) W[i] = [r, r, u.id]; else { W[i][0] = Math.min(W[i][0], r); if (r >= W[i][1]) { W[i][1] = r; W[i][2] = u.id; } } });
  W.forEach(function (w, i) { if (!w) return; WL[w[2]] = w[0] === w[1] ? ' wl w1' : ' wl'; if (w[1] > w[0]) h += '<i class="well" aria-hidden="true" style="grid-column:' + (i + 1) + ';grid-row:' + w[0] + ' / ' + w[1] + '"></i>'; });
  L.bands.forEach(function (b) { h += '<div class="band' + (b.one ? ' one' : '') + '" data-ids="' + b.ids.join(',') + '" style="grid-row:' + b.a + ' / ' + b.b + ';grid-column:' + b.c0 + ' / ' + b.c1 + ';--bb:' + b.color + '">' + (TOUCH ? '' : '<i class="bgrip" title="잡고 끌면 이 흐름(띠)을 통째로 옮겨" aria-hidden="true"></i>') + '</div>'; });
  COLS.forEach(function (d) {
    var col = d[0], side = d[1], name = d[3], WA = ' data-side="' + side + '" data-who="' + d[2] + '"';
    var adding = ui.add && ui.add.caseId === c.id && ui.add.side === side && (side === 'me' || (ui.add.who === 'in' ? 'in' : 'cu') === col);
    h += '<div class="cell c-' + col + '" data-a="addOpen" data-id="' + c.id + '"' + WA + '>';
    L.units.forEach(function (u) {
      if (colKey(u) !== col) return;
      /* 줄 + 그 밑에 들여 그리는 하위 항목(몇 단계든). 하위 항목 쓰는 칸: 누른 줄의 마지막 하위 바로 아래, └ 가지 자리 */
      var tree = function (x, d) {
        var t = lineHtml(x, 'board', { d: d, tie: !d && L.up[x.id] ? L.up[x.id] : null });
        L.shown.forEach(function (y) { if (L.nested[y.id] && L.up[y.id].id === x.id) t += tree(y, d + 1); });
        if (ui.add && ui.add.parent === x.id && ui.add.caseId === c.id && !L.row.__subadd) t += subAddHtml(d + 1);
        return t;
      };
      var html = u.fake ? subAddHtml(0, L.up[u.id]) : tree(u, 0);
      h += '<div class="lu' + (L.inBand[u.id] ? ' inb' : '') + (u.ended ? ' endd' : '') + (u.fake ? ' luadd' : '') + (WL[u.id] || '') + '" style="grid-row:' + L.row[u.id] + '">' + html + '</div>';
    });
    var R = L.rest;
    h += '<div class="qrow' + (adding && !ui.add.parent ? ' adding' : '') + '" style="grid-row:' + L.tops[{ 'in': 0, me: 1, cu: 2 }[col]] + '">';   // 새 줄 입력칸 = 그 칸 마지막 블록 바로 아래 (칸마다 따로)
    if (adding && !ui.add.parent) h += addBoxHtml();
    else if (live && !ui.linkFrom) h += '<span class="qlw"><textarea rows="1" class="qline autoh" data-a="noop" data-fk="ql-' + c.id + '-' + col + '" data-case="' + c.id + '"' + WA + ' data-e="qlineSave" data-nl="1" placeholder="여기에 입력하세요" aria-label="' + name + ' 바로 쓰기"></textarea>' + tplBtnHtml(c, 'ql-' + c.id + '-' + col) + '</span>';   // 모듈 틀 단추는 쓰는 칸 오른쪽 끝(옆 "끝난 것 n" 단추를 안 덮게 칸과 한 상자)
    if (col === 'me' && R.all) h += '<button type="button" class="dmore" data-a="doneMore" data-k="' + c.id + '">' + (R.open ? '끝난 것 접기' : '끝난 것 ' + R.all) + '</button>';
    if (LF && LF.caseId === c.id && side !== colOf(LF)) h += '<button class="lnew" data-a="linkNew"' + WA + '>+ 다음 ' + name + ' 쓰고 바로 잇기</button>';
    h += '</div></div>';
  });
  return h + '</div>';
}
/* 끌어 놓을 칸 찾기: 줄 위면 그 줄의 칸, 빈 자리면 가로 위치로 */
function cellAt(under, x) {
  if (!under || !under.closest) return null;
  var c = under.closest('.cell[data-side]'); if (c) return c;
  var g = under.closest('.lanes'); if (!g) { var row = under.closest('.bd .crow[data-id]'); g = row && row.querySelector('.lanes'); }
  if (!g) return null;
  var cells = g.querySelectorAll('.cell[data-side]'), r = g.getBoundingClientRect();
  if (window.innerWidth <= 900 || !r.width) return null;
  return cells[Math.max(0, Math.min(2, Math.floor((x - r.left) / (r.width / 3))))] || null;
}

function pmBtn(open, a, id, label) { var t = open ? label + ' 접기' : label + ' 펼치기'; return '<button type="button" class="pm" data-a="' + a + '" data-id="' + id + '" aria-expanded="' + open + '" title="' + t + '" aria-label="' + t + '">' + (open ? ICO.pmM : ICO.pmP) + '</button>'; }
function sumText(x) { return '<span class="fsum">내 차례 ' + x.me + ' · 내부 ' + x.inn + ' · 고객 ' + x.cu + '</span>'; }
/* 왼쪽 목록 숫자 = 체크 안 된 줄 수. 칸(내부 · 내 차례 · 고객) · 하위 줄 상관없이 전부 세고, 체크하면 하나 줆 (사용자 12/15).
 * 1차 · 2차 = 자기 줄, PO = 자기 줄 + 그 아래 항차 숫자의 합, 업체 = PO 숫자의 합 */
function openOwn(c) { if (SJ) return sjOpenOwn(c); var n = 0; itemsOf(c.id).forEach(function (it) { if (showSide(it) !== 'done') n++; }); return n; }
function openTree(cases) {
  var ids = {}, kidsOf = {}, tot = {}, all = 0;
  cases.forEach(function (c) { ids[c.id] = 1; });
  cases.forEach(function (c) { var p = parentOf(c), k = p && ids[p.id] ? p.id : ''; (kidsOf[k] = kidsOf[k] || []).push(c); });
  var sum = function (c) { if (tot[c.id] != null) return tot[c.id]; var n = openOwn(c); tot[c.id] = 0; (kidsOf[c.id] || []).forEach(function (k) { n += sum(k); }); return (tot[c.id] = n); };
  (kidsOf[''] || []).forEach(function (c) { all += sum(c); });
  return { tot: tot, all: all };
}
function openCount(co) { return openTree(casesOf(co.id, false)).all; }
/* 고정 메모: '메모'를 누르면 떠 있는 상자 대신 그 자리(정보 칸 아래)가 바로 고치는 줄로 바뀜 */
function factsSpot(c, full) { return ui.pop && ui.pop.type === 'fact' && ui.pop.caseId === c.id ? '<div class="factin" data-a="noop">' + factsEditHtml(c, 'p') + '</div>' : factsBoardHtml(c, full); }
function railNum(n) { n = n || 0; return '<span class="n' + (n ? '' : ' z') + '" title="체크 안 된 줄 ' + n + '개">' + n + '</span>'; }   // 0도 같은 자리에(숫자 열 고정), 흐리게
function crowHtml(c, full) {
  if (SJ) return sjCrowHtml(c, full);   // 신규 수주: 머리 한 줄 + 이슈 묶음 (44-sjboard.js)
  var ci = caseItems(c.id), lot = isLot(c) && parentOf(c), kids = !isLot(c) ? lotsOfOrder(c) : [], voy = c.kind === 'voy', folded = isFolded(c), fs = folded ? sumOf([c].concat(kids)) : null;
  var nm = ui.editCase === c.id ? '<textarea rows="1" class="inp cedit autoh' + (ui.newCase === c.id ? ' cnew' : '') + '" data-fk="cedit" data-c="caseRename" data-e="caseRenameDone" data-case="' + c.id + '"' + (ui.newCase === c.id ? '' : ' placeholder="' + (SJ ? '이름을 여기에 입력하세요' : '이름을 여기에 입력하세요 (예: PO 2412)') + '"') + ' aria-label="이름">' + esc(c.name) + '</textarea>' : '<strong class="nm" title="' + esc(caseTitle(c)) + '">' + esc(c.name) + '</strong>';
  var tools = '';
  if (c.closed) tools = '<span class="ctools on"><button type="button" class="ctool" data-a="caseReopen" data-id="' + c.id + '">다시 열기</button></span>';
  else if (!folded) tools = '<span class="ctools">' +
    (lot ? '' : voy ? '<button type="button" class="ctool" data-a="lotAdd" data-id="' + c.id + '" title="이 PO 아래에 항차 한 줄 더하기">' + ICO.plus + '항차 추가</button>' : '<button type="button" class="ctool" data-a="newCaseOpen" data-parent="' + c.id + '" title="이 PO 아래에 항차 한 줄 더하기">' + ICO.plus + '항차 추가</button>') +
    '<button type="button" class="ctool" data-a="factOpen" data-case="' + c.id + '" title="메모: ETA · 코드 · 담당자 · END USER처럼 이 PO에서 계속 볼 것">메모</button>' +
    (isMini(c) ? '<button type="button" class="ctool" data-a="goMini" title="이 PO는 간단히 보기(작은 카드)에 있어. 누르면 그 화면으로">간단히 보기로</button>' : '') + '</span>';
  var del = TOUCH || c.closed ? '' : '<button type="button" class="xdel" data-a="caseDelQuick" data-id="' + c.id + '" title="삭제하기 (Ctrl+Z로 되돌리기 · 삭제한 것에 7일 보관)" aria-label="삭제하기">' + ICO.x + '</button>';
  var info = !folded && hasInfo(c), cs;
  var ltools = c.closed ? '' : '<button type="button" class="ctool ic" data-a="factOpen" data-case="' + c.id + '" title="메모: ETA · 담당자처럼 이 줄에서 계속 볼 것" aria-label="메모">' + ICO.memo + '</button>' + del;
  var ud = urgDot(urgOfCase(c), lot ? 'lnode' : 'nmd', 'case', c.id, c.closed);
  if (lot) cs = '<div class="cs lcs">' + ud + (info ? lotInfoHtml(c, nm, ltools, c.closed ? tools : '') : '<div class="c1">' + nm + tools + del + '</div>') + euHtml(c) + factsSpot(c, full) + '</div>';
  else cs = '<div class="cs"><div class="c1">' + (kids.length || folded ? pmBtn(!folded, 'fold', c.id, '이 PO와 항차') : '') +
    nm + ud + (folded ? '<span class="foldtag">접힘</span>' : '') + tools + del + '</div>' +
    (info ? orderInfoHtml(c, kids) : '') + (folded ? '' : euHtml(c) + factsSpot(c, full)) + '</div>';
  return '<div class="crow' + (ui.sel === c.id ? ' sel' : '') + (lot ? ' lotr' : '') + (folded ? ' cfold' : '') + (c.closed ? ' closed' : '') + '" data-a="select" data-id="' + c.id + '">' + cs +
    (fs ? '<div class="fsumw" data-a="fold" data-id="' + c.id + '">' + sumText(fs) + '</div>' : lanesHtml(c, ci, full)) + '</div>';
}

/* ───────── 빌드 62: PO · 항차 정보 = 이름표 붙은 고정 칸 ─────────
 * 모든 칸 = 작은 회색 이름표 + 진한 값. 비어 있으면 같은 자리에 "—" + 점선 밑줄(눌러서 쓰는 칸).
 * 칸 자리 · 크기는 보기 · 고치기 · 마우스 올림 모두 같음(마우스를 올리면 값 바탕색만 바뀜). 1차 · 2차 줄끼리 열이 맞음.
 * PO: 이름 / PO 번호 · 장비 · 총 대수 · 조건 / (DAP만) 도착지 · 해운 · 항공 / (항차가 없으면) 모델 · 코드 / 출하 · 도착 · 운송
 * 1차 · 2차: 이름 | 모델 · 대수 · 코드 / 출하 · 도착 · 운송 */
var EQUIPS = [['chiller', '칠러'], ['scrubber', '스크러버']], SHIPMODES = [['sea', '해운'], ['air', '항공']];
function hasInfo(c) { var o = orderOf(c); return !!o && (o.kind === 'voy' || o.kind === 'past'); }
/* PO 전 = 새로 만든 PO(kind voy)의 PO 번호 칸이 비어 있음. 빌드 57 전에 만든 PO는 PO 번호 칸이 없어서(undefined) 딱지를 안 붙임 */
/* 이름에 PO 번호가 있으면(예: "PO 2407") 그게 PO 번호: PO 번호 칸이 비어도 "PO 전"이 아님 */
function namePo(n) { var m = String(n || '').match(/(?:^|[^A-Za-z])P\.?\s?O\.?\s*[-#:]?\s*(\d{3,})/i); return m ? 'PO' + m[1] : ''; }
function poVal(c) { return (c && (c.po || namePo(c.name))) || ''; }
function isPre(c) { return !SJ && !!c && !isLot(c) && c.kind === 'voy' && c.po === '' && !namePo(c.name) && !c.closed; }
var DASH = SJ ? '<span class="iph unk">미확인</span>' : '<span class="iph">—</span>';   // 수주: 빈 정보 칸 = 빨간 "미확인"(사용자 12/17)
function fx(c, f, lab, cls, v, ph) {   // 글자처럼 보이는 입력칸(칸 크기 고정). 비면 "—"
  v = v != null ? v : c[f] || '';
  return '<input class="fx' + (cls ? ' ' + cls : '') + (SJ && !ph ? ' unk' : '') + '" data-c="cinfoSet" data-id="' + c.id + '" data-f="' + f + '" value="' + esc(v) + '" placeholder="' + esc(ph || (SJ ? '미확인' : '—')) + '" aria-label="' + String(lab).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ') + '" spellcheck="false" autocomplete="off"' + (f === 'model' ? ' list="sjModels"' : '') + '>';
}
/* 칸 하나 = 이름표 + 값. empty면 점선 밑줄 */
function fc(f, lab, inner, empty, cls) { return '<span class="ifc' + (empty ? ' empty' : '') + (cls ? ' ' + cls : '') + '" data-f="' + f + '"><span class="ifl">' + lab + '</span>' + inner + '</span>'; }
function ftext(c, f, lab, cls, v) { v = v != null ? v : c[f] || ''; return fc(f, lab, fx(c, f, lab, cls, v), !v); }
function fnum(c, f, lab, unit, v, ph) {   // 숫자 + 단위(대 · 일): 단위는 값 바로 뒤
  v = v != null ? v : c[f] || '';
  return fc(f, lab, '<span class="ifv">' + fx(c, f, lab, 'n', v, ph) + '<span class="u">' + unit + '</span></span>', !v);
}
/* 고르는 칸(장비 · 조건 · 운송): 그 자리에서 누를 때마다 다음 값으로 (칠러 → 스크러버 → — → 칠러). 목록 상자 안 띄움 */
function fseg(c, f, lab, opts) {
  var v = c[f] || ''; if (SJ && f === 'stage') v = sjStageKey(v);
  var on = opts.filter(function (o) { return o[0] === v; })[0];
  var tip = lab + ': 누를 때마다 ' + opts.map(function (o) { return o[1]; }).join(' → ') + ' → 비움';
  return fc(f, lab, '<button type="button" class="fsv" data-a="segNext" data-id="' + c.id + '" data-f="' + f + '" title="' + tip + '" aria-label="' + lab + '">' + (on ? esc(on[1]) : DASH) + '</button>', !on, 'fsw');
}
/* 날짜: "출하 3/2 화". 약속 날짜(FCA 출하 · DAP 도착)만 굵게. 출하일 요일이 주말 · 공휴일이면 요일만 빨강. 비어 있는 출하일은 '늦어도 M/D'(회색, 저장 안 된 값) */
function fdate(c, f, lab, key) {
  var v = f === 'ship' ? shipVal(c) : c[f] || '', r = parseRdd(v), hint = f === 'ship' && !v ? latestShip(c) : '', late = f === 'ship' && v ? shipLate(c) : null;
  var show = function (val, isHint) {
    var q = parseRdd(val); if (!q) return '';
    if (q.month) return (SJ ? new Date(q.t).getFullYear() + '년 ' : '') + q.m + '월 중';
    var d = new Date(q.t), off = f === 'ship' ? dayOff(val) : '';
    return (isHint ? '<em>늦어도</em>' : '') + (SJ ? fmtYMD(q.t) : (d.getMonth() + 1) + '/' + d.getDate()) + ' <span class="wd' + (off ? ' off" title="' + esc(off) : '') + '">' + WD[d.getDay()] + '</span>';
  };
  var txt = r ? show(v) : hint ? show(hint, 1) : '';
  var tip = late ? ' title="' + modeName(c.mode) + ' ' + late.lead + '일이면 도착 ' + esc(fmtMDW(parseRdd(late.exp).t)) + ' · ' + late.days + '일 늦음"' : hint ? ' title="DAP: 도착일 − 운송 일수. 실제 출하일을 넣으면 바뀜"' : '';
  if (ui.dateEdit === c.id + '|' + f) return fc(f, lab, '<input class="fx dt" data-c="cinfoSet" data-id="' + c.id + '" data-f="' + f + '" value="' + esc(dateInText(v, now())) + '" placeholder="예: 3/21" aria-label="' + lab + ' 날짜 (예: 3/21)" spellcheck="false" autocomplete="off">', !r, 'fdate' + (key ? ' key' : ''));
  return fc(f, lab, '<button type="button" class="fdv' + (key && r ? ' key' : '') + (hint ? ' hint' : '') + (late ? ' late' : '') + '" data-a="cinfoDate" data-id="' + c.id + '" data-f="' + f + '"' + (tip || ' title="눌러서 날짜 쓰기 (예: 3/21)"') + '>' + (txt || DASH) + '</button>', !r, 'fdate' + (key ? ' key' : ''));
}
/* 날짜 칸 셋: 출하 · 도착 · 운송 (FCA는 출하, DAP는 도착이 고객 약속) */
function dateCells(c) { var pk = promiseKey(c); return fdate(c, 'ship', '출하', pk === 'ship') + fdate(c, 'date', '도착', pk === 'date') + fseg(c, 'mode', '운송', SHIPMODES); }
/* 항차 이름이 이름 칸(36px)보다 길면(예: "PO 2408 (…)") 이름을 한 줄 다 쓰고 칸들은 그 아래로. 이름 고치는 중에도 */
function nameLong(n) { var w = 0; String(n || '').split('').forEach(function (ch) { w += /[ᄀ-ᇿ㄰-㆏가-힯一-鿿]/.test(ch) ? 15 : 8.5; }); return w > 38; }
function lotInfoHtml(c, nm, tools, closedTools) {
  if (SJ) return sjLotInfoHtml(c, nm, tools, closedTools);
  var lname = nameLong(c.name) || ui.editCase === c.id, qb = qtyBare(c.qty);
  var r1 = ftext(c, 'model', '모델', 'md', lotVal(c, 'model')) + fnum(c, 'qty', '대수', '대', qb) + ftext(c, 'pn', '코드', 'pn', lotVal(c, 'pn'));
  var tl = '<span class="ltools">' + tools + '</span>';
  return '<div class="ifo lg' + (lname ? ' lname' : '') + '"><div class="lno">' + nm + '</div>' +
    r1 + dateCells(c) + tl + (closedTools ? '<div class="lclosed">' + closedTools + '</div>' : '') + '</div>';   // 도구(메모 · ✕)는 늘 맨 오른쪽 열 (40-board.css .lg>.ltools)
}
function orderInfoHtml(c, kids) {
  if (SJ) return sjOrderInfoHtml(c, kids);
  var pre = isPre(c), dap = termOf(c) === 'DAP', qt = kids.length ? orderQtyText(c) : '', qb = qtyBare(c.qty);
  var po = pre && ui.poEdit !== c.id ? fc('po', 'PO 번호', '<button type="button" class="pretag" data-a="poEdit" data-id="' + c.id + '" title="PO 번호를 넣으면 풀려">PO 전</button>', false, 'pre')
    : ftext(c, 'po', 'PO 번호', 'pon', poVal(c));
  var qty = kids.length ? fc('qty', '총 대수', '<span class="ifs" title="1차 · 2차 대수 합계">' + (qt ? esc(qt) : DASH) + '</span>', false, 'ro') : fnum(c, 'qty', '총 대수', '대', qb);
  var h = '<div class="ifo og"><div class="m1">' + po + fseg(c, 'equip', '장비', EQUIPS) + qty + fseg(c, 'term', '조건', TERMS) + '</div>';
  if (dap) h += '<div class="m2">' + ftext(c, 'dest', '도착지', 'ds') +
    fnum(c, 'leadSea', '해운', '일', c.leadSea, String(meta().leadSea || '') || '—') + fnum(c, 'leadAir', '항공', '일', c.leadAir, String(meta().leadAir || '') || '—') + '</div>';
  if (!kids.length)   // 항차 없이 한 번에 보내는 PO: 모델 · 코드 / 출하 · 도착 · 운송을 PO에 바로
    h += '<div class="isolo">' + ftext(c, 'model', '모델', 'md') + ftext(c, 'pn', '코드', 'pn') + dateCells(c) + '</div>';
  return h + '</div>';
}
/* 고르는 칸: 다음 값으로 */
ACT.segNext = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c) return;
  var opts = f === 'stage' ? SJ_STAGES : f === 'equip' ? EQUIPS : f === 'term' ? TERMS : SHIPMODES, ks = opts.map(function (o) { return o[0]; }).concat(['']), i = ks.indexOf(SJ && f === 'stage' ? sjStageKey(c[f]) : c[f] || '');
  change(function () { c[f] = ks[(i + 1) % ks.length]; touch('cases', c); });
};
ACT.poEdit = function (el, e) { if (e) e.stopPropagation(); ui.poEdit = el.getAttribute('data-id'); ui.focus = 'po-' + ui.poEdit; render(); var i = document.querySelector('.ifc[data-f="po"] input[data-id="' + ui.poEdit + '"]'); if (i) i.focus(); };
document.addEventListener('focusout', function (e) {
  var el = e.target; if (rendering || !el.classList || !el.classList.contains('fx')) return;
  setTimeout(function () {
    var cs = el.closest && el.closest('.cs'); if (cs && !cs.contains(document.activeElement)) cs.classList.remove('iedit');
    if (ui.dateEdit && el.classList.contains('dt') && !(document.activeElement && document.activeElement.classList && document.activeElement.classList.contains('dt'))) { ui.dateEdit = ''; if (!typing()) render(); }
    if (ui.poEdit && el.getAttribute('data-f') === 'po' && !(document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute('data-f') === 'po')) { ui.poEdit = ''; if (!typing()) render(); }
  }, 0);
});
document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el.classList || !el.classList.contains('fx')) return;
  if (SJ && e.key === 'Tab' && !e.isComposing && e.keyCode !== 229) { sjFxTab(el, e.shiftKey ? -1 : 1); e.preventDefault(); return; }
  if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); el.blur(); }
  else if (e.key === 'Escape') { el.value = el.defaultValue; el.blur(); }
});
/* 수주: 정보 칸에서 Tab = 저장하고 같은 카드의 다음 칸(사용자 12/17: Ch2 온도가 "미확인"으로 남음 = Tab 뒤 다시 그리기로 커서가 사라져 친 글이 버려졌음) */
function sjFxKey(x) { var k = x.getAttribute('data-k'); return (x.tagName === 'INPUT' ? 'input.fx' : 'button.fdv') + '[data-id="' + x.getAttribute('data-id') + '"][data-f="' + x.getAttribute('data-f') + '"]' + (k != null ? '[data-k="' + k + '"]' : ''); }
function sjFxTab(el, dir) {   // 저장(다시 그리기)한 뒤의 화면에서 다음 칸을 찾음: Ch 수를 넣으면 생기는 온도 칸으로 바로 감
  var me = sjFxKey(el), cid = (el.closest('.crow') || {}).getAttribute ? el.closest('.crow').getAttribute('data-id') : '';
  el.blur();
  setTimeout(function () {
    var cur = document.querySelector(me), card = cur && cur.closest('.crow') || document.querySelector('.crow[data-id="' + cid + '"]'); if (!card) return;
    var L = [].filter.call(card.querySelectorAll('input.fx, button.fdv'), function (x) { return x.closest('.crow') === card && x.offsetParent !== null; });
    var n = L[L.indexOf(cur) + dir]; if (!n) return;
    n.focus({ preventScroll: true }); if (n.tagName === 'INPUT') { try { n.select(); } catch (er) {} }
  }, 0);
}
ACT.cinfoDate = function (el, e) { if (e) e.stopPropagation(); ui.dateEdit = el.getAttribute('data-id') + '|' + el.getAttribute('data-f'); render(); var i = document.querySelector('.fx.dt'); if (i) { i.focus(); i.select(); } };
ACT.cinfoPick = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = el.getAttribute('data-v'); if (!c) return;
  change(function () { c[f] = c[f] === v ? '' : v; touch('cases', c); });
};
CHG.cinfoSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = keepText(el.value); if (!c) return;
  if (f === 'story') v = keepText(el.value);   // 지금 상황: 친 그대로
  if (f === 'leadSea' || f === 'leadAir') v = v.replace(/[^\d]/g, '');
  if (f === 'ship' || f === 'date' || f === 'pjMail' || f === 'pjAcc') { var dv = parseDateIn(v, now()); if (dv === null) return dateBad(el, true); v = dv; }   // 못 알아본 날짜 = 저장 안 함 + 칸 아래 빨간 글(12/20)
  if ((f === 'pjShip' || f === 'pjEta') && v && !dateOk(v, true)) return dateBad(el, true);   // pj… = 신규 수주 항차 날짜   // 못 알아본 날짜는 그대로 둠
  if (f === 'qty') v = qtyBare(v);
  if (SJ && (f === 'pjShip' || f === 'pjEta')) { var sv = parseDateIn(v, now()); if (sv && parseRdd(sv) && !parseRdd(sv).month) v = fmtYMD(parseRdd(sv).t); }   // 출하일 칸에 날짜만 쓰면(1/30) 연도까지 붙여 둠(사용자 12/17). 글이 섞이면 그대로
  if (f === 'pjCh' || f === 'pjInlet') v = v.replace(/[^\d]/g, '');   // 수주: 채널 · Inlet 수 = 숫자만
  if (f === 'po') v = v.replace(/^p\.?\s*o\.?\s*(?=\d)/i, 'PO').replace(/^(\d)/, 'PO$1');   // 'PO1234' 그대로, 숫자만 쓰면 PO를 붙임
  var cur = f === 'ship' ? shipVal(c) : (f === 'model' || f === 'pn') && isLot(c) ? lotVal(c, f) : c[f] || '';
  var fix = el.tagName === 'INPUT' && v !== keepText(el.value) && !/^(ship|date|pjMail|pjAcc)$/.test(f) ? sjFxKey(el) : '';   // 다듬은 글은 칸에도 바로 (날짜 칸은 저장하면 글자로 돌아감)
  if (cur === v) { showSaved(fix, v); return; }
  change(function () {
    if (SJ && TRK_F.indexOf(f) >= 0) trkPut(c, f, v); else c[f] = v;   // 수주: 약속일 · 출하 · 도착 · 승인은 옛 값을 바뀐 기록으로(53-dates 항차 일정 표와 같음)
    if (f === 'ship') c.shipAuto = 0;
    if (f === 'model' && v && !lotVal(c, 'pn')) { var pn = pnOfModel(v, c); if (pn) c.pn = pn; }   // 모델마다 품번이 하나: 전에 넣은 품번을 채움
    if (f === 'po' && v) ui.poEdit = '';
    if (f === 'ship' || f === 'date' || f === 'pjMail' || f === 'pjAcc') ui.dateEdit = '';
    if (SJ && f === 'pjPo' && v && !isLot(c) && String(c.name || '').indexOf(v) < 0) { if (!c.pjItem && c.name) c.pjItem = c.name; c.name = 'P\u004f ' + v; }   // 신규 수주: P\u004f가 공식 기준 = 이름이 P\u004f 번호 (12/19 밤: 날짜 뺌)
    touch('cases', c);
  });
  showSaved(fix, v);
};
function coToolsHtml(co) {
  var memo = (co.memo || '').trim();
  return (SJ ? '' : '<button type="button" class="coadd" data-a="newCaseOpen" data-co="' + co.id + '" title="' + esc(co.name) + '에 PO 추가" aria-label="' + esc(co.name) + '에 PO 추가">' + ICO.plus + 'PO 추가</button>') +   // 수주: + 단추 없음(사용자 12/19 밤 "이거 빼"), 추가는 우클릭 "+ P\u004f 추가하기"
    '<button type="button" class="comemo' + (memo ? ' has' : '') + '" data-a="coMemo" data-id="' + co.id + '" title="' + esc(memo || '이 업체 메모') + '">메모' + (memo ? '<i class="nd"></i>' : '') + '</button>';
}
function coAddBtn(co) { return '<button type="button" class="coadd" data-a="newCaseOpen" data-co="' + co.id + '" title="' + esc(co.name) + '에 PO 추가">' + ICO.plus + 'PO 추가</button>'; }
/* 업체 안 제목 아래 정식 이름 · 담당자: 그 자리에서 바로 고치고, 다른 데 누르면 저장 */
CHG.coFieldSet = function (el) {
  var co = IX.company[el.getAttribute('data-id')], f = el.getAttribute('data-f') === 'full' ? 'full' : 'contact'; if (!co) return;
  var v = keepText(el.value); if (f === 'contact') v = v.split(/\s*·\s*/).filter(Boolean).join('\n');
  if ((co[f] || '') === v) return;
  change(function () { co[f] = v; touch('companies', co); });
};
function coConHtml(co) {
  var ls = (co.contact || '').split('\n').filter(Boolean);
  return '<button type="button" class="cocon' + (ls.length ? '' : ' empty') + '" data-a="coEdit" data-id="' + co.id + '" title="업체 정보 고치기">' + (ls.length ? '<span class="tx">' + esc(ls.join('  ·  ')) + '</span>' : '+ 정식 이름 · 담당자') + '</button>';
}
function railOpen(id) { return !!(ui.railOpen && ui.railOpen[id]); }
/* 업체 이름 → 작은 색 딱지(첫 글자). 같은 이름은 늘 같은 색 */
/* 신규 수주: 왼쪽 목록 접기 · 펴기 (사용자 12/17 "좌측 리스트 접었다 폈다"). 머리 띠 "목록" 단추 · Ctrl+\, 이 기기에 기억. 원래 앱은 그대로 */
function railOff() { return SJ && !!lsGet('sj_railoff', 0); }
function applyRailOff() { document.documentElement.classList.toggle('railoff', railOff()); }
applyRailOff();
var ICO_RAIL = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2.2"/><path d="M6 3v10"/><path class="rp" d="M2.5 4.2c0-.5.4-.9.9-.9H5.4v9.4H3.4c-.5 0-.9-.4-.9-.9z"/></svg>';
function railTogHtml(inRail) {
  var off = railOff(), t = off ? '목록 펴기' : '목록 접기';
  if (inRail) return '<span class="rtog rin2" role="button" data-a="railTog" title="왼쪽 목록 접기 (Ctrl+\\)" aria-label="왼쪽 목록 접기">' + ICO_RAIL + '<span class="tt">목록 접기</span></span>';   // 12/18 사용자: 목록 접기는 "전체" 줄 오른쪽에
  if (!off) return '<span class="rtog hdph" hidden></span>';   // 펴진 동안 머리 띠엔 없음(접으면 그 자리에 "목록 펴기")
  return '<button type="button" class="rtog' + (off ? ' off' : '') + '" data-a="railTog" aria-pressed="' + off + '" title="왼쪽 목록 ' + (off ? '펴기' : '접기') + ' (Ctrl+\\)" aria-label="왼쪽 ' + t + '">' + ICO_RAIL + '<span class="tt">' + t + '</span></button>';
}
ACT.railTog = function (el, e) {
  if (e) e.stopPropagation(); if (!SJ) return;
  var de = document.documentElement; if (railOff()) lsDel('sj_railoff'); else lsSet('sj_railoff', 1);
  de.classList.add('railanim'); applyRailOff();
  var b = document.querySelector('.hd .rtog'); if (b) b.outerHTML = railTogHtml();   // 다시 그리지 않음(쓰던 칸 그대로)
  clearTimeout(ACT.railTog.t); ACT.railTog.t = setTimeout(function () {   // 폭이 바뀐 뒤 칸 높이 · 화살표 다시 잼
    de.classList.remove('railanim'); var m = document.querySelector('.main'); if (m) autoHAll(m); if (typeof sjArrows === 'function') sjArrows(); window.dispatchEvent(new Event('resize'));
  }, 240);
};
document.addEventListener('keydown', function (e) {
  if (!SJ || !(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || !(e.code === 'Backslash' || e.key === '\\' || e.key === '\u20a9') || ui.modal) return;
  e.preventDefault(); e.stopPropagation(); ACT.railTog();
}, true);
var RAIL_HUES = [221, 262, 172, 200, 334, 28, 145, 286];
function coHue(name) { var h = 0; String(name || '').split('').forEach(function (ch) { h = (h * 31 + ch.charCodeAt(0)) >>> 0; }); return RAIL_HUES[h % RAIL_HUES.length]; }
var ICO_FOLD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fb" d="M3 7.2C3 6 4 5 5.2 5h4.1c.6 0 1.1.2 1.5.6l1.3 1.3c.4.4.9.6 1.5.6h5.2C20 7.5 21 8.5 21 9.7v7.1c0 1.2-1 2.2-2.2 2.2H5.2C4 19 3 18 3 16.8z"/><path class="ff" d="M3 10.2C3 9.5 3.5 9 4.2 9h15.6c.7 0 1.2.5 1.2 1.2v6.6c0 1.2-1 2.2-2.2 2.2H5.2C4 19 3 18 3 16.8z"/></svg>';
var ICO_FOPEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fb" d="M3 7.2C3 6 4 5 5.2 5h4.1c.6 0 1.1.2 1.5.6l1.3 1.3c.4.4.9.6 1.5.6h5.2C20 7.5 21 8.5 21 9.7V11H3z"/><path class="ff" d="M5.1 10.4c.2-.8.9-1.4 1.8-1.4h13.4c1.2 0 2.1 1.2 1.8 2.4l-1.3 5.8c-.3 1-1.1 1.8-2.2 1.8H5.2C4 19 3 18 3 16.8V12z"/></svg>';
function coInit(name) { var m = String(name || '').trim().match(/[0-9A-Za-z가-힣]/); return m ? m[0].toUpperCase() : '·'; }
var ICO_ALL = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1.3"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1.3"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1.3"/><rect x="9" y="9" width="4.5" height="4.5" rx="1.3"/></svg>';
function railHtml(cos) {
  var h = '<nav class="rail" data-sc="rail" aria-label="고객사"><button type="button" class="ri rall' + (ui.co || ui.miniView ? '' : ' on') + '" data-a="goCo" data-id=""><span class="rbadge rb0">' + ICO_ALL + '</span><span class="tx">전체</span>' + (SJ ? railTogHtml(true) : '') + '</button><div class="rsep" aria-hidden="true"></div>' + (cos.length ? miniRailHtml() + '<section class="rsec rs-main" data-k="main">' + railSecHead('main', '본 버전 목록', cos.length + '곳') : '') + '<div class="rsecb' + (cos.length && railSecOff('main') ? ' off' : '') + '" data-k="main">';
  cos.forEach(function (co, ci) {
    var OT = openTree(casesOf(co.id, false).filter(function (c) { return !inMini(c); })), n = OT.all, here = ui.co === co.id, on = here && !ui.only, op = railOpen(co.id), t = esc(co.name) + (op ? ' 접기' : ' 펼치기'), hue = coHue(co.name);
    var kids = op ? casesOf(co.id, false).filter(function (c) { return !inMini(c); }) : [];   // 간단 버전 PO는 위 "간단 버전 목록"에
    h += '<div class="rco' + (op ? ' op' : '') + (here ? ' here' : '') + '"><button type="button" class="rtw" data-a="railFold" data-id="' + co.id + '" aria-expanded="' + op + '" title="' + t + '" aria-label="' + t + '"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg></button>' +
      (railEd('co', co.id) ? '<div class="ri redit' + (on ? ' on' : '') + '"><span class="rfold">' + (op ? ICO_FOPEN : ICO_FOLD) + '</span>' + (SJ ? '<span class="rcon">' + (ci + 1) + '.</span>' : '') + rinHtml('co', co.id, co.name) + '</div></div>' :
      '<button type="button" class="ri' + (on ? ' on' : '') + (here && ui.only ? ' par' : '') + '" data-a="goCo" data-id="' + co.id + '" title="' + esc(co.name) + ' (두 번 누르면 이름 바꾸기 · Delete = 삭제)"><span class="rfold" style="--h:' + hue + '">' + (op ? ICO_FOPEN : ICO_FOLD) + urgDot(urgOfCo(co), '', TOUCH ? '' : 'co', co.id) + '</span>' + (SJ ? '<span class="rcon">' + (ci + 1) + '.</span>' : '') + '<span class="tx">' + esc(co.name) + '</span>' + (TOUCH || SJ ? '' : '<span class="radd" data-a="railAdd" data-id="' + co.id + '" role="button" title="' + esc(co.name) + '에 PO 추가" aria-label="' + esc(co.name) + '에 PO 추가">' + ICO.plus + '</span>') + railNum(n) + '</button></div>');
    if (kids.length) {   // 트리: 윗 항목 밑에 항차를 한 단계씩 더 들여서, 마지막 항목에서 └ 로 끊김
      var byPar = {}, ids = {}; kids.forEach(function (c) { ids[c.id] = 1; });
      kids.forEach(function (c) { var p = parentOf(c), k = p && ids[p.id] ? p.id : ''; (byPar[k] = byPar[k] || []).push(c); });
      var tree = function (pid, d) {
        var arr = byPar[pid] || []; if (!arr.length) return '';
        return '<div class="rkids d' + d + '">' + arr.map(function (c) {
          var sl = ui.sel && IX.cs[ui.sel], slp = sl && parentOf(sl);
          var on = here && ((ui.only === c.id && !(slp && slp.id === c.id)) || (ui.only && ui.sel === c.id && d > 1));   // 고른 줄 하나만 칠함 (하위를 고르면 윗 PO는 안 칠함)
          return '<div class="rk">' + (railEd('case', c.id) ? (SJ && d === 1 ? '<div class="ri k redit sjpo"><span class="rlotn">P\u004f No.</span>' + rinHtml('po', c.id, sjPoNum(c)) + '</div>' : '<div class="ri k redit' + (d > 1 ? ' k2' : '') + '"><i class="rdot" aria-hidden="true"></i>' + rinHtml('case', c.id, c.name) + '</div>') :
            '<button type="button" class="ri k' + (d > 1 ? ' k2' : '') + (on ? ' cur' : '') + (etaPast(c, now()) ? ' eta' : '') + '" data-a="goCase" data-id="' + c.id + '" title="' + esc(caseTitle(c)) + (etaPast(c, now()) ? ' · ETA ' + etaOf(c, now()) + ' 지남' : '') + ' (두 번 누르면 이름 바꾸기 · Delete = 삭제)">' + (urgDot(urgOfCase(c), 'rdot', TOUCH ? '' : 'case', c.id, c.closed) || (SJ ? '' : '<i class="rdot" aria-hidden="true"></i>')) + (SJ ? (d > 1 ? '<span class="rlotn' + pohLotTag(sjRailLot(c)) + '">' + sjRailLot(c) + '</span><span class="tx">' + esc(sjRailName(c)) + '</span>' : sjRailPo(c)) : '<span class="tx">' + esc(c.name) + '</span>') + (d === 1 && !TOUCH && !c.closed && !SJ ? '<span class="radd" data-a="railAddSub" data-id="' + c.id + '" role="button" title="' + esc(c.name) + ' 아래에 항차(1차 · 2차) 추가" aria-label="' + esc(c.name) + ' 아래에 항차 추가">' + ICO.plus + '</span>' : '') + (isPre(c) && !SJ ? '<span class="pretag sm">PO 전</span>' : '') + (SJ ? '' : railNum(OT.tot[c.id])) + '</button>') + tree(c.id, d + 1) + '</div>';   // 수주 앱 = 원래 앱과 같은 모양(12/19 밤 사용자 "디자인은 원래 진행사항이 더 예뻐, 기능은 그대로"), 오른쪽 숫자 없음(사용자 "맨 우측 대수는 그냥 빼줘, 불필요해"). P\u004f 줄 = 가지 선 · 작은 회색 "P\u004f No." · 적은 P\u004f 번호만(비면 확인 필요), 두 번 누르면 P\u004f 번호 고치기(사용자 12/19). \ud56d\ucc28 줄 = 가지 선 · 작은 회색 "n\ud56d\ucc28"(하나면 테 두른 "단일") · CHI/SCR 딱지 · 모델(대수)(사용자 그림)
        }).join('') + '</div>';
      };
      h += tree('', 1);
    }
  });
  return h + coAddHtml() + '</div>'   // 수주 넓은 화면: 맨 아래 단추는 CSS로 숨김("본 버전 목록" 머리 옆 "+ 업체 추가하기"), 머리가 없는 좁은 화면은 그대로
     + (cos.length ? '</section>' : '') + trashHtml() + '<div class="rsz" title="끌어서 폭 조절 · 누르면 글이 안 겹치는 가장 좁은 폭" aria-hidden="true"></div></nav>';
}
/* ───────── 빌드 70: 삭제한 것 = 목록 맨 아래의 접힌 줄. 지운 업체 · PO · 항차를 7일 보관, "되살리기"로 원래 자리에 ─────────
 * 지운 게 없으면 줄 자체가 없음. 늘 접힌 채로 시작(펼침은 저장 안 함). 좁은 화면에서는 아래에서 올라오는 판(30-rail.css) */
function trashLeft(r) { var d = Math.ceil(((r.delAt || 0) + TRASH_DAYS * DAY - now()) / DAY); return d <= 1 ? '오늘까지' : d + '일 남음'; }
function trashHtml() {
  var rs = trashRoots(); if (!rs.length) { ui.trashOpen = false; return ''; }
  var op = !!ui.trashOpen, hot = ui.trashHot && Date.now() - ui.trashHot < 1500;
  var h = '<div class="rtrash' + (op ? ' op' : '') + (hot ? ' hot' : '') + '"><button type="button" class="rth" data-a="trashToggle" aria-expanded="' + op + '" title="지운 업체 · PO · 항차. 7일 동안 되살릴 수 있어">' +
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg><span class="tx">삭제한 것</span><span class="tn">' + rs.length + '</span></button>';
  if (op) h += '<div class="rtl" role="list"><div class="rtlh"><strong>삭제한 것</strong><button type="button" class="btn txt sm" data-a="trashToggle">닫기</button></div>' + rs.map(function (x, xi) {
    var r = x.r, lot = x.k === 'case' && r.kind === 'lot';
    /* 종류 · 남은 날 · 어디 있던 것인지 (좁으면 맨 뒤 '어디'부터 잘림) */
    var meta = x.k === 'case' && x.co.id === TPL_CO ? '모듈 틀 · ' + trashLeft(r) : (x.k === 'co' ? '업체' + (x.n ? ' · PO ' + x.n + '개' : '') : lot ? '항차' : 'PO' + (x.n ? ' · 항차 ' + x.n + '개' : '')) + ' · ' + trashLeft(r) + (x.k === 'co' ? '' : ' · ' + x.co.name + (lot ? ' › ' + x.p.name : ''));
    var at = r.delAt ? (SJ ? fmtYMD(r.delAt) : fmtMD(r.delAt)) + ' ' + fmtHM(r.delAt) : '';   // 지운 날짜 · 시간(12/20 사용자 상시 "웬만한 건 시간 · 날짜, 넘버링은 기본")
    return '<div class="rte" role="listitem" data-id="' + r.id + '"><span class="rtno" aria-hidden="true">' + (xi + 1) + '</span><div class="rtx"><span class="rtn" title="' + esc(r.name) + '">' + esc(r.name || '(이름 없음)') + '</span>' + (at ? '<span class="rtat" title="지운 때">' + esc(at) + ' 삭제</span>' : '') + '<span class="rtm" title="' + esc(meta) + '">' + esc(meta) + '</span></div>' +
      '<button type="button" class="rtb" data-a="trashRestore" data-k="' + x.k + '" data-id="' + r.id + '" title="원래 자리로 되살리기" aria-label="' + esc(r.name) + ' 되살리기">되살리기</button></div>';
  }).join('') + '<div class="rtnote">지운 지 7일이 지나면 여기서 사라져.</div></div>';
  return h + '</div>';
}
ACT.trashToggle = function () { ui.trashOpen = !ui.trashOpen; ui.trashHot = 0; render(); };
ACT.trashRestore = function (el) {
  var k = el.getAttribute('data-k'), id = el.getAttribute('data-id'), co = k === 'co' ? id : (doc.cases.filter(function (c) { return c.id === id; })[0] || {}).companyId;
  change(function () { trashRestore(k, id); ui.trashHot = 0; if (co) { ui.railOpen = ui.railOpen || {}; ui.railOpen[co] = 1; saveUi(); } }, '되살렸어');
};
/* 이름 그 자리 고치기: 왼쪽 목록은 두 번 누르기(또는 우클릭 · 길게 누르기), 업체 안 제목은 한 번 누르기. Enter · 바깥 클릭 저장, Esc 취소 */
function railEd(k, id) { return ui.railEdit && ui.railEdit.k === k && ui.railEdit.id === id; }
function rinHtml(k, id, v) { var nw = k === 'case' && ui.newCase === id, lot = nw && isLot(IX.cs[id]); return '<input class="rin" data-fk="rin" data-c="nameSet" data-k="' + k + '" data-id="' + id + '" value="' + esc(v) + '"' + (nw ? ' placeholder="' + (lot ? '항차' : 'PO') + ' 이름 쓰고 Enter"' : '') + ' aria-label="' + (nw ? (lot ? '새 항차 이름' : '새 PO 이름') : '이름 바꾸기') + '">'; }
/* 왼쪽 목록 PO 이름 옆 +: 그 PO 맨 아래에 항차(n차) 한 줄 + 목록 그 자리에서 이름("n차"가 골라진 채). Esc = 안 만듦 */
ACT.railAddSub = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var o = IX.cs[el.getAttribute('data-id')], x; if (!o || isLot(o)) return;
  closeFloat(); ui.editItem = ''; ui.editCase = '';
  change(function () {
    var n = lotsOfOrder(o).length;
    x = n ? addLotCase(o, n, '', '', '') : addLotCase(o, 0, o.qty || '', o.date || '', o.ship || '', o.mode || '', o.shipAuto);   // + 항차와 같음: 1차는 지금 날짜 · 대수를 가져감
    o.closed = false; touch('cases', o);
    ui.railOpen = ui.railOpen || {}; ui.railOpen[o.companyId] = 1; if (ui.fold) delete ui.fold[o.id]; if (ui.coFold) delete ui.coFold[o.companyId];
    saveUi();
  });
};
/* 왼쪽 목록 업체 이름 옆 +: 그 업체 맨 아래에 PO 한 줄이 바로 생김 (입력칸 없음, 연속으로 눌러도 하나씩) */
ACT.railAdd = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var co = IX.company[el.getAttribute('data-id')], x; if (!co) return;
  var tops = casesOf(co.id, false).filter(function (c) { return !isLot(c); }).sort(function (a, b) { return (b.c || 0) - (a.c || 0); }), kind = tops[0] ? tops[0].kind : 'voy';
  closeFloat(); ui.editItem = ''; ui.editCase = '';
  change(function () {
    x = addTopCase(co.id, kind, newOrderName(co));
    ui.railOpen = ui.railOpen || {}; ui.railOpen[co.id] = 1; if (ui.coFold) delete ui.coFold[co.id];
    saveUi();
  });
};
/* 빌드 64 (사용자: "새 폴더, 새 폴더(1)처럼 바로, 연속으로 눌러도"): 업체 + = 바로 "새 PO", 있으면 "새 PO (1)" … 이름은 두 번 눌러 고치기 */
function newOrderName(co) {
  var have = {}; casesOf(co.id, false).concat(casesOf(co.id, true)).forEach(function (c) { have[(c.name || '').trim()] = 1; });
  if (!have['새 PO']) return '새 PO';
  for (var i = 1; ; i++) if (!have['새 PO (' + i + ')']) return '새 PO (' + i + ')';
}
function railEditStart(t) {
  var b = t.closest && t.closest('.rail .ri[data-id]'); if (!b || b.classList.contains('rall')) return false;
  var k = b.getAttribute('data-a') === 'goCase' ? 'case' : 'co', id = b.getAttribute('data-id'); if (!id) return false;
  if (SJ && k === 'case' && isLot(IX.cs[id])) return false;   // 수주 \ud56d\ucc28 줄 = 모델(대수)라 고칠 이름 없음(모델 · 대수는 선적 띠에서)
  ui.railEdit = { k: k, id: id }; ui.focus = 'rin'; render();
  var el = document.querySelector('.rin'); if (el) el.select();
  return true;
}
CHG.nameSet = function (el) {
  if (el.getAttribute('data-esc')) return;
  if (el.getAttribute('data-k') === 'po') { sjPoRailSet(el); return; }
  var k = el.getAttribute('data-k'), o = k === 'case' ? IX.cs[el.getAttribute('data-id')] : IX.company[el.getAttribute('data-id')];
  var v = keepLine(el.value), wasRail = el.classList.contains('rin');
  if (wasRail) ui.railEdit = null;
  if (k === 'case' && o && !v && dropNewCase(o)) return;   // 목록 + 로 만든 PO를 이름 없이 나가면 없앰
  if (k === 'case' && o && ui.newCase === o.id) ui.newCase = '';
  if (!o || !v || v === o.name) { if (!v) el.value = o ? o.name : ''; if (wasRail) render(); return; }
  change(function () { o.name = v; touch(k === 'case' ? 'cases' : 'companies', o); });
};
document.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('[data-a="urgCycle"]')) return; if (railEditStart(e.target)) e.preventDefault(); });   // 점을 빨리 두 번 눌러도 이름 바꾸기로 안 넘어감
/* 빌드 66: 목록 우클릭은 이름 바꾸기 · 삭제 메뉴 (40-board.js blkTarget) */
document.addEventListener('focusout', function (e) { var el = e.target; if (rendering || !el.classList || !el.classList.contains('rin')) return; setTimeout(function () { if (ui.railEdit && document.activeElement !== document.querySelector('.rin')) { var nc = ui.railEdit.k === 'case' && IX.cs[ui.railEdit.id]; ui.railEdit = null; if (nc && !(nc.name || '').trim() && dropNewCase(nc)) return; if (nc && ui.newCase === nc.id) ui.newCase = ''; render(); } }, 0); });
/* 왼쪽 목록: 폴더처럼 여러 업체를 같이 펼침. ▸ 누르면 펼치기/접기만, 이름 누르면 들어가기(이미 들어가 있으면 펼치기/접기) */
/* 빌드 65 (사용자 요청): 왼쪽 목록 방향키. 목록을 누른 뒤(또는 목록에 초점) 글 쓰는 중이 아니면
 * ↑↓ = 위 · 아래 줄로 옮겨 가 그 화면 열기, → = 접힌 업체 펼치기 / 펼쳐져 있으면 첫 하위로, ← = 하위면 윗줄로 / 펼친 업체면 접기 */
var railKeys = false;
document.addEventListener('mousedown', function (e) { railKeys = !!(e.target.closest && e.target.closest('.rail')); }, true);
function railRows() { return [].filter.call(document.querySelectorAll('.rail .rall, .rail .rco>.ri[data-a="goCo"], .rail .ri.k'), function (x) { return x.offsetParent !== null; }); }
function railCur(rows) { return rows.filter(function (r) { return r.classList.contains('ri') && r.classList.contains('k') && r.classList.contains('cur'); })[0] || rows.filter(function (r) { return r.classList.contains('on'); })[0] || rows[0]; }
function railGo(r) {
  if (!r) return;
  var id = r.getAttribute('data-id') || '';
  if (r.classList.contains('k')) ACT.goCase(r);
  else if (r.getAttribute('data-a') === 'goMini') { if (!ui.miniView) ACT.goMini(r); }
  else if ((ui.co || '') !== id || ui.only) ACT.goCo(r);   // 지금 업체를 또 누르는 것(접기)과 다르게, 방향키는 고르기만
  var n = railCur(railRows()); if (n) { n.focus({ preventScroll: true }); if (n.scrollIntoView) n.scrollIntoView({ block: 'nearest' }); }
}
document.addEventListener('keydown', function (e) {
  if (!/^Arrow(Up|Down|Left|Right)$/.test(e.key) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing) return;
  var a = document.activeElement;
  if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
  if (!railKeys && !(a && a.closest && a.closest('.rail'))) return;
  if (ui.modal || ui.menu || rdg) return;
  var rows = railRows(); if (!rows.length) return;
  var cur = railCur(rows), i = rows.indexOf(cur), k = e.key;
  e.preventDefault();
  if (k === 'ArrowDown') return railGo(rows[Math.min(rows.length - 1, i + 1)]);
  if (k === 'ArrowUp') return railGo(rows[Math.max(0, i - 1)]);
  var isCo = cur.getAttribute('data-a') === 'goCo' && !cur.classList.contains('rall'), id = cur.getAttribute('data-id');
  var c = !isCo && IX.cs[id], nx = rows[i + 1];
  if (k === 'ArrowRight') {
    if (isCo) {
      ui.railOpen = ui.railOpen || {};
      if (!ui.railOpen[id]) { ui.railOpen[id] = 1; saveUi(); render(); var n = railCur(railRows()); if (n) n.focus({ preventScroll: true }); return; }
      if (nx && nx.classList.contains('k')) return railGo(nx);
    } else if (c && !isLot(c) && nx && nx.classList.contains('k2')) return railGo(nx);
    return;
  }
  /* ArrowLeft */
  if (c) { var p = parentOf(c); if (p) return railGo(document.querySelector('.rail .ri.k[data-id="' + p.id + '"]')); return railGo(document.querySelector('.rail .rco>.ri[data-a="goCo"][data-id="' + c.companyId + '"]')); }
  if (isCo && ui.railOpen && ui.railOpen[id]) { delete ui.railOpen[id]; saveUi(); render(); var m = railCur(railRows()); if (m) m.focus({ preventScroll: true }); }
});
/* 빌드 70 (사용자: "방향키로 목록 왔다 갔다 하다가 Delete로 지워지게. 업체든 PO든 항차든"): 목록에서 지금 고른 줄을 지움.
 * 방향키와 같은 조건(목록을 누른 뒤이거나 목록에 초점, 글 쓰는 중 · 창 · 메뉴 · 끌기 중이 아님). "전체"는 못 지움. 키를 누르고 있어도 한 번만.
 * 지운 것은 "삭제한 것"에 7일 보관 + Ctrl+Z. 지운 뒤에는 그 자리의 다음 줄(없으면 윗줄)로 */
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Delete' || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing) return;
  var a = document.activeElement;
  if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
  if (!railKeys && !(a && a.closest && a.closest('.rail'))) return;
  if (ui.modal || ui.menu || ui.pop || ui.linkFrom || rdg || ui.railEdit) return;
  var rows = railRows(), cur = rows.length ? railCur(rows) : null; if (!cur || cur.classList.contains('rall')) return;
  e.preventDefault(); if (e.repeat) return;
  var id = cur.getAttribute('data-id'), isCo = cur.getAttribute('data-a') === 'goCo', i = rows.indexOf(cur);
  var co = isCo && IX.company[id], c = !isCo && IX.cs[id]; if (!co && !c) return;
  var back = c && (parentOf(c) ? parentOf(c).id : ''), coId = c ? c.companyId : '';
  change(function () { if (co) blkDelCo(co); else blkDelCase(c); }, '지웠어: ' + (co || c).name + ' (Ctrl+Z로 되돌리기)');
  var rs = railRows(), nx = rs[Math.min(i, rs.length - 1)];
  /* PO · 항차를 지웠으면 같은 업체 안에서만 다음 줄로. 그 업체에 남은 줄이 없으면 윗줄(PO → 업체) */
  if (c) { var same = function (r) { var y = r && r.classList.contains('k') && IX.cs[r.getAttribute('data-id')]; return y && y.companyId === coId; };
    if (!same(nx)) nx = same(rs[i - 1]) ? rs[i - 1] : (back && document.querySelector('.rail .ri.k[data-id="' + back + '"]')) || document.querySelector('.rail .rco>.ri[data-a="goCo"][data-id="' + coId + '"]') || nx; }
  railKeys = true; railGo(nx);
});
/* 빌드 73 (사용자: "방향키로 목록 오가다가, 또는 내용 편집할 때 F2 누르면 엑셀처럼 편집 커서"):
 * 목록 = 방향키 · Delete와 같은 조건에서 지금 고른 업체 · PO · 항차 이름을 고치기 시작(커서는 글 끝).
 * 판 = 마우스를 올려 둔 줄이면 그 줄 글, PO 카드 위면 그 PO 이름, 아니면 지금 고른 PO 이름. 글 쓰는 중 · 창 · 메뉴 · 끌기 중이면 안 함 */
var f2Hover = null;
document.addEventListener('mouseover', function (e) { f2Hover = e.target; }, true);
function f2CaretEnd(sel) { var el = document.querySelector(sel); if (el) { el.focus(); try { var n = el.value.length; el.setSelectionRange(n, n); } catch (x) {} } }
document.addEventListener('keydown', function (e) {
  if (e.key !== 'F2' || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing) return;
  var a = document.activeElement;
  if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
  if (ui.modal || ui.menu || rdg || ui.railEdit || ui.editItem || ui.editCase) return;
  e.preventDefault(); if (e.repeat) return;
  if (railKeys || (a && a.closest && a.closest('.rail'))) {
    var rows = railRows(), cur = rows.length ? railCur(rows) : null;
    if (cur && railEditStart(cur)) f2CaretEnd('.rin');
    return;
  }
  var h = f2Hover && f2Hover.closest ? f2Hover : null;
  var ln = h && h.closest('.bd .ln[data-id]'), it = ln && IX.item[ln.getAttribute('data-id')];
  if (it && !it.del) { closeFloat(); ui.editCase = ''; ui.editItem = it.id; ui.focus = 'tedit'; ui.focusEnd = 1; render(); return; }
  var cr = h && (h.closest('.bd .crow[data-id]') || h.closest('.bd .mcard[data-id]')), c = (cr && IX.cs[cr.getAttribute('data-id')]) || IX.cs[ui.sel];
  if (c && !c.del) { closeFloat(); ui.editItem = ''; ui.editCase = c.id; ui.focus = 'cedit'; selectCase(c.id); f2CaretEnd('[data-fk="cedit"]'); }
});
ACT.railFold = function (el, e) {
  if (e) e.stopPropagation();
  var id = el.getAttribute('data-id'); ui.railOpen = ui.railOpen || {};
  if (ui.railOpen[id]) delete ui.railOpen[id]; else ui.railOpen[id] = 1;
  saveUi(); render();
};
/* 건 하나(와 그 아래 항차 · 항차) = 흰 카드 하나 */
function cardsHtml(arr, full) {
  var ids = {}, h = '', open = false; arr.forEach(function (c) { ids[c.id] = 1; });
  if (SJ) {   // 신규 수주: 카드마다 글 지문(data-hh) = 바뀐 카드만 다시 그림(render 쪽 patchKeep, 12/17 버벅임)
    var G = [];
    arr.forEach(function (c) { var p = parentOf(c); if (!(p && ids[p.id] && G.length)) G.push({ pre: isPre(c), h: '' }); G[G.length - 1].h += crowHtml(c, full); });
    return G.map(function (g) { var inner = g.h; return '<div class="cgrp' + (g.pre ? ' pre' : '') + '" data-hh="' + strHash(inner) + '">' + inner + '</div>'; }).join('');
  }
  arr.forEach(function (c) {
    var p = parentOf(c);
    if (!(p && ids[p.id] && open)) { h += (open ? '</div>' : '') + '<div class="cgrp' + (isPre(c) ? ' pre' : '') + '">'; open = true; }
    h += crowHtml(c, full);
  });
  return h + (open ? '</div>' : '');
}
function boardHtml() {
  BAND_I = 0;
  var cos = companies(); if (ui.co && !IX.company[ui.co]) ui.co = ''; if (ui.only && !(IX.cs[ui.only] && IX.cs[ui.only].companyId === ui.co)) ui.only = '';
  if (!cos.length) ui.miniView = 0;
  if (ui.tplView) return SJ && ui.tplView === 2 ? dutyBoardHtml(cos) : SJ && ui.tplView === 3 ? specBoardHtml(cos) : SJ && ui.tplView === 4 ? pjtBoardHtml(cos) : SJ && ui.tplView === 5 ? chlogBoardHtml(cos) : SJ && ui.tplView === 6 ? wkBoardHtml(cos) : SJ && ui.tplView === 7 ? memoBoardHtml(cos) : tplBoardHtml(cos);   // 2 = 업무 분장 (56-duty.js)   // 위쪽 탭 "모듈 틀" (54-modtpl.js)
  var full = !!ui.co, list = full ? [IX.company[ui.co]] : ui.miniView ? [] : cos, body = '', head, AP = SJ && cos.length && apOn();   // 신규 수주: 판 = 관리표 메인(52-sjap.js)
  (AP ? [] : list).forEach(function (co) {
    var cs = casesOf(co.id, false), coOpen = full || !(ui.coFold && ui.coFold[co.id]);
    body += '<section class="cog" data-co="' + co.id + '">';
    if (!full) {
      var tot = coOpen ? null : sumOf(cs);
      body += '<div class="cohr' + (coOpen ? '' : ' cofold') + '" data-id="' + co.id + '">' + pmBtn(coOpen, 'coFold', co.id, '업체') +
        '<button type="button" class="coname" data-a="goCo" data-id="' + co.id + '" title="' + esc(co.name) + ' 안으로 들어가기"><strong>' + esc(co.name) + '</strong>' + urgDot(urgOfCo(co), 'cod', 'co', co.id) + ICO_GO + '</button>' +
        coToolsHtml(co) + (TOUCH ? '' : '<button type="button" class="xdel" data-a="coDelQuick" data-id="' + co.id + '" title="삭제하기 (Ctrl+Z로 되돌리기 · 삭제한 것에 7일 보관)" aria-label="' + esc(co.name) + ' 삭제하기">' + ICO.x + '</button>') +
        (tot ? '<span class="foldtag">접힘</span>' + sumText(tot) : '') + '</div>';
      if (ui.pop && ui.pop.type === 'coMemo' && ui.pop.id === co.id)   // 업체 메모: 떠 있는 상자 대신 업체 이름 줄 바로 아래 그 자리
        body += '<div class="comemoin"><span class="mwrap"><textarea class="bmemo autoh" rows="2" data-fk="coMemoTx" data-i="coMemoIn" data-id="' + co.id + '" placeholder="업체 메모 (치는 순간 저장, Ctrl+Enter · Esc 닫기)" aria-label="업체 메모">' + esc(co.memo || '') + '</textarea>' + '<button type="button" class="mx" data-a="coMemoClr" data-id="' + co.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button>' + '</span></div>';
    }
    if (SJ && coOpen) body += sjCoBgHtml(co);   // 업체 배경: 무엇을 고르든 그 업체 맨 위에 같은 모양(44-sjboard.js)
    if (coOpen) {
      if (full && ui.only) cs = cs.filter(function (c) { for (var x = c; x; x = parentOf(x)) if (x.id === ui.only) return true; return false; });
      var shown = cs.filter(function (c) { var p = parentOf(c); return !(p && !p.closed === !c.closed && p.companyId === co.id && isFolded(p) && ui.sel !== c.id); });
      var MI = full && ui.only ? [] : minisOf(co.id);   // 간단히 보기 PO(와 그 항차)는 큰 카드에서 빼고 아래 작은 카드로 (46-mini.js). 왼쪽 목록에서 그 PO를 누르면 자세히
      if (MI.length) shown = shown.filter(function (c) { return !inMini(c); });
      if (SJ) shown = shown.filter(pjShow);   // 신규 수주: 상황 합계 · 찾기로 거르기
      body += cs.length ? cardsHtml(shown, full) : '<div class="cgrp none"><button type="button" class="addcase" data-a="newCaseOpen" data-co="' + co.id + '">' + ICO.plus + 'PO 추가</button></div>';
      if (MI.length && full) body += miniGridHtml(MI, co.id, '간단히 보기');
      else if (MI.length && !shown.length) body += '<div class="cgrp none mnote"><button type="button" class="addcase" data-a="goMini">PO ' + MI.length + '개가 모두 간단히 보기에 있어</button></div>';
      if (full && !ui.only) {
        var closed = casesOf(co.id, true);
        if (closed.length) body += '<button type="button" class="closedb" data-a="toggleClosed" aria-expanded="' + !!ui.showClosed + '">끝난 PO ' + closed.length + '</button>' + (ui.showClosed ? cardsHtml(closed, full) : '');
      }
    }
    body += '</section>';
  });
  if (!AP && cos.length && !full) { var ML = miniAll(); if (ui.miniView) body = miniGridHtml(ML, '', ''); else if (ML.length) body += miniGridHtml(ML, '', '간단히 보기'); }
  if (full) {
    var co = IX.company[ui.co], ONLY = ui.only && IX.cs[ui.only];
    head = '<div class="bhead"><div class="bcrumb"><button type="button" class="lnk" data-a="goCo" data-id="">전체</button><span aria-hidden="true">›</span>' + (ONLY ? '<button type="button" class="lnk" data-a="goCo" data-id="' + co.id + '">' + esc(co.name) + '</button><span aria-hidden="true">›</span><span>' + esc(ONLY.name) + '</span>' : '<span>' + esc(co.name) + '</span>') + '</div>' +
      (ONLY && !SJ ? '<div class="btitle"><h2 class="big"><input class="bin bttl" data-c="nameSet" data-k="case" data-id="' + ONLY.id + '" value="' + esc(ONLY.name) + '" aria-label="PO 이름"></h2></div></div>' :
      '<div class="btop"><div class="bname"><div class="btitle"><h2 class="big"><input class="bin bttl" data-c="nameSet" data-k="co" data-id="' + co.id + '" value="' + esc(co.name) + '" aria-label="업체 이름"></h2>' + urgDot(urgOfCo(co), 'cod', 'co', co.id) + coAddBtn(co) + '</div>' +
      '<div class="bsub"><input class="bin bfull" data-c="coFieldSet" data-f="full" data-id="' + co.id + '" value="' + esc(co.full || '') + '" placeholder="정식 이름" aria-label="정식 이름" size="' + Math.max(6, (co.full || '').length + 2) + '"><span class="bdot" aria-hidden="true">·</span>' +
      '<input class="bin bcon" data-c="coFieldSet" data-f="contact" data-id="' + co.id + '" value="' + esc((co.contact || '').split('\n').filter(Boolean).join('  ·  ')) + '" placeholder="담당자" aria-label="담당자"></div></div>' +
      '<span class="mwrap"><textarea class="bmemo autoh" rows="1" data-i="coMemoIn" data-id="' + co.id + '" placeholder="업체 메모" aria-label="업체 메모">' + esc(co.memo || '') + '</textarea>' + '<button type="button" class="mx" data-a="coMemoClr" data-id="' + co.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button>' + '</span></div></div>');
  } else head = '<div class="bhead"><div class="btitle"><h2 class="big">' + (ui.miniView ? '간단히 보기' : '전체') + '</h2></div></div>';
  if (!SJ && cos.length) head = head.slice(0, -6) + tplTabsHtml() + '</div>';   // 원래 앱: 판 | 모듈 틀 탭 (수주 앱과 같은 자리)   // 신규 수주: 판 위 오른쪽 보기 단추 (.bhead 안 맨 끝)
  if (!cos.length) body = '<div class="empty0"><strong>아직 업체와 PO가 없어.</strong><span class="mut">PO 추가로 업체와 첫 PO를 만들거나, 받아 둔 파일이 있으면 가져와.</span><div class="row"><button class="btn pri" data-a="caseNew">' + ICO.plus + 'PO 추가</button><button class="btn" data-a="import">파일에서 가져오기</button></div></div>';
  var colh = ui.miniView ? '' : cos.length && SJ ? sjColh() : cos.length ? '<div class="colh" aria-hidden="true"><div></div><div class="colg"><span class="c-in">' + ICO_L + '내부 회신 대기</span><span class="c-me">내 차례</span><span class="c-cu">고객 회신 대기' + ICO_R + '</span></div></div>' : '';
  if (AP) { if (ui.miniView) body = miniGridHtml(miniAll(), '', ''); else { body = apBodyHtml(list, full); colh = apHeadHtml(); } }   // 관리표: 업체 띠 > P\u004f 한 줄(펼치면 아래에 원래 판)
  var LF = ui.linkFrom && IX.item[ui.linkFrom];
  var banner = LF ? '<div class="linkbar"><span class="cdot on"></span><span class="tx"><b>' + esc(itemText(LF)) + '</b> ' + (SJ ? '→ 이을 줄을 눌러 (이미 이어진 줄을 누르면 끊김 · Esc 취소)' : '다음으로 이어질 줄의 점을 눌러.') + '</span><button class="btn md pri" data-a="linkEnd">완료</button></div>' : '';
  if (SJ && cos.length) banner += pjTopHtml();   // 신규 수주: 칸 머리 위에 상황 합계 · 챙길 것 · 찾기 (51-sjproj.js)
  lastCols = 1;
  return '<main class="main board' + (SJ ? sjMainCls() : '') + (LF ? ' linking' : '') + (full ? ' inco' : '') + '">' + railHtml(cos) +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + (full ? '<div class="bstick">' + head + banner + colh + '</div>' : head + banner + colh) + body +   // 업체 안: 경로 · 이름 · 메모 · 칸 머리를 한 덩어리로 위에 고정
    pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section>' +
    '<datalist id="sjModels">' + knownModels().map(function (m) { return '<option value="' + esc(m) + '">'; }).join('') + '</datalist></main>';
}
var ICO_GO = '<svg class="cgo" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
/* 업체 안으로 들어가기 / 전체로 나오기. 브라우저 · 폰의 뒤로 가기로도 나옴 (주소는 안 바꿈) */
ACT.goCo = function (el, e) {
  if (e) e.stopPropagation();
  if (e && e.detail > 1 && el.closest('.rail')) return;   // 두 번 누르기 = 이름 바꾸기, 열고 닫기는 한 번만
  var id = el.getAttribute('data-id') || ''; if (id && !IX.company[id]) id = '';
  if ((ui.co || '') === id && !ui.miniView) {
    if (id && ui.only) { ui.only = ''; ui.sel = ''; ui.railOpen = ui.railOpen || {}; ui.railOpen[id] = 1; saveUi(); render(); }
    else if (id) ACT.railFold(el);
    return;
  }
  if (id) { ui.railOpen = ui.railOpen || {}; ui.railOpen[id] = 1; saveUi(); }
  closeFloat(); ui.miniView = 0; ui.miniPick = 0; ui.co = id; ui.only = ''; ui.sel = ''; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = '';
  try { if (id) history.pushState({ hcCo: id }, ''); else history.replaceState({ hcCo: '' }, ''); } catch (x) {}
  render();
  var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
window.addEventListener('popstate', function (e) {
  if (!mode) return;
  var id = (e.state && e.state.hcCo) || ''; ui.co = IX.company[id] ? id : ''; ui.miniView = !ui.co && e.state && e.state.hcMini ? 1 : 0; ui.only = (e.state && e.state.hcOnly && IX.cs[e.state.hcOnly]) ? e.state.hcOnly : '';
  closeFloat(); ui.sel = ''; ui.add = null; if (typing()) pendingRender = true; else render();
});
ACT.toggleClosed = function () { ui.showClosed = !ui.showClosed; render(); };
ACT.caseReopen = function (el, e) { if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')]; if (c) change(function () { c.closed = false; touch('cases', c); }, '다시 열었어: ' + c.name); };

/* 왼쪽 목록도 끌어서 순서 바꾸기: 업체 폴더끼리, 같은 업체 안 건끼리 */
var rdg = null, railJustDragged = 0;
document.addEventListener('mousedown', function (e) {
  if (e.button !== 0 || TOUCH || !e.target.closest) return;
  var b = e.target.closest('.rail .rco, .rail .ri.k'); if (!b || e.target.closest('.rtw,.rin,[data-a="urgCycle"]')) return;
  var co = b.classList.contains('rco'), id = co ? b.querySelector('[data-a="goCo"]').getAttribute('data-id') : b.getAttribute('data-id');
  rdg = { el: b, co: co, id: id, x: e.clientX, y: e.clientY, on: false };
});
/* 빌드 70 (사용자: "PO · 항차는 딱 그 업체 안에서만 움직이게, 블록이 그 밖으로는 못 나가게"): 놓을 수 있는 자리 = 같은 업체 안의 같은 층.
 * PO는 자기 업체 안에서 순서만, 항차(1차 · 2차)는 같은 업체의 다른 PO 밑으로는 옮길 수 있음. 다른 업체 줄은 밀리지도, 파란 선이 뜨지도 않음 */
function railSibs() {
  if (rdg.co) return [].slice.call(document.querySelectorAll('.rail .rco'));
  var c = IX.cs[rdg.id]; if (!c) return [];
  var lot = isLot(c);
  var sec = rdg.el.closest('.rsecb');
  return [].filter.call(document.querySelectorAll('.rail .ri.k'), function (x) { var y = IX.cs[x.getAttribute('data-id')]; return y && isLot(y) === lot && !!y.closed === !!c.closed && y.companyId === c.companyId && x.closest('.rsecb') === sec; });
}
/* 끌어 놓은 자리가 같은 업체의 다른 PO 밑이면 그쪽으로 옮기고 그 자리 순서에 넣음. 같은 곳이면 순서만. 다른 업체로는 안 옮김 */
function railMove(dr, t, pos) {
  var tp = parentOf(t), dp = parentOf(dr);
  if (t.companyId !== dr.companyId) return;
  if (t.companyId === dr.companyId && (tp ? tp.id : '') === (dp ? dp.id : '')) return caseDrop({ id: t.id, pos: pos, dr: dr.id });
  change(function () {
    var co = t.companyId;
    if (isLot(dr) && tp) dr.parent = tp.id;
    [dr].concat(isLot(dr) ? [] : lotsOfOrder(dr)).forEach(function (x) { x.companyId = co; touch('cases', x); });
    var list = Object.keys(IX.cs).map(function (k) { return IX.cs[k]; }).filter(function (x) { return x.companyId === co && !!x.closed === !!t.closed && x.id !== dr.id && isLot(x) === isLot(dr) && (!tp || x.parent === tp.id); })
      .sort(function (a, b) { return (a.order || 0) - (b.order || 0) || (a.c || 0) - (b.c || 0); });
    var i = list.indexOf(t); list.splice(i < 0 ? list.length : pos === 'after' ? i + 1 : i, 0, dr);
    list.forEach(function (x, k) { if (x.order !== k + 1) { x.order = k + 1; touch('cases', x); } });
    if (ui.railOpen) ui.railOpen[co] = 1;
  }, '옮겼어');
}
document.addEventListener('mousemove', function (e) {
  if (!rdg) return;
  if (!(e.buttons & 1)) { rdgStop(); return; }
  var z = window.ZM || 1;
  if (!rdg.on) {
    if (Math.abs(e.clientY - rdg.y) + Math.abs(e.clientX - rdg.x) < 5) return;
    rdg.on = true; document.documentElement.classList.add('dragging');
    var blk = rdg.co ? rdg.el : (rdg.el.closest('.rk') || rdg.el); rdg.blk = blk;
    var r0 = blk.getBoundingClientRect(); rdg.r0 = r0; rdg.gy = rdg.y - r0.top; rdg.gx = rdg.x - r0.left;
    var g = dgEl('rghost', 'rghost', ''); g.appendChild(blk.cloneNode(true)); g.style.width = r0.width / z + 'px';
    var gk = function (x) { if (rdg.co) return ''; var y = IX.cs[x.getAttribute('data-id')]; return y ? (isLot(y) ? y.parent : y.companyId) : ''; };   // 같은 묶음(같은 업체 · 같은 PO)
    rdg.g = gk(rdg.el);
    rdg.sibs = railSibs().map(function (x) { var b = rdg.co ? x : (x.closest('.rk') || x), r = b.getBoundingClientRect(); return { el: x, blk: b, top: r.top, h: r.height, mid: r.top + r.height / 2, g: gk(x) }; });
    rdg.i0 = rdg.sibs.map(function (sb) { return sb.el; }).indexOf(rdg.el);
    var nx = rdg.co && rdg.el.nextElementSibling; rdg.extra = nx && nx.classList.contains('rkids') ? nx : null;   // 펼친 업체는 아래 건 목록까지 같이
    rdg.hh = r0.height + (rdg.extra ? rdg.extra.getBoundingClientRect().height : 0) + 2 * z;
    blk.classList.add('rdsrc'); if (rdg.extra) rdg.extra.classList.add('rdsrc');
  }
  e.preventDefault();
  var g2 = document.getElementById('rghost'); if (g2) { g2.style.left = (e.clientX - rdg.gx) / z + 'px'; g2.style.top = (e.clientY - rdg.gy) / z + 'px'; }
  var cy = e.clientY - rdg.gy + rdg.r0.height / 2, down = null, up = null;
  rdg.sibs.forEach(function (sb, k) {
    if (k === rdg.i0) return;
    var d = 0;
    if (k < rdg.i0 && cy < sb.mid) { d = rdg.hh; if (!down || sb.top < down.top) down = sb; }
    if (k > rdg.i0 && cy > sb.mid) { d = -rdg.hh; if (!up || sb.top > up.top) up = sb; }
    if (sb.g !== rdg.g) d = 0;   // 다른 업체 · 다른 PO 줄은 밀지 않고, 놓을 자리에 파란 선만
    var nx2 = rdg.co && sb.blk.nextElementSibling, els = [sb.blk].concat(nx2 && nx2.classList.contains('rkids') ? [nx2] : []);
    els.forEach(function (x) { x.style.transform = d ? 'translateY(' + d / z + 'px)' : ''; });
  });
  rdg.at = down ? { el: down.el, pos: 'before' } : up ? { el: up.el, pos: 'after' } : null;
  [].forEach.call(document.querySelectorAll('.rail .rdb,.rail .rda'), function (x) { x.classList.remove('rdb', 'rda'); });
  var tg = rdg.at && rdg.sibs.filter(function (sb) { return sb.el === rdg.at.el; })[0];
  if (tg && tg.g !== rdg.g) rdg.at.el.classList.add(rdg.at.pos === 'before' ? 'rdb' : 'rda');
});
function rdgStop() {
  [].forEach.call(document.querySelectorAll('.rail [style*="translateY"]'), function (x) { x.style.transform = ''; });
  [].forEach.call(document.querySelectorAll('.rail .rdsrc'), function (x) { x.classList.remove('rdsrc'); });
  [].forEach.call(document.querySelectorAll('.rail .rdb,.rail .rda'), function (x) { x.classList.remove('rdb', 'rda'); });
  var g = document.getElementById('rghost'); if (g) g.remove();
  document.documentElement.classList.remove('dragging'); rdg = null;
}
document.addEventListener('mouseup', function () {
  if (!rdg) return;
  var r = rdg; rdgStop(); if (!r.on) return;
  railJustDragged = Date.now();
  if (!r.at) return;
  var tid = r.co ? r.at.el.querySelector('[data-a="goCo"]').getAttribute('data-id') : r.at.el.getAttribute('data-id');
  if (r.co) {
    var list = companies().filter(function (x) { return x.id !== r.id; }), t = IX.company[tid], me = IX.company[r.id], i = list.indexOf(t); if (!me || i < 0) return;
    list.splice(r.at.pos === 'after' ? i + 1 : i, 0, me);
    change(function () { list.forEach(function (x, k) { if (x.order !== k + 1) { x.order = k + 1; touch('companies', x); } }); });
  } else { var D = IX.cs[r.id], TT = IX.cs[tid]; if (D && TT) railMove(D, TT, r.at.pos); }
});
document.addEventListener('click', function (e) { if (Date.now() - railJustDragged < 300 && e.target.closest && e.target.closest('.rail')) { e.preventDefault(); e.stopPropagation(); } }, true);

/* 왼쪽 목록 폭: 오른쪽 경계를 잡아 좌우로. 이 기기에 기억 */
function applyRailW() { var w = +lsGet('sj_railw', 0); if (w) document.documentElement.style.setProperty('--rail-w', w + 'px'); else document.documentElement.style.removeProperty('--rail-w'); }
applyRailW();
var rsz = null;
document.addEventListener('mousedown', function (e) { if (e.button !== 0 || !e.target.closest || !e.target.closest('.rsz')) return; e.preventDefault(); var r = document.querySelector('.rail').getBoundingClientRect(); rsz = { x: e.clientX, w: r.width / (window.ZM || 1) }; document.documentElement.classList.add('resizing'); });
document.addEventListener('mousemove', function (e) { if (!rsz) return; e.preventDefault(); var w = Math.round(Math.max(160, Math.min(480, rsz.w + (e.clientX - rsz.x) / (window.ZM || 1)))); rsz.cur = w; document.documentElement.style.setProperty('--rail-w', w + 'px'); });
document.addEventListener('mouseup', function () { if (!rsz) return; var moved = rsz.cur; if (moved) lsSet('sj_railw', rsz.cur); rsz = null; document.documentElement.classList.remove('resizing'); railJustDragged = Date.now(); if (!moved) railFitW(); });
/* 목록 오른쪽 경계를 누르면(끌지 않고) = 글이 안 겹치고 안 잘리는 가장 좁은 폭(엑셀 열 경계 두 번 누르기처럼, 12/19 밤 사용자 "딱 안 겹치는 최소 크기로").
 * 잴 때만 줄 안 칸을 안 줄이고 오른쪽 몰기(margin auto)를 풀어 글 본래 길이를 잼 → 가장 긴 줄 + 오른쪽 숫자 자리 */
function railFitW() {
  var rail = document.querySelector('.rail'); if (!rail) return;
  var Z = window.ZM || 1; rail.classList.add('rmeas');
  var R = rail.getBoundingClientRect(), need = 0;
  [].forEach.call(rail.querySelectorAll('.ri, .rsech, .rhd'), function (ri) {
    if (!ri.offsetWidth) return;
    var b = ri.getBoundingClientRect(), cs = getComputedStyle(ri), last = 0;
    [].forEach.call(ri.children, function (ch) { if (!ch.offsetWidth || getComputedStyle(ch).position === 'absolute') return; var r = ch.getBoundingClientRect(); last = Math.max(last, r.left + Math.max(r.width, ch.scrollWidth * Z)); });
    if (!last) return;
    need = Math.max(need, (last - R.left) + (parseFloat(cs.paddingRight) || 0) * Z + (R.right - b.right) + 6 * Z);
  });
  rail.classList.remove('rmeas');
  if (!need) return;
  var w = Math.round(Math.max(160, Math.min(480, need / Z)));
  lsSet('sj_railw', w); document.documentElement.style.setProperty('--rail-w', w + 'px');
}
document.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('.rsz')) railFitW(); });

/* ───────── 신규 수주 관리 (SJ = true 일 때만 쓰임. 묶음: node build.js --suju → ../suju/) ─────────
 * 사용자 12/16: "항차관리 룰은 최대한 살리되 신규 수주 일정을 관리할 것. 좌측 리스트 똑같이, 거의 비슷하게, 선으로 잇지 말고 표 형식으로"
 * 같은 것: 왼쪽 목록 · 업체 > 건 > 장비 묶음 · 줄(체크 · 그 자리 고치기 · 하위 항목 · 담당자 · 방식 · 급한 색 · ✕ · 끝) · 삭제한 것 · 저장
 * 다른 것: 판 오른쪽이 세 칸 + 화살표가 아니라 두 칸 = [지금 상황(문장)] [할 일(한 줄씩, 누구 차례인지는 줄 딱지)] */
/* 12/17 (사용자 엑셀 구조): 진행 단계 = 견적 / P\u004f / 출하 / 셋업 / 평가 / 양산 / 반품 · 보류. 옛 값은 고치지 않고 보일 때만 맞춤(문의 · 스펙 협의 → 견적, 수주 · 제작 → P\u004f, 납품 → 출하, 설치 → 셋업) */
var SJ_STAGES = [['quote', '견적'], ['won', 'P\u004f'], ['ship', '출하'], ['setup', '셋업'], ['eval', '평가'], ['run', '운영 중'], ['mass', '양산'], ['hold', '반품 · 보류']];
var SJ_STAGE_OLD = { ask: 'quote', spec: 'quote', make: 'won' };
function sjStageKey(v) { return SJ_STAGE_OLD[v] || v || ''; }
function sjStageName(v) { v = sjStageKey(v); for (var i = 0; i < SJ_STAGES.length; i++) if (SJ_STAGES[i][0] === v) return SJ_STAGES[i][1]; return ''; }
function sjColh() {   // 판 칸 머리: 배경 | (순서 기둥) | ← 내부 회신 대기 | 내 차례 | 고객 회신 대기 →  (44-sjboard.js 격자와 같은 열)
  return '<div class="colh sjch" aria-hidden="true"><span class="sjc-bg">배경<em>왜 이렇게 됐나 · 누가 뭐라 했나</em></span><span class="c-in">' + ICO_L + '내부 회신 대기</span><span class="c-me">내 차례</span><span class="c-cu">고객 회신 대기' + ICO_R + '</span></div>';
}
/* 건 정보: 단계 · 대수 · 납기 (+ 장비 줄이 없으면 모델). 선적 칸(PO 번호 · 조건 · 도착지 · 해운 · 항공 · 코드 · 출하 · 운송)은 없음 */
function sjOrderInfoHtml(c, kids) {
  var qt = kids.length ? orderQtyText(c) : '', qb = qtyBare(c.qty);
  var qty = kids.length ? fc('qty', '총 Qty.', '<span class="ifs" title="장비 줄 Qty. 합계">' + (qt ? esc(qt) : DASH) + '</span>', false, 'ro') : fnum(c, 'qty', 'Qty.', '', qb);
  var h = '<div class="ifo og sjo"><div class="m1">' + fseg(c, 'stage', '단계', SJ_STAGES) + qty + fdate(c, 'date', '납기', true) + '</div>';
  if (!kids.length) h += '<div class="isolo">' + ftext(c, 'model', '모델', 'md') + '</div>';
  return h + '</div>';
}
function sjLotInfoHtml(c, nm, tools, closedTools) {
  return '<div class="ifo lg lname sjlot"><div class="lno">' + nm + '</div>' + ftext(c, 'model', '모델', 'md', lotVal(c, 'model')) + fnum(c, 'qty', 'Qty.', '', qtyBare(c.qty)) + fdate(c, 'date', '납기', true) +
    '<span class="ltools">' + tools + '</span>' + (closedTools ? '<div class="lclosed">' + closedTools + '</div>' : '') + '</div>';
}
/* 줄 우클릭 메뉴 (수주 앱). 가로 단추 줄: 종류 · 결과 · 누구 차례. 머리줄(이슈)은 급한 정도 · 날짜 · 끝 · 삭제 */
function sjSeg(label, act, id, opts, cur, dis) {
  return '<div class="psub"><span class="psl">' + label + '</span><span class="pseg">' + opts.map(function (o) {
    var off = dis && dis[o[0]];
    return '<button type="button" data-a="' + act + '" data-id="' + id + '" data-v="' + o[0] + '"' + (cur === o[0] ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + (off ? ' disabled title="' + off + '"' : '') + '>' + o[1] + '</button>';
  }).join('') + '</span></div>';
}
function sjItemPop(it) {
  var r = sjRole(it), id = it.id, P = ui.pop;
  var h = '<div class="pop ipop sjpop" data-ay="' + (P.ay != null ? P.ay : -1) + '" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px"><div class="ph tx" style="max-width:300px">' + esc(itemText(it)) + '</div>' + urgRowHtml('item', id, urgOwn(it));
  var del = '<button class="pdel" data-a="' + (r === 'head' ? 'sjIssueDel' : 'itDelete') + '" data-id="' + id + '">' + '삭제하기 <span class="mut">(Ctrl+Z로 되돌리기)</span></button></div>';   // 사용자 12/18: 대상 이름 없이 그냥 "삭제하기"
  /* 연결하기 · 끊기 = 모든 줄 종류 같은 메뉴(사용자 12/17). 폰은 길게 누르면 이 메뉴 */
  var lk = '<button data-a="linkStart" data-id="' + id + '">연결하기 (이을 줄을 눌러)</button>' + (predIds(it).some(function (x) { return IX.item[x] && !IX.item[x].del; }) ? '<button data-a="unlink" data-id="' + id + '">들어오는 연결 끊기</button>' : '') +
    ((IX.kids[id] || []).length ? '<button data-a="unlinkAll" data-id="' + id + '">나가는 연결 모두 끊기</button>' : '');
  del = lk + tplSaveBtn(it) + del;
  if (r === 'head') return h + sjRowBtns('sjRowAdd', id) + '<button data-a="sjDateOpen" data-id="' + id + '">날짜 고치기</button>' +
    sjSeg('종류', 'sjKind', id, [['ev', '일어난 일'], ['', '할 일'], ['if', '만약']], 'ev', { 'if': '이슈 머리줄은 만약이 될 수 없어' }) +
    '<button data-a="itEnd" data-id="' + id + '">끝 (이슈 통째로 끝난 것으로)</button>' + del;
  var k = sjK(it), kc = r === 'if' ? 'if' : k === 'ev' ? 'ev' : '', dis = {};
  h += sjRowBtns('sjRowAdd', id) + nowMenuHtml(it);   // 지금 할 일로 지정 · 자동으로. 위 · 아래에 행 추가: 모든 줄 종류 맨 위(사용자 12/17 "엑셀처럼")
  if (P.ap && k !== 'ev') h += apPopHtml(it); else if (k !== 'ev') h += lnDateMenuBtn(it);   // 관리표 줄은 시점(apPopHtml)에 날짜가 있음   // 관리표 줄: 누구 차례 · 부서 · 시점 · 출처
  if (kc !== 'if' && !sjIfTarget(it)) dis['if'] = '바로 위에 붙일 할 일이 없어';
  h += sjSeg('종류', 'sjKind', id, [['ev', '일어난 일'], ['', '할 일'], ['if', '만약']], kc, dis);
  if (k !== 'ev') {
    var rc = sjDone(it) ? 'done' : it.fail ? 'fail' : '', ck = colKey(it);
    h += sjSeg('결과', 'sjRes', id, [['', '아직'], ['done', '됨'], ['fail', '안 됨']], rc) +
      sjSeg('다음 칸 잇기', 'sjNext', id, [['in', '← 내부'], ['me', '내 차례'], ['cu', '고객 →']], '');   // 사용자 12/17: 칸 순서대로, 누르면 이 줄을 옮기지 않고 그 칸에 화살표로 이은 다음 줄 + 입력칸(원래 앱 itWait · itToMe 규칙, 앞 줄 체크 안 함)
  } else h += '<button data-a="sjDateOpen" data-id="' + id + '">날짜 고치기</button>';
  if (k !== 'ev') h += (r !== 'sub' ? planbBtn(it) : '') + '<button data-a="addSub" data-id="' + id + '">하위 항목 추가</button>';
  if (r === 'seq' && k !== 'ev' && sjParOk(it)) h += '<button data-a="sjPar" data-id="' + id + '" aria-pressed="' + !!it.par + '">' + (it.par ? '✓ ' : '') + '윗줄과 동시에</button>';
  return h + '<button data-a="itEnd" data-id="' + id + '">끝 (끝난 것으로 치우기)</button>' + del;
}
/* 만약으로 바꿀 때 붙을 줄: 순서 줄 · 이슈 없는 줄은 바로 위 할 일, 하위 줄은 지금 윗줄 */
function sjIfTarget(it) {
  var r = sjRole(it), p = parentOf2(it);
  if (r === 'if') return p;
  if (r === 'sub') { var pr = p && sjRole(p); return pr === 'seq' || pr === 'if' || pr === 'loose' ? p : null; }
  var sib = r === 'seq' || r === 'mid' ? sjKids(p) : r === 'loose' ? sjLoose(it.caseId) : [], i = sib.indexOf(it), q = null;
  for (var j = i - 1; j >= 0; j--) { if (sjK(sib[j]) !== 'ev') { q = sib[j]; break; } if (r !== 'loose') break; }
  return q;
}
/* 동시에: 바로 위가 같은 이슈의 할 일일 때만 */
function sjParOk(it) { var p = parentOf2(it), sib = p ? sjKids(p) : [], i = sib.indexOf(it); return i > 0 && sjK(sib[i - 1]) !== 'ev'; }
ACT.sjRes = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!it) { render(); return; }
  change(function () {
    if (v === 'done') { if (!sjDone(it)) setSide(it, 'done', '끝'); delete it.fail; delete it.failAt; }
    else {
      if (sjDone(it)) setSide(it, it.prev === 'wait' ? 'wait' : 'me', '다시 열음');
      if (v === 'fail') { it.fail = 1; it.failAt = now(); } else { delete it.fail; delete it.failAt; }
    }
    touch('items', it);
  }, v === 'done' ? '됨: ' + it.text : v === 'fail' ? '안 됨: ' + it.text : '아직: ' + it.text);
};
ACT.sjPar = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var it = IX.item[el.getAttribute('data-id')]; if (!it || !sjParOk(it)) { render(); return; }
  change(function () { if (it.par) delete it.par; else it.par = 1; touch('items', it); }, it.par ? '따로 한 층으로' : '윗줄과 동시에');
};
/* 종류 바꾸기 (명세 5-2): 자료는 kind만 바뀌는 게 기본. 만약 ↔ 할 일은 붙는 자리(윗줄)도 바뀜 */
function sjInsertAfter(it, newParentId, after) {
  var p = newParentId ? IX.item[newParentId] : null, sib = (p ? sjKids(p) : sjTops(it.caseId)).filter(function (x) { return x.id !== it.id; }), i = after ? sib.indexOf(after) : -1, tk0 = tkOf(it);
  it.parent = newParentId || '';
  if (!p) tkSet(it, after ? tkOf(after) : tk0);   // 맨 윗줄로 올라오면 있던 Task 칸 그대로
  sib.splice(i < 0 ? sib.length : i + 1, 0, it); sjRenum(sib);
}
function sjSetKind(it, v) {
  var r = sjRole(it), p = parentOf2(it);
  if (v === 'if') {
    var t = sjIfTarget(it); if (!t) return false;
    if (r !== 'if') { delete it.par; it.parent = t.id; sjAppendO(it, sjKids(t).concat([it])); }
    it.kind = 'if';
  } else if (r === 'if') {   // 만약 → 할 일 · 일어난 일: 윗줄 바로 다음 순서로 (윗줄이 순서 줄이면 다음 층, 이슈 없는 줄이면 그 아래 줄)
    var pr = p && sjRole(p);
    if (pr === 'seq') sjInsertAfter(it, p.parent, p);
    else if (pr === 'loose') sjInsertAfter(it, '', p);
    it.kind = v === 'ev' ? 'ev' : '';
    if (it.kind === 'ev' && !it.at) it.at = ymd(it.c || now());
  } else if (v === 'ev' && r === 'sub') {   // 하위 줄 → 새 이슈 (따로 섬)
    sjInsertAfter(it, '', null); it.kind = 'ev'; delete it.par; if (!it.at) it.at = ymd(it.c || now());
  } else {
    it.kind = v === 'ev' ? 'ev' : '';
    if (it.kind === 'ev') { delete it.par; if (!it.at) it.at = ymd(it.c || now()); }
  }
  if (!it.kind) delete it.kind;
  touch('items', it); return true;
}
ACT.sjKind = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!it) { render(); return; }
  var cur = sjRole(it) === 'if' ? 'if' : sjK(it); if (cur === v || (v === 'if' && !sjIfTarget(it))) { render(); return; }
  change(function () { sjSetKind(it, v); }, '종류: ' + (v === 'ev' ? '일어난 일' : v === 'if' ? '만약' : '할 일'));
};
/* 누구 차례 */
var SJ_SIDE = { me: '내 차례', 'in': '내부', cu: '고객' };
function sjSideChip(it) {
  var k = colKey(it), done = showSide(it) === 'done';
  return '<button type="button" class="sjw w-' + k + (done ? ' dn' : '') + '" data-a="sideCycle" data-id="' + it.id + '" title="' + (k === 'me' ? '내가 할 일' : k === 'in' ? '회사 안쪽 답을 기다리는 일' : '고객 · 법인 답을 기다리는 일') + ' · 누르면 다음 칸 잇기">' + SJ_SIDE[k] + '</button>';
}
function sjSetCol(it, n) {
  if (it.side === 'done') { it.prev = n === 'me' ? 'me' : 'wait'; if (n !== 'me') it.who = n; }
  else { it.side = n === 'me' ? 'me' : 'wait'; if (n !== 'me') it.who = n; it.m = now(); }
  touch('items', it);
}
ACT.sideCycle = function (el, e) {   // 사용자 12/17 "누르면 바뀌게 하지 말고 펼쳐 놓고 고르게": 딱지를 누르면 줄 메뉴(다음 칸 잇기 단추 줄)
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  if (SJ) { var lr = el.getBoundingClientRect(); ui.pop = { type: 'item', id: it.id, x: Math.max(8, Math.min(lr.left, window.innerWidth - 280)), y: Math.max(8, lr.bottom + 4), ay: lr.top, ap: el.closest('.apl') ? 1 : 0 }; render(); return; }
  var k = colKey(it), n = k === 'me' ? 'in' : k === 'in' ? 'cu' : 'me';
  change(function () { sjSetCol(it, n); }, '누구 차례: ' + SJ_SIDE[n]);
};
/* 다음 칸 잇기: 이 줄 바로 다음 층에 고른 칸의 빈 줄(ref = 이 줄 → 화살표) + 바로 쓰기. 비운 채 나가면 사라짐(원래 앱과 같음) */
ACT.sjNext = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')], col = el.getAttribute('data-v'), nw; ui.pop = null; if (!it) { render(); return; }
  change(function () { nw = sjNew(it.caseId, col, '', { noParse: true }); nw.ref = it.id; sjInsertAfter(nw, it.parent || '', it); touch('items', nw); ui.editItem = nw.id; ui.focus = 'tedit'; });
};
ACT.sideSet = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], n = el.getAttribute('data-v'); ui.pop = null;
  if (!it || colKey(it) === n) { render(); return; }
  change(function () { sjSetCol(it, n); }, '누구 차례: ' + SJ_SIDE[n]);
};

/* ───── 배경 줄 (PO · 항차 · 이슈 세 곳 같은 규칙. 예전 '지금 상황'과 같은 동작) ─────
 * 맨 아래 입력줄에서 Enter = 저장하고 그 입력줄에 그대로(연달아 쓰기). 있는 줄에서 Enter = 저장하고 바로 밑 줄이 골라짐(엑셀 칸).
 * 새 빈 칸에서 쓰고 Enter = 저장. 빈 채 Enter · 밖 누르기 = 그 빈 칸만 사라짐. Shift+Enter · Alt+Enter = 칸 안 줄바꿈.
 * data-id = 배경 주인(PO · 항차 id 또는 이슈 머리줄 id) */
ENT.sjsEnter = function (el) {
  var o = sjOwner(el.getAttribute('data-id')); if (!o) return;
  var i = el.getAttribute('data-i'), v = leadDate(sjOut(el.value), true), L = sjBg(o), nf = window.__noFocus || el.hasAttribute('data-one');   // 한 줄 칸(목표) = 다음 줄로 안 감   // 맨 앞 날짜는 연도까지(경과 = 지난 날, 12/18)
  if (i === 'n') {
    var mid = el.classList.contains('sjnew'), at = Math.min(+el.getAttribute('data-at') || 0, L.length);
    if (!v) { if (mid) { ui.sjNew = null; ui.focus = ''; render(); } return; }   // 빈 칸 Enter: 끼운 칸은 사라짐, 맨 아래 입력줄은 그대로
    el.value = '';
    if (mid) { ui.sjNew = null; if (!nf) sjAfterEnter('s', o.id, at + 1, L.length + 1); }
    else ui.focus = nf ? '' : 'sjs-' + o.id + '-n';
    var lv = +el.getAttribute('data-lv') || 0;
    v = apStamp(o, v, lv);   // 관리표(12/17 사용자 "중요한 곳에 항상 날짜"): P\u004f · 항차 경과 새 줄 맨 앞에 오늘 날짜
    change(function () { var r = { t: v }; if (lv > 0) r.lv = Math.min(3, lv); L.splice(at, 0, r); sjBgSave(o, L); });
    return;
  }
  i = +i;
  if (!nf) sjAfterEnter('s', o.id, v ? i + 1 : i, v ? L.length : L.length - 1);
  var sel = '[data-fk="sjs-' + o.id + '-' + i + '"]';
  if (!L[i] || v === L[i].t) { render(); if (L[i]) showSaved(sel, sjIn(L[i].t)); return; }
  change(function () { if (v) L[i].t = v; else sjBgRemove(L, i); sjBgSave(o, L); });
  if (v && L[i]) showSaved(sel, sjIn(L[i].t));
};
CHG.sjsSet = function (el) {
  var o = sjOwner(el.getAttribute('data-id')); if (!o) return;
  var i = +el.getAttribute('data-i'), v = leadDate(sjOut(el.value), true), L = sjBg(o), sel = '[data-fk="sjs-' + o.id + '-' + i + '"]';
  if (!L[i] || v === L[i].t) { if (L[i]) showSaved(sel, sjIn(L[i].t)); return; }
  change(function () { if (v) L[i].t = v; else sjBgRemove(L, i); sjBgSave(o, L); });
  if (v && L[i]) showSaved(sel, sjIn(L[i].t));
};
/* 배경 줄 지우기: 줄 끝 빨간 ✕(올리면 그 줄에 빨간 테) · 우클릭 메뉴 삭제. 누른 그 줄 하나만, Ctrl+Z */
ACT.sjsDel = function (el, e) {
  if (e) e.stopPropagation();
  var o = sjOwner(el.getAttribute('data-id')), i = +el.getAttribute('data-i'); ui.pop = null; if (!o) { render(); return; }
  var L = sjBg(o); if (i < 0 || i >= L.length) { render(); return; }
  change(function () { sjBgRemove(L, i); sjBgSave(o, L); }, '배경 한 줄을 지웠어 (Ctrl+Z로 되돌리기)');
};
ACT.sjsBelow = function (el, e) { el.setAttribute('data-v', '1'); ACT.sjsRow(el, e); };   // 옛 이름
ACT.sjsRow = function (el, e) {   // 배경 · 경과 줄 위 · 아래에 행 추가(같은 단계). 아래 = 그 줄과 딸린 하위 다음
  if (e) e.stopPropagation();
  var o = sjOwner(el.getAttribute('data-id')), i = +el.getAttribute('data-i'), dir = +el.getAttribute('data-v') || 1; ui.pop = null; if (!o) return;
  sjBgRowAt(o, i, dir); render();
};
function sjBgRowAt(o, i, dir) {
  var L = sjBg(o), lv = (L[i] && L[i].lv) || 0, at = dir < 0 ? i : i + (L[i] ? sjBgSpan(L, i) : 1);
  if (at >= L.length && !lv) { ui.sjNew = null; ui.focus = 'sjs-' + o.id + '-n'; } else { ui.sjNew = { cid: o.id, at: at, lv: lv }; ui.focus = 'sjs-' + o.id + '-m'; if (at >= 3) ui.sjf.bgOpen[o.id] = 1; }
  ui.cur = null;
}
/* 위 · 아래에 행 추가 단추 둘(줄 · 배경 줄 같은 모양, 단축키 함께 보임) */
function sjRowBtns(a, id, i) {
  var at = ' data-id="' + id + '"' + (i != null ? ' data-i="' + i + '"' : '');
  return '<button data-a="' + a + '"' + at + ' data-v="-1">위에 행 추가 <span class="mut">Ctrl+Shift+Enter</span></button><button data-a="' + a + '"' + at + ' data-v="1">아래에 행 추가 <span class="mut">Ctrl+Enter</span></button>' + (a === 'sjsRow' ? dupBtn('sjsDup', id, i) : dupBtn('itDup', id));   // 복제(48-dup.js): 행 추가 바로 밑
}
/* 줄 위 · 아래에 행 추가(사용자 12/17 "위아래 행추가 개념, 하위도 마찬가지, 숫자는 자동"): 같은 자리(같은 윗줄 · 같은 단계 · 같은 칸)에 빈 줄 + 바로 쓰기.
 * 순서 줄은 층째로 봄(동시에 묶음 사이를 가르지 않음). ◆ 머리줄 아래 = 그 모듈 첫 줄. 비운 채 나가면 사라짐. 번호는 순서로 다시 매겨짐 */
function sjRowAdd(it, dir) {
  var r = sjRole(it), p = parentOf2(it), pid = p ? p.id : '', L, at, nw;
  if (r === 'head' && dir > 0) { pid = it.id; L = sjKids(it).slice(); at = 0; }
  else {
    L = (p ? sjKids(p) : sjTops(it.caseId)).slice(); var i = L.indexOf(it); if (i < 0) return null;
    if (r === 'seq') { if (dir < 0) { while (i > 0 && L[i].par) i--; } else { while (i + 1 < L.length && L[i + 1].par) i++; } }
    at = dir < 0 ? i : i + 1;
  }
  var col = colKey(it); if (col !== 'in' && col !== 'cu') col = 'me';
  nw = sjNew(it.caseId, col, '', { noParse: true, parent: pid });
  if (!pid) tkSet(nw, tkOf(it));   // 위 · 아래 행 = 기준 줄의 Task 칸
  if (sjK(it) === 'if' && r === 'if') nw.kind = 'if';
  L.splice(at, 0, nw); sjRenum(L); touch('items', nw);
  return nw;
}
ACT.sjRowAdd = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')], dir = +el.getAttribute('data-v') || 1, nw; ui.pop = null; if (!it) { render(); return; }
  change(function () { nw = sjRowAdd(it, dir); if (nw) { ui.editItem = nw.id; ui.focus = 'tedit'; ui.cur = null; } });
};
ACT.sjsSub = function (el, e) {   // 하위 항목 추가: 그 줄(과 하위) 바로 밑에 한 단계 들여 새 칸
  if (e) e.stopPropagation();
  var o = sjOwner(el.getAttribute('data-id')), i = +el.getAttribute('data-i'); ui.pop = null; if (!o) return;
  var L = sjBg(o); if (!L[i]) { render(); return; }
  var at = i + sjBgSpan(L, i); ui.sjNew = { cid: o.id, at: at, lv: Math.min(3, (L[i].lv || 0) + 1) }; ui.focus = 'sjs-' + o.id + '-m'; ui.sjf.bgOpen[o.id] = 1;
  render();
};
/* 배경 한 줄 → 새 이슈(일어난 일)로 올리기 */
ACT.sjBgUp = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var o = sjOwner(el.getAttribute('data-id')), i = +el.getAttribute('data-i'); if (!o || sjIsCo(o)) { render(); return; }
  var L = sjBg(o), x = L[i]; if (!x) { render(); return; }
  var cid = sjIsItem(o) ? o.caseId : o.id, it;
  change(function () { L.splice(i, 1); sjBgSave(o, L); it = sjNew(cid, 'me', sjIn(x.t).replace(/\n/g, ' '), { kind: 'ev', at: sjToday(), noParse: true }); if (x.urg) it.urg = x.urg; sjAppendO(it, sjTops(cid).concat([it])); touch('items', it); }, '일어난 일로 올렸어');
};
function sjsPop() {
  var P = ui.pop, o = sjOwner(P.cid), x = o ? sjBg(o)[P.i] : null, t = x ? sjIn(x.t) : '', k = P.cid + '~' + P.i;
  return '<div class="pop ipop sjpop" data-ay="' + (P.ay != null ? P.ay : -1) + '" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px"><div class="ph tx" style="max-width:300px">' + esc(t) + '</div>' +
    urgRowHtml('bg', k, x ? urgOwn(x) : '') +
    sjRowBtns('sjsRow', P.cid, P.i) +
    '<button data-a="sjsSub" data-id="' + P.cid + '" data-i="' + P.i + '">하위 항목 추가</button>' +
    (o && !sjIsCo(o) ? '<button data-a="sjBgUp" data-id="' + P.cid + '" data-i="' + P.i + '">일어난 일로 올리기</button>' : '') +
    '<button class="pdel" data-a="sjsDel" data-id="' + P.cid + '" data-i="' + P.i + '">삭제하기 <span class="mut">(Ctrl+Z로 되돌리기)</span></button></div>';
}
if (SJ) {
  var sjUrgSet0 = ACT.urgSet;
  ACT.urgSet = function (el, e) {
    if (el.getAttribute('data-k') !== 'bg') return sjUrgSet0(el, e);
    if (e) e.stopPropagation(); ui.pop = null;
    var P = String(el.getAttribute('data-id')).split('~'), o = sjOwner(P[0]), i = +P[1], v = el.getAttribute('data-v') || ''; if (!o) { render(); return; }
    var L = sjBg(o); if (!L[i] || urgOwn(L[i]) === v) { render(); return; }
    change(function () { if (v) L[i].urg = v; else delete L[i].urg; sjBgSave(o, L); }, '급한 정도: ' + urgName(v));
  };
}
document.addEventListener('contextmenu', function (e) {
  var r = SJ && e.target.closest && e.target.closest('.sjsr'); if (!r) return;
  var ta = r.querySelector('textarea'); if (!ta) return;
  if (document.activeElement === ta && ta.selectionStart !== ta.selectionEnd) return;   // 글을 골라 둔 채면 브라우저 메뉴(복사 등)
  if (ta.readOnly) return;
  if (document.activeElement === ta) ta.blur();
  e.preventDefault(); e.stopImmediatePropagation();
  var lr = r.getBoundingClientRect();
  ui.pop = { type: 'sjs', cid: ta.getAttribute('data-id'), i: +ta.getAttribute('data-i'), x: Math.max(8, Math.min(lr.left, window.innerWidth - 300)), y: Math.max(8, lr.bottom + 4), ay: lr.top };
  render();
}, true);
/* 빈 새 칸에서 밖을 누르면 칸 닫힘 (글이 있으면 공통 규칙대로 저장) */
document.addEventListener('focusout', function (e) {
  var el = e.target; if (!SJ || rendering || !el.classList || !el.classList.contains('sjnew') || (el.value || '').trim()) return;
  setTimeout(function () { if (document.activeElement === el || !ui.sjNew) return; ui.sjNew = null; render(); }, 0);
});
ACT.sjsAdd = function (el, e) {
  if (e) e.stopPropagation();
  var q = document.querySelector('[data-fk="sjs-' + el.getAttribute('data-id') + '-n"]'); if (q) focusQuiet(q);
};

/* 줄 끌기 (항차관리와 같음: 같은 건 안 순서 바꾸기 · 다른 건 위에 놓으면 그 건으로 · 오른쪽으로 끌면 하위로).
 * 신규 수주는 칸이 하나라 누구 차례(딱지)는 그대로 둠. 순서는 it.sjo (없으면 만든 순서) */
function sjCmp(a, b) {
  var x = a.sjo, y = b.sjo;
  if (x != null && y != null && x !== y) return x - y;
  if ((x != null) !== (y != null)) return x != null ? -1 : 1;
  return (a.c || 0) - (b.c || 0);
}
/* ───── 엑셀 칸처럼 — 두 앱 공통 (12/17 사용자: "하나 작성하다가 엔터 치면 그 상태에서 방향키로 위아래 모듈들 왔다갔다, F2 누르면 또 재작성. 엑셀의 셀이라고 생각하라고"
 *  + "항차관리 파일은 왜 엔터하고 모듈 방향키로 왔다 갔다 그런 거 다 안 돼 있냐")
 * 칸 = 줄 하나(신규 수주는 지금 상황 한 줄도). 있는 칸을 고치다 Enter = 저장하고 같은 칸(열) 바로 아래 줄이 '골라진' 상태(고치는 중 아님, 남색 테).
 * 골라진 상태: ↑↓ = 같은 열 위아래(카드를 넘어 계속), ←→ = 옆 열(가장 가까운 높이의 줄), F2 · Enter = 고치기(커서 글 끝), 글자 치기 = 고치기 시작,
 * Delete = 그 줄 지우기(Ctrl+Z), Esc = 고르기 풀기. 입력줄에 닿으면 거기서 바로 쓰기. 빈 입력줄에서 방향키 = 옆 칸으로. 마우스로 누르면 고르기 풀림 */
ui.cur = null;   // {t:'s', cid, i} | {t:'i', id}
/* 수주 앱 열: s(배경) · in · me · cu. 이슈 머리 · 중간에 일어난 일 · ◇ 입력줄은 'h' = 모든 열이 위아래로 지나가며 멈추는 칸(가로로 긴 칸) */
var XC_COLS = SJ ? ['s', 'in', 'me', 'cu', 'a1', 'a2'] : ['in', 'me', 'cu'];   // a1 · a2 = 관리표 할 일 두 단(한 단으로 쌓이면 a1 하나)
ui.xcLast = 'me';
function sjAfterEnter(t, cid, nx, n) {
  if (SJ && nx >= sjBgN() && nx < n) ui.sjf.bgOpen[cid] = 1;   // 접혀 안 보이는 줄로 가면 배경을 펼침
  if (nx < n) { ui.cur = { t: 's', cid: cid, i: nx }; ui.focus = ''; var ae = document.activeElement; if (ae && ae.blur && ae.tagName === 'TEXTAREA') { window.__noFocus = true; try { ae.blur(); } finally { window.__noFocus = false; } } }
  else { ui.cur = null; ui.focus = 'sjs-' + cid + '-n'; }
}
function xcCol(el) {
  if (SJ) { var w = el.closest('[data-xcol]'), k = w ? w.getAttribute('data-xcol') : ''; if (k === 'a2' && !apTwo(w.parentNode)) k = 'a1'; return k; }
  if (el.closest('.sjst')) return 's';
  var mc = el.closest('.mcard'); if (mc) return 'm' + mc.getAttribute('data-id');   // 간단히 보기 카드: 카드 안 줄 전부가 한 열(위아래 = 번호 순서, 맨 아래 = 쓰는 줄)
  var c = el.closest('.cell'); if (!c) return '';
  return c.classList.contains('c-in') ? 'in' : c.classList.contains('c-cu') ? 'cu' : 'me';
}
function xcBox(el) { return SJ ? el.closest('.sji') || el.closest('.apr') : el.closest('.lanes') || el.closest('.mcard'); }   // 옆 열로 갈 때 같은 묶음 안에서만 (관리표는 같은 P\u004f 줄 안)
function apTwo(l) { if (!l || !l.classList || !l.classList.contains('two') || l.children.length < 2) return false; return Math.abs(l.children[0].getBoundingClientRect().top - l.children[1].getBoundingClientRect().top) < 2; }   // 할 일 두 단이 옆으로 나란한지(좁으면 위아래로 쌓임)
/* 화면에 보이는 칸 전부, 위에서 아래 순서 (판 칸은 grid-row로 놓여서 글 순서와 화면 순서가 다를 수 있음) */
function sjCells() {
  var q = SJ ? '.main.sj .sjbody .sjsr, .main.sj .sjbody .ln[data-id], .main.sj .sjbody textarea.qline, .main.sj .apw .sjsr, .main.sj .apl .ln[data-id], .main.sj .apl textarea.qline' : '.main .sjsr, .main .sjq, .main .lanes .ln[data-id], .main .lanes textarea.qline, .main .mcard .ln[data-id], .main .mcard textarea.qline';
  var L = [].slice.call(document.querySelectorAll(q)).filter(function (x) { return x.offsetParent !== null; });
  var T = L.map(function (x) { var r = x.getBoundingClientRect(); return { el: x, t: r.top, l: r.left }; });
  T.sort(function (a, b) { return a.t - b.t || a.l - b.l; });
  return T.map(function (x) { return x.el; });
}
function xcVert(el, dir) {   // 같은 열의 위 · 아래 칸
  var col = xcCol(el);
  if (SJ) { if (col === 'h') col = ui.xcLast || 'me'; else if (col === 'ah') col = /^a[12]$/.test(ui.xcLast) ? ui.xcLast : 'a1'; else if (col) ui.xcLast = col; }
  var A = /^a[12]$/.test(col);   // 관리표 할 일 단: 맨 아래 쓰는 줄(ah)에서 멈춤, 모듈 머리(h)는 판에서만
  var mc = el.closest('.mcard'), L = sjCells().filter(function (x) { var k = xcCol(x); return (k === col || (SJ && k === 'h' && !A) || (A && k === 'ah')) && x.closest('.mcard') === mc; }), j = L.indexOf(el);   // 간단히 보기 카드: 위아래는 그 카드 안에서만
  return j < 0 ? null : L[j + dir] || null;
}
function xcSide(el, dir) {   // 옆 열에서 높이가 가장 가까운 칸 (같은 카드 · 같은 묶음 안). 수주 앱은 빈 열을 건너 다음 열로
  var mc = el.closest('.mcard'); if (mc) return xcMiniSide(el, mc, dir);
  var lz = xcBox(el), c0 = xcCol(el); if (!lz || c0 === 'h' || c0 === 'ah') return null;
  var y = el.getBoundingClientRect().top, cells = sjCells();
  for (var k = XC_COLS.indexOf(c0) + dir; k >= 0 && k < XC_COLS.length; k += dir) {
    var col = XC_COLS[k], best = null, bd = 1e9;
    cells.forEach(function (x) { if (xcBox(x) !== lz || xcCol(x) !== col) return; var d = Math.abs(x.getBoundingClientRect().top - y); if (d < bd) { bd = d; best = x; } });
    if (best || !SJ) return best;
  }
  return null;
}
function xcMiniSide(el, mc, dir) {   // 간단히 보기: ← → = 옆 카드에서 높이가 가장 가까운 칸
  var cards = [].slice.call(mc.parentNode.querySelectorAll(':scope > .mcard')), nb = cards[cards.indexOf(mc) + dir]; if (!nb) return null;
  var y = el.getBoundingClientRect().top, best = null, bd = 1e9;
  [].forEach.call(nb.querySelectorAll('.ln[data-id], textarea.qline'), function (x) { if (x.offsetParent === null) return; var d = Math.abs(x.getBoundingClientRect().top - y); if (d < bd) { bd = d; best = x; } });
  return best;
}
function sjCellOf(cur) {
  if (!cur) return null;
  if (cur.t === 's') { var ta = document.querySelector('.main.sj [data-fk="sjs-' + cur.cid + '-' + cur.i + '"]'); return ta && ta.closest('.sjsr'); }
  return SJ ? sjLnEl(cur.id) : document.querySelector('.main .lanes .ln[data-id="' + cur.id + '"], .main .mcard .ln[data-id="' + cur.id + '"]');
}
function sjLnEl(id) { return document.querySelector('.main.sj .sjbody .ln[data-id="' + id + '"]') || document.querySelector('.main.sj .apl .ln[data-id="' + id + '"]'); }   // 판 줄 · 관리표 줄
function sjCurFrom(el) {
  if (!el) return null;
  if (el.classList.contains('sjsr')) { var ta = el.querySelector('textarea'); return { t: 's', cid: ta.getAttribute('data-id'), i: +ta.getAttribute('data-i') }; }
  if (el.classList.contains('ln')) return { t: 'i', id: el.getAttribute('data-id') };
  return null;
}
function sjMarkCur() {
  [].forEach.call(document.querySelectorAll('.main .csel'), function (x) { x.classList.remove('csel'); });
  if (!ui.cur) return;
  var el = sjCellOf(ui.cur); if (!el) { ui.cur = null; return; }
  el.classList.add('csel'); if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
}
function sjGo(el) {   // 칸으로 옮겨 가기: 입력줄이면 거기서 쓰기, 줄이면 고르기
  if (!el) return;
  if (el.tagName === 'TEXTAREA') { ui.cur = null; sjMarkCur(); focusQuiet(el); return; }
  ui.cur = sjCurFrom(el); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); sjMarkCur();
}
function sjEditCur() {
  var cur = ui.cur; if (!cur) return;
  if (cur.t === 's') { var el = sjCellOf(cur), ta = el && el.querySelector('textarea'); ui.cur = null; sjMarkCur(); if (ta && !ta.readOnly) { focusQuiet(ta); var n = ta.value.length; try { ta.setSelectionRange(n, n); } catch (x) {} } return; }
  var it = IX.item[cur.id]; ui.cur = null; if (!it) { render(); return; }
  closeFloat(); ui.editItem = it.id; ui.focus = 'tedit'; ui.focusEnd = 1; render();
}
if (!TOUCH) {
  var sjRender0 = render;
  render = function () { var r = sjRender0.apply(this, arguments); sjMarkCur(); if (SJ) sjArrows(); return r; };
  var sjTeditDone0 = ENT.teditDone;
  ENT.teditDone = function (el) {   // 줄 고치다 Enter = 저장하고 같은 열 바로 아래 줄 고르기 (없으면 원래대로 입력줄)
    if (SJ) return sjTeditDone(el);
    var it = IX.item[ui.editItem], nf = window.__noFocus, ln = it && document.querySelector('.main .lanes .ln[data-id="' + it.id + '"], .main .mcard .ln[data-id="' + it.id + '"]');
    var nx = ln ? xcVert(ln, 1) : null; if (nx && (xcBox(nx) !== xcBox(ln) || !nx.classList.contains('ln'))) nx = null;
    var nid = nx && nx.getAttribute('data-id');
    sjTeditDone0(el);
    if (nf || !it) return;
    if (nid && IX.item[nid]) { ui.focus = ''; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); ui.cur = { t: 'i', id: nid }; sjMarkCur(); }
  };
  /* 수주 앱: 아래 칸이 줄이면 고르고, 입력줄이면 거기서 바로 쓰기 (같은 묶음 안) */
  var sjTeditDone = function (el) {
    var it = IX.item[ui.editItem], nf = window.__noFocus, ln = it && sjLnEl(it.id);
    if (ln && ln.closest('.apl')) {   // 관리표: 다음 번호 할 일(두 단이면 왼쪽 단 끝 → 오른쪽 단 처음), 마지막이면 맨 아래 쓰는 줄
      var AL = [].slice.call(ln.closest('.apl').querySelectorAll('.ln[data-id]')), an = AL[AL.indexOf(ln) + 1], aid = an ? an.getAttribute('data-id') : '';
      var aq = ln.closest('.apl').querySelector('textarea.apq'), afk = aq ? aq.getAttribute('data-fk') : '';
      sjTeditDone0(el);
      if (nf || !it) return;
      if (aid && IX.item[aid]) { ui.focus = ''; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); ui.cur = { t: 'i', id: aid }; sjMarkCur(); }
      else if (afk) { var aq2 = document.querySelector('[data-fk="' + afk + '"]'); if (aq2) focusQuiet(aq2); }
      return;
    }
    var nx = ln ? xcVert(ln, 1) : null; if (nx && xcBox(nx) !== xcBox(ln)) nx = null;
    var nid = nx && nx.classList.contains('ln') ? nx.getAttribute('data-id') : '', nfk = nx && nx.tagName === 'TEXTAREA' ? nx.getAttribute('data-fk') : '';
    sjTeditDone0(el);
    if (nf || !it) return;
    if (nid && IX.item[nid]) { ui.focus = ''; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); ui.cur = { t: 'i', id: nid }; sjMarkCur(); }
    else if (nfk) { var q = document.querySelector('[data-fk="' + nfk + '"]'); if (q) focusQuiet(q); }
  };
  document.addEventListener('mousedown', function (e) { if (ui.cur) { ui.cur = null; sjMarkCur(); } }, true);
  document.addEventListener('focusin', function (e) { var t = e.target; if (ui.cur && t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) { ui.cur = null; sjMarkCur(); } }, true);   // 글 칸에 들어가면 고르기 풀림
  document.addEventListener('keydown', function (e) {
    /* 엑셀처럼 행 넣기: Ctrl+Enter = 아래에 행, Ctrl+Shift+Enter = 위에 행 (고른 칸 · 쓰는 줄 · 경과 줄) */
    if (SJ && e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !e.altKey && !e.isComposing && e.keyCode !== 229 && !ui.modal && !ui.menu && !ui.pop && sjRowKey(document.activeElement, e.shiftKey ? -1 : 1)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey && !/^(F2)$/.test(e.key) && e.key.length > 1) return;
    var a = document.activeElement, k = e.key, AR = { ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1 };
    /* 빈 입력줄에서 방향키 = 옆 칸으로 */
    if (AR[k] && a && a.tagName === 'TEXTAREA' && (a.classList.contains('sjq') || (a.classList.contains('qline') && (a.closest('.lanes') || a.closest('.mcard') || (SJ && (a.closest('.sjbody') || a.closest('.apl')))))) && !a.value) {
      var t = k === 'ArrowUp' ? xcVert(a, -1) : k === 'ArrowDown' ? xcVert(a, 1) : xcSide(a, k === 'ArrowLeft' ? -1 : 1);
      if (t) { e.preventDefault(); e.stopImmediatePropagation(); sjGo(t); }
      return;
    }
    /* 쓰는 중인 칸(배경 줄 · 줄 고치기)에서 ↑ = 글 맨 앞(또는 한 줄짜리)이면 저장하고 위 칸, ↓ = 글 맨 끝(또는 한 줄짜리)이면 아래 칸 (사용자 12/17 "방향키로 왔다갔다") */
    if ((k === 'ArrowUp' || k === 'ArrowDown') && a && a.tagName === 'TEXTAREA' && !ui.modal && !ui.menu && !ui.pop && (a.classList.contains('sjsl') && !a.classList.contains('sjnew') || a.classList.contains('tedit'))) {
      var cell = a.closest('.sjsr') || a.closest('.ln[data-id]'); if (!cell) return;
      /* 수주 105(사용자 "HOME버튼처럼"): 먼저 글 안에서 맨 앞 · 맨 끝까지. 이미 맨 앞(↑) · 맨 끝(↓)일 때만 위 · 아래 칸(이 줄은 엑셀식 고른 칸 상태가 따로 없어서) */
      var up = k === 'ArrowUp', ta = txtArrow(a, e); if (ta !== 'edge') { e.stopImmediatePropagation(); return; }
      var tg = xcVert(cell, up ? -1 : 1); if (!tg) return;
      e.preventDefault(); e.stopImmediatePropagation();
      var dest = tg.tagName === 'TEXTAREA' ? { fk: tg.getAttribute('data-fk') } : sjCurFrom(tg);
      window.__noFocus = true; try { if (a.classList.contains('tedit') && ENT.teditDone) ENT.teditDone(a); else a.blur(); } finally { window.__noFocus = false; }
      if (document.activeElement === a) a.blur();
      if (dest && dest.fk) { var q = document.querySelector('[data-fk="' + dest.fk + '"]'); if (q) focusQuiet(q); }
      else if (dest) { ui.cur = dest; sjMarkCur(); }
      return;
    }
    if (!ui.cur || ui.modal || ui.menu || ui.pop) return;
    if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
    var cur = sjCellOf(ui.cur); if (!cur) { ui.cur = null; return; }
    if (AR[k]) {
      e.preventDefault(); e.stopImmediatePropagation();
      var n = k === 'ArrowUp' ? xcVert(cur, -1) : k === 'ArrowDown' ? xcVert(cur, 1) : xcSide(cur, k === 'ArrowLeft' ? -1 : 1);
      if (n) sjGo(n); return;
    }
    if (k === 'F2' || k === 'Enter') { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) sjEditCur(); return; }
    if (k === 'Escape') { e.stopImmediatePropagation(); ui.cur = null; sjMarkCur(); return; }
    if (k === 'Delete' || k === 'Backspace') {
      e.preventDefault(); e.stopImmediatePropagation(); if (e.repeat) return;
      if (SJ) { sjDelCur(cur); return; }
      var c0 = ui.cur, lz = xcBox(cur), pick = function (x) { return x && x.tagName !== 'TEXTAREA' && xcBox(x) === lz ? x : null; };
      var nb = pick(xcVert(cur, 1)), ab = nb ? null : pick(xcVert(cur, -1));   // 지운 뒤 고를 칸: 아래 줄, 없으면 위 줄
      var bid = (nb || ab) && (nb || ab).classList.contains('ln') ? (nb || ab).getAttribute('data-id') : '';
      var sameS = (nb || ab) && (nb || ab).classList.contains('sjsr') && c0.t === 's', si = nb ? c0.i : c0.i - 1;
      if (c0.t === 's') { var c = IX.cs[c0.cid], SL = c ? sjStoryLines(c) : []; if (!c || c0.i >= SL.length) return; change(function () { SL.splice(c0.i, 1); sjStorySave(c, SL); }, '지금 상황 한 줄을 지웠어 (Ctrl+Z로 되돌리기)'); }
      else { var it = IX.item[c0.id]; if (!it) return; change(function () { removeLine(it); }, '줄을 지웠어 (Ctrl+Z로 되돌리기)'); }
      /* 지운 자리의 다음 칸 고르기 */
      ui.cur = sameS ? { t: 's', cid: c0.cid, i: si } : bid && IX.item[bid] && !IX.item[bid].del ? { t: 'i', id: bid } : null; sjMarkCur();
      return;
    }
    if (k.length === 1 && !e.repeat) { e.stopImmediatePropagation(); sjEditCur(); return; }   // 글자를 치면 그 칸 고치기 시작
  }, true);
}
/* 위 · 아래에 행 추가 단축키: 고른 칸(줄 · 배경 줄)이나 지금 고치는 칸 기준. 고치던 글은 저장하고 새 행으로 */
function sjRowKey(a, dir) {
  if (a && a.tagName === 'TEXTAREA' && a.classList.contains('tedit')) {
    var it = IX.item[a.getAttribute('data-id')]; if (!it) return false;
    window.__noFocus = true; try { CHG.itemRename(a); } finally { window.__noFocus = false; }
    it = IX.item[it.id]; if (!it || it.del) return true;
    var nw; change(function () { nw = sjRowAdd(it, dir); if (nw) { ui.editItem = nw.id; ui.focus = 'tedit'; ui.cur = null; } }); return true;
  }
  if (a && a.tagName === 'TEXTAREA' && a.classList.contains('sjsl') && !a.classList.contains('sjnew') && a.getAttribute('data-i') !== 'n') {
    var o = sjOwner(a.getAttribute('data-id')), i = +a.getAttribute('data-i'); if (!o) return false;
    if (CHG.sjsSet) { window.__noFocus = true; try { CHG.sjsSet(a); } finally { window.__noFocus = false; } }
    sjBgRowAt(o, i, dir); render(); return true;
  }
  if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return false;
  var c = ui.cur; if (!c) return false;
  if (c.t === 's') { var o2 = sjOwner(c.cid); if (!o2) return false; sjBgRowAt(o2, c.i, dir); render(); return true; }
  var it2 = IX.item[c.id]; if (!it2) return false;
  var nw2; change(function () { nw2 = sjRowAdd(it2, dir); if (nw2) { ui.editItem = nw2.id; ui.focus = 'tedit'; ui.cur = null; } }); return true;
}
/* 수주 앱 Delete: 배경 줄은 그 한 줄, 줄은 그 줄 + 딸린 하위 · 만약(머리줄이면 이슈째). 지운 뒤 같은 묶음의 아래(없으면 위) 칸을 고름 */
function sjDelCur(cur) {
  var c0 = ui.cur, box = xcBox(cur), pick = function (x) { return x && x.tagName !== 'TEXTAREA' && xcBox(x) === box ? x : null; };
  var nb = pick(xcVert(cur, 1)), ab = nb ? null : pick(xcVert(cur, -1)), tg = nb || ab;
  var bid = tg && tg.classList.contains('ln') ? tg.getAttribute('data-id') : '';
  var sameS = !!(tg && tg.classList.contains('sjsr') && c0.t === 's' && tg.querySelector('[data-id="' + c0.cid + '"]')), si = nb ? c0.i : c0.i - 1;
  if (c0.t === 's') { var o = sjOwner(c0.cid), BL = o ? sjBg(o) : []; if (!o || c0.i >= BL.length) return; change(function () { sjBgRemove(BL, c0.i); sjBgSave(o, BL); }, '배경 한 줄을 지웠어 (Ctrl+Z로 되돌리기)'); }
  else { var it = IX.item[c0.id]; if (!it) return; change(function () { sjRemove(it); }, (sjIsHead(it) ? '이슈를' : '줄을') + ' 지웠어 (Ctrl+Z로 되돌리기)'); }
  ui.cur = sameS ? { t: 's', cid: c0.cid, i: si } : bid && IX.item[bid] && !IX.item[bid].del ? { t: 'i', id: bid } : null; sjMarkCur();
}

/* 다음 칸 잇기 화살표 (원래 앱 흐름 화살표와 같은 모양: 출발 쪽 점 · 실선 · 도착 쪽에만 화살촉). 줄 ref → 이 줄.
 * 사용자 12/17 "화살표 모양": 칸 사이가 좁아 곡선이 꼬였음 → 칸 사이 한가운데서 한 번 꺾는 선(모서리만 둥글게).
 * 한 줄의 같은 가장자리에서 들어오는 선과 나가는 선이 만나면 위(들어옴) · 아래(나감)로 띄워 한 점에서 안 겹치게. 묶음(.sji)마다 svg 하나 */
function sjArrows() {
  [].forEach.call(document.querySelectorAll('.main.sj svg.sjar'), function (x) { x.remove(); });
  var z = window.ZM || 1, by = {}, E = [], use = {};
  [].forEach.call(document.querySelectorAll('.main.sj .sjbody .ln[data-id], .main.sj .apl:not(.apmir) .ln[data-id]'), function (el) { by[el.getAttribute('data-id')] = el; });   // 관리표 할 일 목록도(연결하기 = 모든 줄)
  [].forEach.call(document.querySelectorAll('.main.sj .sjbody .sjsr[data-bid]'), function (el) { by['bg:' + el.getAttribute('data-bid')] = el; });
  var gr = function (e) { var t = e.classList.contains('sjhx') && e.querySelector('.tx'); if (!t) return e.getBoundingClientRect(); var rg = document.createRange(); rg.selectNodeContents(t); return rg.getBoundingClientRect(); };   // ◆ 머리줄은 줄이 넓어서 글자 자리로
  Object.keys(by).forEach(function (id) {
    var it = IX.item[id], b = by[id]; if (!it) return;
    predIds(it).forEach(function (pid) {   // 앞 줄이 여럿이어도(it.also) 다 그림 (연결하기 · 다음 칸 잇기 같은 자료)
      var a = by[pid]; if (!a || a === b) return;
      var box = b.closest('.sji'); if (!box || a.closest('.sji') !== box) box = b.closest('.crow.sjr') || b.closest('.apl'); if (!box || !box.contains(a)) return;   // 다른 모듈끼리면 카드 위에(관리표는 그 P\u004f 할 일 목록 위에)
      var A = gr(a), B = gr(b), same = Math.abs(A.left - B.left) < 20, right = same || B.left > A.left;
      var e = { pid: pid, id: id, A: A, B: B, box: box, same: same, right: right, ka: pid + (right ? '>R' : '>L'), kb: id + (same ? '<R' : right ? '<L' : '<R') };
      use[e.ka] = 1; use[e.kb] = 1; E.push(e);
    });
  });
  /* 모양(사용자 12/17 "화살표 모양"): 틈 가운데에서 꺾이는 선(직선 + 둥근 모서리), 화살촉은 받는 쪽 하나. 같은 가장자리로 들고 나는 선은 위아래로 5px 띄움. 같은 칸끼리는 오른쪽으로 돌아 들어감 */
  E.forEach(function (e) {
    var R = e.box.getBoundingClientRect(), d = e.right ? 1 : -1, A = e.A, B = e.B, P = function (v) { return Math.round(v / z * 10) / 10; }, p, hd;
    var x1 = (e.right ? A.right : A.left) - R.left, x2 = (e.same ? B.right : e.right ? B.left : B.right) - R.left;
    var y1 = A.top + Math.min(A.height / 2, 16 * z) - R.top, y2 = B.top + Math.min(B.height / 2, 16 * z) - R.top;
    if (use[e.ka.replace('>', '<')]) y1 += 5 * z;   // 그 가장자리로 들어오는 선도 있음: 나가는 선은 조금 아래
    if (use[e.kb.replace('<', '>')]) y2 -= 5 * z;   // 그 가장자리에서 나가는 선도 있음: 들어오는 선은 조금 위
    var dy = y2 - y1, s = dy > 0 ? 1 : -1, a6 = 6.5 * z;
    if (e.same) {
      var out = Math.max(x1, x2) + 11 * z, xs = x2 + 6 * z, r0 = Math.max(0, Math.min(5 * z, Math.abs(dy) / 2, out - Math.max(x1, xs) - 1));
      p = 'M' + P(x1) + ' ' + P(y1) + ' H' + P(out - r0) + ' Q' + P(out) + ' ' + P(y1) + ' ' + P(out) + ' ' + P(y1 + r0 * s) + ' V' + P(y2 - r0 * s) + ' Q' + P(out) + ' ' + P(y2) + ' ' + P(out - r0) + ' ' + P(y2) + ' H' + P(xs);
      hd = 'M' + P(x2) + ' ' + P(y2) + ' L' + P(x2 + a6) + ' ' + P(y2 - a6 * .6) + ' L' + P(x2 + a6) + ' ' + P(y2 + a6 * .6) + ' Z';
    } else {
      var m = (x1 + x2) / 2 + d * 1.5 * z, xe = x2 - 6 * z * d, r = Math.max(0, Math.min(5 * z, Math.abs(m - x1) - 1, Math.abs(xe - m), Math.abs(dy) / 2));
      if (Math.abs(dy) < 2 || Math.abs(xe - x1) < 4) p = 'M' + P(x1) + ' ' + P(y1) + ' L' + P(xe) + ' ' + P(y2);
      else p = 'M' + P(x1) + ' ' + P(y1) + ' H' + P(m - r * d) + ' Q' + P(m) + ' ' + P(y1) + ' ' + P(m) + ' ' + P(y1 + r * s) + ' V' + P(y2 - r * s) + ' Q' + P(m) + ' ' + P(y2) + ' ' + P(m + r * d) + ' ' + P(y2) + ' H' + P(xe);
      hd = 'M' + P(x2) + ' ' + P(y2) + ' L' + P(x2 - a6 * d) + ' ' + P(y2 - a6 * .6) + ' L' + P(x2 - a6 * d) + ' ' + P(y2 + a6 * .6) + ' Z';
    }
    var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'sjar'); sv.setAttribute('aria-hidden', 'true'); sv.setAttribute('data-from', e.pid); sv.setAttribute('data-to', e.id);
    sv.innerHTML = '<path d="' + p + '" fill="none" stroke="#3730aa" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/><circle cx="' + P(x1) + '" cy="' + P(y1) + '" r="2.2" fill="#3730aa" opacity=".85"/><path d="' + hd + '" fill="#3730aa" opacity=".85"/>';
    e.box.appendChild(sv);
  });
}

/* ───────── 신규 수주: 이슈 묶음 자료 · '지금' 계산 (SJ에서만 쓰임) ─────────
 * 줄 종류 it.kind: ''(할 일) · 'ev'(일어난 일) · 'if'(만약). 윗줄은 예전처럼 it.parent, 순서는 it.sjo.
 *  · 이슈 = 윗줄 없는 '일어난 일'(머리줄). 머리줄 바로 밑 줄 = 순서 줄(할 일, 또는 중간에 일어난 일)
 *  · 할 일 밑 kind '' = 하위 줄(└), kind 'if' = 만약. 만약 밑 'if' = 그것도 안 될 때
 *  · it.fail = 안 됨, it.par = 윗줄과 동시에(같은 층), it.at = 일어난 날(YYYY-MM-DD), it.rep = 보고에 꼭(1) · 빼기(-1)
 *  · 윗줄 없는 할 일 = 이슈 없는 줄(옛 자료). 건 · 장비 맨 위에 머리 없이 같은 격자로 */
function sjK(it) { return it && it.kind === 'ev' ? 'ev' : it && it.kind === 'if' ? 'if' : ''; }
function sjDone(it) { return showSide(it) === 'done'; }
function sjFailed(it) { return !!(it && it.fail) && !sjDone(it); }
/* 다시 그릴 때마다(reindex) 윗줄 → 아랫줄 목록을 한 번에 만듦 */
function sjIndex() {
  var K = {}, T = {};
  Object.keys(IX.itemsBy).forEach(function (cid) {
    IX.itemsBy[cid].forEach(function (it) { var p = parentOf2(it); if (p) (K[p.id] = K[p.id] || []).push(it); else (T[cid] = T[cid] || []).push(it); });
  });
  Object.keys(K).forEach(function (k) { K[k].sort(sjCmp); });
  Object.keys(T).forEach(function (k) { T[k].sort(sjCmp); });
  IX.sk = K; IX.st = T; IX.ss = {};
}
function sjKids(it) { return (IX.sk && IX.sk[it.id]) || []; }
function sjTops(cid) { return (IX.st && IX.st[cid]) || []; }
function sjIsHead(it) { return sjK(it) === 'ev' && !parentOf2(it); }
function sjHeadOf(it) { for (var x = it, n = 0; x && n < 40; n++) { var p = parentOf2(x); if (!p) return sjIsHead(x) ? x : null; x = p; } return null; }
/* 줄의 자리: head(이슈 머리) · mid(중간에 일어난 일) · seq(순서 줄) · if(만약) · sub(하위) · loose(이슈 없는 줄) */
function sjRole(it) {
  var p = parentOf2(it), k = sjK(it);
  if (!p) return k === 'ev' ? 'head' : 'loose';
  if (sjIsHead(p)) return k === 'ev' ? 'mid' : 'seq';
  if (k === 'if') { var r = sjRole(p); if (r === 'seq' || r === 'if' || r === 'loose') return 'if'; }
  return 'sub';
}
function sjIfs(x) { return sjKids(x).filter(function (k) { return sjK(k) === 'if' && sjRole(k) === 'if'; }); }
function sjSubs(x) { return sjKids(x).filter(function (k) { return sjRole(k) === 'sub'; }); }
/* 층: 순서 줄을 위에서부터. 중간에 일어난 일은 따로 한 줄(번호 없음, 층을 끊음). '동시에'(par)는 바로 앞 층에 붙음 */
function sjLayers(h) {
  var L = [], cur = null, n = 0;
  sjKids(h).forEach(function (x) {
    if (sjK(x) === 'ev') { cur = null; L.push({ ev: x }); return; }
    if (x.par && cur) { cur.items.push(x); return; }
    cur = { n: ++n, items: [x] }; L.push(cur);
  });
  return L;
}
/* 줄 하나가 해결됐는지 (명세 5-3): 됨 → 해결. 안 됨이 아니면 → 이 줄이 지금. 안 됨이면 만약을 위에서부터 */
function sjSettle(x, d) {
  d = d || 0;
  if (sjDone(x) || x.ended) return { ok: 1, now: [] };
  if (!x.fail) return { ok: 0, now: [x] };
  if (d > 30) return { ok: 0, now: [], blk: 1 };
  var ifs = sjIfs(x);
  for (var i = 0; i < ifs.length; i++) { var r = sjSettle(ifs[i], d + 1); if (r.ok || r.now.length) return r; }
  return { ok: 0, now: [], blk: 1 };
}
function sjAnyFail(x, d) { d = d || 0; if (d > 30) return false; if (x.fail) return true; return sjIfs(x).some(function (y) { return sjAnyFail(y, d + 1); }); }
/* 이슈 상태: L(층 · 중간 일), T(할 일 층만), cur(지금 층 번호, 0부터), now(지금인 줄), st: empty | now | blk(막힘) | done(다 됨) */
function sjState(h) {
  if (IX.ss && IX.ss[h.id]) return IX.ss[h.id];
  var L = sjLayers(h), T = L.filter(function (x) { return !x.ev; }), cur = T.length, now = [], blk = false, fails = {};
  for (var i = 0; i < T.length; i++) {
    var rs = T[i].items.map(function (x) { return sjSettle(x); });
    if (rs.every(function (r) { return r.ok; })) continue;
    cur = i; rs.forEach(function (r) { now = now.concat(r.now); }); blk = !now.length; break;
  }
  T.forEach(function (t, k) { if (t.items.some(function (x) { return sjAnyFail(x); })) fails[k] = 1; });
  var ns = {}; now.forEach(function (x) { ns[x.id] = 1; });
  var s = { L: L, T: T, cur: cur, now: now, ns: ns, st: !T.length ? 'empty' : cur >= T.length ? 'done' : blk ? 'blk' : 'now', fails: fails };
  if (IX.ss) IX.ss[h.id] = s;
  return s;
}
/* 만약 줄 모양: live(윗줄이 안 됨 → 진한 호박색, 지금이 될 수 있음) · moot(윗줄이 됨 → 필요 없음, 흐리게) · wait(아직 → 점선) */
function sjIfState(x, d) { var p = parentOf2(x); if (!p) return 'wait'; if (sjDone(p)) return 'moot'; if (!p.fail) return 'wait'; return sjRole(p) === 'if' && (d || 0) < 30 && sjIfState(p, (d || 0) + 1) !== 'live' ? 'wait' : 'live'; }   // 시안 markLive: 윗줄이 안 됨이고, 윗줄도 만약이면 그것도 살아 있어야
function sjIfDepth(x) { var d = 0; for (var p = x; p && sjRole(p) === 'if' && d < 30; p = parentOf2(p)) d++; return d; }
/* 'N일째': 그 줄이 지금이 된 날부터 달력 날짜 차이 (만든 날 · 차례를 바꾼 날 · 앞 층이 끝난 날 · 윗줄이 안 됨이 된 날 중 늦은 것) */
function sjSince(x) {
  var t = Math.max(x.c || 0, x.m || 0), r = sjRole(x);
  if (r === 'if') { var p = parentOf2(x); if (p) t = Math.max(t, p.failAt || 0); }
  if (r === 'seq') {
    var h = sjHeadOf(x), T = h ? sjState(h).T : [], k = -1;
    T.forEach(function (ly, i) { if (ly.items.indexOf(x) >= 0) k = i; });
    if (k > 0) T[k - 1].items.forEach(function (y) { [y].concat(subTreeIfs(y)).forEach(function (z) { t = Math.max(t, z.doneAt || 0, z.ended || 0); }); });
  }
  return t;
}
function subTreeIfs(y) { var out = [], q = sjIfs(y), n = 0; while (q.length && n++ < 500) { var z = q.shift(); out.push(z); q = q.concat(sjIfs(z)); } return out; }
function sjDayN(t) { if (!t) return 0; var a = new Date(t), b = new Date(now()); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); return Math.max(0, Math.round((b - a) / DAY)); }
/* 왼쪽 목록 숫자(수주 앱): 지금인 줄 수 + 이슈 없는 줄 중 체크 안 된 것 */
function sjOpenOwn(c) {
  var n = 0;
  sjTops(c.id).forEach(function (t) {
    if (t.ended) return;
    if (sjIsHead(t)) { n += sjState(t).now.length; return; }
    [t].concat(subTree(t)).forEach(function (x) {
      if (sjDone(x) || x.ended || x.fail) return;
      if (sjRole(x) === 'if' && sjIfState(x) !== 'live') return;
      n++;
    });
  });
  return n;
}

/* ───────── 배경: 세 곳(건 · 장비 · 이슈) 같은 모양 ─────────
 * 건 · 장비 = c.bgl(줄마다 {t, urg, rep}) + c.story(줄바꿈으로 이은 글, 옛 '지금 상황'과 같은 자료라 옛 앱 · 다른 기기와 맞물림).
 * 읽을 땐 bgl과 story가 같으면 bgl, 다르면(옛 앱이 story만 고침) story를 기준으로 다시 만들고 같은 글의 색 · 보고 표시는 살림.
 * 이슈 = 머리줄의 it.bgl. 한 칸 안 줄바꿈은 \u2028 */
function sjStoryLines(c) { return String(c.story || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
function sjStorySave(c, L) { var v = L.join('\n'); if ((c.story || '') === v) return false; c.story = v; touch('cases', c); return true; }
function sjIn(t) { return String(t).replace(/\u2028/g, '\n'); }
function sjOut(v) { return keepText(v).split('\n').join('\u2028'); }
function sjIsItem(o) { return !!o && o.caseId != null; }
function sjIsCo(o) { return !!o && IX.company[o.id] === o; }   // 업체 배경(사용자 12/17): 업체 줄의 bgl. story는 PO · 항차에만
function sjOwner(id) { return IX.cs[id] || IX.item[id] || IX.company[id] || null; }
function sjBg(o) {
  var cp = function (x) { var r = { t: String(x.t) }; if (x.urg) r.urg = x.urg; if (x.rep) r.rep = x.rep; if (x.rt) { r.rt = String(x.rt); r.rb = String(x.rb || ''); } if (x.lv > 0) r.lv = Math.min(3, x.lv | 0); return r; };   // rt · rb = 보고용 글 · 고칠 때의 판 글
  var B = Array.isArray(o.bgl) ? o.bgl.filter(function (x) { return x && String(x.t || '').trim(); }) : [];
  if (sjIsItem(o) || sjIsCo(o)) return B.map(cp);
  var S = sjStoryLines(o);
  if (B.map(function (x) { return String(x.t).trim(); }).join('\n') === S.join('\n')) return B.map(cp);
  var used = {};
  return S.map(function (t) { for (var i = 0; i < B.length; i++) if (!used[i] && String(B[i].t).trim() === t) { used[i] = 1; var r = cp(B[i]); r.t = t; return r; } return { t: t }; });
}
/* 배경 줄 하위 항목(사용자 12/17 "모든 곳에 하위 항목"): 줄마다 lv(0~3). 하위 = 바로 뒤에 이어지는 lv가 더 큰 줄들 */
function sjBgSpan(L, i) { var n = 1, lv = (L[i] && L[i].lv) || 0; while (i + n < L.length && ((L[i + n].lv || 0) > lv)) n++; return n; }
function sjBgRemove(L, i) {   // 한 줄만 지움: 딸린 하위는 한 단계 위로(원래 앱 줄 하위 규칙과 같음)
  var n = sjBgSpan(L, i), lv = (L[i] && L[i].lv) || 0;
  for (var k = i + 1; k < i + n; k++) { var v = (L[k].lv || 0) - 1; if (v > 0) L[k].lv = v; else delete L[k].lv; }
  L.splice(i, 1); return lv;
}
function sjBgSave(o, L) {
  var nb = L.filter(function (x) { return x && x.t; }).map(function (x) { var r = { t: x.t }; if (x.urg) r.urg = x.urg; if (x.rep) r.rep = x.rep; if (x.rt) { r.rt = x.rt; r.rb = x.rb || ''; } if (x.lv > 0) r.lv = Math.min(3, x.lv | 0); return r; });
  var st = nb.map(function (x) { return x.t; }).join('\n');
  var noSt = sjIsItem(o) || sjIsCo(o);
  if (JSON.stringify(nb) === JSON.stringify(o.bgl || []) && (noSt || (o.story || '') === st)) return false;
  o.bgl = nb; if (!noSt) o.story = st;
  touch(sjIsItem(o) ? 'items' : sjIsCo(o) ? 'companies' : 'cases', o); return true;
}
/* 급한 정도: 배경 줄의 색도 건 · 장비 점에 올라감 (끝난 이슈는 빼고) */
function sjUrgExtra(c) {
  var eff = '';
  sjBg(c).forEach(function (x) { eff = urgMax(eff, urgOwn(x)); });
  sjTops(c.id).forEach(function (t) { if (!t.ended && sjIsHead(t)) sjBg(t).forEach(function (x) { eff = urgMax(eff, urgOwn(x)); }); });
  return eff;
}
/* 이 건 · 장비의 이슈 (머리줄), 끝난 것 / 안 끝난 것 */
function sjHeads(cid, ended) { return sjTops(cid).filter(function (t) { return sjIsHead(t) && !!t.ended === !!ended; }); }
function sjLoose(cid) { return sjTops(cid).filter(function (t) { return !sjIsHead(t); }); }
/* 이슈 통째로(머리 + 그 아래 전부) */
function sjIssueAll(h) { return [h].concat(subTree(h)); }
function sjToday() { return ymd(now()); }
/* 플랜 B → 만약 줄 (수주 앱만): 옛 it.planb 글을 그 줄의 만약 줄로 옮김(한 자료로). 자료가 바뀌므로 옮기기 전 원래 자료 전체를
 * 'sj_doc_backup_YYYYMMDD'(구글 계정이면 뒤에 :계정)에 그대로 보관 — 그날 첫 것만 남김. 보관을 못 하면 옮기지 않음(옛 모양대로 보임).
 * 새 줄 id는 원래 줄 id + 글로 정해짐 → 두 기기가 따로 옮겨도 같은 줄 하나로 합쳐짐 */
function sjHash(s) { var a = 2166136261, b = 5381; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = (Math.imul(b, 33) + c) >>> 0; } return a.toString(36) + b.toString(36); }
function sjPlanbRaw(it) { return (it && it.planb || []).filter(function (x) { return x && String(x).trim(); }); }
function sjMigrate() {
  if (!doc || !doc.items) return false;
  var todo = doc.items.filter(function (it) { return !it.del && sjPlanbRaw(it).length; });
  if (!todo.length) return false;
  var w = who(), bk = 'sj_doc_backup_' + ymd(now()).replace(/-/g, '') + (w === 'local' ? '' : ':' + w);
  if (lsGet(bk, null) == null && !lsSet(bk, doc)) return false;
  var ids = {}; doc.items.forEach(function (r) { ids[r.id] = r; });
  todo.forEach(function (it) {
    var seen = {};
    sjPlanbRaw(it).forEach(function (t, k) {
      t = String(t).trim(); seen[t] = (seen[t] || 0) + 1;
      var id = 'pb-' + sjHash(it.id + '\n' + t + '\n' + seen[t]);
      if (ids[id] && !ids[id].del) return;   // 다른 기기에서 이미 옮김
      var x = { id: id, caseId: it.caseId, stepId: '', text: t, side: 'me', who: '', due: 0, day: 0, wk: '', after: '', parent: it.id, kind: 'if', c: (it.c || 0) + k + 1, m: (it.c || 0) + k + 1 };
      if (ids[id]) { var old = ids[id]; Object.keys(old).forEach(function (q) { delete old[q]; }); Object.assign(old, x); put('items', old); } else { put('items', x); ids[id] = x; }
    });
    it.planb = []; put('items', it);
  });
  lsSet(docKey(), doc);
  return true;
}

/* ───────── 신규 수주 판: 이슈 묶음 (SJ에서만) ─────────
 * 칸 머리: 배경 | (순서 기둥) | ← 내부 회신 대기 | 내 차례 | 고객 회신 대기 →
 * PO · 항차 카드 = 머리 한 줄(이름 · 단계 · 대수 · 납기) + 맨 위 묶음(PO · 항차 배경 | 이슈 없는 줄 · ◇ 새 이슈 입력) + 이슈 묶음들.
 * 이슈 묶음 = 옅은 홈 하나: 머리(◆ 일어난 일 · 날짜 · 글 · 진행 막대 · 지금 누구 차례) + 왼쪽 이슈 배경 + 가운데 순서 기둥 + 오른쪽 세 칸.
 * 한 층 = 격자 한 줄, 줄은 자기 칸(누구 차례)에. 만약 = 기둥에서 점선 가지 + 마름모, 그 아래 줄 */
ui.sjf = { fold: {}, bgAll: false, ifHide: false, tab: 'pan', endOpen: {}, bgOpen: {} };
if (SJ) (function () { var s = lsGet('sj_sjui', null); if (s && typeof s === 'object') { ui.sjf.fold = s.fold && typeof s.fold === 'object' ? s.fold : {}; ui.sjf.bgAll = !!s.bgAll; ui.sjf.ifHide = !!s.ifHide; ui.sjf.more = s.more && typeof s.more === 'object' ? s.more : {}; ui.sjf.apAll = !!s.apAll; ui.sjf.apOpen = s.apOpen && typeof s.apOpen === 'object' ? s.apOpen : {}; ui.sjf.apOff = !!s.apOff; ui.sjf.mtf = s.mtf && typeof s.mtf === 'object' ? s.mtf : {}; } })();
function sjSaveUi() { lsSet('sj_sjui', { fold: ui.sjf.fold, bgAll: ui.sjf.bgAll, ifHide: ui.sjf.ifHide, more: ui.sjf.more || {}, apAll: !!ui.sjf.apAll, apOpen: ui.sjf.apOpen || {}, apOff: !!ui.sjf.apOff, mtf: ui.sjf.mtf || {}, pv: 1 }); }
var SJC = { 'in': 5, me: 7, cu: 9 }, SJ_COLS = ['in', 'me', 'cu'];
/* 창 폭에 따른 판 모양 (명세 5-7): w = 넓음(배경 = 왼쪽 칸) · nb = 1560 이하(배경 = 이슈 머리 밑 가로 띠) · ph = 폰 700 이하(한 줄로 세우기) */
function sjLay() { var w = window.innerWidth; return w <= 700 ? 'ph' : w / curZoom() <= 1560 ? 'nb' : 'w'; }
ui.sjLay = '';
function sjMainCls() { var l = ui.sjLay = sjLay(); return ' sj' + (l !== 'w' ? ' nb' : '') + (l === 'ph' ? ' ph' : '') + (apOn() ? ' ap' : ''); }
function sjBgN() { return sjLay() === 'w' ? 3 : 1; }   // 접힌 배경에서 늘 보이는 줄 수 (색 · 보고 표시한 줄은 따로 늘 보임)
if (SJ) window.addEventListener('resize', function () { if (!mode || ui.tab !== 'board' || !ui.sjLay || sjLay() === ui.sjLay) return; if (typing()) pendingRender = true; else render(); });
var SJ_X0 = 13, SJ_XS = 11;   // 순서 기둥: 원 가운데 x, 만약 한 단계마다 오른쪽으로

/* ── 카드 머리 한 줄 ── */
function sjCrowHtml(c, full) {
  var lot = isLot(c) && parentOf(c), kids = !isLot(c) ? lotsOfOrder(c) : [], voy = c.kind === 'voy', folded = isFolded(c);
  var nm = ui.editCase === c.id ? '<textarea rows="1" class="inp cedit autoh' + (ui.newCase === c.id ? ' cnew' : '') + '" data-fk="cedit" data-c="caseRename" data-e="caseRenameDone" data-case="' + c.id + '"' + (ui.newCase === c.id ? '' : ' placeholder="이름을 여기에 입력하세요"') + ' aria-label="이름">' + esc(c.name) + '</textarea>'
    : '<strong class="nm" title="' + esc(caseTitle(c)) + '">' + (c.name ? esc(c.name) : '<span class="iph">—</span>') + '</strong>';
  var tools = '';
  if (c.closed) tools = '<span class="ctools on"><button type="button" class="ctool" data-a="caseReopen" data-id="' + c.id + '">다시 열기</button></span>';
  else if (!folded) tools = '<span class="ctools">' + (lot ? '' : voy ? '<button type="button" class="ctool" data-a="lotAdd" data-id="' + c.id + '" title="이 PO 아래에 항차 한 줄 더하기">' + ICO.plus + '항차 추가</button>' : '<button type="button" class="ctool" data-a="newCaseOpen" data-parent="' + c.id + '" title="이 PO 아래에 항차 한 줄 더하기">' + ICO.plus + '항차 추가</button>') +
    '<button type="button" class="ctool" data-a="factOpen" data-case="' + c.id + '" title="메모: 이 줄에서 계속 볼 것">메모</button></span>';
  var del = '';   // 사용자 12/17: 카드 머리(헤딩)는 판에서 못 지움(✕ · 우클릭 삭제 없음). 지우려면 왼쪽 목록에서(Delete · 우클릭)
  var ud = urgDot(urgOfCase(c), 'nmd', 'case', c.id, c.closed);
  /* 사용자 12/17: 판의 제목 자리는 업체 헤딩. 항차가 있는 P\u004f(묶음)는 판에선 가는 띠만(이름은 왼쪽 목록), P\u004f 번호 · 날짜 · 장소 등은 항차(장비) 카드 머리 칸에 */
  var grp = !lot && kids.length > 0;
  var hd, body;
  if (grp) {
    hd = '<div class="sjhd pjgh">' + pmBtn(!folded, 'fold', c.id, '이 PO와 항차') + '<span class="sjnm">' + nm + '</span>' + pjTotHtml(c) + ud + (folded ? '<span class="foldtag">접힘</span>' : '') +   // 사용자 12/17: 이름 바로 옆 '총 n대'(아래 Qty 자동 합계), 그 옆 종류
      '<span class="pjgi">' + pjPoKindSeg(c) + pjStageSeg(c) + ftext(c, 'pjGoal', '목표', 'pjf') + '</span>' + tools + del + '</div>';
    body = folded ? '<div class="fsumw" data-a="fold" data-id="' + c.id + '">' + sjSumText([c].concat(kids)) + '</div>' : euHtml(c) + factsSpot(c, full) + sjBodyHtml(c) + pjHistHtml(c);
  } else {
    hd = '<div class="sjhd">' + (folded ? pmBtn(false, 'fold', c.id, '이 카드') : '') + pjKindSeg(c) + '<span class="sjnm">' + nm + '</span>' + ud + (folded ? '<span class="foldtag">접힘</span>' : '') +
      '<span class="sjinf">' + pjNeed(fnum(c, 'qty', 'Qty.', '대', qtyBare(c.qty))) + pjSplitSeg(c) + (lot ? '' : pjPoKindSeg(c) + ftext(c, 'pjGoal', '목표', 'pjf')) + '</span>' + tools + del + '</div>' + (folded ? '' : pjTilesHtml(c));
    body = folded ? '<div class="fsumw" data-a="fold" data-id="' + c.id + '">' + sjSumText([c]) + '</div>' : euHtml(c) + factsSpot(c, full) + sjBodyHtml(c) + pjHistHtml(c);
  }
  return '<div class="crow sjr' + (ui.sel === c.id ? ' sel' : '') + (lot ? ' lotr' : '') + (folded ? ' cfold' : '') + (c.closed ? ' closed' : '') + (grp ? ' pjgrp' : '') + '" data-a="select" data-id="' + c.id + '">' + hd + body + '</div>';
}
/* 접힌 카드 요약: 지금인 줄을 누구 차례별로 */
function sjSumText(cs) {
  var o = { me: 0, 'in': 0, cu: 0 };
  cs.forEach(function (c) {
    if (c.closed) return;
    sjTops(c.id).forEach(function (t) {
      if (t.ended) return;
      if (sjIsHead(t)) sjState(t).now.forEach(function (x) { o[colKey(x)]++; });
      else [t].concat(subTree(t)).forEach(function (x) { if (!sjDone(x) && !x.ended && !x.fail && (sjRole(x) !== 'if' || sjIfState(x) === 'live')) o[colKey(x)]++; });
    });
  });
  return '<span class="fsum">내 차례 ' + o.me + ' · 내부 ' + o['in'] + ' · 고객 ' + o.cu + '</span>';
}

/* ── 카드 몸통: 맨 위 묶음 + 이슈들 + 끝난 이슈 ── */
function sjBodyHtml(c) {
  var live = !c.closed, h = '<div class="sjbody">' + sjBaseHtml(c, live);
  sjHeads(c.id, false).forEach(function (hd) { h += sjIssueHtml(hd, live); });
  /* 모듈 추가(사용자 12/17 "모듈도 쉽게 추가하고 헤딩에 적을 수 있게"): 모듈들 아래 늘 보이는 단추 → 새 모듈이 생기고 커서는 바로 머리(무슨 일이 벌어졌나)에. 항차 · 항차 없는 PO에 (항차가 있는 PO는 항차마다) */
  if (live && (isLot(c) || !lotsOfOrder(c).length || sjHeads(c.id, false).length > 0)) h += '<button type="button" class="sjmadd" data-a="sjModAdd" data-id="' + c.id + '" title="새 모듈: 무슨 일이 벌어졌는지(머리)부터 쓰고, 그 아래로 할 일 흐름을 이어 가">' + ICO.plus + '모듈 추가<small>무슨 일이 벌어졌는지부터 쓰기</small></button>';
  var ended = sjHeads(c.id, true);
  if (ended.length) {
    var op = !!ui.sjf.endOpen[c.id];
    h += '<button type="button" class="dmore sjendb" data-a="sjEndMore" data-k="' + c.id + '">' + (op ? '끝난 이슈 접기' : '끝난 이슈 ' + ended.length) + '</button>';
    if (op) ended.forEach(function (hd) { h += sjIssueHtml(hd, false); });
  }
  return h + '</div>';
}
/* 맨 위 묶음: 왼쪽 PO · 항차 배경, 오른쪽 이슈 없는 줄(옛 자료) + ◇ 새 이슈 입력 */
/* 이슈 없는 줄이 없으면 홈 없이 카드 바탕에 바로(시안). ◇ 새 이슈 입력은 항차 · 항차 없는 PO에만 (항차가 있는 PO는 항차마다) */
function sjBaseHtml(c, live) {
  var R = sjLooseRows(c), rows = R.rows, has = rows.length > 0 || R.endedN > 0;
  var bgOn = sjCaseBgOn(c); if (!has && !bgOn) return '';
  var g = sjGridHtml({ owner: c, live: live, rows: rows, st: null, inputs: live && has, key: c.id, dia: '', endedN: R.endedN, endKey: c.id + ':l', noBg: !bgOn });
  /* 머리 없는 묶음(옛 줄)도 모듈 하나: 맨 위 머리 칸에 무슨 일이 벌어졌는지 쓰고 Enter → 그 줄들이 그 머리 아래 흐름(1층 · 2층…)이 됨 */
  var hd = has && live ? '<div class="sjih sjih0" data-xcol="h"><span class="sjfb" aria-hidden="true"></span><span class="sjdm o" aria-hidden="true"></span><span class="sjlab">일어난 일</span><textarea rows="1" class="qline autoh sjwq" data-a="noop" data-fk="sw-' + c.id + '" data-case="' + c.id + '" data-e="sjWrap" data-nl="1" placeholder="여기에 입력하세요" aria-label="이 모듈의 머리: 무슨 일이 벌어졌는지 쓰기"></textarea></div>' : '';
  return '<div class="sji sjbase' + (has ? ' sjmod0' : ' sjb0') + (bgOn && sjBg(c).length ? '' : ' sjbe') + (bgOn ? '' : ' sjnobg') + '" data-case="' + c.id + '">' + hd + g + '</div>';
}
/* 층별 보임 규칙(사용자 12/17): 업체 제목 · 업체 배경은 무엇을 고르든 판 맨 위에 늘 같은 모양.
 * PO(견적 포함) · 항차의 배경은 왼쪽 목록에서 그 PO(나 그 아래 항차)를 골랐을 때만. 업체 · 전체 화면에는 안 섞임 */
function sjCaseBgOn(c) { if (AP_DET) return !(c && c.id === AP_DET); return !!ui.only; }   // 관리표 메인(12/17 밤): 펼친 아래 판은 항차 배경을 늘 보이고, 그 P\u004f 경과는 위 줄에만
function sjCoBgHtml(co) {
  var g = sjGridHtml({ owner: co, live: true, rows: [], st: null, inputs: false, key: co.id, dia: '', endedN: 0, endKey: co.id + ':l', bgLab: '목표' });
  return '<div class="sjcob" data-co="' + co.id + '"><div class="sjbody"><div class="sji sjbase sjb0 sjcoi' + (sjBg(co).length ? '' : ' sjbe') + '" data-co="' + co.id + '">' + g + '</div></div></div>';
}
function sjLooseRows(c) {
  var rows = [], endedN = 0, show = !!ui.sjf.endOpen[c.id + ':l'];
  sjLoose(c.id).forEach(function (x) {
    if (x.ended && !show) { endedN++; return; }
    var r = { t: 'O', cells: { 'in': [], me: [], cu: [] }, all: [x] }; r.cells[colKey(x)].push(x); rows.push(r);
    sjIfRows(x, 1, rows, -1, show);
  });
  return { rows: rows, endedN: endedN };
}
function sjIfRows(x, d, rows, k, show) {
  sjIfs(x).forEach(function (y) {
    if (ui.sjf.ifHide || (y.ended && !show)) return;
    rows.push({ t: 'if', it: y, d: d, k: k, p: x });
    sjIfRows(y, d + 1, rows, k, show);
  });
}
function sjIssueRows(h, st) {
  var rows = [], endedN = 0, show = !!ui.sjf.endOpen[h.id];
  st.L.forEach(function (ly) {
    if (ly.ev) { if (ly.ev.ended && !show) { endedN++; return; } rows.push({ t: 'ev', it: ly.ev }); return; }
    var k = st.T.indexOf(ly), vis = ly.items.filter(function (x) { if (x.ended && !show) { endedN++; return false; } return true; });
    if (!vis.length) return;
    var r = { t: 'L', k: k, n: ly.n, cells: { 'in': [], me: [], cu: [] }, all: vis };
    vis.forEach(function (x) { r.cells[colKey(x)].push(x); });
    rows.push(r);
    vis.forEach(function (x) { sjIfRows(x, 1, rows, k, show); });
  });
  return { rows: rows, endedN: endedN };
}

/* ── 이슈 묶음 ── */
function sjIssueHtml(h, live) {
  var st = sjState(h), fold = !!ui.sjf.fold[h.id] && !h.ended, cls = 'sji' + (fold ? ' sjfold' : '') + (h.ended ? ' sjdone' : '') + (urgOwn(h) ? ' u-' + h.urg : '') + ' st-' + st.st;
  var out = '<section class="' + cls + '" data-id="' + h.id + '">' + sjHeadHtml(h, st, live, fold);
  if (!fold) {
    var R = sjIssueRows(h, st);
    out += sjGridHtml({ owner: h, live: live, rows: R.rows, st: st, inputs: live, key: h.id, head: h, endedN: R.endedN, endKey: h.id });
  }
  return out + '</section>';
}
function sjDateChip(it, cls) {
  var d = parseRdd(it.at || '') || null, t = d && !d.month ? d.t : it.c;
  return '<button type="button" class="sjdate' + (cls ? ' ' + cls : '') + '" data-a="sjDateOpen" data-id="' + it.id + '" title="일어난 날 · 눌러서 고치기">' + (ui.sjDate === it.id ? '' : SJ && d && d.month ? new Date(d.t).getFullYear() + '.' + d.m + '월' : esc(fmtYMD(t))) + '</button>';
}
function sjDateIn(it) {
  return '<input type="text" class="sjdatein" data-fk="sjd-' + it.id + '" data-id="' + it.id + '" data-c="sjDateSet" data-e="blur" value="' + esc(it.at ? dateInText(it.at, now()) : fmtMD(it.c)) + '" placeholder="예: 3/21" aria-label="일어난 날 (예: 3/21)" spellcheck="false" autocomplete="off">';
}
/* 이슈 머리: ∨ 접기 · ◆ 일어난 일 · 날짜 · 글 · (오른쪽) 진행 막대 · 끝난 층/모든 층 · 지금 누구 차례 */
function sjHeadHtml(h, st, live, fold) {
  var T = st.T, cur = st.cur, edit = ui.editItem === h.id;
  var bar = '<span class="sjpb" aria-hidden="true">' + T.map(function (t, i) { return '<i class="' + (i < cur ? 'd' : i === cur ? (st.st === 'blk' ? 'b' : 'n') : '') + '"></i>'; }).join('') + '</span>';
  var prog = T.length ? '<span class="sjprog" title="끝난 층 ' + Math.min(cur, T.length) + ' / 모든 층 ' + T.length + '">' + bar + '<span class="sjpn">' + Math.min(cur, T.length) + '/' + T.length + '</span></span>' : '';
  var nowH = '';
  if (h.ended) nowH = '<span class="sjst0">끝남</span>';
  else if (st.st === 'blk') nowH = '<span class="sjblk">막힘 · 다음 수 없음</span>';
  else if (st.st === 'done') nowH = '<span class="sjok">다 됨</span>';
  else if (st.st === 'now') {
    var seen = {}, chips = '';
    st.now.forEach(function (x) {
      var k = colKey(x), p = personOf(x), key = k + '|' + (p ? p.id : '');
      if (seen[key]) return; seen[key] = 1;
      chips += '<span class="sjw w-' + k + ' ro">' + SJ_SIDE[k] + '</span>' + (p ? '<span class="sjwho">' + esc(p.name) + '</span>' : '');
    });
    nowH = '<span class="sjnow"><span class="sjnl">지금</span>' + chips + '</span>';
  }
  var tx = edit ? '<textarea rows="1" class="inp tedit autoh" data-nl="1" data-fk="tedit" data-c="itemRename" data-e="teditDone" data-id="' + h.id + '" placeholder="무슨 일이 벌어졌는지 쓰고 Enter" aria-label="일어난 일 고치기">' + esc(h.text) + '</textarea>'
    : '<span class="tx" title="' + esc(h.text) + '">' + esc(h.text) + '</span>';
  return '<div class="sjih" data-xcol="h">' +
    (h.ended ? '<span class="sjfb" aria-hidden="true"></span>' : '<button type="button" class="sjfb" data-a="sjFold" data-id="' + h.id + '" aria-expanded="' + !fold + '" title="' + (fold ? '펼치기' : '머리만 남기고 접기') + '" aria-label="' + (fold ? '펼치기' : '접기') + '">' + (fold ? ICO.pmP : ICO.pmM) + '</button>') +
    '<span class="sjdm" aria-hidden="true"></span><span class="sjlab">일어난 일</span>' + (ui.sjDate === h.id ? sjDateIn(h) : sjDateChip(h)) +
    '<div class="ln sjhx' + (edit ? ' editing' : '') + sjLkCls(h) + '" draggable="false"' + (h.ended ? '' : ' data-sdg="1"') + ' data-a="itemOpen" data-id="' + h.id + '">' + tx + '</div>' +
    '<span class="sjhr">' + prog + nowH + '</span>' +
    (TOUCH || !live || h.ended ? '' : sjLinkBtn(h)) + (TOUCH || !live ? '' : '<button type="button" class="xdel" data-a="sjIssueDel" data-id="' + h.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button>') + '</div>';
}

/* ── 격자: 배경 칸 + 순서 기둥 + 세 칸 (맨 위 묶음 · 이슈 같은 함수) ── */
function sjGridHtml(o) {
  var rows = o.rows, st = o.st, n = rows.length, ri = n + 1, h = '', lay = sjLay(), ph = lay === 'ph';
  var extra = (o.inputs ? 1 : 0) + (o.dia ? 1 : 0) + (o.endedN ? 1 : 0);
  /* 지금 층 띠 */
  if (st && (st.st === 'now' || st.st === 'blk')) {
    var a = -1, b = -1; rows.forEach(function (r, i) { if (r.k === st.cur && (r.t === 'L' || r.t === 'if')) { if (a < 0) a = i; b = i; } });
    if (a >= 0) h += '<div class="sjband' + (st.st === 'blk' ? ' blk' : '') + '" style="grid-row:' + (a + 1) + ' / ' + (b + 2) + '" aria-hidden="true"><span class="sjbl2">' + (st.st === 'blk' ? '막힘' : '지금') + '</span></div>';
  }
  h += sjSpineHtml(rows, st, !!o.head);
  rows.forEach(function (r, i) {
    var gr = 'grid-row:' + (i + 1);
    if (r.t === 'ev') { h += '<div class="sjevr" data-xcol="h" style="' + gr + '">' + sjEvHtml(r.it, o.live) + '</div>'; return; }
    if (r.t === 'if') { var k = colKey(r.it); h += '<div class="sjcl" data-xcol="' + (ph ? 'me' : k) + '" style="' + gr + ';grid-column:' + (ph ? '5 / 10' + (r.d > 1 ? ';padding-left:' + Math.min(r.d - 1, 3) * 14 + 'px' : '') : SJC[k]) + '">' + sjTileHtml(r.it, r) + '</div>'; return; }
    if (ph) { h += '<div class="sjcl" data-xcol="me" style="' + gr + ';grid-column:5 / 10">' + (r.all || []).map(function (x) { return sjTileHtml(x, r); }).join('') + '</div>'; return; }   // 폰: 층 하나 = 타일들을 한 줄로 (차례는 타일 딱지로)
    SJ_COLS.forEach(function (k) {
      if (!r.cells[k].length) return;
      h += '<div class="sjcl" data-xcol="' + k + '" style="' + gr + ';grid-column:' + SJC[k] + '">' + r.cells[k].map(function (x) { return sjTileHtml(x, r); }).join('') + '</div>';
    });
  });
  if (o.endedN) { h += '<div class="sjemore" style="grid-row:' + ri + '"><button type="button" class="dmore" data-a="sjEndMore" data-k="' + o.endKey + '">' + (ui.sjf.endOpen[o.endKey] ? '끝난 것 접기' : '끝난 것 ' + o.endedN) + '</button></div>'; ri++; }
  else if (ui.sjf.endOpen[o.endKey] && rows.some(function (r) { return (r.it && r.it.ended) || (r.cells && SJ_COLS.some(function (k) { return r.cells[k].some(function (x) { return x.ended; }); })); })) { h += '<div class="sjemore" style="grid-row:' + ri + '"><button type="button" class="dmore" data-a="sjEndMore" data-k="' + o.endKey + '">끝난 것 접기</button></div>'; ri++; extra++; }
  if (o.inputs) {
    (ph ? ['me'] : SJ_COLS).forEach(function (k) {
      h += '<div class="sjqc" data-xcol="' + k + '" style="grid-row:' + ri + ';grid-column:' + (ph ? '5 / 10' : SJC[k]) + '"><textarea rows="1" class="qline autoh sjql" data-a="noop" data-fk="sq-' + o.key + '-' + k + '" data-case="' + (o.head ? o.head.caseId : o.owner.id) + '" data-h="' + (o.head ? o.head.id : '') + '" data-col="' + k + '" data-e="sjqAdd" data-nl="1" placeholder="여기에 입력하세요" aria-label="' + SJ_SIDE[k] + ' 줄 쓰기"></textarea></div>';
    });
    ri++;
  }
  if (o.dia) { h += '<div class="sjdia" data-xcol="h" style="grid-row:' + ri + '"><span class="sjdm o" aria-hidden="true"></span><textarea rows="1" class="qline autoh sjdq" data-a="noop" data-fk="sd-' + o.dia + '" data-case="' + o.dia + '" data-e="sjEvAdd" data-nl="1" placeholder="여기에 입력하세요" aria-label="일어난 일 추가: 무슨 일이 생겼는지 쓰기"></textarea></div>'; ri++; }
  var nR = Math.max(1, ri - 1);
  if (lay !== 'w') return (o.noBg ? '' : '<div class="sjbgs" data-xcol="s">' + sjBgHtml(o.owner, o.live, true, o.bgLab) + '</div>') + '<div class="sjg" style="grid-template-rows:repeat(' + nR + ',auto)">' + h + '</div>';   // 1560 이하: 배경은 머리 밑 가로 띠
  return '<div class="sjg" style="grid-template-rows:repeat(' + nR + ',auto) minmax(0,1fr)">' +
    (o.noBg ? '' : '<div class="sjbg" data-xcol="s" style="grid-row:1 / span ' + (nR + 1) + '">' + sjBgHtml(o.owner, o.live, false, o.bgLab) + '</div>') + h + '</div>';
}
/* 순서 기둥: 층마다 번호 원(끝남 ✓ 회색 · 지금 남색 · 나중 흰 원 · 안 됨이 있으면 빨간 테), 만약은 점선 가지 + 마름모 */
function sjSpineHtml(rows, st, isIssue) {
  if (!rows.length) return '';
  var seg = rows.map(function () { return {}; }), h = '';
  /* 만약 가지: 윗줄(깊이 d-1)의 가운데에서 내려와 오른쪽으로 꺾여 마름모(깊이 d) */
  rows.forEach(function (r, j) {
    if (r.t !== 'if') return;
    var x = r.d - 1, p = -1;
    for (var i = j - 1; i >= 0; i--) { var q = rows[i]; if (q.t === 'if' ? q.it.id === r.p.id : (q.t === 'L' || q.t === 'O') && SJ_COLS.some(function (k) { return q.cells[k].indexOf(r.p) >= 0; })) { p = i; break; } }
    if (p < 0) return;
    if (x === 0 && isIssue) return;   // 이슈 안 첫 단계 만약은 굵은 기둥에서 바로 꺾임 (세로 점선 없음)
    seg[p][x] = (seg[p][x] || '') + 'b'; for (var m = p + 1; m < j; m++) seg[m][x] = 'f'; seg[j][x] = (seg[j][x] || '') + 't';
  });
  var main0 = -1, main1 = -1;
  if (isIssue) rows.forEach(function (r, i) { if (r.t === 'L' || r.t === 'ev' || (r.t === 'if' && r.d === 1)) { if (main0 < 0) main0 = i; main1 = i; } });
  rows.forEach(function (r, i) {
    var s = '';
    if (isIssue && main0 >= 0 && main1 > main0 && i >= main0 && i <= main1) s += '<i class="sm' + (i === main0 ? ' t' : i === main1 ? ' b' : '') + '"></i>';
    Object.keys(seg[i]).forEach(function (x) { var v = seg[i][x], f = v === 'f' || (v.indexOf('t') >= 0 && v.indexOf('b') >= 0); s += '<i class="sv' + (f ? '' : v.indexOf('t') >= 0 ? ' t' : ' b') + '" style="--x:' + x + '"></i>'; });
    if (r.t === 'L') {
      var cls = r.k < st.cur ? 'd' : r.k === st.cur ? (st.st === 'blk' ? 'b' : 'n') : 'l';
      s += '<b class="sc ' + cls + (st.fails[r.k] ? ' fl' : '') + '">' + (cls === 'd' ? '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2 5 8.6l4.6-5"/></svg>' : r.n) + '</b>';
    } else if (r.t === 'ev') s += '<b class="sev"></b>';
    else if (r.t === 'O') s += '<b class="so"></b>';
    else if (r.t === 'if') { var d = Math.min(r.d, 3), sx = sjIfState(r.it); s += '<i class="sh" style="--d:' + d + '"></i><b class="sdm ' + sx + (r.it.fail && !sjDone(r.it) ? ' fl' : '') + (sjDone(r.it) ? ' dn' : '') + '" style="--d:' + d + '"></b>'; }
    h += '<div class="sjsp" style="grid-row:' + (i + 1) + '"' + (isIssue && r.k >= 0 && r.t !== 'ev' ? ' data-k="' + r.k + '"' : '') + ' aria-hidden="true">' + s + '</div>';
  });
  return h;
}
/* 타일 하나 = 줄 + 그 아래 하위 줄(└)들 */
function sjTileHtml(x, r) {
  var t = lineHtml(x, 'board', { d: 0 });
  var sub = function (y, d) {
    var s = lineHtml(y, 'board', { d: d });
    sjSubs(y).forEach(function (z) { if (!z.ended || ui.sjf.endOpen[(sjHeadOf(z) || {}).id || z.caseId + ':l']) s += sub(z, d + 1); });
    if (ui.add && ui.add.parent === y.id && ui.add.caseId === y.caseId) s += subAddHtml(d + 1);
    return s;
  };
  sjSubs(x).forEach(function (y) { if (!y.ended || ui.sjf.endOpen[(sjHeadOf(y) || {}).id || y.caseId + ':l']) t += sub(y, 1); });
  if (ui.add && ui.add.parent === x.id && ui.add.caseId === x.caseId) t += subAddHtml(1);
  return '<div class="lu' + (x.ended ? ' endd' : '') + '">' + t + '</div>';
}
/* 중간에 일어난 일: ◆ + 날짜 + 글 (체크 없음, 번호 없음) */
function sjEvHtml(it, live) {
  var edit = ui.editItem === it.id;
  return '<span class="sjlab">일어난 일</span>' + (ui.sjDate === it.id ? sjDateIn(it) : sjDateChip(it)) +
    '<div class="ln sjev' + (urgOwn(it) ? ' u-' + it.urg : '') + (edit ? ' editing' : '') + sjLkCls(it) + '" draggable="false"' + ' data-sdg="1"' + ' data-a="itemOpen" data-id="' + it.id + '">' +
    (edit ? '<textarea rows="1" class="inp tedit autoh" data-nl="1" data-fk="tedit" data-c="itemRename" data-e="teditDone" data-id="' + it.id + '" aria-label="일어난 일 고치기">' + esc(it.text) + '</textarea>' : '<span class="tx">' + esc(it.text) + '</span>') +
    (TOUCH || !live ? '' : '<span class="tail"><span class="tg tflow">' + sjLinkBtn(it) + '</span><span class="tsep" aria-hidden="true"></span><button class="xdel" data-a="itDelete" data-id="' + it.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button></span><span class="sjlkw">' + sjLinkBtn(it) + '</span>') + '</div>';
}
/* 연결 중: 이을 수 있는 줄 표시(lineHtml의 lkCls와 같은 규칙) = ◆ 머리줄 · 일어난 일 줄에도 */
function sjLkCls(it) { var LF = ui.linkFrom && IX.item[ui.linkFrom]; return LF ? (LF.id === it.id ? ' lsrc' : LF.caseId === it.caseId ? ' ltgt' + (linked(LF, it) ? ' lon' : '') : '') : ''; }
/* lineHtml(40-board.js)이 수주 앱에서 더 붙이는 것: 줄 모양 · 앞 딱지 · 뒤 딱지 */
function sjLnCls(it) {
  var r = sjRole(it), c = '';
  if (r === 'if') c += ' sjif if-' + sjIfState(it) + (sjIfDepth(it) > 1 ? ' if2' : '');
  if (sjFailed(it)) c += ' sjfail';   // 전역 .fl(단추 모양)과 겹치지 않게
  if (r === 'sub') c += ' sjsub';
  if (it.src === 'c') c += ' apck';   // 관리표: 확인할 것 = 옅은 노랑
  return c;
}
function sjLnPre(it, o) {
  var r = sjRole(it), s = '', ap = o && o.ap;
  if (ap) s += apPre(it, ap);   // 관리표: 번호 원
  if (r === 'if') s += '<span class="sjifc">' + (sjIfDepth(it) > 1 ? '그것도 안 되면' : '만약') + '</span>';
  /* 관리표(사용자 12/17 "저 무채색으로 PIC 지정"): 회색 '내 차례' 딱지 자리 = 무채색 PIC(담당자). 누구 차례는 내부 · 고객 대기일 때만 색 딱지, 바꾸기는 메뉴 */
  if (ap) { var p0 = r === 'sub' ? parentOf2(it) : null, k0 = colKey(it); return s + (k0 !== 'me' && !(p0 && colKey(p0) === k0) ? sjSideChip(it) : '') + apPicHtml(it) + apDeptHtml(it); }
  if (r === 'sub') { var p = parentOf2(it); if (p && colKey(p) === colKey(it)) return s; }   // 하위 줄: 윗줄과 차례가 같으면 딱지 없음(시안). 다를 때만
  return s + sjSideChip(it);
}
function sjLnPost(it, o) {
  var s = '', r = sjRole(it), ap = o && o.ap;
  if (sjFailed(it)) s += '<span class="sjfl">안 됨</span>';
  var h = r === 'seq' || r === 'if' ? sjHeadOf(it) : null, isNow = h && !h.ended && sjState(h).ns[it.id];
  if ((isNow || (r === 'loose' && !sjDone(it) && !it.fail)) && colKey(it) !== 'me' && !it.ended) {
    var n = sjDayN(sjSince(it)); if (n >= 1) s += '<span class="sjdn' + (n >= 3 ? ' am' : '') + '" title="이 줄이 지금이 된 지 ' + n + '일">' + n + '일째</span>';
  }
  if (ap) s += apPost(it, ap);   // 관리표: 시점(빈 할 일은 빨간 '언제?') · 끝낸 날 · 출처
  else if (false && it.due && !sjDone(it)) { var dd = dayDiff(it.due, now()); s += '<span class="sjdue' + (dd < 0 ? ' late' : dd === 0 ? ' td' : '') + '" title="기한">' + (dd === 0 ? '오늘' : esc(fmtMD(it.due))) + '</span>'; }
  var nif = ui.sjf.ifHide ? sjIfs(it).length : 0;
  if (nif) s += '<button type="button" class="sjifn" data-a="sjIfShow" title="만약 줄 보이기">만약 ' + nif + '</button>';
  return s;
}

/* ── 배경 칸 (PO · 항차 · 이슈 같은 모양): 한 줄씩 테두리 칸. 3줄 + '+ N줄 더'. 색 · 보고 표시한 줄은 늘 보임 ── */
function sjBgHtml(o, live, strip, lab, full, one) {   // one = 한 줄 칸(업체 목표, 12/19 밤 사용자 "1줄만"): 적힌 줄이 있으면 새 줄 칸 없음, Enter = 저장만
  if (one) { var hx = sjBgHtml(o, live, strip, lab, true); if (sjBg(o).length) hx = hx.replace(/<textarea rows="1" class="qline[^]*?<\/textarea>/, ''); return hx.replace(/data-e="sjsEnter"/g, 'data-one="1" data-e="sjsEnter"'); }
  var L = sjBg(o), id = o.id, nw = ui.sjNew && ui.sjNew.cid === id ? ui.sjNew.at : -1, nlv = nw >= 0 ? ui.sjNew.lv || 0 : 0, N = strip ? 1 : 3;
  var all = full || ui.sjf.bgAll || !!ui.sjf.bgOpen[id], hid = 0;   // full = 관리표 경과(다 보임)
  var vis = L.map(function (x, i) { var v = all || i < N || !!x.urg; if (!v) hid++; return v; });
  var ro = live ? '' : ' readonly', h = '<div class="sjst' + (strip ? ' sjsts' : '') + '"><span class="sjbl">' + (lab || '배경') + '</span>' + (strip ? '<div class="sjsb">' : '') + (L.length || nw >= 0 ? '<div class="sjstk">' : '');
  L.forEach(function (x, i) {
    if (live && nw === i) h += sjNewBg(id, i, nlv);
    if (!vis[i]) return;
    h += '<div class="sjsr' + (x.urg ? ' u-' + x.urg : '') + (x.lv ? ' sjsub lv' + x.lv : '') + '"' + (x.lv ? ' style="margin-left:' + x.lv * 22 + 'px"' : '') + '><textarea rows="1" class="sjsl autoh" data-fk="sjs-' + id + '-' + i + '" data-id="' + id + '" data-i="' + i + '" data-e="sjsEnter" data-c="sjsSet" data-nl="1" aria-label="배경 ' + (i + 1) + '번째 줄" spellcheck="false"' + ro + '>' + esc(sjIn(x.t)) + '</textarea>' +
      sjsDateBtn(o, i, x, live) + (live && !TOUCH ? '<button type="button" class="xdel sjx" data-a="sjsDel" data-id="' + id + '" data-i="' + i + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">✕</button>' : '') + '</div>';
  });
  if (live && nw === L.length) h += sjNewBg(id, L.length, nlv);
  if (L.length || nw >= 0) h += '</div>';
  if (strip) h += '<div class="sjsf">';   // 띠: '+ N줄 더'와 입력줄을 한 줄에
  if (hid) h += '<button type="button" class="sjmore" data-a="sjBgMore" data-id="' + id + '">+ ' + hid + '줄 더</button>';
  else if (ui.sjf.bgOpen[id] && !ui.sjf.bgAll && L.length > N) h += '<button type="button" class="sjmore" data-a="sjBgMore" data-id="' + id + '">' + N + '줄만</button>';
  if (live) h += '<textarea rows="1" class="qline sjq autoh" data-fk="sjs-' + id + '-n" data-id="' + id + '" data-i="n" data-at="' + L.length + '" data-e="sjsEnter" data-nl="1" placeholder="여기에 입력하세요" aria-label="배경 새 줄" spellcheck="false"></textarea>' +
    (strip ? '' : '<div class="sjadd" data-a="sjsAdd" data-id="' + id + '" aria-hidden="true"></div>');
  return h + (strip ? '</div></div>' : '') + '</div>';
}
function sjNewBg(id, at, lv) { return '<textarea rows="1" class="sjsl sjnew autoh" data-fk="sjs-' + id + '-m" data-id="' + id + '" data-i="n" data-at="' + at + '" data-lv="' + lv + '" data-e="sjsEnter" data-nl="1" placeholder="여기에 입력하세요" aria-label="배경 새 줄" spellcheck="false"' + (lv ? ' style="margin-left:' + lv * 22 + 'px;width:calc(100% - ' + lv * 22 + 'px)"' : '') + '></textarea>'; }
ACT.sjIfShow = function (el, e) { if (e) { e.stopPropagation(); e.preventDefault(); } ui.sjf.ifHide = false; sjSaveUi(); render(); };
ACT.sjBgMore = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); if (ui.sjf.bgOpen[id]) delete ui.sjf.bgOpen[id]; else ui.sjf.bgOpen[id] = 1; render(); };
ACT.sjFold = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var id = el.getAttribute('data-id'); if (ui.sjf.fold[id]) delete ui.sjf.fold[id]; else ui.sjf.fold[id] = 1; sjSaveUi(); render(); };
ACT.sjEndMore = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var k = el.getAttribute('data-k'); if (ui.sjf.endOpen[k]) delete ui.sjf.endOpen[k]; else ui.sjf.endOpen[k] = 1; render(); };

/* ── 쓰기 ── */
/* 순서 줄 · 이슈 없는 줄 끝에 붙이기 (순서를 손으로 바꾼 적 있으면 맨 끝 번호) */
function sjAppendO(it, sibs) {
  var mx = null; sibs.forEach(function (x) { if (x.id !== it.id && x.sjo != null) mx = mx == null ? x.sjo : Math.max(mx, x.sjo); });
  if (mx != null) { if (sibs.some(function (x) { return x.id !== it.id && x.sjo == null; })) { sjRenum(sibs.filter(function (x) { return x.id !== it.id; }).concat([it])); return; } it.sjo = mx + 1; } else delete it.sjo;
}
function sjRenum(list) { list.forEach(function (x, k) { if (x.sjo !== k) { x.sjo = k; touch('items', x); } }); }
function sjNew(caseId, col, text, o) {
  o = o || {};
  var it = newItem(caseId, col === 'me' ? 'me' : 'wait', text, { who: col === 'me' ? '' : col, parent: o.parent || '', noParse: !!o.noParse });
  if (o.kind) it.kind = o.kind;
  if (o.at) it.at = o.at;
  if (o.par) it.par = 1;
  touch('items', it);
  return it;
}
/* 이슈 · 맨 위 묶음의 세 칸 입력줄: Enter = 그 칸에 새 층(이슈) / 새 줄(맨 위), 같은 입력줄에서 이어 쓰기 */
ENT.sjqAdd = function (el) {
  var cid = el.getAttribute('data-case'), hid = el.getAttribute('data-h') || '', col = el.getAttribute('data-col'), text = lineText(el.value);
  if (!text || !IX.cs[cid]) return;
  var h = hid && IX.item[hid]; if (hid && !h) return;
  el.value = ''; ui.focus = window.__noFocus ? '' : el.getAttribute('data-fk');
  change(function () {
    var sibs = h ? sjKids(h).slice() : sjTops(cid).slice(), it = sjNew(cid, col, text, { parent: h ? h.id : '' });
    sjAppendO(it, sibs.concat([it]));
  });
};
/* ◇ 무슨 일이 생겼는지: Enter = 새 이슈(머리줄, 오늘 날짜). 커서는 그 이슈의 내 차례 입력줄로 */
ENT.sjEvAdd = function (el) {
  var cid = el.getAttribute('data-case'), text = lineText(el.value); if (!text || !IX.cs[cid]) return;
  el.value = ''; var it;
  change(function () { it = sjNew(cid, 'me', text, { kind: 'ev', at: sjToday(), noParse: true }); sjAppendO(it, sjTops(cid).concat([it])); });
  if (it && !window.__noFocus) { ui.focus = 'sq-' + it.id + '-me'; render(); }
};
/* + 모듈 추가: 빈 머리(오늘 날짜)가 생기고 바로 쓰기. 비운 채 나가면 사라짐 */
ACT.sjModAdd = function (el, e) {
  if (e) e.stopPropagation();
  var cid = el.getAttribute('data-id'); if (!IX.cs[cid] || IX.cs[cid].closed) return;
  closeFloat();
  change(function () { var it = sjNew(cid, 'me', '', { kind: 'ev', at: sjToday(), noParse: true }); sjAppendO(it, sjTops(cid).concat([it])); ui.editItem = it.id; ui.focus = 'tedit'; });
};
/* 머리 없는 묶음의 머리 칸: Enter = 새 머리(오늘 날짜)를 만들고, 그 묶음의 줄들을 순서 그대로 그 아래 층으로. 커서는 그 모듈의 내 차례 입력줄로 */
ENT.sjWrap = function (el) {
  var cid = el.getAttribute('data-case'), text = lineText(el.value); if (!text || !IX.cs[cid]) return;
  el.value = ''; var h;
  change(function () {
    var L = sjLoose(cid).slice(), heads = sjTops(cid).filter(function (x) { return sjIsHead(x); });
    h = sjNew(cid, 'me', text, { kind: 'ev', at: sjToday(), noParse: true });
    sjRenum([h].concat(heads));
    L.forEach(function (x, k) { x.parent = h.id; delete x.par; x.sjo = k; touch('items', x); });
  }, '머리를 달았어 (Ctrl+Z로 되돌리기)');
  if (h && !window.__noFocus) { ui.focus = 'sq-' + h.id + '-me'; render(); }
};
/* 날짜 칩: 누르면 그 자리에서 날짜 쓰기 (예: 3/21) */
ACT.sjDateOpen = function (el, e) { if (e) { e.stopPropagation(); e.preventDefault(); } var id = el.getAttribute('data-id'); if (!IX.item[id]) return; ui.sjDate = id; ui.focus = 'sjd-' + id; render(); var q = document.querySelector('[data-fk="sjd-' + id + '"]'); if (q) q.select(); };
CHG.sjDateSet = function (el) {
  var it = IX.item[el.getAttribute('data-id')];
  var v = (el.value || '').trim(), s = v ? parseDateIn(v, now(), true) : null;   // 일어난 날 = 지난 날(12월에 1/15 → 올해 1월)
  if (it && v && !s) return dateBad(el, true);   // 이상한 날짜 = 저장 안 함, 칸 그대로(12/20)
  ui.sjDate = ''; if (!it) { render(); return; }
  if (!s || s === it.at) { render(); return; }
  change(function () { it.at = s; touch('items', it); }, '날짜: ' + fmtMD(parseRdd(s).t));
};
document.addEventListener('focusout', function (e) { var el = e.target; if (!SJ || rendering || !el.classList || !el.classList.contains('sjdatein')) return; setTimeout(function () { if (document.activeElement === el || ui.sjDate !== el.getAttribute('data-id')) return; CHG.sjDateSet(el); }, 0); });

/* ── 지우기 · 끝 ── */
/* 수주 앱의 줄 지우기 = 그 줄 + 딸린 하위 · 만약 전부 (✕에 올렸을 때 빨간 테 범위와 같음). 머리줄이면 이슈 통째로. Ctrl+Z로 그대로 */
function sjRemove(it) {
  var all = [it].concat(subTree(it));
  all.forEach(function (x) { x.del = 1; touch('items', x); });
  if (ui.openItem === it.id) ui.openItem = ''; ui.pop = null; ui.editItem = '';
}
ACT.sjIssueDel = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { sjRemove(it); }, '이슈를 지웠어 (Ctrl+Z로 되돌리기)'); };
if (SJ) {
  ACT.itDelete = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { sjRemove(it); }, '줄을 지웠어' + (it.text ? ': ' + it.text : '') + ' (Ctrl+Z로 되돌리기)'); };
  /* 끝: 줄이면 그 줄 + 딸린 것, 머리줄이면 이슈 통째로 '끝난 것'으로 */
  ACT.itEnd = function (el, e) {
    if (e) e.stopPropagation();
    var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; }
    var t = now(), go = [it].concat(subTree(it));
    change(function () { go.forEach(function (x) { if (!x.ended) { x.ended = t; touch('items', x); } }); }, sjIsHead(it) ? '이슈를 끝난 것으로 옮겼어' : '끝난 것으로 옮겼어');
  };
  /* 체크: 됨 ↔ 아직. 안 됨인 줄의 체크 칸을 누르면 아직으로 */
  var sjItemDone0 = CHG.itemDone;
  CHG.itemDone = function (el) {
    var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
    if (it.fail && !sjDone(it)) { change(function () { delete it.fail; delete it.failAt; touch('items', it); }, '아직으로 돌렸어'); return; }
    if (el.checked) { change(function () { setSide(it, 'done', '끝'); delete it.fail; delete it.failAt; if (ui.openItem === it.id) ui.openItem = ''; }, '됨: ' + it.text); return; }
    sjItemDone0(el);
  };
  /* 다시 열기(끝난 줄 펼친 뒤 '끝' 풀기): 끝난 것에서 꺼내기 */
}
/* ✕에 올렸을 때 빨간 테: 그 줄 + 딸린 하위 · 만약 (머리줄이면 이슈 묶음째) */
function sjDelEls(id) {
  var it = IX.item[id]; if (!it) return [];
  if (sjIsHead(it)) { var s = document.querySelector('.bd .sji[data-id="' + id + '"]'); return s ? [s] : []; }
  var out = [];
  [it].concat(subTree(it)).forEach(function (x) { [].forEach.call(document.querySelectorAll('.bd .ln[data-id="' + x.id + '"]'), function (ln) { out.push(ln); }); });
  return out;
}
/* 검사용: 이슈 상태를 밖에서 읽기 (읽기만) */
if (SJ) window.__sjState = function (id) { var h = IX.item[id]; if (!h) return null; var s = sjState(h); return { cur: s.cur, st: s.st, n: s.T.length, now: s.now.map(function (x) { return x.id; }) }; };

/* ───────── 사람 목록 · 회신 대기 줄의 '누구' · '방식' ─────────
 * 사람은 한 번만 적어 둠: people = { id, name, dept, side('in' 우리 회사 | 'cu' 고객), companyId(고객일 때), last(마지막으로 고른 시각) }
 * 회신 대기 줄은 it.pids(사람 여러 명, 옛 자료는 it.pid) · it.how(방식)만 가짐. 부서를 고치면 모든 줄에 같이 바뀜.
 * 고르기는 줄 바로 밑 작은 칸(창 없음): 치는 순간 목록이 좁혀지고, 최근에 고른 사람이 맨 위. 없는 이름은 Enter로 바로 추가. */
var HOWS = [{ k: 'mail', t: '메일' }, { k: 'pum', t: '품의' }, { k: 'call', t: '전화' }, { k: 'meet', t: '회의' }, { k: 'etc', t: '기타' }];
function howName(k) { for (var i = 0; i < HOWS.length; i++) if (HOWS[i].k === k) return HOWS[i].t; return ''; }
/* 한 줄에 담당자 여러 명: it.pids = [id…]. 옛 자료 it.pid(한 명)도 그대로 읽음 */
function pidsOf(it) { if (!it) return []; var a = it.pids && it.pids.length ? it.pids : it.pid ? [it.pid] : []; return a.filter(function (id) { return IX.person[id]; }); }
function setPids(it, a) { var u = []; a.forEach(function (id) { if (u.indexOf(id) < 0) u.push(id); }); if (u.length) it.pids = u; else delete it.pids; delete it.pid; touch('items', it); }
function personOf(it) { var a = pidsOf(it); return a.length ? IX.person[a[0]] : null; }
function personLabel(p) { return p ? p.name + (p.dept ? ' · ' + p.dept : '') : ''; }
/* 담당자 · 방식은 모든 줄에 같게 (내부 · 내 차례 · 고객, 띠 안 · 독립 · 하위 · 체크된 줄). 사람 고르는 범위만 칸 따라: 내부 칸 = 우리, 고객 칸 = 그 업체, 내 차례 = 둘 다 */
function pSide(it) { var k = colKey(it); return k === 'in' || k === 'cu' ? k : ''; }
function isWaitLine(it) { var s = showSide(it); return s === 'wait' || (s === 'done' && it.prev === 'wait'); }
/* 이 줄에 맞는 사람들: 내부 칸이면 우리 회사, 고객 칸이면 그 업체. 최근에 고른 순 */
function peopleFor(it) {
  var c = IX.cs[it.caseId], side = pSide(it);
  return Object.keys(IX.person).map(function (k) { return IX.person[k]; }).filter(function (p) {
    var cuOk = p.side === 'cu' && (!c || p.companyId === c.companyId);
    return side === 'in' ? p.side === 'in' : side === 'cu' ? cuOk : p.side === 'in' || cuOk;   // 내 차례 줄: 내부 + 이 업체 사람 모두
  }).sort(function (a, b) { return (b.last || 0) - (a.last || 0) || a.name.localeCompare(b.name); });
}
function pMatch(p, q) { q = q.replace(/\s+/g, '').toLowerCase(); return !q || (p.name + (p.dept || '')).replace(/\s+/g, '').toLowerCase().indexOf(q) >= 0; }
/* 줄 글 옆에 붙는 딱지 두 개. 정한 건 늘 보이고, 안 정한 건 줄에 올렸을 때만 (지저분하지 않게) */
function pwHtml(it) {
  var ps = pidsOf(it), h = howName(it.how), done = showSide(it) === 'done';
  if (!ps.length && !h) return '';
  var shown = ps.length > 3 ? ps.slice(0, 2) : ps, more = ps.length - shown.length;
  return '<span class="pw">' +
    (h ? '<button type="button" class="how on" data-a="howPick" data-id="' + it.id + '" title="회신 방식 바꾸기">' + h + '</button>' : '') +
    shown.map(function (pid) { var p = IX.person[pid]; return '<span class="whow"><button type="button" class="who on' + pColCls(p) + '" data-a="pPick" data-id="' + it.id + '" title="' + esc(personLabel(p)) + ' · 눌러서 담당자 더하기 · 바꾸기">' + esc(personLabel(p)) + '</button>' + (done ? '' : '<button type="button" class="wx" data-a="pOut" data-id="' + it.id + '" data-p="' + pid + '" title="이 줄에서만 빼기" aria-label="' + esc(p.name) + ' 이 줄에서 빼기">✕</button>') + '</span>'; }).join('') +
    (more ? '<button type="button" class="who on more" data-a="pPick" data-id="' + it.id + '" title="' + esc(ps.slice(2).map(function (x) { return personLabel(IX.person[x]); }).join(', ')) + '">+' + more + '</button>' : '') +
    '</span>';
}
/* 줄 밑에 열리는 칸 */
function pwBoxHtml(it) {
  if (ui.howPick === it.id) {
    return '<div class="pbox hbox" data-a="noop">' + HOWS.map(function (o) { return '<button type="button" class="hopt' + (it.how === o.k ? ' on' : '') + '" data-a="howSet" data-id="' + it.id + '" data-v="' + o.k + '">' + o.t + '</button>'; }).join('') +
      (it.how ? '<button type="button" class="hopt clr" data-a="howSet" data-id="' + it.id + '" data-v="">빼기</button>' : '') + '</div>';
  }
  if (ui.pPick !== it.id) return '';
  var side = whoOf(it), c = IX.cs[it.caseId], co = c && IX.company[c.companyId];
  return '<div class="pbox" data-a="noop">' +
    '<input class="inp pq" data-fk="pq" data-i="pFilter" data-e="pEnter" data-id="' + it.id + '" autocomplete="off" placeholder="이름 직급 / 팀" title="여러 명은 쉼표로 (예: 김철수 과장 / 구매팀, 이영희)" aria-label="담당자 이름">' +
    '<div class="plist" id="plist">' + pListHtml(it, '') + '</div>' +
    (pidsOf(it).length ? '<div class="prow"><button type="button" class="btn sm" data-a="pClear" data-id="' + it.id + '">담당자 모두 빼기</button></div>' : '') + '</div>';
}
function pListHtml(it, q) {
  var ps = peopleFor(it).filter(function (p) { return pMatch(p, q); }).slice(0, 8);
  var mine = pidsOf(it);
  if (q.indexOf(',') >= 0) return '<div class="pnone">+ ' + q.split(',').map(function (x) { var r = pParse(x); return r.name ? esc(r.name) + (r.dept ? ' · ' + esc(r.dept) : '') : ''; }).filter(Boolean).join(', ') + '</div>';
  if (!ps.length) return q ? '<div class="pnone">+ ' + esc(pParse(q).name) + (pParse(q).dept ? ' · ' + esc(pParse(q).dept) : '') + '</div>' : '';
  return ps.map(function (p, i) { return '<div class="popw"><button type="button" class="popt' + (i === 0 && q ? ' top' : '') + (mine.indexOf(p.id) >= 0 ? ' on' : '') + '" data-a="pSet" data-id="' + it.id + '" data-p="' + p.id + '"><b>' + esc(p.name) + '</b>' + (p.dept ? '<span>' + esc(p.dept) + '</span>' : '') + '</button>' +
    '<button type="button" class="pdx" data-a="pDel" data-id="' + it.id + '" data-p="' + p.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="' + esc(p.name) + ' 삭제하기">✕</button></div>'; }).join('');
}
/* "김철수 과장 / 구매팀", "김철수 · 구매팀" → 이름 + 팀. 쉼표는 여러 사람 */
function pParse(q) { var m = String(q).trim().split(/\s*[\/·]\s*/); return { name: (m[0] || '').trim(), dept: m.slice(1).join(' ').trim() }; }
/* PIC · 담당자 고르기 = 딱지 옆에 뜨는 작은 창(사용자 12/18 "옆에 하나 띄워 줘. 한 줄은 내용, 한 줄은 색상. 그리고 저장"). 두 앱 같은 창.
 * 1줄 이름(쉼표 = 여러 명, 치는 대로 아래 목록이 좁혀지고 누르면 그 이름) · 2줄 색(기본 무채색) · [저장] = Enter. 색은 사람마다 기억(people.color) → 같은 이름은 어디서나 같은 색 */
var PCOLS = [['', '무채색'], ['red', '빨강'], ['orange', '주황'], ['yellow', '노랑'], ['green', '초록'], ['teal', '청록'], ['blue', '파랑'], ['violet', '보라'], ['pink', '분홍']];
function pColCls(p) { return p && p.color && PCOLS.some(function (o) { return o[0] === p.color; }) ? ' pcx pc-' + p.color : ''; }
function pPrefill(it) { return pidsOf(it).map(function (id) { var p = IX.person[id]; return p.name + (p.dept ? ' / ' + p.dept : ''); }).join(', '); }
ACT.pPick = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  if (ui.pop && ui.pop.type === 'pic' && ui.pop.id === it.id) { ui.pop = null; render(); return; }
  ui.howPick = ''; ui.mailIt = ''; ui.editItem = ''; ui.pPick = '';
  var r = el.getBoundingClientRect(), ps = pidsOf(it), p0 = ps.length ? IX.person[ps[0]] : null, W = 320;
  var x = r.right + 8 + W < window.innerWidth ? r.right + 8 : Math.max(8, r.left - W - 8);   // 딱지 옆(오른쪽, 자리가 없으면 왼쪽)
  ui.pop = { type: 'pic', id: it.id, x: x, y: Math.max(8, r.top - 8), ay: r.top, q: pPrefill(it), col: p0 ? p0.color || '' : '', colSet: false };
  ui.focus = 'pcin'; render();
  var q = document.querySelector('.picpop [data-fk="pcin"]'); if (q) q.select();   // 바로 치면 바꾸기, End 뒤 쉼표 = 더하기
};
function picPopHtml() {
  var P = ui.pop, it = IX.item[P.id]; if (!it) return '';
  var lab = SJ ? 'PIC' : '담당자';
  var sw = function (o) { var on = (P.col || '') === o[0]; return '<button type="button" class="pcs' + (o[0] ? ' pcx pc-' + o[0] : ' pc0') + (on ? ' on' : '') + '" data-a="picCol" data-v="' + o[0] + '" aria-pressed="' + on + '" title="' + o[1] + '" aria-label="' + o[1] + '"></button>'; };
  return '<div class="pop picpop" data-ay="' + (P.ay != null ? P.ay : -1) + '" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px">' +
    '<div class="ph"><b>' + lab + '</b><span class="tx">' + esc(itemText(it)) + '</span></div>' +
    '<div class="pcr"><span class="pcl">이름</span><input class="inp pcin" data-fk="pcin" data-i="picQ" data-e="picSave" data-id="' + it.id + '" value="' + esc(P.q || '') + '" autocomplete="off" spellcheck="false" placeholder="이름 직급 / 팀 (여러 명은 쉼표)" aria-label="' + lab + ' 이름"></div>' +
    '<div class="plist pclist" id="plist">' + picListHtml(it, P.q || '') + '</div>' +
    '<div class="pcr"><span class="pcl">색</span><span class="pcsw" role="group" aria-label="색">' + PCOLS.map(sw).join('') + '</span></div>' +
    '<div class="pcact">' + (pidsOf(it).length ? '<button type="button" class="btn sm" data-a="picClear" data-id="' + it.id + '">' + lab + ' 빼기</button>' : '') +
    '<button type="button" class="btn sm pri" data-a="picSave" data-id="' + it.id + '">저장</button></div></div>';
}
function picSeg(q) { var a = String(q || '').split(','); return a[a.length - 1].trim(); }
function picListHtml(it, q) {
  var seg = picSeg(q), ps = peopleFor(it).filter(function (p) { return pMatch(p, seg); }).slice(0, 6);
  if (!ps.length) return seg ? '<div class="pnone">+ 새 이름: ' + esc(pParse(seg).name) + (pParse(seg).dept ? ' · ' + esc(pParse(seg).dept) : '') + '</div>' : '';
  return ps.map(function (p, i) { return '<button type="button" class="popt' + (i === 0 && seg ? ' top' : '') + '" data-a="picPick" data-id="' + it.id + '" data-p="' + p.id + '"><i class="pcd' + (p.color ? ' pcx pc-' + p.color : ' pc0') + '" aria-hidden="true"></i><b>' + esc(p.name) + '</b>' + (p.dept ? '<span>' + esc(p.dept) + '</span>' : '') + '</button>'; }).join('');
}
function picSwatchSync() { var P = ui.pop; document.querySelectorAll('.picpop .pcs').forEach(function (b) { var on = b.getAttribute('data-v') === (P.col || ''); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); }
function picInput() { return document.querySelector('.picpop [data-fk="pcin"]'); }
ACT.picQ = function (el) { var P = ui.pop, it = P && IX.item[P.id]; if (!it) return; P.q = el.value; var b = document.getElementById('plist'); if (b) b.innerHTML = picListHtml(it, el.value); };
ACT.picCol = function (el, e) { if (e) e.stopPropagation(); var P = ui.pop; if (!P || P.type !== 'pic') return; P.col = el.getAttribute('data-v') || ''; P.colSet = true; picSwatchSync(); var q = picInput(); if (q) focusQuiet(q); };
ACT.picPick = function (el, e) {
  if (e) e.stopPropagation(); var P = ui.pop, it = P && IX.item[P.id], p = IX.person[el.getAttribute('data-p')], q = picInput(); if (!it || !p || !q) return;
  var a = q.value.split(','); a[a.length - 1] = (a.length > 1 ? ' ' : '') + p.name + (p.dept ? ' / ' + p.dept : ''); q.value = a.join(','); P.q = q.value;
  if (a.length === 1 && !P.colSet) P.col = p.color || '';   // 한 사람이면 그 사람 색을 보여 줌
  picSwatchSync(); ACT.picQ(q); focusQuiet(q); q.setSelectionRange(q.value.length, q.value.length);
};
/* "김철수 / 구매팀, 이영희" → 사람들(없으면 새로). 이름이 같으면(띄어쓰기 무시) 그 사람, 한 사람만 쓰고 딱 맞는 이름이 없으면 가장 비슷한 사람 */
function pResolve(it, q) {
  var all = peopleFor(it), c = IX.cs[it.caseId], side = pSide(it) || 'in', add = [], made = [], fixed = [];
  var parts = String(q || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
  parts.forEach(function (x) {
    var pr = pParse(x); if (!pr.name) return;
    var same = all.filter(function (p) { return p.name.replace(/\s+/g, '') === pr.name.replace(/\s+/g, '') && (!pr.dept || !p.dept || p.dept === pr.dept); })[0];
    var hit = same || (pr.dept || parts.length > 1 ? null : all.filter(function (p) { return pMatch(p, x); })[0]);
    if (hit) { if (pr.dept && !hit.dept) fixed.push([hit, pr.dept]); if (add.indexOf(hit) < 0) add.push(hit); return; }
    var p = { id: uid(), name: pr.name, dept: pr.dept, side: side, companyId: side === 'cu' && c ? c.companyId : '', last: 0 };
    made.push(p); add.push(p);
  });
  return { add: add, made: made, fixed: fixed };
}
ACT.picSave = function (el, e) {
  if (e) e.stopPropagation(); var P = ui.pop, it = P && P.type === 'pic' && IX.item[P.id], q = picInput(); if (!it) return;
  var R = pResolve(it, q ? q.value : P.q), col = P.col || '', colSet = P.colSet;
  ui.pop = null;
  change(function () {
    R.made.forEach(function (p) { put('people', p); });
    R.fixed.forEach(function (f) { f[0].dept = f[1]; touch('people', f[0]); });
    R.add.forEach(function (p) { p.last = now(); if (colSet) { if (col) p.color = col; else delete p.color; } touch('people', p); });
    setPids(it, R.add.map(function (p) { return p.id; }));
  }, R.add.length ? (SJ ? 'PIC: ' : '담당자: ') + R.add.map(personLabel).join(', ') : (SJ ? 'PIC를 뺐어' : '담당자를 뺐어'));
};
ENT.picSave = function (el) { ACT.picSave(el); };
ACT.picClear = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; } change(function () { setPids(it, []); }, SJ ? 'PIC를 뺐어' : '담당자를 뺐어'); };
ACT.howPick = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); ui.pPick = ''; ui.mailIt = ''; ui.editItem = ''; ui.howPick = ui.howPick === id ? '' : id; render(); };
ACT.pClose = function (el, e) { if (e) e.stopPropagation(); ui.pPick = ''; render(); };
ACT.pFilter = function (el) { var it = IX.item[el.getAttribute('data-id')], b = document.getElementById('plist'); if (it && b) b.innerHTML = pListHtml(it, el.value || ''); };
function pAssign(it, p) {
  ui.pPick = '';
  change(function () { setPids(it, pidsOf(it).concat([p.id])); p.last = now(); touch('people', p); }, '담당자: ' + personLabel(p));
}
ACT.pSet = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], p = IX.person[el.getAttribute('data-p')]; if (it && p) pAssign(it, p); };
ACT.pOut = function (el, e) { if (e) { e.stopPropagation(); e.preventDefault(); } var it = IX.item[el.getAttribute('data-id')], pid = el.getAttribute('data-p'); if (!it) return; change(function () { setPids(it, pidsOf(it).filter(function (x) { return x !== pid; })); }); };
ACT.pClear = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; if (!it) return; ui.pPick = ''; change(function () { setPids(it, []); }, '담당자를 뺐어'); };
ENT.pEnter = function (el) {
  var it = IX.item[el.getAttribute('data-id')], q = (el.value || '').trim(); if (!it) return;
  if (!q) { ui.pPick = ''; render(); return; }
  var all = peopleFor(it), c = IX.cs[it.caseId], side = pSide(it) || 'in', add = [], made = [], fixed = [];
  var parts = q.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
  parts.forEach(function (x) {
    var pr = pParse(x); if (!pr.name) return;
    var same = all.filter(function (p) { return p.name.replace(/\s+/g, '') === pr.name.replace(/\s+/g, '') && (!pr.dept || !p.dept || p.dept === pr.dept); })[0];
    var hit = same || (pr.dept || parts.length > 1 ? null : all.filter(function (p) { return pMatch(p, x); })[0]);
    if (hit) { if (pr.dept && !hit.dept) fixed.push([hit, pr.dept]); add.push(hit); return; }
    var p = { id: uid(), name: pr.name, dept: pr.dept, side: side, companyId: side === 'cu' && c ? c.companyId : '', last: 0 };
    made.push(p); add.push(p);
  });
  if (!add.length) return;
  ui.pPick = '';
  change(function () {
    made.forEach(function (p) { put('people', p); });
    fixed.forEach(function (f) { f[0].dept = f[1]; touch('people', f[0]); });
    add.forEach(function (p) { p.last = now(); touch('people', p); });
    setPids(it, pidsOf(it).concat(add.map(function (p) { return p.id; })));
  }, '담당자: ' + add.map(personLabel).join(', '));
};
ACT.howSet = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!it) return;
  ui.howPick = '';
  change(function () { if (v) it.how = v; else delete it.how; touch('items', it); }, v ? '방식: ' + howName(v) : '방식을 뺐어');
};
/* 더보기 › 사람 목록: 이름 · 부서를 한 번에 고침 (고치면 모든 줄에 같이 바뀜) */
ACT.people = function () { closeFloat(); ui.modal = { type: 'people' }; render(); };
function peopleDlgHtml() {
  var ps = Object.keys(IX.person).map(function (k) { return IX.person[k]; });
  var grp = [{ k: 'in', t: '우리 회사' }].concat(companies().map(function (co) { return { k: co.id, t: co.name }; }));
  var body = grp.map(function (g) {
    var xs = ps.filter(function (p) { return g.k === 'in' ? p.side === 'in' : p.side === 'cu' && p.companyId === g.k; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (!xs.length) return '';
    return '<div class="pgrp"><div class="sh">' + esc(g.t) + '</div>' + xs.map(function (p) {
      var n = doc.items.filter(function (it) { return !it.del && pidsOf(it).indexOf(p.id) >= 0; }).length;
      return '<div class="pedit"><input class="inp" data-c="pName" data-p="' + p.id + '" value="' + esc(p.name) + '" aria-label="이름"><input class="inp" data-c="pDept" data-p="' + p.id + '" value="' + esc(p.dept || '') + '" placeholder="부서" aria-label="부서"><span class="mut">줄 ' + n + '</span><button type="button" class="btn sm" data-a="pDel" data-p="' + p.id + '" aria-label="삭제하기">삭제하기</button></div>';
    }).join('') + '</div>';
  }).join('');
  return dlg('사람 목록', body || '', '<span class="sp"></span><button class="btn pri" data-a="closeModal">닫기</button>');
}
CHG.pName = function (el) { var p = IX.person[el.getAttribute('data-p')], v = keepLine(el.value); if (!p || !v || v === p.name) return; change(function () { p.name = v; touch('people', p); }, '이름을 바꿨어'); };
CHG.pDept = function (el) { var p = IX.person[el.getAttribute('data-p')], v = keepLine(el.value); if (!p || v === (p.dept || '')) return; change(function () { p.dept = v; touch('people', p); }, '부서를 바꿨어'); };
/* 사람 지우기: 사람 목록 창 · 담당자 고르는 칸의 ✕ 둘 다. 묻지 않음 (Ctrl+Z). 고르는 칸은 열린 채 */
ACT.pDel = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var p = IX.person[el.getAttribute('data-p')]; if (!p) return;
  if (ui.pPick) ui.focus = 'pq';
  change(function () { p.del = 1; touch('people', p); doc.items.forEach(function (it) { if (pidsOf(it).indexOf(p.id) >= 0 || it.pid === p.id) setPids(it, pidsOf(it).filter(function (x) { return x !== p.id; })); }); }, '지웠어: ' + p.name + ' (Ctrl+Z로 되돌리기)');
};
/* 안 정한 '방식' · '담당자'는 줄에 올렸을 때 뜨는 단추 자리에 (평소엔 자리도 안 차지함) */
/* 꼬리 단추 = 그림(좁은 줄) + 글(넓은 줄). 어느 쪽을 보일지는 줄 폭이 정함(app.css @container) — 자리 · 크기는 마우스와 상관없이 고정 */
var TI = {
  who: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><circle cx="8" cy="5.4" r="2.6"/><path d="M2.8 13.6c.9-2.5 2.8-3.7 5.2-3.7s4.3 1.2 5.2 3.7"/></svg></i>',
  how: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><rect x="2.3" y="3.8" width="11.4" height="8.6" rx="1.6"/><path d="M2.8 4.6 8 8.6l5.2-4"/></svg></i>',
  sub: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 2.8v4.6c0 1.2.9 2.1 2.1 2.1H10"/><path d="M8 7.3l2.2 2.2L8 11.7"/><path d="M12.6 2.6v4M10.6 4.6h4"/></svg></i>',
  l: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M13 8H3m4-4L3 8l4 4"/></svg></i>',
  r: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg></i>',
  cal: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><rect x="2.5" y="3.5" width="11" height="10" rx="1.6"/><path d="M2.5 6.6h11M5.5 2v3M10.5 2v3"/></svg></i>',
  link: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M6.6 9.4l2.8-2.8"/><path d="M7.4 4.6l1.2-1.2a2.6 2.6 0 013.7 3.7l-1.2 1.2"/><path d="M8.6 11.4l-1.2 1.2a2.6 2.6 0 01-3.7-3.7l1.2-1.2"/></svg></i>'
};
/* 수주: 줄에 올리면 뜨는 "연결하기"(사용자 12/17 "연결 버튼 어딨냐 · 직접 잇게"). 누르고 → 이을 줄을 누르면 화살표(원래 앱 linkStart · linkClick 그대로) */
function sjLinkBtn(it) { return '<button type="button" class="lwait sjlk hov" data-a="linkStart" data-id="' + it.id + '" title="연결하기: 누른 다음 이을 줄을 눌러 (이 줄 → 그 줄 화살표 · 이어진 줄을 다시 누르면 끊김 · Esc 취소)" aria-label="연결하기">' + tlab('link', '연결하기') + '</button>'; }
function tlab(ic, t) { return TI[ic] + '<span class="tt">' + t + '</span>'; }
function pwQa(it) {
  return '<button type="button" class="who" data-a="pPick" data-id="' + it.id + '" title="담당자 (여러 명 가능)" aria-label="담당자">' + tlab('who', '+ 담당자') + '</button>' +
    (it.how ? '' : '<button type="button" class="how" data-a="howPick" data-id="' + it.id + '" title="방식: 메일 · 품의 · 전화 · 회의" aria-label="방식">' + tlab('how', '+ 방식') + '</button>');
}

/* ───────── 간단히 보기 (사용자 12/18 손그림: "항차가 얼추 끝나고 간단한 일만 남은 건 자세한 정보 없이, 모니터 한 행에 4개씩 모듈, 밑으로 쭉쭉") ─────────
 * PO마다 c.mini = 1 이면 판의 큰 카드 대신 작은 카드(.mcard)로: 머리 = PO 이름 + 업체 딱지, 몸 = 남은 할 일 번호 목록(1 · 2 · 3), 끝에 쓰는 줄.
 * 사람이 직접 정함(우클릭 "간단히 보기" / "자세히 보기로"). 자동으로 옮기지 않음. 두 앱 다(신규 수주는 카드 몸 = 관리표 할 일 목록 sjMiniList).
 * 줄은 판과 같은 함수(lineHtml) · 같은 칸 묶음(.cell data-side) = 체크 · Enter 다음 칸 · 방향키 · F2 · Delete · 끌기(반투명 + 밀려남) · 우클릭 하위 항목 · 꼬리 단추가 그대로.
 * 칸: 내 차례 줄이 먼저(이름표 없음), 내부 · 고객 회신 대기 줄은 작은 이름표 밑에. 그 PO의 항차(1차 · 2차) 줄은 항차 이름 밑에 이어서. 번호는 카드 안에서 이어짐(하위 항목은 번호 없이 └).
 * 화면: 전체 = 업체별 큰 카드들 아래에 "간단히 보기" 격자(모든 업체), 업체 안 = 그 업체 것만, 왼쪽 목록 "간단히 보기" = 격자만(한 화면 가득).
 * 카드 머리 이름을 누르면 그 PO를 원래 자세한 판으로(왼쪽 목록에서 PO를 누른 것과 같음). 카드 빈 자리 · 머리를 잡고 끌면 같은 업체 안에서 순서 바꾸기 */
function isMini(c) { return !!c && !c.del && !isLot(c) && !!c.mini && !c.closed; }
function inMini(c) { if (!c) return false; var o = isLot(c) ? parentOf(c) : c; return isMini(o); }
function minisOf(coId) { return casesOf(coId, false).filter(isMini); }
function miniAll() { var out = []; companies().forEach(function (co) { out = out.concat(minisOf(co.id)); }); return out; }
function miniOpenN(list) { var n = 0; list.forEach(function (c) { n += openTree([c].concat(lotsOfOrder(c).filter(function (l) { return !l.closed; }))).all; }); return n; }
var ICO_MINI = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.8" width="11" height="2.3" rx="1.1"/><rect x="2.5" y="6.85" width="11" height="2.3" rx="1.1"/><rect x="2.5" y="10.9" width="6.5" height="2.3" rx="1.1"/></svg>';
var MINI_COLS = [['me', 'me', '', ''], ['in', 'wait', 'in', '내부 회신 대기'], ['cu', 'wait', 'cu', '고객 회신 대기']];

/* 한 PO(또는 항차)의 줄: 칸마다 하나의 .cell. 체크한 줄은 그 자리, '끝'으로 치운 줄(ended)은 안 보임 */
function miniLinesHtml(g, no) {
  var ci = caseItems(g.id), open = { 'in': ci.inn, me: ci.me, cu: ci.cu }, doneBy = { 'in': ci.inDone, me: ci.meDone, cu: ci.cuDone };
  var shown = [], S = {};
  MINI_COLS.forEach(function (d) { var k = d[0]; shown = shown.concat(sortItems(open[k].concat(doneBy[k].filter(function (x) { return !x.ended; })))); });
  shown.forEach(function (x) { S[x.id] = x; });
  var up = {}, nested = {};
  shown.forEach(function (x) { var p = parentOf2(x); if (p && S[p.id]) { up[x.id] = p; if (colKey(p) === colKey(x)) nested[x.id] = 1; } });
  var h = '', live = !g.closed;
  var num = function (html) { no.n++; return html.replace('<input type="checkbox"', '<span class="mno" aria-hidden="true">' + no.n + '</span><input type="checkbox"'); };
  var tree = function (x, d) {
    var tie = !d && up[x.id] && !nested[x.id] ? up[x.id] : null, t = lineHtml(x, 'board', { d: d, tie: tie });
    if (!d && !tie) t = num(t);
    shown.forEach(function (y) { if (nested[y.id] && up[y.id].id === x.id) t += tree(y, d + 1); });
    if (ui.add && ui.add.parent === x.id && ui.add.caseId === g.id) t += subAddHtml(d + 1);
    return t;
  };
  MINI_COLS.forEach(function (d) {
    var col = d[0], side = d[1], units = shown.filter(function (x) { return colKey(x) === col && !nested[x.id]; });
    var adding = live && ui.add && !ui.add.parent && ui.add.caseId === g.id && ui.add.side === side && (side === 'me' || (ui.add.who === 'in' ? 'in' : 'cu') === col);
    if (!units.length && !adding) return;
    h += '<div class="cell mcell c-' + col + '" data-side="' + side + '" data-who="' + d[2] + '" data-id="' + g.id + '"' + (d[3] ? ' data-cap="' + d[3] + '"' : '') + '>';
    units.forEach(function (u) { h += '<div class="lu">' + tree(u, 0) + '</div>'; });
    if (adding) h += '<div class="qrow adding">' + addBoxHtml() + '</div>';
    h += '</div>';
  });
  return h;
}
function sjMiniList(c) {
  var R = apUnits(c, false), live = !c.closed, s = R.U.map(function (u) { return apUnitHtml(u, live, R); }).join('');
  var h = '<div class="apl mapl" data-case="' + c.id + '">' + (s ? '<div class="apcol" data-xcol="a1">' + s + '</div>' : '');
  if (live) h += '<div class="apqw" data-xcol="ah"><span class="apnum q" aria-hidden="true">' + (R.n + 1) + '</span><textarea rows="1" class="qline autoh apq" data-a="noop" data-fk="apq-' + c.id + '" data-case="' + c.id + '" data-e="apAdd" data-nl="1" placeholder="여기에 입력하세요" aria-label="할 일 쓰기"></textarea>' + tplBtnHtml(c, 'apq-' + c.id) + '</div>';
  return h + '</div>';
}
function miniLotName(l) { return esc(l.name || '항차') + (l.model ? ' · ' + esc(l.model) : ''); }
function miniCardHtml(c) {
  var co = IX.company[c.companyId], lots = lotsOfOrder(c).filter(function (l) { return !l.closed; }), no = { n: 0 }, body = '';
  if (SJ) body = sjMiniList(c);   // 신규 수주: 관리표의 할 일 목록 그대로(번호 · PIC · 시점 · 위아래 행 추가 · 끌기), 한 단으로
  else {
    [c].concat(lots).forEach(function (g) { var x = miniLinesHtml(g, no); if (g !== c && x) body += '<div class="mlot" data-id="' + g.id + '">' + miniLotName(g) + '</div>'; body += x; });
    if (!body) body = '<div class="mnone">남은 할 일 없음</div>';
  }
  var nm = ui.editCase === c.id ? '<textarea rows="1" class="inp cedit autoh mnmin" data-fk="cedit" data-c="caseRename" data-e="caseRenameDone" data-case="' + c.id + '" placeholder="PO 번호를 쓰고 Enter (예: PO 2412)" aria-label="PO 이름">' + esc(c.name) + '</textarea>'
    : '<button type="button" class="mnm" data-a="goCase" data-id="' + c.id + '" title="' + esc(caseTitle(c)) + ' · 누르면 자세히 보기">' + esc(c.name || '이름 없음') + '</button>';
  return '<div class="mcard' + (ui.miniHi === c.id ? ' mhi' : '') + '" data-id="' + c.id + '" data-co="' + c.companyId + '">' +
    '<div class="mhd">' + nm + urgDot(urgOfCase(c), 'nmd', 'case', c.id) + (co ? '<button type="button" class="mco" data-a="coMoveOpen" data-id="' + c.id + '" title="업체: ' + esc(co.name) + ' · 누르면 업체 바꾸기">' + esc(co.name) + '</button>' : '') +
    (TOUCH || SJ ? '' : '<button type="button" class="xdel" data-a="caseDelQuick" data-id="' + c.id + '" title="삭제하기 (Ctrl+Z로 되돌리기 · 삭제한 것에 7일 보관)" aria-label="삭제하기">' + ICO.x + '</button>') + '</div>' +
    '<div class="mkbody">' + body + '</div>' +
    (SJ || ui.linkFrom ? '' : '<div class="mq"><textarea rows="1" class="qline autoh" data-a="noop" data-fk="mq-' + c.id + '" data-case="' + c.id + '" data-side="me" data-who="" data-e="qlineSave" data-nl="1" placeholder="여기에 입력하세요" aria-label="' + esc(c.name) + ' 할 일 쓰기"></textarea>' + tplBtnHtml(c, 'mq-' + c.id) + '</div>') +
    '</div>';
}
/* 격자 + 끝에 "+ 새 항목 추가하기".
 * 12/18 사용자 "왜 회사가 intel로 들어가냐?": 새 카드는 언제나 업체를 직접 고름(업체 안 화면 · 업체가 하나뿐이어도 자동으로 안 넣음).
 * 고르는 줄 = 있는 업체 단추 + "새 업체 이름 쓰고 Enter"(없으면 그 이름으로 업체를 만듦). 격자(g)와 왼쪽 목록(r)이 같은 모양 */
/* 12/18 사용자 그림: "어느 업체에?"에 Intel이 두 번 = 이름이 같은 업체가 둘. 이름이 같으면 단추마다 ① ② + PO 수를 붙여 구분(어느 쪽인지 마우스 올리면 정식 이름).
 * 업체를 합치거나 지우진 않음(사용자 자료). 새 업체 이름 칸은 띄어쓰기 · 대소문자만 다른 이름이면 새로 안 만들고 있는 업체로 */
function coNorm(n) { return String(n || '').replace(/\s+/g, ' ').trim().toLowerCase(); }
function coPickLabel(co) {
  var same = companies().filter(function (x) { return coNorm(x.name) === coNorm(co.name); });
  if (same.length < 2) return esc(co.name);
  var k = same.indexOf(co), n = casesOf(co.id).concat(casesOf(co.id, true)).filter(function (c) { return !isLot(c); }).length;
  return esc(co.name) + '<span class="mnk">' + ('①②③④⑤⑥⑦⑧⑨'.charAt(k) || '#' + (k + 1)) + ' · PO ' + n + '개</span>';
}
function coPickTitle(co) { return esc((co.full || co.name) + ' (' + (casesOf(co.id).concat(casesOf(co.id, true)).filter(function (c) { return !isLot(c); }).length) + ')'); }
function miniPickHtml(where) {
  return '<div class="mpick" data-w="' + where + '"><span class="mnewq">어느 업체에?</span>' + companies().map(function (co) { return '<button type="button" class="mnewco" data-a="miniNew" data-co="' + co.id + '" title="' + coPickTitle(co) + '">' + coPickLabel(co) + '</button>'; }).join('') +
    '<input type="text" class="inp mnewin" data-fk="mnewin" data-e="miniNewCo" placeholder="새 업체 이름 쓰고 Enter" aria-label="새 업체 이름" autocomplete="off" spellcheck="false">' +
    '<button type="button" class="mnewx" data-a="miniPickOff">취소</button></div>';
}
function miniGridHtml(list, coId, title) {
  var h = '<section class="mgw" data-mco="' + (coId || '') + '">' + (title ? '<div class="mgh"><h3>' + title + '</h3><span class="mgn">' + list.length + '</span></div>' : '');
  h += '<div class="mgrid">' + list.map(miniCardHtml).join('') + '</div>';
  h += '<div class="mnew">' + (ui.miniPick === 'g' ? miniPickHtml('g') : '<button type="button" class="mnewb" data-a="miniNew" data-co=""><span class="mplus" aria-hidden="true">' + ICO.plus + '</span>새 항목 추가하기</button>') + '</div>';
  return h + '</section>';
}
/* 카드 만들기: 업체가 정해졌을 때만. 목록(r)에서 만들면 목록 그 자리에서 이름, 격자(g)면 카드 머리에서 이름. 이름을 비운 채 나가면 안 만듦 */
function miniMake(coId, where) {
  var x = addTopCase(coId, 'voy', ''); x.mini = 1; touch('cases', x); ui.newCase = x.id;
  if (where === 'r') { ui.railEdit = { k: 'case', id: x.id }; ui.focus = 'rin'; } else { ui.editCase = x.id; ui.focus = 'cedit'; }
  return x;
}
function miniAfter(where) { var inp = document.querySelector(where === 'r' ? '.rail .rin' : '[data-fk="cedit"]'); if (inp && inp.scrollIntoView) inp.scrollIntoView({ block: 'nearest' }); }
ACT.miniNew = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var coId = el.getAttribute('data-co') || '', pk = el.closest && el.closest('.mpick'), where = pk ? pk.getAttribute('data-w') : el.closest && el.closest('.rail') ? 'r' : 'g';
  closeFloat(); ui.editItem = ''; ui.editCase = '';
  if (where === 'r') { var o = lsGet('sj_railsec', null) || {}; if (o.mini) { delete o.mini; lsSet('sj_railsec', o); } }   // 목록 간단 버전이 접혀 있으면 펴서 보이게
  if (!IX.company[coId]) { ui.miniPick = where; render(); return; }
  ui.miniPick = 0;
  change(function () { miniMake(coId, where); }, '카드를 만들었어 · ' + IX.company[coId].name);
  miniAfter(where);
};
ENT.miniNewCo = function (el) {
  var name = keepLine(el.value).trim(), pk = el.closest('.mpick'), where = pk ? pk.getAttribute('data-w') : 'g'; if (!name) return;
  var ex = companies().filter(function (x) { return coNorm(x.name) === coNorm(name); })[0], last = companies().reduce(function (a, x) { return Math.max(a, x.order || 0); }, 0);
  ui.miniPick = 0; ui.editItem = ''; ui.editCase = '';
  change(function () { var co = ex || put('companies', { id: uid(), name: name, full: '', contact: '', order: last + 1, domains: '' }); miniMake(co.id, where); }, ex ? '카드를 만들었어 · ' + ex.name : '새 업체 ' + name + '에 카드를 만들었어');
  miniAfter(where);
};
ACT.miniPickOff = function (el, e) { if (e) e.stopPropagation(); ui.miniPick = 0; render(); };
/* 업체 바꾸기(우클릭 메뉴 · 간단 카드의 업체 딱지): PO와 그 항차가 통째로 고른 업체 맨 아래로. 줄 · 기록은 PO에 붙은 채 */
function coMoveHtml(p) {
  var c = IX.cs[p.id]; if (!c || isLot(c)) return '';
  if (!p.mv) return '<button data-a="coMoveShow">업체 바꾸기</button>';
  return '<div class="psub pmv"><span class="psl">어느 업체로?</span><span class="pseg pwrap">' + companies().map(function (co) { return '<button type="button" data-a="caseCoMove" data-co="' + co.id + '"' + (co.id === c.companyId ? ' class="on" aria-pressed="true"' : '') + ' title="' + coPickTitle(co) + '">' + coPickLabel(co) + '</button>'; }).join('') + '</span></div>';
}
ACT.coMoveShow = function (el, e) { if (e) e.stopPropagation(); if (ui.pop) { ui.pop.mv = 1; render(); } };
ACT.coMoveOpen = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var c = IX.cs[el.getAttribute('data-id')]; if (!c) return; var r = el.getBoundingClientRect(), z = window.ZM || 1;
  closeFloat(); ui.pop = { type: 'blk', k: 'case', id: c.id, rail: 0, mv: 1, x: Math.max(8, Math.min(r.left / z, window.innerWidth / z - 280)), y: r.bottom / z + 4 }; render();
};
ACT.caseCoMove = function (el, e) {
  if (e) e.stopPropagation();
  var p = ui.pop, c = p && IX.cs[p.id], to = IX.company[el.getAttribute('data-co')]; ui.pop = null;
  if (!c || !to || c.companyId === to.id) { render(); return; }
  var from = IX.company[c.companyId], max = 0; doc.cases.forEach(function (x) { if (x.companyId === to.id && !x.del && (x.order || 0) > max) max = x.order; });
  change(function () {
    [c].concat(lotsOfOrder(c)).forEach(function (x) { x.companyId = to.id; touch('cases', x); }); c.order = max + 1; touch('cases', c);
    if (ui.co && ui.co === (from && from.id)) { if (ui.only === c.id) { ui.co = to.id; } }
    if (ui.coFold) delete ui.coFold[to.id];
  }, '업체를 바꿨어: ' + (c.name || '이름 없음') + ' → ' + to.name + ' (Ctrl+Z로 되돌리기)');
};
/* 우클릭 메뉴: 간단히 보기 ↔ 자세히 보기 */
ACT.miniSet = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v') === '1' ? 1 : 0; ui.pop = null;
  if (!c || isLot(c) || !!c.mini === !!v) { render(); return; }
  change(function () { if (v) c.mini = 1; else delete c.mini; touch('cases', c); if (!v && ui.miniView) { ui.miniView = 0; ui.co = c.companyId; ui.only = c.id; ui.sel = c.id; } }, v ? '간단히 보기로 옮겼어: ' + c.name : '자세히 보기로 되돌렸어: ' + c.name);
};
function miniMenuBtn(c) {
  if (!c || isLot(c) || c.closed) return '';
  return c.mini ? '<button data-a="miniSet" data-id="' + c.id + '" data-v="0">자세히 보기로 되돌리기</button>' : '<button data-a="miniSet" data-id="' + c.id + '" data-v="1">간단히 보기 (작은 카드로)</button>';
}
/* 왼쪽 목록(12/18 사용자 "리스트 제일 위쪽에 간단 버전 목록, 본 버전 목록 두 섹션으로 나누고 둘 다 접을 수 있게"):
 * 간단 버전 목록 = "카드로 모아 보기"(격자 화면) + 그 밑에 간단히 보기 PO들(업체 딱지), 본 버전 목록 = 원래 업체 폴더 트리(간단 버전 PO는 빠짐). 접힘은 이 기기에 기억 */
ACT.goMini = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.miniView = 1; ui.miniPick = 0; ui.co = ''; ui.only = ''; ui.sel = ''; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = '';
  try { history.pushState({ hcCo: '', hcMini: 1 }, ''); } catch (x) {}
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
function railSecOff(k) { var o = lsGet('sj_railsec', null); return !!(o && o[k]); }
var ICO_SEC = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
function railSecHead(k, label, cnt) {
  var off = railSecOff(k);
  return '<button type="button" class="rsech' + (off ? ' off' : '') + '" data-a="railSec" data-k="' + k + '" aria-expanded="' + !off + '" title="' + label + (off ? ' 펴기' : ' 접기') + '">' + ICO_SEC + '<span class="tx">' + label + '</span>' + (k === 'mini' ? railMiniPlus() : SJ && k === 'main' ? '<span class="rcoadd" data-a="coAddOpen" role="button" title="새 업체 만들기">+ 업체 추가하기</span>' : '') + '<span class="rsecn">' + cnt + '</span></button>';
}
/* 12/18 사용자 "이거 왜 + 안뜨냐고": 간단 버전 목록도 본 버전(업체 줄 +)과 같게.
 * 머리 · "카드로 모아 보기" 줄 + = 새 카드(늘 업체를 고름: 있는 업체 단추 또는 새 업체 이름) → 목록 그 자리에서 이름 쓰기(비운 채 나가면 안 만듦).
 * 카드 줄 +는 없앰(사용자 12/18 "이거 여기 +는 없애라", ACT.railMiniItem은 남겨 둠). 맨 아래 "+ 새 카드"는 늘 보임(폰 포함) */
function railMiniPlus() { return TOUCH || SJ ? '' : '<span class="radd" data-a="miniNew" data-co="" role="button" title="새 간단 카드 만들기 (업체를 고름)" aria-label="새 간단 카드 만들기">' + ICO.plus + '</span>'; }
ACT.railMiniItem = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var c = IX.cs[el.getAttribute('data-id')]; if (!c) return;
  /* 12/18 사용자 "+ 눌러도 뭐 안늘어나?": 커서만 옮기면 티가 안 남 → 그 카드에 번호 붙은 새 줄이 열린 게 보이게(카드 반짝 + 쓰는 동안 파란 테 · 쓰는 줄 = 흰 칸 + 진한 번호). 아래 알림(toast)은 사용자 규칙으로 안 띄움 */
  if (c.closed) { ACT.goMini(el); return; }
  ui.miniPick = 0; ui.miniHi = c.id; ui.focus = (SJ ? 'apq-' : 'mq-') + c.id;
  ACT.goMini(el);
  var t = document.querySelector('.bd .mcard[data-id="' + c.id + '"] [data-fk="' + (SJ ? 'apq-' : 'mq-') + c.id + '"]');
  if (t) { if (document.activeElement !== t) t.focus({ preventScroll: true }); if (t.scrollIntoView) t.scrollIntoView({ block: 'center' }); }
  clearTimeout(ACT.railMiniItem.tm); ACT.railMiniItem.tm = setTimeout(function () { ui.miniHi = ''; var k = document.querySelector('.bd .mcard.mhi'); if (k) k.classList.remove('mhi'); }, 1600);
};
ACT.railSec = function (el, e) {
  if (e) e.stopPropagation();
  var k = el.getAttribute('data-k'), o = lsGet('sj_railsec', null) || {};
  if (o[k]) delete o[k]; else o[k] = 1;
  lsSet('sj_railsec', o); window.__flip = true; render();
};
function miniRailHtml() {
  var L = miniAll(), off = railSecOff('mini');
  var h = '<section class="rsec rs-mini" data-k="mini">' + railSecHead('mini', '간단 버전 목록', L.length + '개') + '<div class="rsecb' + (off ? ' off' : '') + '" data-k="mini">' +
    '<button type="button" class="ri rall rmini' + (ui.miniView ? ' on' : '') + '" data-a="goMini" data-id="" title="간단 버전 PO를 작은 카드로 모아 보기"><span class="rbadge rb0">' + ICO_MINI + '</span><span class="tx">카드로 모아 보기</span>' + railMiniPlus() + (L.length ? railNum(miniOpenN(L)) : '') + '</button>';
  if (L.length) h += '<div class="rkids d1 rminis">' + L.map(function (c) {
    var co = IX.company[c.companyId], on = !ui.miniView && ui.co === c.companyId && ui.only === c.id;
    return '<div class="rk">' + (railEd('case', c.id) ? '<div class="ri k redit"><i class="rdot" aria-hidden="true"></i>' + rinHtml('case', c.id, c.name) + '</div>' :
      '<button type="button" class="ri k' + (on ? ' cur' : '') + '" data-a="goCase" data-id="' + c.id + '" title="' + esc(caseTitle(c)) + ' (두 번 누르면 이름 바꾸기 · Delete = 삭제)">' + (urgDot(urgOfCase(c), 'rdot', TOUCH ? '' : 'case', c.id) || '<i class="rdot" aria-hidden="true"></i>') +
      '<span class="tx"><span class="rmn">' + esc(c.name) + '</span>' + (co ? '<span class="rmco">' + esc(co.name) + '</span>' : '') + '</span>' + railNum(miniOpenN([c])) + '</button>') + '</div>';
  }).join('') + '</div>';
  h += ui.miniPick === 'r' ? miniPickHtml('r') : '<button type="button" class="rmnew" data-a="miniNew" data-co="" title="새 간단 카드 만들기 (업체를 고름)">' + ICO.plus + '새 카드</button>';
  return h + '</div></section>';
}

/* ───────── 카드 끌기: 같은 업체 카드 사이에서만. 잡은 카드는 반투명하게 손을 따라오고, 다른 카드가 밀려나며 자리가 열림 ───────── */
var mdg = null;
function mdgStop() {
  if (!mdg) return;
  if (mdg.el) mdg.el.classList.remove('dsrc');
  var g = document.getElementById('dghost'); if (g) g.remove();
  document.documentElement.classList.remove('dragging'); mdg = null;
}
document.addEventListener('mousedown', function (e) {
  if (TOUCH || e.button !== 0 || ui.linkFrom || ui.editItem || ui.editCase || !e.target.closest) return;
  var card = e.target.closest('.bd .mcard[data-id]'); if (!card || (SJ && !card.classList.contains('tcard'))) return;   // 수주 앱은 모듈 틀 카드만 끌어서 순서
  if (e.target.closest('.ln,.mq,.qrow,.apqw,.apdp,.apwh,textarea,input,select,a,.xdel,.ud')) return;   // 줄은 줄 끌기, 입력줄 · 지우기 · 급한 점은 그대로
  mdg = { el: card, id: card.getAttribute('data-id'), co: card.getAttribute('data-co'), grid: card.parentNode, x: e.clientX, y: e.clientY, on: false };
});
function mdgFlip(grid, fn) {   // 자리 바꿀 때 다른 카드가 스르륵 밀려남
  var cs = [].slice.call(grid.children), r0 = new Map(); cs.forEach(function (x) { r0.set(x, x.getBoundingClientRect()); });
  fn();
  var z = window.ZM || 1;
  cs.forEach(function (x) {
    if (x === mdg.el) return;
    var a = r0.get(x), b = x.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top; if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    x.style.transition = 'none'; x.style.transform = 'translate(' + dx / z + 'px,' + dy / z + 'px)'; void x.offsetWidth;
    x.style.transition = 'transform .18s cubic-bezier(.2,.7,.2,1)'; x.style.transform = '';
    setTimeout(function () { x.style.transition = ''; }, 220);
  });
}
document.addEventListener('mousemove', function (e) {
  if (!mdg) return;
  if (!(e.buttons & 1)) { mdgStop(); render(); return; }
  var z = window.ZM || 1;
  if (!mdg.on) {
    if (Math.abs(e.clientX - mdg.x) + Math.abs(e.clientY - mdg.y) < 5) return;
    mdg.on = true; document.documentElement.classList.add('dragging');
    try { window.getSelection().removeAllRanges(); } catch (x) {}
    var r = mdg.el.getBoundingClientRect(), gh = dgEl('dghost', 'dghost2 mghost', ''), cl = mdg.el.cloneNode(true);
    cl.removeAttribute('data-id'); gh.appendChild(cl); gh.style.width = r.width / z + 'px';
    mdg.gx = mdg.x - r.left; mdg.gy = mdg.y - r.top; mdg.start = [].indexOf.call(mdg.grid.children, mdg.el);
    mdg.el.classList.add('dsrc');
  }
  e.preventDefault();
  var g = document.getElementById('dghost'); if (g) { g.style.left = (e.clientX - mdg.gx) / z + 'px'; g.style.top = (e.clientY - mdg.gy) / z + 'px'; }
  /* 손 밑(가장 가까운) 같은 업체 카드: 그 카드의 가운데를 넘으면 그 뒤로, 못 넘으면 그 앞으로 */
  var best = null, bd = 1e9;
  [].forEach.call(mdg.grid.children, function (x) {
    if (x === mdg.el || x.getAttribute('data-co') !== mdg.co) return;
    var r = x.getBoundingClientRect(); if (e.clientY < r.top - 12 || e.clientY > r.bottom + 12) return;
    var d = e.clientX < r.left ? r.left - e.clientX : e.clientX > r.right ? e.clientX - r.right : 0; if (d < bd) { bd = d; best = x; }
  });
  if (!best || bd > 40) return;
  var rb = best.getBoundingClientRect(), after = e.clientX > rb.left + rb.width / 2;
  var ref = after ? best.nextSibling : best; if (ref === mdg.el || (after && best.nextSibling === mdg.el) || (!after && best.previousSibling === mdg.el)) return;
  mdgFlip(mdg.grid, function () { mdg.grid.insertBefore(mdg.el, ref); });
});
document.addEventListener('mouseup', function (e) {
  if (!mdg) return;
  var on = mdg.on, el = mdg.el, id = mdg.id, co = mdg.co, start = mdg.start, grid = mdg.grid;
  if (!on) { mdg = null; return; }
  dragJustEnded = Date.now();
  var sib = [].filter.call(grid.children, function (x) { return x.getAttribute('data-co') === co; }), i = sib.indexOf(el), moved = [].indexOf.call(grid.children, el) !== start;
  var at = !moved ? null : sib[i - 1] ? { id: sib[i - 1].getAttribute('data-id'), pos: 'after' } : sib[i + 1] ? { id: sib[i + 1].getAttribute('data-id'), pos: 'before' } : null;
  mdgStop();
  if (at) { at.dr = id; caseDrop(at); } else render();
});
document.addEventListener('keydown', function (e) { if (mdg && e.key === 'Escape') { mdgStop(); dragJustEnded = Date.now(); render(); } }, true);
window.addEventListener('blur', function () { if (mdg) { mdgStop(); render(); } });

/* ───────── 신규 수주: 줄 끌기 (SJ에서만. 원래 앱 끌기는 40-board.js 그대로) ─────────
 * 잡은 줄이 반투명하게 손을 따라오고(원래 앱과 같은 규칙), 같은 이슈 · 같은 묶음 안 순서는 다른 줄 · 층이 밀려나며 자리가 열림.
 * 다른 이슈 · 다른 카드 · 하위로 넣기 · 동시에는 놓을 자리에 파란 테 · 이름표.
 *  · 다른 줄 위 가장자리(위 30% · 아래 30%) = 그 앞 · 뒤 새 층(순서 줄) / 그 앞 · 뒤 줄(이슈 없는 줄 · 하위 · 만약)
 *  · 다른 줄 한가운데 = 그 줄의 하위로
 *  · 이슈 안 빈 칸, 다른 층과 같은 높이 = 그 층에 '동시에'(옆으로 끌면 누구 차례만 바뀜)
 *  · 이슈 입력줄 높이 = 그 칸 맨 아래 새 층 · 이슈 머리 = 그 이슈 맨 아래
 *  · 맨 위 묶음 = 이슈 없는 줄 · 다른 PO · 항차 카드 = 그리로 옮김(딸린 하위 · 만약도 같이)
 *  · 이슈 머리(◆ 글)를 잡으면 이슈째: 다른 이슈 앞 · 뒤, 다른 카드로 */
var sg = null, sgAt = null;
/* 밀어내기: 같은 이슈(또는 맨 위 묶음) 안에서 앞 · 뒤로 옮길 때, 들어갈 자리 뒤의 줄 · 층을 잡은 높이만큼 아래로 */
function sjUnpush() { if (sg && sg.pushed) { sg.pushed.forEach(function (x) { x.style.transform = ''; x.classList.remove('sjpush'); if (x !== sg.el && !x.contains(sg.el)) x.classList.remove('dsrc'); }); sg.pushed = null; } }
function sjPush(a) {
  sjUnpush(); if (!sg || !a) return false;
  var z = window.ZM || 1, L = [], d, src = null, sdy = 0;
  if ((a.mode === 'ibefore' || a.mode === 'iafter') && a.sec) {   // 이슈째: 사이 이슈들이 밀려나고, 잡은 이슈 자리(반투명)가 들어갈 자리로
    var body = a.sec.parentNode, all = [].filter.call(body.children, function (x) { return x.classList.contains('sji') && !x.classList.contains('sjbase'); }), ti = all.indexOf(a.sec);
    if (ti < 0) return false;
    var me = sg.el.closest('.sji'), si = all.indexOf(me), ins = a.mode === 'ibefore' ? ti : ti + 1, gap = 10 * z;
    d = (me ? me.getBoundingClientRect().height : 60) + gap;
    if (si < 0) all.slice(ins).forEach(function (x) { L.push(x); });   // 다른 카드에서 옴: 뒤가 밀려 자리만 열림
    else if (ins < si) { all.slice(ins, si).forEach(function (x) { L.push(x); }); src = me; sdy = all[ins].getBoundingClientRect().top - me.getBoundingClientRect().top; }
    else if (ins > si + 1) { all.slice(si + 1, ins).forEach(function (x) { L.push(x); }); d = -d; src = me; sdy = all[ins - 1].getBoundingClientRect().bottom - me.getBoundingClientRect().bottom; }
  } else if ((a.mode === 'before' || a.mode === 'after') && a.ln && a.ln.closest('.apl')) {   // 관리표: 같은 단 안 할 일들이 밀려남
    var acol = a.ln.closest('.apcol'), tu = a.ln.closest('.apu'); if (!acol || !tu || tu.querySelector('.ln[data-id]') !== a.ln) return false;
    var U = [].filter.call(acol.children, function (x) { return x.classList.contains('apu'); }), ti2 = U.indexOf(tu), su = sg.el.closest('.apu');
    if (su && su.querySelector('.ln[data-id]') !== sg.el) su = null;   // 하위 줄을 잡음: 그 줄만
    var si2 = su ? U.indexOf(su) : -1, ins2 = a.mode === 'before' ? ti2 : ti2 + 1, SE = su || sg.el, sr2 = SE.getBoundingClientRect();
    d = sr2.height + 6 * z;
    if (si2 < 0) U.slice(ins2).forEach(function (x) { L.push(x); });
    else if (ins2 < si2) { U.slice(ins2, si2).forEach(function (x) { L.push(x); }); sdy = U[ins2].getBoundingClientRect().top - sr2.top; }
    else if (ins2 > si2 + 1) { U.slice(si2 + 1, ins2).forEach(function (x) { L.push(x); }); d = -d; sdy = U[ins2 - 1].getBoundingClientRect().bottom - sr2.bottom; }
    else { sg.pushed = []; return true; }   // 제자리
    src = [SE];
  } else if ((a.mode === 'before' || a.mode === 'after') && a.ln) {
    var sec = a.ln.closest('.sji'), sme = sg.el.closest('.sji'); if (!sec || sec !== sme) return false;   // 다른 이슈로 갈 땐 파란 선
    var cell = a.ln.closest('.sjcl'), g = cell && cell.parentNode; if (!cell || !g) return false;
    var row = parseInt(getComputedStyle(cell).gridRowStart, 10) || 0, lns = [].slice.call(cell.querySelectorAll('.ln[data-id]')), k = lns.indexOf(a.ln);
    var from = a.mode === 'before' ? k : k + 1, whole = from <= 0;
    var sub = {}; subTree(IX.item[sg.id] || {}).forEach(function (x) { sub[x.id] = 1; });   // 잡은 줄 + 딸린 하위 = 한 덩어리
    var S = [].filter.call(sme.querySelectorAll('.ln[data-id]'), function (x) { return x === sg.el || sub[x.getAttribute('data-id')]; }).map(function (x) { return x.closest('.lu') || x; });
    lns.slice(Math.max(0, from)).forEach(function (x) { if (x !== sg.el && !sub[x.getAttribute('data-id')]) L.push(x.closest('.lu') || x); });
    [].forEach.call(g.children, function (x) { if (x === cell || x.classList.contains('sjbg') || x.classList.contains('sjband')) return; var r = parseInt(getComputedStyle(x).gridRowStart, 10) || 0; if (r > row || (whole && r === row)) L.push(x); });
    [].forEach.call(sec.querySelectorAll('.sjg ~ *'), function (x) { L.push(x); });
    var top = Infinity, bot = -Infinity; S.forEach(function (x) { var q = x.getBoundingClientRect(); top = Math.min(top, q.top); bot = Math.max(bot, q.bottom); });
    d = bot - top + 8 * z;
    var tr = a.ln.getBoundingClientRect(); sdy = (a.mode === 'before' ? tr.top : tr.bottom + 8 * z) - top;
    src = S;   // 잡은 줄(반투명) + 하위는 열린 자리로
  } else return false;
  var SS = src ? [].concat(src) : [];
  L = L.filter(function (x, i2) { return L.indexOf(x) === i2 && SS.indexOf(x) < 0 && !x.contains(sg.el); });
  L.forEach(function (x) { x.classList.add('sjpush'); x.style.transform = 'translateY(' + d / z + 'px)'; });
  if (sdy) SS.forEach(function (x) { var dd = sdy - (L.some(function (y) { return y !== x && y.contains(x); }) ? d : 0); x.classList.add('sjpush', 'dsrc'); x.style.transform = 'translateY(' + dd / z + 'px)'; L.push(x); });
  sg.pushed = L; return true;
}
function sgStop() {
  sjUnpush(); clearDropMarks(); document.documentElement.classList.remove('dragging');
  [].forEach.call(document.querySelectorAll('.dsrc,.sjdrop,.sjib,.sjia'), function (x) { x.classList.remove('dsrc', 'sjdrop', 'sjib', 'sjia'); });
  ['dghost', 'dlabel'].forEach(function (id) { var el = document.getElementById(id); if (el) el.remove(); });
  sg = null; sgAt = null;
}
/* 마우스와 폰(길게 누른 뒤 움직이기, 40-board.js 터치 처리)이 같은 함수를 씀 */
function sgDown(e) {
  if (e.button !== 0 || ui.editItem || ui.editCase || !e.target.closest) return;
  var ln = e.target.closest('.main.sj .ln[data-sdg]'); if (!ln) return;
  if (e.target.closest('input,textarea,select,a') || (e.target.closest('button') && !e.target.closest('.ln .tail button'))) return;
  sg = { id: ln.getAttribute('data-id'), el: ln, x: e.clientX, y: e.clientY, on: false };
}
function sgMove(e) {
  if (!sg) return;
  if (!(e.buttons & 1)) { sgStop(); return; }
  var it = IX.item[sg.id]; if (!it) { sgStop(); return; }
  if (!sg.on) {
    if (Math.abs(e.clientX - sg.x) + Math.abs(e.clientY - sg.y) < 5) return;
    sg.on = true; document.documentElement.classList.add('dragging');
    try { window.getSelection().removeAllRanges(); } catch (x) {}
    var z = window.ZM || 1, r0 = sg.el.getBoundingClientRect(), g = dgEl('dghost', 'dghost2', ''), cl = (sjIsHead(it) ? sg.el.closest('.sjih') || sg.el.closest('.apu') || sg.el : sg.el).cloneNode(true);
    cl.classList.remove('csel'); g.appendChild(cl); g.style.width = Math.min(r0.width, 520) / z + 'px'; sg.gx = sg.x - r0.left; sg.gy = sg.y - r0.top;
    (sjIsHead(it) ? sg.el.closest('.sji') || sg.el.closest('.apu') || sg.el : sg.el).classList.add('dsrc');
  }
  e.preventDefault();
  var z2 = window.ZM || 1, gh = document.getElementById('dghost'); if (gh) { gh.style.left = (e.clientX - sg.gx) / z2 + 'px'; gh.style.top = (e.clientY - sg.gy) / z2 + 'px'; }
  clearDropMarks(); [].forEach.call(document.querySelectorAll('.sjdrop,.sjib,.sjia'), function (x) { x.classList.remove('sjdrop', 'sjib', 'sjia'); });
  var lab = dgEl('dlabel', 'dlabel'); lab.style.display = 'none';
  sjUnpush();   // 밀린 자리 말고 원래 자리로 판단(같은 일 안에서 다시 밀기 때문에 화면은 안 깜빡임)
  sgAt = sjDropAt(it, e.clientX, e.clientY);
  if (!sgAt) return;
  var a = sgAt, r;
  if (sjPush(a)) { var gp = document.getElementById('dghost'); if (gp) gp.classList.remove('gnest'); return; }   // 밀려나며 자리가 열림: 선 · 이름표 없음
  if (a.ln) { a.ln.classList.add(a.mk || (a.mode === 'into' ? 'dinto' : a.mode === 'before' ? 'dbefore' : 'dafter')); r = a.ln.getBoundingClientRect(); }
  else if (a.sec) { a.sec.classList.add(a.mode === 'ibefore' ? 'sjib' : a.mode === 'iafter' ? 'sjia' : 'sjdrop'); r = a.sec.getBoundingClientRect(); }
  if (a.label && r) { lab.textContent = a.label; lab.style.display = ''; lab.style.top = (e.clientY - 11) / z2 + 'px'; lab.style.left = (Math.min(r.right, window.innerWidth - 160) - 8) / z2 + 'px'; }
  var gg = document.getElementById('dghost'); if (gg) gg.classList.toggle('gnest', a.mode === 'into');
}
function sgUp(e) {
  if (!sg) return;
  var on = sg.on, at = sgAt, id = sg.id; sgStop();
  if (!on) return;
  dragJustEnded = Date.now();
  var it = IX.item[id]; if (!it || !at) { render(); return; }
  sjDrop(it, at);
}
if (SJ && !TOUCH) {
  document.addEventListener('mousedown', sgDown);
  document.addEventListener('mousemove', sgMove);
  document.addEventListener('mouseup', sgUp);
  window.addEventListener('blur', function () { if (sg) sgStop(); });
  document.addEventListener('keydown', function (e) { if (sg && e.key === 'Escape') { sgStop(); dragJustEnded = Date.now(); } }, true);
}
/* 격자의 열 경계(화면 x): 배경 | 기둥 | 내부 | 내 차례 | 고객 */
function sjColAt(g, x) {
  var r = g.getBoundingClientRect(), z = window.ZM || 1, w = getComputedStyle(g).gridTemplateColumns.split(' ').map(function (v) { return parseFloat(v) * z; }), acc = r.left, edges = [];
  w.forEach(function (v) { edges.push([acc, acc + v]); acc += v; });
  if (edges.length < 9) return 'me';
  if (edges[6][1] - edges[6][0] < 1) return x < edges[4][0] && x < edges[2][1] ? 's' : '';   // 폰: 칸이 하나 = 누구 차례는 그대로 둠
  if (x < edges[4][0]) return x < edges[2][0] ? 's' : 'in';
  if (x < (edges[5][0] + edges[5][1]) / 2) return 'in';
  if (x < (edges[7][0] + edges[7][1]) / 2) return 'me';
  return 'cu';
}
/* 마우스 자리 → 놓을 자리 */
function sjDropAt(it, x, y) {
  var under = document.elementFromPoint(x, y); if (!under || !under.closest) return null;
  if ((under.closest('.main.sj .apr') && !under.closest('.apdet')) || under.closest('.main.sj .mcard .apl')) return apDropAt(it, under, x, y);   // 간단히 보기 카드 안 목록도 같은 모양   // 관리표 할 일 목록
  var head = sjIsHead(it), SIDE = function (k) { return SJ_SIDE[k] ? ' · ' + SJ_SIDE[k] : ''; };
  var sec = under.closest('.main.sj .sji'), crow = under.closest('.main.sj .crow.sjr[data-id]');
  if (head) {   // 이슈째: 다른 이슈 앞 · 뒤 · 다른 카드
    if (sec && sec.getAttribute('data-id') && sec.getAttribute('data-id') !== it.id) { var sr = sec.getBoundingClientRect(), bf = y < sr.top + sr.height / 2; return { mode: bf ? 'ibefore' : 'iafter', t: IX.item[sec.getAttribute('data-id')], sec: sec, label: bf ? '이 이슈 앞으로' : '이 이슈 뒤로' }; }
    if (crow && crow.getAttribute('data-id') !== it.caseId) return { mode: 'case', cid: crow.getAttribute('data-id'), sec: crow, label: '이 카드로 옮기기' };
    return null;
  }
  var ln = under.closest('.main.sj .sjbody .ln[data-id]'), t = ln && IX.item[ln.getAttribute('data-id')];
  if (t && (t.id === it.id || isUnder(t, it))) return null;
  if (t) {
    var rr = ln.getBoundingClientRect(), f = (y - rr.top) / Math.max(1, rr.height), tr = sjRole(t);
    if (tr === 'head') return { mode: 'head', h: t, sec: ln.closest('.sji'), label: '이 이슈 맨 아래 새 층으로' };
    if (tr !== 'mid' && sjK(it) !== 'ev' && f >= 0.3 && f <= 0.7 && t.id !== it.id && !isUnder(t, it) && !(it.parent === t.id && sjRole(it) === 'sub')) return { mode: 'into', t: t, ln: ln, label: '하위로 넣기' };
    var bf2 = f < 0.5;
    return { mode: bf2 ? 'before' : 'after', t: t, ln: ln, label: tr === 'seq' ? (bf2 ? '앞에 새 층으로' : '뒤에 새 층으로') : bf2 ? '이 줄 앞으로' : '이 줄 뒤로' };
  }
  if (sec) {
    var g = sec.querySelector('.sjg'), col = g ? sjColAt(g, x) : 'me'; if (col === 's') return null;
    var hid = sec.getAttribute('data-id'), h = hid && IX.item[hid];
    if (!h) { var cid0 = sec.getAttribute('data-case'); if (!cid0 || !IX.cs[cid0]) return null;   // 업체 배경 묶음 위: 줄은 못 놓음
      return { mode: 'loose', cid: cid0, col: col, sec: sec, label: (cid0 === it.caseId ? '이슈 없는 줄로' : '이 카드 이슈 없는 줄로') + SIDE(col) }; }
    var sp = [].filter.call(sec.querySelectorAll('.sjsp[data-k]'), function (s) { var r = s.getBoundingClientRect(); return y >= r.top && y < r.bottom; })[0];
    var k = sp ? +sp.getAttribute('data-k') : -1;
    if (sp && k >= 0) { var mine = sjState(h).T[k] && sjState(h).T[k].items.indexOf(it) >= 0; if (mine && !col) return null; return { mode: 'join', h: h, k: k, col: col, sec: sec, label: mine ? '누구 차례: ' + SJ_SIDE[col] : (k + 1) + '층에 동시에' + SIDE(col) }; }
    return { mode: 'end', h: h, col: col, sec: sec, label: '맨 아래 새 층' + SIDE(col) };
  }
  if (crow && crow.getAttribute('data-id') !== it.caseId) return { mode: 'case', cid: crow.getAttribute('data-id'), sec: crow, label: '이 카드로 옮기기' };
  return null;
}
/* 관리표 할 일 목록 위: 줄 위 · 아래 가장자리 = 그 앞 · 뒤, 한가운데 = 하위로, 목록 빈 곳 · 쓰는 줄 = 맨 아래. ◆ 머리(모듈째)는 다른 할 일 단위 앞 · 뒤로 */
function apDropAt(it, under, x, y) {   // 관리표 Task 칸: 놓은 칸의 tk(at.tk)를 맨 윗줄로 놓일 때 씀(sjDrop)
  var r = apDropAt0(it, under, x, y), L = r && under.closest('.apl[data-tk]'); if (r && L) r.tk = L.getAttribute('data-tk') || ''; return r;
}
function apDropAt0(it, under, x, y) {
  var row = under.closest('.apr[data-id]') || under.closest('.mcard[data-id]'), cid = row && row.getAttribute('data-id'), c = cid && IX.cs[cid]; if (!c || c.closed) return null;
  var ln = under.closest('.apl .ln[data-id]'), t = ln && IX.item[ln.getAttribute('data-id')];
  if (t && (t.id === it.id || isUnder(t, it))) return null;
  if (sjIsHead(it)) {   // 모듈째: 놓은 줄이 속한 맨 윗줄 앞 · 뒤
    if (!t) { var L0 = under.closest('.apl[data-case]'); return L0 ? { mode: 'apend', cid: L0.getAttribute('data-case'), sec: L0, label: '맨 아래로' } : null; }   // 항차 할 일 묶음(.aplot)이면 그 항차
    var top = t; while (parentOf2(top)) top = parentOf2(top);
    if (top.id === it.id) return null;
    var tl = row.querySelector('.apl .ln[data-id="' + top.id + '"]') || ln, rr0 = tl.getBoundingClientRect(), bf0 = y < rr0.top + rr0.height / 2;
    return { mode: bf0 ? 'ibefore' : 'iafter', t: top, ln: tl, mk: bf0 ? 'dbefore' : 'dafter', label: bf0 ? '이 앞으로 (모듈째)' : '이 뒤로 (모듈째)' };
  }
  if (t) {
    var rr = ln.getBoundingClientRect(), f = (y - rr.top) / Math.max(1, rr.height), tr = sjRole(t);
    if (tr === 'head') return { mode: 'head', h: t, ln: ln, mk: 'dinto', label: '이 모듈 맨 아래 새 층으로' };
    if (tr !== 'mid' && sjK(it) !== 'ev' && f >= 0.3 && f <= 0.7 && !(it.parent === t.id && sjRole(it) === 'sub')) return { mode: 'into', t: t, ln: ln, label: '하위로 넣기' };
    var bf = f < 0.5;
    return { mode: bf ? 'before' : 'after', t: t, ln: ln, label: tr === 'seq' ? (bf ? '앞에 새 층으로' : '뒤에 새 층으로') : bf ? '이 줄 앞으로' : '이 줄 뒤로' };
  }
  var L = under.closest('.apl[data-case]'); if (!L) return null;
  return { mode: 'apend', cid: L.getAttribute('data-case'), sec: L, label: '맨 아래로' };
}
/* 줄을 지금 자리에서 뗄 때: 바로 다음 줄이 이 줄과 '동시에'였으면 그 줄이 층 첫 줄이 됨 */
function sjDetach(it) {
  var p = parentOf2(it), sib = p ? sjKids(p) : sjTops(it.caseId), i = sib.indexOf(it), nx = i >= 0 ? sib[i + 1] : null;
  if (nx && nx.par && !it.par) { delete nx.par; touch('items', nx); }
}
/* 다른 카드로: 딸린 하위 · 만약 · 메일 기록도 같이 */
function sjMoveCase(it, cid) {
  if (it.caseId === cid) return;
  [it].concat(subTree(it)).forEach(function (x) {
    x.caseId = cid; x.stepId = ''; touch('items', x);
    doc.logs.forEach(function (l) { if (l.itemId === x.id && !l.del) { l.caseId = cid; l.stepId = ''; l.u = now(); } });
  });
}
/* 층 묶음(동시에로 이어진 줄들): 첫 줄 ~ 마지막 줄 */
function sjGroup(t) {
  var p = parentOf2(t), sib = p ? sjKids(p) : [t], i = sib.indexOf(t), a = i, b = i;
  while (a > 0 && sib[a].par && sjK(sib[a - 1]) !== 'ev') a--;
  while (b + 1 < sib.length && sib[b + 1].par) b++;
  return { first: sib[a], last: sib[b] };
}
function sjDrop(it, at) {
  var msg = '옮겼어';
  change(function () {
    sjDrop0(it, at); if (at.tk != null && !parentOf2(it)) { tkSet(it, at.tk); touch('items', it); }   // 다른 Task 칸에 놓으면 그 칸으로
  }, msg);
}
function sjDrop0(it, at) {
  var msg = '';
  (function () {
    sjDetach(it);
    var m = at.mode;
    if (m === 'ibefore' || m === 'iafter') {   // 이슈째 순서
      sjMoveCase(it, at.t.caseId); it.parent = '';
      var tops = sjTops(at.t.caseId).filter(function (x) { return x.id !== it.id; }), i = tops.indexOf(at.t);
      tops.splice(m === 'ibefore' ? i : i + 1, 0, it); sjRenum(tops); msg = '이슈 순서를 바꿨어'; return;
    }
    if (m === 'apend') {   // 관리표 맨 아래: 마지막이 모듈이면 그 모듈 맨 아래 층, 아니면 머리 없는 줄 맨 끝 (쓰는 줄과 같은 규칙)
      sjMoveCase(it, at.cid); delete it.par; if (sjK(it) === 'if') delete it.kind; it.parent = ''; reindex();
      var tq = sjTops(at.cid).filter(function (x) { return x.id !== it.id && !x.ended && (at.tk == null || (x.tk || '') === at.tk); }), lq = tq[tq.length - 1], hq = lq && sjIsHead(lq) && !sjIsHead(it) ? lq : null;
      if (hq) { it.parent = hq.id; reindex(); }
      var sq = (hq ? sjKids(hq) : sjTops(at.cid)).filter(function (x) { return x.id !== it.id; }); sq.push(it); sjRenum(sq); msg = '맨 아래로 옮겼어'; return;
    }
    if (m === 'case') { sjMoveCase(it, at.cid); it.parent = ''; delete it.par; if (sjRole(it) === 'if' || sjK(it) === 'if') delete it.kind; reindex(); sjAppendO(it, sjTops(at.cid).concat([it])); msg = '다른 카드로 옮겼어'; return; }
    if (m === 'into') {
      sjMoveCase(it, at.t.caseId); it.parent = at.t.id; delete it.par; delete it.kind;   // 하위는 할 일
      reindex(); sjAppendO(it, sjKids(at.t).concat([it])); msg = '하위로 넣었어'; return;
    }
    if (m === 'head' || m === 'end') {
      var h = at.h; sjMoveCase(it, h.caseId); it.parent = h.id; delete it.par; if (sjK(it) === 'if') delete it.kind;
      if (at.col) sjSetCol(it, at.col);
      reindex(); var sb = sjKids(h).filter(function (x) { return x.id !== it.id; }); sb.push(it); sjRenum(sb); msg = '맨 아래 새 층으로 옮겼어'; return;
    }
    if (m === 'join') {
      var h2 = at.h, st = sjState(h2), ly = st.T[at.k]; if (!ly) return;
      var mine = ly.items.indexOf(it) >= 0;
      if (at.col) sjSetCol(it, at.col);
      if (mine) { msg = '누구 차례: ' + SJ_SIDE[at.col]; return; }
      sjMoveCase(it, h2.caseId); it.parent = h2.id; if (sjK(it) === 'if' || sjK(it) === 'ev') delete it.kind;
      var last = ly.items[ly.items.length - 1], sb2 = sjKids(h2).filter(function (x) { return x.id !== it.id; }), j = sb2.indexOf(last);
      sb2.splice(j + 1, 0, it); it.par = 1; sjRenum(sb2); msg = (at.k + 1) + '층에 동시에'; return;
    }
    if (m === 'loose') {
      sjMoveCase(it, at.cid); it.parent = ''; delete it.par; if (sjK(it) === 'if') delete it.kind;
      if (at.col) sjSetCol(it, at.col);
      reindex(); var tp = sjTops(at.cid).filter(function (x) { return x.id !== it.id; }), li = -1; tp.forEach(function (x, q) { if (!sjIsHead(x)) li = q; });
      tp.splice(li + 1, 0, it); sjRenum(tp); msg = '이슈 없는 줄로 옮겼어'; return;
    }
    if (m === 'before' || m === 'after') {
      var t = at.t, tr = sjRole(t), p = parentOf2(t);
      sjMoveCase(it, t.caseId); it.parent = p ? p.id : '';
      if (tr === 'if') it.kind = 'if'; else if (sjK(it) === 'if') delete it.kind;
      delete it.par;
      var anchor = t, after = m === 'after';
      if (tr === 'seq') { var gp = sjGroup(t); anchor = after ? gp.last : gp.first; }
      reindex();
      var sib = (p ? sjKids(p) : sjTops(t.caseId)).filter(function (x) { return x.id !== it.id; }), k2 = sib.indexOf(anchor);
      sib.splice(k2 < 0 ? sib.length : after ? k2 + 1 : k2, 0, it); sjRenum(sib); msg = '순서를 바꿨어';
    }
  })();
}

/* ───────── 배경 줄 끌기 (사용자 12/17 "모든 블록 잡고 끌기 · 반투명 · 밀어내기") ─────────
 * 배경 줄(PO · 장비 · 이슈 배경 어디든)을 잡고 줄 밖으로 끌면 반투명하게 따라오고, 놓을 자리 뒤 줄들이 밀려나 자리가 열림.
 * 다른 배경 칸(다른 장비 · 이슈)으로도 옮김. 다른 줄 한가운데(30~70%) = 그 줄의 하위로(파란 테). 딸린 하위도 같이 움직임.
 * 줄 안에서 끄는 건 글 고르기(텍스트 칸)라, 끌기는 마우스가 그 줄 밖으로 나가면 시작 */
var bgd = null;
function bgRows(stk) { return stk ? [].filter.call(stk.children, function (x) { return x.classList.contains('sjsr'); }) : []; }
function bgInfo(r) { var ta = r && r.querySelector('textarea'); return ta ? { cid: ta.getAttribute('data-id'), i: +ta.getAttribute('data-i') } : null; }
function bgBlock(r) {   // 잡은 줄 + 화면에 이어진 하위 줄
  var rows = bgRows(r.parentNode), k = rows.indexOf(r), o = sjOwner(bgInfo(r).cid), L = o ? sjBg(o) : [], i = bgInfo(r).i, lv = (L[i] && L[i].lv) || 0, B = [r];
  for (var j = k + 1; j < rows.length; j++) { var q = bgInfo(rows[j]); if (q && L[q.i] && (L[q.i].lv || 0) > lv) B.push(rows[j]); else break; }
  return B;
}
function bgUnpush() { if (bgd && bgd.pushed) { bgd.pushed.forEach(function (x) { x.style.transform = ''; x.classList.remove('sjpush'); }); bgd.pushed = null; } [].forEach.call(document.querySelectorAll('.bgdinto'), function (x) { x.classList.remove('bgdinto'); }); }
function bgStop() {
  bgUnpush(); document.documentElement.classList.remove('dragging');
  [].forEach.call(document.querySelectorAll('.sjsr.dsrc,.sjst.sjdrop'), function (x) { x.classList.remove('dsrc', 'sjdrop'); });
  ['dghost', 'dlabel'].forEach(function (id) { var el = document.getElementById(id); if (el) el.remove(); });
  bgd = null;
}
function bgDown(e) {
  if (e.button !== 0 || !e.target.closest || sg) return;
  var r = e.target.closest('.main.sj .sjsr'); if (!r || e.target.closest('button')) return;
  var ta = r.querySelector('textarea'); if (!ta || ta.readOnly) return;
  bgd = { r: r, src: bgInfo(r), x: e.clientX, y: e.clientY, on: false };
}
function bgAt(x, y) {   // 놓을 자리: {cid, row, mode: before|after|into|end, stk}
  var el = document.elementFromPoint(x, y); if (!el || !el.closest) return null;
  var r = el.closest('.main.sj .sjsr');
  if (r && bgd.block.indexOf(r) < 0) {
    var q = r.getBoundingClientRect(), f = (y - q.top) / Math.max(1, q.height);
    return { row: r, stk: r.parentNode, cid: bgInfo(r).cid, mode: f < 0.3 ? 'before' : f > 0.7 ? 'after' : 'into' };
  }
  if (r) return null;   // 자기 자리 위
  var st = el.closest('.main.sj .sjst'); if (!st) return null;
  var qa = st.querySelector('textarea[data-fk^="sjs-"]'); if (!qa || qa.readOnly) return null;
  return { row: null, stk: st.querySelector('.sjstk'), st: st, cid: qa.getAttribute('data-id'), mode: 'end' };
}
function bgPush(a) {   // 들어갈 자리 뒤 줄들이 잡은 높이만큼 밀려남, 같은 칸이면 잡은 줄(반투명)이 열린 자리로
  var z = window.ZM || 1, B = bgd.block, top = B[0].getBoundingClientRect().top, bot = B[B.length - 1].getBoundingClientRect().bottom, d = bot - top + 6 * z, L = [];
  var rows = bgRows(a.stk), si = rows.indexOf(B[0]), sameStk = si >= 0, ti = a.row ? rows.indexOf(a.row) : rows.length;
  if (a.mode === 'after' && a.row) { ti++; while (ti < rows.length && B.indexOf(rows[ti]) < 0 && rows[ti].classList.contains('sjsub') && (parseInt((rows[ti].className.match(/lv(\d)/) || [0, 0])[1], 10) > parseInt((a.row.className.match(/lv(\d)/) || [0, 0])[1], 10))) ti++; }
  var sdy = 0;
  if (!sameStk) rows.slice(ti).forEach(function (x) { L.push(x); });
  else if (ti < si) { rows.slice(ti, si).forEach(function (x) { L.push(x); }); sdy = rows[ti].getBoundingClientRect().top - top; }
  else if (ti > si + B.length) { rows.slice(si + B.length, ti).forEach(function (x) { L.push(x); }); d = -d; sdy = rows[ti - 1].getBoundingClientRect().bottom - bot; }
  L.forEach(function (x) { x.classList.add('sjpush'); x.style.transform = 'translateY(' + d / z + 'px)'; });
  if (sdy) B.forEach(function (x) { x.classList.add('sjpush'); x.style.transform = 'translateY(' + sdy / z + 'px)'; L.push(x); });
  bgd.pushed = L;
}
function bgMove(e) {
  if (!bgd) return;
  if (!(e.buttons & 1)) { bgStop(); return; }
  if (!bgd.on) {
    var rr = bgd.r.getBoundingClientRect();
    if (e.clientY >= rr.top - 3 && e.clientY <= rr.bottom + 3) return;   // 줄 안: 글 고르기
    bgd.on = true; document.documentElement.classList.add('dragging');
    try { window.getSelection().removeAllRanges(); } catch (x) {}
    /* 쓰던 글은 끌기 시작 때 바로 저장(놓은 뒤에 저장되면 옛 줄 번호로 다른 줄을 덮어씀) */
    var ae0 = document.activeElement;
    if (ae0 && ae0.tagName === 'TEXTAREA') {
      ae0.blur();
      if (pendingCommit === ae0) { var o0 = ae0.classList.contains('sjsl') && sjOwner(ae0.getAttribute('data-id')), L0 = o0 ? sjBg(o0) : [], i0 = +ae0.getAttribute('data-i');
        if (o0 && L0[i0] && sjOut(ae0.value) === L0[i0].t) pendingCommit = null; else commitPending(); }
      if (!bgd.r.isConnected) { var nr = document.querySelector('.main.sj [data-fk="sjs-' + bgd.src.cid + '-' + bgd.src.i + '"]'); bgd.r = nr && nr.closest('.sjsr'); if (!bgd.r) { bgStop(); return; } }
    }
    bgd.block = bgBlock(bgd.r);
    var z = window.ZM || 1, g = dgEl('dghost', 'dghost2', ''); bgd.block.forEach(function (x) { var c = x.cloneNode(true); c.classList.remove('csel'); c.style.transform = ''; g.appendChild(c); });
    g.style.width = Math.min(rr.width, 520) / z + 'px'; g.style.padding = '4px'; bgd.gx = Math.min(bgd.x - rr.left, 40); bgd.gy = 14;
    bgd.block.forEach(function (x) { x.classList.add('dsrc'); });
  }
  e.preventDefault();
  var z2 = window.ZM || 1, gh = document.getElementById('dghost'); if (gh) { gh.style.left = (e.clientX - bgd.gx) / z2 + 'px'; gh.style.top = (e.clientY - bgd.gy) / z2 + 'px'; }
  bgUnpush(); [].forEach.call(document.querySelectorAll('.sjst.sjdrop'), function (x) { x.classList.remove('sjdrop'); });
  var lab = dgEl('dlabel', 'dlabel'); lab.style.display = 'none';
  var a = bgd.at = bgAt(e.clientX, e.clientY); if (!a) return;
  if (a.mode === 'into') {
    a.row.classList.add('bgdinto'); var q = a.row.getBoundingClientRect();
    lab.textContent = '하위로'; lab.style.display = ''; lab.style.top = (e.clientY - 11) / z2 + 'px'; lab.style.left = (Math.min(q.right, window.innerWidth - 160) - 8) / z2 + 'px';
    return;
  }
  if (a.stk) bgPush(a); else if (a.st) a.st.classList.add('sjdrop');
}
function bgUp(e) {
  if (!bgd) return;
  var on = bgd.on, a = bgd.at, src = bgd.src; bgStop();
  if (!on) return;
  dragJustEnded = Date.now();
  var ae = document.activeElement; if (ae && ae.tagName === 'TEXTAREA' && ae.classList.contains('sjsl')) { window.__noFocus = true; try { ae.blur(); } finally { window.__noFocus = false; } }   // 쓰던 글 먼저 저장
  if (!a) { render(); return; }
  var t = a.row ? bgInfo(a.row) : null;
  sjBgMove(src.cid, src.i, a.cid, t ? t.i : -1, a.mode);
}
/* 배경 줄(+하위) 옮기기: from 주인 · 줄 → to 주인, 기준 줄 ti(없으면 맨 끝), mode before|after|into|end */
function sjBgMove(fc, fi, tc, ti, mode) {
  var fo = sjOwner(fc), to = sjOwner(tc); if (!fo || !to) { render(); return; }
  var FL = sjBg(fo); if (!FL[fi]) { render(); return; }
  var n = sjBgSpan(FL, fi), blk = FL.slice(fi, fi + n), lv0 = blk[0].lv || 0;
  var same = fo === to, TL = same ? FL : sjBg(to);
  if (same && ti >= fi && ti < fi + n) { render(); return; }   // 자기 하위 안으로는 못 감
  var at, nlv;
  if (ti < 0 || !TL[ti]) { at = TL.length; nlv = 0; }
  else if (mode === 'before') { at = ti; nlv = TL[ti].lv || 0; }
  else if (mode === 'into') { at = ti + sjBgSpan(TL, ti); nlv = Math.min(3, (TL[ti].lv || 0) + 1); }
  else { at = ti + sjBgSpan(TL, ti); nlv = TL[ti].lv || 0; }
  change(function () {
    FL.splice(fi, n);
    if (same && at > fi) at -= n;
    blk.forEach(function (x) { var v = (x.lv || 0) - lv0 + nlv; if (v > 0) x.lv = Math.min(3, v); else delete x.lv; });
    if (same) { FL.splice.apply(FL, [at, 0].concat(blk)); sjBgSave(fo, FL); }
    else { sjBgSave(fo, FL); TL.splice.apply(TL, [at, 0].concat(blk)); sjBgSave(to, TL); }
    if (at >= 3) ui.sjf.bgOpen[to.id] = 1;
  }, '배경 줄을 옮겼어');
}
if (SJ && !TOUCH) {
  document.addEventListener('mousedown', bgDown);
  document.addEventListener('mousemove', bgMove);
  document.addEventListener('mouseup', bgUp);
  window.addEventListener('blur', function () { if (bgd) bgStop(); });
  document.addEventListener('keydown', function (e) { if (bgd && e.key === 'Escape') { bgStop(); dragJustEnded = Date.now(); } }, true);
}

/* ───────── 복제 (사용자 12/18 "복제도 없냐"): 두 앱 모든 곳 같은 규칙 ─────────
 * 대상: 업체 · PO · 항차(왼쪽 목록 · 판 · 간단히 보기 카드 · 관리표 줄), 할 일 줄(하위 · 만약까지), 배경 · 경과 줄(딸린 하위 줄까지).
 * 우클릭 메뉴 "복제" + Ctrl+D. 복제본은 원본 바로 아래에, 안의 내용 통째로(줄 · 하위 · 배경 · 정보 칸 · 메일 기록 · 메모).
 * 업체 · PO · 항차 이름 뒤에 " (복사)". 줄 글은 그대로(엑셀 행 복사처럼). 한 번의 Ctrl+Z로 통째 되돌림 */
var DUP_SUF = ' (복사)';
/* 레코드 안 모든 값 중 옛 id와 같은 글을 새 id로 (caseId · parent · ref · also · companyId 등 이름을 몰라도 다 따라감) */
function dupRemap(o, M) {
  if (Array.isArray(o)) return o.map(function (x) { return dupRemap(x, M); });
  if (o && typeof o === 'object') { var r = {}; Object.keys(o).forEach(function (k) { r[k] = dupRemap(o[k], M); }); return r; }
  return typeof o === 'string' && Object.prototype.hasOwnProperty.call(M, o) ? M[o] : o;
}
/* PO · 항차 묶음(cases)과 그 안의 줄 · 기록 · 메모를 새 id로 통째 복사. M = 미리 정한 id 바꿈(업체째 복제 때 업체 id) */
function dupBundle(cases, M) {
  M = M || {}; var S = {};
  cases.forEach(function (c) { M[c.id] = uid(); S[c.id] = 1; });
  var R = {};
  ['items', 'logs', 'notes'].forEach(function (k) { R[k] = (doc[k] || []).filter(function (r) { return !r.del && S[r.caseId]; }); R[k].forEach(function (r) { M[r.id] = uid(); }); });
  var t = now(), out = cases.map(function (c) { var n = dupRemap(clone(c), M); n.c = (c.c || t); return n; });
  ['items', 'logs', 'notes'].forEach(function (k) { R[k].forEach(function (r) { put(k, dupRemap(clone(r), M)); }); });
  out.forEach(function (n) { put('cases', n); });
  return out;
}
/* 같은 줄에 놓인 것들 사이에서 원본 바로 뒤로(순서 번호 다시 매김) */
function dupPlace(list, orig, nw, coll) {
  var L = list.filter(function (x) { return x.id !== nw.id; }), i = L.indexOf(orig); if (i < 0) return;
  L.splice(i + 1, 0, nw); L.forEach(function (x, k) { if (x.order !== k + 1) { x.order = k + 1; touch(coll, x); } });
}
function dupCase(c) {
  var lot = isLot(c), N = dupBundle([c].concat(lot ? [] : lotsOfOrder(c))), nc = N[0];
  nc.name = (c.name || '') + DUP_SUF; touch('cases', nc);
  var sibs = lot ? lotsOfOrder(parentOf(c)) : Object.keys(IX.cs).map(function (k) { return IX.cs[k]; }).filter(function (x) { var p = parentOf(x); return x.companyId === c.companyId && !(isLot(x) && p && p.companyId === c.companyId); });
  sibs.sort(function (a, b) { return (a.order || 0) - (b.order || 0) || (a.c || 0) - (b.c || 0); });
  dupPlace(sibs, c, nc, 'cases');
  return nc;
}
function dupCo(co) {
  var M = {}; M[co.id] = uid();
  var nco = dupRemap(clone(co), M); nco.name = (co.name || '') + DUP_SUF; put('companies', nco);
  dupBundle(doc.cases.filter(function (x) { return !x.del && x.companyId === co.id; }), M);
  dupPlace(companies(), co, nco, 'companies');
  return nco;
}
/* 줄: 그 줄 + 딸린 줄 전부(하위 · 만약 · 모듈 안 줄). 안끼리 이어진 화살표는 따라가고, 밖으로 이어진 화살표는 안 따라감 */
function dupItem(it) {
  var all = itemsOf(it.caseId).filter(function (x) { return !x.del; }), D = [it], q = [it], n = 0;
  while (q.length && n++ < 3000) { var x = q.shift(); all.forEach(function (y) { if (y.parent === x.id && D.indexOf(y) < 0) { D.push(y); q.push(y); } }); }
  var M = {}, NEW = {}; D.forEach(function (x) { M[x.id] = uid(); NEW[M[x.id]] = 1; });
  var N = D.map(function (x) { var r = dupRemap(clone(x), M), P = predIds(r).filter(function (id) { return NEW[id]; }); r.ref = P[0] || ''; r.also = P.slice(1); r.m = now(); return r; }), top = N[0];
  top.c = (it.c || now()) + 1;   // 하위 줄은 만든 순서로 놓이므로 원본 바로 뒤
  if (ordOf(it) != null) top.ord = it.ord + 0.5;   // 손으로 정한 순서가 있으면 원본과 다음 줄 사이
  if (SJ) {
    var p = parentOf2(it), L = (p ? sjKids(p) : sjTops(it.caseId)).slice(), i = L.indexOf(it);
    delete top.par;
    if (i >= 0) { if (sjRole(it) === 'seq') while (i + 1 < L.length && L[i + 1].par) i++; L.splice(i + 1, 0, top); N.forEach(function (x) { put('items', x); }); sjRenum(L); return top; }
  }
  N.forEach(function (x) { put('items', x); });
  return top;
}
/* 배경 · 경과 줄: 그 줄 + 딸린 하위 줄을 바로 밑에. 돌려주는 값 = 복제본 자리 */
function dupBg(o, i) {
  var L = sjBg(o); if (!L[i]) return -1;
  var n = sjBgSpan(L, i), C = clone(L.slice(i, i + n));
  L.splice.apply(L, [i + n, 0].concat(C)); sjBgSave(o, L); return i + n;
}
function dupRun(T) {
  var nm = '', res = null;
  if (T.k === 'co') { var co = IX.company[T.id]; if (!co) return; nm = co.name; change(function () { res = dupCo(co); }, '복제했어: ' + nm + ' (Ctrl+Z로 되돌리기)'); }
  else if (T.k === 'case') { var c = IX.cs[T.id]; if (!c) return; nm = c.name; change(function () { res = dupCase(c); if (ui.coFold) delete ui.coFold[c.companyId]; }, '복제했어: ' + (nm || '이름 없음') + ' (Ctrl+Z로 되돌리기)'); }
  else if (T.k === 'item') { var it = IX.item[T.id]; if (!it) return; change(function () { res = dupItem(it); if (ui.cur && ui.cur.t === 'i' && ui.cur.id === it.id) ui.cur = { t: 'i', id: res.id }; }, '줄을 복제했어 (Ctrl+Z로 되돌리기)'); }
  else if (T.k === 'bg') { var o = sjOwner(T.cid); if (!o) return; change(function () { var j = dupBg(o, T.i); if (j >= 0 && ui.cur && ui.cur.t === 's' && ui.cur.cid === T.cid) ui.cur = { t: 's', cid: T.cid, i: j }; }, '복제했어 (Ctrl+Z로 되돌리기)'); }
  if (typeof sjMarkCur === 'function') sjMarkCur();
}
function dupBtn(a, id, i) { return '<button data-a="' + a + '" data-id="' + id + '"' + (i != null ? ' data-i="' + i + '"' : '') + '>복제 <span class="mut">Ctrl+D</span></button>'; }
ACT.blkDup = function (el, e) { if (e) e.stopPropagation(); var p = ui.pop; ui.pop = null; if (!p || (p.k !== 'co' && p.k !== 'case')) { render(); return; } dupRun({ k: p.k, id: p.id }); };
ACT.itDup = function (el, e) { if (e) e.stopPropagation(); ui.pop = null; dupRun({ k: 'item', id: el.getAttribute('data-id') }); };
ACT.sjsDup = function (el, e) { if (e) e.stopPropagation(); ui.pop = null; dupRun({ k: 'bg', cid: el.getAttribute('data-id'), i: +el.getAttribute('data-i') }); };
/* Ctrl+D: 열린 우클릭 메뉴의 것 → 고른 칸(줄 · 배경 줄) → 목록에서 고른 줄 → 마우스를 올린 줄 · 카드 · 업체 → 지금 고른 PO. 글 쓰는 중엔 안 함 */
function dupTarget() {
  var P = ui.pop;
  if (P && P.type === 'blk' && (P.k === 'co' || P.k === 'case')) return { k: P.k, id: P.id };
  if (P && P.type === 'item' && IX.item[P.id]) return { k: 'item', id: P.id };
  if (P && P.type === 'sjs') return { k: 'bg', cid: P.cid, i: P.i };
  if (ui.cur && ui.cur.t === 'i' && IX.item[ui.cur.id]) return { k: 'item', id: ui.cur.id };
  if (ui.cur && ui.cur.t === 's') return { k: 'bg', cid: ui.cur.cid, i: ui.cur.i };
  var a = document.activeElement;
  if (railKeys || (a && a.closest && a.closest('.rail'))) {
    var r = railCur(railRows()), id = r && r.getAttribute('data-id');
    if (r && id) return r.getAttribute('data-a') === 'goCo' ? { k: 'co', id: id } : IX.cs[id] ? { k: 'case', id: id } : null;
  }
  var h = f2Hover && f2Hover.closest ? f2Hover : null, b;
  if (h && !h.closest('.rail')) {
    if ((b = h.closest('.bd .ln[data-id]')) && IX.item[b.getAttribute('data-id')]) return { k: 'item', id: b.getAttribute('data-id') };
    if ((b = h.closest('.bd .mcard[data-id], .bd .crow[data-id], .bd .apr[data-id]:not(.apnew)')) && IX.cs[b.getAttribute('data-id')]) return { k: 'case', id: b.getAttribute('data-id') };
    if ((b = h.closest('.bd .cohr[data-id], .bd .apco[data-id]')) && IX.company[b.getAttribute('data-id')]) return { k: 'co', id: b.getAttribute('data-id') };
  }
  if (h && (b = h.closest('.rail .ri[data-id]')) && b.getAttribute('data-id')) return b.getAttribute('data-a') === 'goCo' ? { k: 'co', id: b.getAttribute('data-id') } : IX.cs[b.getAttribute('data-id')] ? { k: 'case', id: b.getAttribute('data-id') } : null;
  if (ui.sel && IX.cs[ui.sel]) return { k: 'case', id: ui.sel };
  return null;
}
document.addEventListener('keydown', function (e) {
  if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || e.isComposing || (e.code !== 'KeyD' && String(e.key).toLowerCase() !== 'd')) return;
  e.preventDefault();   // 브라우저 즐겨찾기 창은 안 뜨게
  var a = document.activeElement;
  if (e.repeat || ui.modal || ui.linkFrom || (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)))) return;
  var T = dupTarget(); if (!T) return;
  e.stopImmediatePropagation(); dupRun(T);
}, true);

/* ───────── 신규 수주 판: "안 되면 (플랜 B)" 창 = 만약 줄을 빨리 적고 고치는 창 · Alt+방향키 (명세 5-2 · 5-4) ─────────
 * 수주 앱에서 플랜 B 항목 = 그 줄의 만약 줄(kind 'if', parent = 그 줄). 창에서 적은 것이 판의 점선 줄과 같은 자료.
 * 원래 앱(항차관리)의 플랜 B는 그대로(40-board.js). */
if (SJ) {
  planbList = function (it) { return it ? sjIfs(it).map(function (x) { return x.text; }) : []; };
  planbBtn = function (it) { var n = it ? sjIfs(it).length : 0; return '<button data-a="planbOpen" data-id="' + it.id + '">안 되면 (플랜 B)' + (n ? ' <span class="mut">' + n + '</span>' : '') + '</button>'; };
  planbChip = function () { return ''; };   // 판에 만약 줄이 바로 보임(숨기면 '만약 N' 딱지)
  var sjPbAt = function (el) { var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), L = it ? sjIfs(it) : []; return { it: it, x: L[i] || null }; };
  var sjPbKeep = function (fn) { var P = ui.pop; fn(); if (P && P.type === 'planb' && IX.item[P.id] && !IX.item[P.id].del) ui.pop = P; };
  ENT.planbAdd = function (el) {
    var it = IX.item[el.getAttribute('data-id')], v = lineText(el.value); if (!it || !v) return;
    el.value = ''; ui.focus = window.__noFocus ? '' : 'pb-n';
    change(function () { var n = sjNew(it.caseId, 'me', v, { parent: it.id, kind: 'if', noParse: true }); reindex(); sjAppendO(n, sjKids(it)); }, '만약 줄을 적었어');
  };
  CHG.planbSet = function (el) {
    var a = sjPbAt(el), v = lineText(el.value); if (!a.x || a.x.text === v) return;
    change(function () { sjPbKeep(function () { if (v) { a.x.text = v; touch('items', a.x); } else sjRemove(a.x); }); });
  };
  ACT.planbDel = function (el, e) {
    if (e) e.stopPropagation();
    var a = sjPbAt(el); if (!a.x) return;
    change(function () { sjPbKeep(function () { sjRemove(a.x); }); }, '만약 줄을 지웠어 (Ctrl+Z로 되돌리기)');
  };
  ACT.planbToItem = function (el, e) {   // 할 일로 = 종류를 할 일로 (윗줄 바로 다음 순서로)
    if (e) e.stopPropagation();
    var a = sjPbAt(el); if (!a.x) return;
    change(function () { sjPbKeep(function () { sjSetKind(a.x, ''); }); }, '할 일로 바꿨어: ' + a.x.text);
  };
}

/* Alt+←→ = 누구 차례(내부 ← 내 차례 → 고객), Alt+↑↓ = 순서(끌기와 같은 결과). 골라진 칸이나 고치는 중인 줄에서 */
var SJ_COLS3 = ['in', 'me', 'cu'];
function sjUnits(list) {   // 순서 줄 목록 → 층 묶음(동시에로 이어진 줄들) · 중간에 일어난 일은 따로
  var U = [];
  list.forEach(function (x) { if (x.par && sjK(x) !== 'ev' && U.length && sjK(U[U.length - 1][0]) !== 'ev') U[U.length - 1].push(x); else U.push([x]); });
  return U;
}
function sjMoveStep(it, dir) {   // dir -1 위 · +1 아래. 바뀌었으면 true
  var r = sjRole(it), p = parentOf2(it), all, pool;
  if (r === 'head' || r === 'loose') { all = sjTops(it.caseId); pool = all.filter(function (x) { return !x.ended && sjIsHead(x) === (r === 'head'); }); }
  else if (r === 'if') { all = sjKids(p); pool = sjIfs(p).filter(function (x) { return !x.ended; }); }
  else if (r === 'sub') { all = sjKids(p); pool = sjSubs(p).filter(function (x) { return !x.ended; }); }
  else {   // 순서 줄 · 중간에 일어난 일: 층 단위로
    all = sjKids(p);
    var live = all.filter(function (x) { return !x.ended && (sjK(x) === 'ev' || (sjRole(x) === 'seq')); });
    var U = sjUnits(live), ui0 = -1;
    U.forEach(function (u, k) { if (u.indexOf(it) >= 0) ui0 = k; });
    if (ui0 < 0) return false;
    var u = U[ui0], seq = all.filter(function (x) { return x.id !== it.id; }), anchor;
    if (u.length > 1) anchor = dir < 0 ? u[0] === it ? null : u[0] : u[u.length - 1] === it ? null : u[u.length - 1];   // 동시에 묶음에서 빼서 바로 위 · 아래 따로 한 층
    else { var nb = U[ui0 + dir]; if (!nb) return false; anchor = dir < 0 ? nb[0] : nb[nb.length - 1]; }
    if (u.length > 1 && !anchor) {   // 묶음 맨 위 줄을 위로(또는 맨 아래 줄을 아래로) = 묶음에서 빠져 따로 한 층
      if (dir < 0) { var nx = u[1]; delete nx.par; touch('items', nx); }
      delete it.par; touch('items', it); return true;
    }
    sjDetach(it); delete it.par;
    var j = seq.indexOf(anchor); seq.splice(dir < 0 ? j : j + 1, 0, it); sjRenum(seq); touch('items', it); return true;
  }
  var i = pool.indexOf(it), nb2 = pool[i + dir]; if (i < 0 || !nb2) return false;
  var rest = all.filter(function (x) { return x.id !== it.id; }), k2 = rest.indexOf(nb2);
  rest.splice(dir < 0 ? k2 : k2 + 1, 0, it); sjRenum(rest); return true;
}
if (SJ) document.addEventListener('keydown', function (e) {
  if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing || !/^Arrow(Up|Down|Left|Right)$/.test(e.key) || ui.modal || ui.tab !== 'board') return;
  var ae = document.activeElement, ed = ae && ae.classList && ae.classList.contains('tedit') ? ae : null;
  var id = ed ? ed.getAttribute('data-id') : ui.cur && ui.cur.t === 'i' ? ui.cur.id : ''; var it = id && IX.item[id]; if (!it) return;
  e.preventDefault(); e.stopPropagation();
  var vert = e.key === 'ArrowUp' || e.key === 'ArrowDown', dir = e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 1;
  if (!vert) {
    if (sjK(it) === 'ev') return;
    var k = SJ_COLS3.indexOf(colKey(it)), n = SJ_COLS3[k + dir]; if (!n) return;
  }
  var pos = ed ? ed.selectionStart : 0, txt = ed ? ed.value : null, moved = false;
  change(function () {
    if (ed && lineText(txt) && lineText(txt) !== it.text) { it.text = lineText(txt); touch('items', it); }
    moved = vert ? sjMoveStep(it, dir) : (sjSetCol(it, n), true);
  }, vert ? '순서를 바꿨어' : '누구 차례: ' + (n ? SJ_SIDE[n] : ''));
  if (ed) { ui.editItem = it.id; ui.focus = 'tedit'; ui.focusAt = pos; render(); }
}, true);

/* ───────── 안 적은 칸 = 빨간 느낌표 (수주 76, 12/20 사용자) ─────────
 * "확인 필요만 써놓은 것들은 니가 하이라이트해놓은 거랑 비교가 안 돼. 내가 해야 할 걸 안 한 거지 … 경각심을 느끼게 빨간 느낌표를 붙여줘"
 * "기본적으로 모든 것들은 내가 기입 안 하면 빨간 느낌표를 뜨게 해주고, 우클릭해서 느낌표 없애기, 느낌표 다시 살리기 이런 버튼만 만들어줘"
 * 대상 = P\u004f 카드(.poh) 안 적는 칸 · 고르는 칸 전부(끝난 P\u004f처럼 못 고치는 칸은 빼고). 비어 있으면 칸 안 왼쪽에 빨간 느낌표(.bang).
 * 없앤 칸 = 그 P\u004f(항차 칸은 그 항차) 자료 pjOk {열쇠: 1}에 기억(저장 칸 더하기만) → 느낌표 없음(.nb), 고르는 칸은 주황 "확인 필요" 대신 흐린 "—".
 * 열쇠 = data-fk에서 P\u004f · 항차 id를 뺀 것(복제해도 따라감). 채널 온도 [낮은] ~ [높은] = 한 짝(느낌표 하나). 모델을 빼면 뒤 모델 열쇠 번호를 당김(bangShift).
 * 값을 적으면 느낌표는 저절로 사라짐(기억은 그대로라, 다시 비워도 없앤 칸은 조용함). 색 = 상태에만: 빨강은 "빠뜨림" 하나 */
var BANG_SEL = '.poh textarea.apf, .poh input.pgi, .poh textarea.pgi, .poh select.pgi, .poh input.trkin';
function bangOwner(el) { var r = el.classList.contains('poneed') ? el.closest('.poln[data-id]') : el, id = r && r.getAttribute('data-id'); return id && IX.cs[id] || null; }
function bangKey(el) {
  if (el.classList.contains('poneed')) return 'dest';
  var fk = el.getAttribute('data-fk') || '', id = el.getAttribute('data-id') || ''; if (!fk || !id) return '';
  return fk.replace('-' + id, '').replace(/-(lo|hi)$/, '-chT');
}
function bangIsOff(o, k) { return !!(o && k && o.pjOk && o.pjOk[k]); }
function bangPaint(el) {
  var on = false, off = false, need = el.classList.contains('poneed');
  if (need || (!el.readOnly && !el.disabled && !el.classList.contains('ponin') && !el.classList.contains('nobang') && !el.closest('.sudet') && !String(el.value || '').trim())) {
    var o = bangOwner(el), k = bangKey(el);
    if (o && k && !o.closed) { if (bangIsOff(o, k)) off = true; else on = true; }
    if (on && /-hi$/.test(el.getAttribute('data-fk') || '')) { var lo = el.parentNode && el.parentNode.querySelector('input[data-f="lo"]'); if (lo && !String(lo.value || '').trim()) on = false; }   // 온도 두 칸이 다 비면 느낌표는 앞 칸 하나
  }
  el.classList.toggle('bang', on); el.classList.toggle('nb', off);
  if (need) el.textContent = off ? '—' : el.getAttribute('data-t') || '확인 필요';   // 도착지 = "↓ 아래 공장명 입력"(수주 105 사용자 "아래 공장명 입력하라고 해놔")
  else if (el.tagName !== 'SELECT') {   // 없앤 칸 = 흐린 "—"만(예시 글 안 띄움, 12/20 사용자 "헷갈려"), 다시 살리면 예시 글 다시
    if (off && !el.hasAttribute('data-bph')) { el.setAttribute('data-bph', el.getAttribute('placeholder') || ''); el.setAttribute('placeholder', '—'); }
    else if (!off && el.hasAttribute('data-bph')) { el.setAttribute('placeholder', el.getAttribute('data-bph')); el.removeAttribute('data-bph'); }
  }
  else if (el.tagName === 'SELECT' && !el.value) { var op = el.querySelector('option[value=""]'); if (op) { if (!op.hasAttribute('data-t')) op.setAttribute('data-t', op.textContent); op.textContent = off ? '—' : op.getAttribute('data-t'); } }
}
function bangScan(root) {
  if (!SJ) return;
  [].forEach.call((root || document).querySelectorAll(BANG_SEL + ', .poh .poneed'), bangPaint);
  if (typeof rfqScan === 'function') rfqScan(root);   // RFQ 때 적은 값 딱지 · 대조 필요 느낌표(64-rfq.js)
}
if (SJ && typeof document !== 'undefined') document.addEventListener('input', function (e) {
  var el = e.target; if (!el || !el.matches || !el.matches(BANG_SEL)) return;
  bangPaint(el); var hi = /-lo$/.test(el.getAttribute('data-fk') || '') && el.parentNode.querySelector('input[data-f="hi"]'); if (hi) bangPaint(hi);
});
function bangShift(c, i) {   // i번 모델을 뺐을 때: 그 모델 열쇠는 지우고 뒤 모델 열쇠는 한 칸씩 당김 (없앤 느낌표 pjOk · RFQ 값 pjRfq 둘 다)
  ['pjOk', 'pjRfq'].forEach(function (f) {
    if (!c[f]) return; var m = {}, M = c[f];
    Object.keys(M).forEach(function (k) { var r = /^(pohm|pohq)-(\d+)-(.*)$/.exec(k); if (!r) { m[k] = M[k]; return; } if (+r[2] === i) return; m[r[1] + '-' + (+r[2] > i ? +r[2] - 1 : +r[2]) + '-' + r[3]] = M[k]; });
    c[f] = m;
  });
}
ACT.bangTog = function (el, e) {
  if (e) e.stopPropagation();
  var o = IX.cs[el.getAttribute('data-id')], k = el.getAttribute('data-k'), off = el.getAttribute('data-v') === '1'; if (ui.pop && ui.pop.type === 'sud') delete ui.pop.menu; else ui.pop = null; if (!o || o.closed || !k) { render(); return; }
  change(function () { var m = Object.assign({}, o.pjOk || {}); if (off) m[k] = 1; else delete m[k]; o.pjOk = m; touch('cases', o); }, off ? '느낌표를 없앴어 (Ctrl+Z로 되돌리기)' : '느낌표를 다시 살렸어 (Ctrl+Z로 되돌리기)');
};
function bangBtn(B) { return '<button type="button" class="pbang" data-a="bangTog" data-id="' + esc(B.id) + '" data-k="' + esc(B.k) + '" data-v="' + (B.off ? '0' : '1') + '"><i class="pbangi' + (B.off ? '' : ' x') + '" aria-hidden="true"></i>' + (B.off ? '느낌표 다시 살리기' : '느낌표 없애기') + '</button>'; }
function bangPopHtml(P) { return '<div class="pop blkpop bangpop" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px">' + bangBtn(P.bang) + '</div>'; }
function bangInject(h, P) { return h ? h.replace(/^(<div class="pop[^>]*>)(<div class="ph[^>]*>[\s\S]*?<\/div>)?/, function (m) { return m + bangBtn(P.bang); }) : bangPopHtml(P); }   // 그 자리의 다른 메뉴(항차 삭제하기 · 직접 입력한 값 · P\u004f 메뉴) 맨 위에 한 줄
/* 우클릭: 빈 칸(느낌표가 있거나 없앤 칸)에서만. 그 자리에 원래 뜨던 메뉴가 있으면 그 맨 위에 한 줄로 끼움 */
if (SJ && typeof document !== 'undefined') document.addEventListener('contextmenu', function (e) {
  var t = e.target; if (!t || !t.closest || ui.modal || ui.linkFrom) return;
  var dn = typeof pohDoneCtx === 'function' ? pohDoneCtx(t) : null;   // 출하일 · 희망 도착일 칸 = "출하 완료로 표시" 등(수주 110)도 같은 메뉴에
  var el = t.closest(BANG_SEL + ', .poh .poneed'); if (!el || !(el.classList.contains('bang') || el.classList.contains('nb'))) {
    var pr = t.closest && t.closest('.poh .pocht'), hi = pr && pr.querySelector('input.bang, input.nb'); if (!hi || !t.matches || !t.matches('input') || String(t.value || '').trim()) { if (dn) pohDoneMenu(e, dn); return; } el = hi;   // 온도 짝의 다른 빈 칸
  }
  var o = bangOwner(el), k = bangKey(el); if (!o || !k || o.closed) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (el.closest('.sudet') && ui.pop && ui.pop.type === 'sud') { var z0 = window.ZM || 1; ui.pop.menu = { x: Math.max(8, Math.min(e.clientX, window.innerWidth - 240 * z0)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 60 * z0)), bang: { id: o.id, k: k, off: el.classList.contains('nb') } }; render(); return; }   // Set-up 상세일정 창 안 = 창은 그대로, 느낌표 메뉴만 위에(65-sud.js)
  var z = window.ZM || 1, base = null, r = el.closest('.poh .poln[data-id]:not(.poh0)'), l = r && IX.cs[r.getAttribute('data-id')], po = l && IX.cs[l.parent], f = el.getAttribute('data-f');
  if (l && po && isLot(l) && !l.del && !po.closed) base = { type: 'pohlot', id: l.id, k: -1 };
  else if (el.tagName === 'SELECT' && el.querySelector('option[value="' + POH_OWN + '"]') && pohOwnList(pohOwnK(f)).length) base = { type: 'own', k: pohOwnK(f) };
  else if (el.tagName === 'SELECT' || el.classList.contains('poneed')) { var b = el.closest('.apr[data-id]:not(.apnew)'); if (b && IX.cs[b.getAttribute('data-id')]) base = { type: 'blk', k: 'case', id: b.getAttribute('data-id'), rail: 0 }; }
  ui.menu = false; ui.pop = Object.assign(base || { type: 'bang' }, { x: Math.max(8, Math.min(e.clientX, window.innerWidth - 240 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 160 * z)), bang: { id: o.id, k: k, off: el.classList.contains('nb') }, done: dn });
  render();
}, true);

/* ───────── 신규 수주: 판에 엑셀 장점 녹이기 (12/17, SJ에서만) ─────────
 * 엑셀에서 실제로 적던 것: "PO 발행 확인 (8/20)" · "셋업 대기" · "회신 없음" · "담당자 변경" · "반품 결정" 같은 날짜 붙은 소식 한 줄,
 * 고정 정보(메인 장비 · 공정 · 모델 · 장소 · 담당자) · 목표, 지난 일은 매달 월별 칸으로 손으로 옮김. 문제는 소식이 글 속에 묻혀 단계 · 후속 조치를 놓침.
 * 판에서는:
 *  1) 카드마다 '소식' 한 줄 입력 → 날짜 · 종류를 읽고, 단계를 알아서 옮기고(되돌리기 Ctrl+Z), 놓치기 쉬운 후속 할 일을 바로 아래에 제안(누르면 판 줄이 됨)
 *  2) 이력 = 소식 + 판에서 끝낸 줄 · ◆ 일어난 일 · 안 됨이 날짜순으로 저절로 쌓임. 이번 달 · 지난달은 펼침, 그 전 달은 월별로 접힘
 *  3) 카드 머리 = 단계 · 상황(문제 · 멈춤 · 진행 중, 이유는 마우스 올리면) · 출하, 그 밑 한 줄 = 목표 · 고정 정보
 *  4) 판 위 '챙길 것' = 기한 지난 줄 · 3일 넘게 답 없는 줄 · 30일 넘게 소식 없는 프로젝트 · 아직 안 고른 제안. 누르면 그 카드로
 * 자료(더하기만): PO · 항차 줄에 pjGoal · pjTool · pjProc · pjItem · pjPlace · pjPpl · pjShip · pjHl. 소식 = 새 모음 doc.hist { caseId, at, tx, ty, fx(단계 바꿈), sg(제안), sgd(고른 · 지운 제안) } */
if (SJ) {
  COLLS.push('hist');
  var emptyDoc0 = emptyDoc; emptyDoc = function () { var d = emptyDoc0(); d.hist = []; return d; };
  if (!doc.hist) doc.hist = [];
  var reindex0 = reindex; reindex = function () { if (!doc.hist) doc.hist = []; reindex0(); pjIndex(); };
}
ui.pj = { q: '', mo: {}, info: {}, ed: '' };

/* ── 자료 ── */
var PJ_TY = [['ship', '출하'], ['setup', '셋업'], ['eval', '평가'], ['meet', '미팅'], ['issue', '이슈'], ['contact', '연락'], ['quote', '견적'], ['po', 'P\u004f'], ['etc', '기타']];
var PJ_HL = [['bad', '문제'], ['stop', '멈춤'], ['ok', '진행 중']];
function pjTyName(v) { for (var i = 0; i < PJ_TY.length; i++) if (PJ_TY[i][0] === v) return PJ_TY[i][1]; return '기타'; }
function pjHlName(v) { for (var i = 0; i < PJ_HL.length; i++) if (PJ_HL[i][0] === v) return PJ_HL[i][1]; return ''; }
function pjIndex() {
  var H = {}; IX.hm = {};
  (doc.hist || []).forEach(function (r) { if (r.del || !IX.cs[r.caseId]) return; IX.hm[r.id] = r; (H[r.caseId] = H[r.caseId] || []).push(r); });
  IX.hb = H;
}
function pjAtKey(at) { return at ? (at.length === 7 ? at + '-00' : at) : '0000'; }
function pjNews(c) { return (IX.hb && IX.hb[c.id]) || []; }
/* 이력 = 소식(직접) + 판에서 생긴 것(끝낸 줄 · ◆ 일어난 일 · 안 됨). 최근이 위 */
function pjLog(c) {
  var L = pjNews(c).map(function (r) { return { k: 'n', r: r, at: r.at || ymd(r.c || now()), t: r.c || 0, tx: r.tx, ty: r.ty || 'etc' }; });
  itemsOf(c.id).forEach(function (it) {
    if (sjK(it) === 'ev') L.push({ k: 'ev', it: it, at: it.at || ymd(it.c || now()), t: it.c || 0, tx: it.text, ty: pjGuess(it.text, 'issue') });
    if (sjDone(it) && it.doneAt) L.push({ k: 'done', it: it, at: ymd(it.doneAt), t: it.doneAt, tx: it.text, ty: pjGuess(it.text, 'etc') });
    else if (it.fail && it.failAt) L.push({ k: 'fail', it: it, at: ymd(it.failAt), t: it.failAt, tx: it.text, ty: 'issue' });
  });
  return L.sort(function (a, b) { var x = pjAtKey(a.at), y = pjAtKey(b.at); return x < y ? 1 : x > y ? -1 : (b.t || 0) - (a.t || 0); });
}

/* ── 날짜: 섞인 표기 모두 (12/10 · 26/7/9 · 2026-05 · '27년 1/9 · 8월 20일 · 2026.5.3 · 12월). 연도 없으면 오늘 + 45일 안의 가장 가까운 지난 날 ── */
function pjYear(m, d, ref) { var y = new Date(ref).getFullYear(); for (var yy = y + 1; yy >= y - 1; yy--) if (new Date(yy, m - 1, d || 1).getTime() <= ref + 45 * DAY) return yy; return y; }
function pjParse(v, ref) {
  ref = ref || now();
  var s = String(v || '').trim().replace(/[’‘`]/g, "'").replace(/^\((.*)\)$/, '$1').trim(); if (!s) return '';
  s = s.replace(/^'/, '').replace(/(\d+)\s*년\s*/, '$1/').replace(/(\d+)\s*월\s*(\d+)\s*일?/, '$1/$2').replace(/(\d+)\s*월$/, '$1월').replace(/\s+/g, '').replace(/\.$/, '');
  var ok = function (y, m, d) { if (m < 1 || m > 12) return null; if (d == null) return y + '-' + p2(m); var t = new Date(y, m - 1, d); return t.getMonth() === m - 1 && t.getDate() === d ? y + '-' + p2(m) + '-' + p2(d) : null; };
  var Y = function (n) { return n.length === 2 ? 2000 + +n : +n; }, x;
  if ((x = /^(\d{4}|\d{2})[-./](\d{1,2})[-./](\d{1,2})$/.exec(s))) return ok(Y(x[1]), +x[2], +x[3]);
  if ((x = /^(\d{4})[-./](\d{1,2})$/.exec(s))) return ok(+x[1], +x[2]);
  if ((x = /^(\d{2})[-./](\d{1,2})$/.exec(s)) && +x[1] > 12) return ok(Y(x[1]), +x[2]);
  if ((x = /^(\d{1,2})[-./](\d{1,2})$/.exec(s))) return ok(pjYear(+x[1], +x[2], ref), +x[1], +x[2]);
  if ((x = /^(\d{4}|\d{2})\/(\d{1,2})월$/.exec(s))) return ok(Y(x[1]), +x[2]);
  if ((x = /^(\d{1,2})월$/.exec(s))) return ok(pjYear(+x[1], 0, ref), +x[1]);
  return null;
}
var PJ_DT = "'?\\d{2,4}\\s*년\\s*\\d{1,2}(?:\\s*월(?:\\s*\\d{1,2}\\s*일)?|[/.]\\d{1,2})?|\\d{1,2}\\s*월(?:\\s*\\d{1,2}\\s*일)?|\\d{2,4}[-./]\\d{1,2}(?:[-./]\\d{1,2})?|\\d{1,2}[/.]\\d{1,2}";
function pjSplit(text, ref) {
  var t = String(text || '').trim(), m, at;
  if ((m = new RegExp('\\s*\\((' + PJ_DT + ')\\)\\s*$').exec(t)) && (at = pjParse(m[1], ref))) return { at: at, tx: t.slice(0, m.index).trim() };
  if ((m = new RegExp('^\\(?(' + PJ_DT + ')\\)?\\s*[:·\\-]?\\s+').exec(t)) && (at = pjParse(m[1], ref))) return { at: at, tx: t.slice(m[0].length).trim() };
  return { at: '', tx: t };
}
var PJ_GUESS = [['issue', /이슈|문제|불량|고장|반품|클레임|지연|보류|취소|무응답|회신 ?없|답 ?없|불만|화남|컴플레인|에러|알람/i], ['po', /\bP[O]\b|발주|수주/], ['quote', /견적|RFQ|사양서|스펙|spec|quot/i], ['ship', /출하|선적|입항|도착|배송|통관|ship/i],
  ['setup', /셋업|설치|set ?up|turn-?on|가동|시운전/i], ['eval', /평가|데모|demo|테스트|시험|eval|양산 ?판정/i], ['meet', /미팅|회의|방문|meeting|콜|call|화상/i], ['contact', /회신|연락|담당자|메일|답장|응답|문의/i]];
function pjGuess(t, def) { for (var i = 0; i < PJ_GUESS.length; i++) if (PJ_GUESS[i][1].test(t || '')) return PJ_GUESS[i][0]; return def || 'etc'; }
/* ── 소식 → 단계 · 후속 할 일 (엑셀에서 글 속에 묻혀 놓치던 것). 위에서부터 처음 맞는 것 하나. 할 일 = [글, 칸(me · cu · in), 며칠 뒤 기한] ── */
var PJ_RULES = [
  [/반품/, 'hold', [['반품 절차 · 회수 일정 확인', 'me', 2]]],
  [/보류|중단|취소|pending/i, 'hold', [['재개 시점 확인', 'cu', 30]]],
  [/회신 ?없|답 ?없|무응답|응답 ?없|연락 ?없/, '', [['회신 재촉 (메일 · 전화)', 'me', 0]]],
  [/담당자.{0,6}(변경|바뀜|바뀌|교체|퇴사)/, '', [['새 담당자 확인하고 담당자 칸 고치기', 'me', 0], ['새 담당자에게 현황 공유', 'me', 3]]],
  [/양산.{0,8}(수주|확정|P[O]|발주)/, 'mass', [['양산 납기 · 수량 확정', 'me', 7]]],
  [/정상 ?(운영|가동)|운영 ?중/, 'run', []],
  [/(평가|데모|demo|evaluation).{0,8}(시작|착수|들어감|중)/i, 'eval', [['평가 중간 점검', 'cu', 90], ['평가 결과 · 양산 판정 확인', 'cu', 180]]],
  [/(셋업|설치|set ?-?up|turn ?-?on).{0,8}(끝|완료|마침|됨)|가동 ?(시작|완료)/i, 'eval', [['데모 평가 시작 확인', 'cu', 7]]],
  [/(셋업|설치|set ?-?up).{0,6}(시작|착수|들어감|진행)/i, 'setup', [['셋업 끝나는 날 확인', 'me', 7]]],
  [/(도착|입항|통관|수령)(?!\s*(후|하면|되면))/, 'ship', [['셋업 일정 잡기', 'me', 3]]],
  [/(출하|선적|발송|ship).{0,6}(완료|했|함|됨|끝)|shipped/i, 'ship', [['도착 확인', 'cu', 14]]],
  [/P[O]\s*(접수|발행|받|수령|들어)|발주\s*(접수|받)/, 'won', [['출하 일정 확정', 'me', 3]]],
  [/수주\s*(확정|통보|결정)|낙찰|award/i, '', [['P\u004f 발행 일정 확인', 'me', 7]]],
  [/(견적|사양서|스펙|spec).{0,8}(제출|송부|보냄|발송|전달)/i, 'quote', [['견적 회신 받기', 'cu', 7]]],
  [/RFQ|견적.{0,4}(요청|문의).{0,4}(받|접수|옴|들어)/i, 'quote', [['견적 · 사양서 내기', 'me', 5]]]
];
/* "…하기로 함 · 예정 · 계획" = 아직 안 일어난 일 → 단계 · 제안 규칙을 적용 안 함 */
var PJ_NOTYET = /예정|계획|하기로|할 것|전 서류|전에/;
function pjRule(t) { if (PJ_NOTYET.test(t || '')) return null; for (var i = 0; i < PJ_RULES.length; i++) if (PJ_RULES[i][0].test(t || '')) return PJ_RULES[i]; return null; }
var PJ_ORD = { quote: 1, won: 2, ship: 3, setup: 4, eval: 5, run: 5.5, mass: 6, hold: 9 };

/* ── 상황: 문제 · 멈춤 · 진행 중. 사람이 고르면 그 값(꽉 찬 점), 아니면 판 자료로 자동(빈 점) ── */
function pjOverdue(c) { return itemsOf(c.id).filter(function (it) { return it.due && !sjDone(it) && !it.ended && dayDiff(it.due, now()) < 0; }); }
function pjNoReply(c) {
  var out = [];
  sjTops(c.id).forEach(function (x) { if (x.ended) return; var L = sjIsHead(x) ? (sjState(x).st === 'now' ? sjState(x).now : []) : sjRole(x) === 'loose' && !sjDone(x) ? [x] : []; L.forEach(function (y) { if (colKey(y) !== 'me' && sjDayN(sjSince(y)) >= 3) out.push(y); }); });
  return out;
}
function pjBlocked(c) { return sjTops(c.id).some(function (x) { return !x.ended && sjIsHead(x) && sjState(x).st === 'blk'; }); }
function pjLastT(c) { var t = c.c || 0; pjLog(c).slice(0, 1).forEach(function (x) { var r = parseRdd(x.at); t = Math.max(t, r ? r.t : 0, x.t || 0); }); itemsOf(c.id).forEach(function (it) { t = Math.max(t, it.c || 0); }); return t; }
function pjQuietD(c) { var k = sjStageKey(c.stage); return k === 'setup' || k === 'eval' || k === 'ship' ? 14 : k === 'run' || k === 'mass' ? 90 : 30; }
function pjQuiet(c) { return pjLeaf(c) && !c.closed && sjStageKey(c.stage) !== 'hold' && now() - pjLastT(c) > pjQuietD(c) * DAY; }
/* ◆ 일어난 일(판 줄)도 소식과 같은 규칙: 단계 제안 · 후속 할 일 제안. 고른 · 지운 것은 it.pjSgd, 단계 제안 지움은 it.pjFxNo */
/* 제안이 이미 판에 있는 줄과 같으면(낱말 60% 넘게 겹치면) 안 보임 */
function pjWords(t) { return String(t || '').toLowerCase().replace(/[()·,.\-:/]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 1; }); }
function pjMatch(cid, t, skip) {
  var W = pjWords(t); if (!W.length) return null;
  return itemsOf(cid).filter(function (it) { if ((skip || []).indexOf(it.id) >= 0 || it.ended || sjK(it) === 'ev' || sjDone(it)) return false; var X = pjWords(it.text).join(' '); return W.filter(function (w) { return X.indexOf(w) >= 0; }).length / W.length >= 0.6; })[0] || null;
}
function pjHave(cid, s) { return !s[3] && !s[4] && !!pjMatch(cid, s[0]); }
function pjEvSug(c, it) {
  var r = pjRule(it.text), at = it.at || ymd(it.c || now()); if (!r || (sjIsHead(it) && sjState(it).st === 'done') || pjAtKey(at) < ymd(now() - 30 * DAY)) return { fx: '', sg: [] };
  var st = r[1], cur = sjStageKey(c.stage), fx = st && !it.pjFxNo && st !== cur && (st === 'hold' || !cur || cur === 'hold' || (PJ_ORD[st] || 0) > (PJ_ORD[cur] || 0)) ? st : '';
  if (pjLotOfPo(c) && sjKids(it).length) return { fx: fx, sg: [] };   // 항차에 이미 흐름(층)이 있으면 후속 할 일 제안은 겹침
  return { fx: fx, sg: (r[2] || []).map(function (s, i) { return (it.pjSgd || []).indexOf(i) < 0 && !pjHave(c.id, s) ? { s: s, i: i } : null; }).filter(Boolean) };
}
function pjLeaf(c) { return isLot(c) || !lotsOfOrder(c).some(function (l) { return !l.closed; }); }
function pjHealth(c) {
  if (c.pjHl && pjHlName(c.pjHl)) return { v: c.pjHl, auto: false, why: '직접 고름' };
  if (sjStageKey(c.stage) === 'hold') return { v: 'stop', auto: true, why: '단계가 반품 · 보류' };
  var od = pjOverdue(c).length; if (od) return { v: 'bad', auto: true, why: '기한 지난 줄 ' + od };
  if (pjLotOfPo(c) && !pjDelivered(c) && pjDayOf(c.date) && dayDiff(pjDayOf(c.date), now()) < 0) return { v: 'bad', auto: true, why: '약속일 지났는데 아직 도착 전' };
  if (pjBlocked(c)) return { v: 'bad', auto: true, why: '막힌 이슈가 있음(다음 수를 정해야 함)' };
  if (urgOwn(c) === 'r') return { v: 'bad', auto: true, why: '빨강 표시' };
  var nr = pjNoReply(c).filter(function (y) { return sjDayN(sjSince(y)) >= 7; }); if (nr.length) return { v: 'bad', auto: true, why: '7일 넘게 답 없는 줄 ' + nr.length };
  if (pjQuiet(c)) return { v: 'stop', auto: true, why: pjQuietD(c) + '일 넘게 새 소식 · 줄 없음' };
  return { v: 'ok', auto: true, why: '기한 지난 줄 · 막힌 이슈 · 오래 답 없는 줄 없음' };
}
function pjHlChip(c) {
  var h = pjHealth(c);
  return '<span class="ifc pjhlw"><span class="ifl">상황</span><button type="button" class="pjhl hl-' + h.v + (h.auto ? ' auto' : '') + '" data-a="pjHlNext" data-id="' + c.id + '" title="' + esc((h.auto ? '자동: ' : '직접 고름 · ') + h.why + ' · 누를 때마다 문제 → 멈춤 → 진행 중 → 자동') + '"><i></i>' + pjHlName(h.v) + '</button></span>';
}
var PJ_HL_NEXT = { '': 'bad', bad: 'stop', stop: 'ok', ok: '' };
ACT.pjHlNext = function (el, e) { if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')]; if (!c) return; var v = PJ_HL_NEXT[c.pjHl || ''] ; change(function () { c.pjHl = v; touch('cases', c); }); };
ACT.pjTyOpen = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); ui.pj.tyOpen = ui.pj.tyOpen === id ? '' : id; render(); };   // 종류: 누르면 전부 펼쳐 놓고 고름(사용자 12/17)
ACT.pjTySet = function (el, e) { if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')], v = el.getAttribute('data-v'); ui.pj.tyOpen = ''; if (!x || x.ty === v) { render(); return; } change(function () { x.ty = v; touch('hist', x); }); };
ACT.pjTyNext = function (el, e) { if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')]; if (!x) return; var i = 0; PJ_TY.forEach(function (t, k) { if (t[0] === x.ty) i = k; }); change(function () { x.ty = PJ_TY[(i + 1) % PJ_TY.length][0]; touch('hist', x); }); };

/* ── 카드 머리 밑 한 줄: 목표 · 고정 정보 (빈 칸도 늘 "—"로 보임) ── */
var PJ_INFO = [['pjGoal', '목표', 'pjf'], ['pjTool', '메인 장비', 'pjf'], ['pjProc', 'Process', 'pjf'], ['pjItem', '모델 · 수량', 'pjf'], ['pjPlace', '장소', 'pjf'], ['pjPpl', '담당자', 'pjf']];
function pjInfoHtml(c) { return '<div class="pjinfo">' + PJ_INFO.filter(function (x) { return !pjLotOfPo(c) || x[0] === 'pjTool' || x[0] === 'pjItem'; }).map(function (x) { return ftext(c, x[0], x[1], x[2]); }).join('') + '</div>'; }   // 빈 칸도 숨기지 않고 같은 자리에 "—" (사용자 규칙)

/* ── P\u004f 받은 건 = P\u004f 카드(번호 · 인코텀즈 · 결제 · 배송지). 그 아래 항차(배송 차수)는 시기가 달라 항차마다 따로 챙김 ── */
function pjIsPo(c) { if (!c || isLot(c)) return false; var k = sjStageKey(c.stage); return !!c.pjPo || (PJ_ORD[k] >= 2 && k !== 'hold'); }
function pjLotOfPo(c) { var p = isLot(c) && parentOf(c); return !!(p && pjIsPo(p)); }
var PJ_PAY = { '': '아직', bill: '청구함', paid: '받음' }, PJ_PAY_NEXT = { '': 'bill', bill: 'paid', paid: '' };
function pjPayChip(c, f, lab) { var v = c[f] || ''; return '<span class="ifc pjpayw"><span class="ifl">' + lab + '</span><button type="button" class="pjpay pay-' + (v || 'no') + '" data-a="pjPayNext" data-id="' + c.id + '" data-f="' + f + '" title="누를 때마다 아직 → 청구함 → 받음">' + PJ_PAY[v] + '</button></span>'; }
ACT.pjPayNext = function (el, e) { if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c || !/^pjPay[12]$/.test(f)) return; change(function () { c[f] = PJ_PAY_NEXT[c[f] || '']; touch('cases', c); }); };
function pjDayOf(v) { var r = parseRdd(v || ''); return r && !r.month ? r.t : 0; }
/* 약속일(P\u004f)과 메일로 받은 일정이 다르면 며칠 차이인지 */
function pjDateDiff(c) { var a = pjDayOf(c.date), b = pjDayOf(c.pjMail); return a && b ? dayDiff(b, a) : 0; }
function pjDelivered(c) { return (PJ_ORD[sjStageKey(c.stage)] || 0) >= PJ_ORD.setup && sjStageKey(c.stage) !== 'hold'; }
var PJ_FLOW = [['생산 완료 확인', 'me'], ['출하 (선적)', 'me'], ['현지 도착 확인', 'me', 'date'], ['셋업 · 시운전', 'me'], ['고객 승인 받기', 'cu', 'pjAcc']];
/* ── 장비(항차) 카드 머리 칸 (사용자 12/17) ──
 * 늘 보임 = P\u004f 번호 · 출하일 · 도착일 · 장비명 · 대수 · 장소 · 담당자: 이름표 위 · 값 아래 타일, 날짜엔 D-day.
 * 아랫줄(접힘, 카드마다 기억) = 메인 장비 · 인코텀즈 · 결제 조건 · 배송지 · 공정 · 모델 · 수량 (목표는 P\u004f 띠 · 카드 머리에, 사용자 12/17) (+ P\u004f 받은 항차: 메일 일정 · 승인 기한 · 대금).
 * P\u004f 것(번호 · 인코텀즈 · 결제 · 배송지 · 공정)은 위 P\u004f 칸을 고침 = 같은 P\u004f 항차끼리 같이 바뀜. 장비 · 장소 · 담당자는 항차 칸(비면 P\u004f 값) */
function pjOwner(c) { return (isLot(c) && parentOf(c)) || c; }
function pjOwn(c, f) { return isLot(c) ? lotVal(c, f) : c[f] || ''; }
function pjDd(t) {
  if (!t) return '';
  var d = dayDiff(t, now());
  return '<span class="pjdd' + (d < 0 ? ' past' : d <= 14 ? ' near' : '') + '">' + (d > 0 ? 'D-' + d : d === 0 ? '오늘' : -d + '일 지남') + '</span>';
}
function pjAdd(h, x) { return h.slice(0, -7) + x + '</span>'; }   // 칸(fc) 끝에 덧붙이기
function pjGrp(lab, h, cls) { return '<div class="pjgb' + (cls ? ' ' + cls : '') + '" data-g="' + lab + '"><div class="pjgc">' + h + '</div></div>'; }   // 성격별 묶음(사용자 12/17: 다른 종류를 한 줄에 섞지 말 것). 묶음 제목은 안 씀("칸 아깝게") = 간격 · 테로만 구분
function pjHealthAuto(c) { var s = c.pjHl; c.pjHl = ''; var h = pjHealth(c); c.pjHl = s; return h.v; }
/* 고르는 칸 = 값 전부를 펼쳐 둔 단추 줄(사용자 12/17 "누르면 바뀌게 하지 말고 한번에 쫙 펼쳐놔"). 지금 값만 칠함 */
function pjSeg(c, f, lab, opts, cur) {
  return '<span class="ifc pjsegw" data-f="' + f + '"><span class="ifl">' + lab + '</span><span class="pjseg" role="group" aria-label="' + lab + '">' + opts.map(function (o) {
    return '<button type="button" class="pjsb' + (o[0] === cur ? ' on' : '') + (o[2] ? ' ' + o[2] : '') + '" data-a="pjSegSet" data-id="' + c.id + '" data-f="' + f + '" data-v="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '">' + o[1] + '</button>';
  }).join('') + '</span></span>';
}
ACT.pjSegSet = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = el.getAttribute('data-v'); if (!c || !/^(stage|pjHl|pjPay1|pjPay2|pjKind|pjPoKind|pjSplit)$/.test(f)) return;
  var cur = f === 'stage' ? sjStageKey(c.stage) : c[f] || '', inPop = !!el.getAttribute('data-x'); if (inPop) ui.pop = null;
  if (cur === v) { if (!/^pj(Po)?Kind$/.test(f) || inPop || !v) { if (inPop) render(); return; } v = ''; }   // 종류(P\u004f 종류 · 제품 종류): 판에서 같은 값을 또 누르면 비움
  change(function () { c[f] = v; touch('cases', c); });
};
/* P\u004f 종류(사용자 12/17): 왼쪽 목록 P\u004f 줄 딱지(누르면 전부 펼친 고르기) + 판 P\u004f 머리의 펼친 단추 줄. 종류마다 색. 같은 값을 또 누르면 비움 */
var PJ_POKIND = [['demo', 'Demo'], ['mass', '양산'], ['add', '추가 발주'], ['spare', 'Spare'], ['free', '무상 교체']];
function pjPoKindName(v) { for (var i = 0; i < PJ_POKIND.length; i++) if (PJ_POKIND[i][0] === v) return PJ_POKIND[i][1]; return ''; }
function pjPoKindSeg(c) { return pjSeg(c, 'pjPoKind', '종류', PJ_POKIND.map(function (o) { return [o[0], o[1], 'kd-' + o[0]]; }), pjPoKindName(c.pjPoKind) ? c.pjPoKind : ''); }
function pjPoKindTag(c, rail) {   // 왼쪽 목록 딱지(rail = 고른 종류만, 비면 안 그림) · P\u004f 머리 칸
  var v = pjPoKindName(c.pjPoKind) ? c.pjPoKind : ''; if (rail && !v) return '';
  return '<span class="rkd' + (v ? ' kd-' + v : ' none') + '" data-a="pjPoKindPick" data-id="' + c.id + '" role="button" title="P\u004f 종류 고르기">' + (v ? pjPoKindName(v) : '종류') + '</span>';
}
ACT.pjPoKindPick = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var id = el.getAttribute('data-id'); if (!IX.cs[id]) return;
  if (ui.pop && ui.pop.type === 'pjpokind' && ui.pop.id === id) { ui.pop = null; render(); return; }
  var r = el.getBoundingClientRect(); closeFloat(); ui.pop = { type: 'pjpokind', id: id, x: Math.max(8, Math.min(r.left, window.innerWidth - 300)), y: r.bottom + 4, ay: r.top }; render();
};
function pjPoKindPop() {
  var P = ui.pop, c = IX.cs[P.id]; if (!c) return '';
  var cur = pjPoKindName(c.pjPoKind) ? c.pjPoKind : '';
  return '<div class="pop ipop sjpop pjkpop" data-ay="' + (P.ay != null ? P.ay : -1) + '" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px"><div class="ph tx" style="max-width:300px">' + esc(c.name || '') + '</div><div class="psub"><span class="psl">종류</span><span class="pseg pjkseg">' +
    PJ_POKIND.concat([['', '없음']]).map(function (o) { return '<button type="button" class="' + (o[0] ? 'kd-' + o[0] : 'kd-0') + (cur === o[0] ? ' on' : '') + '" data-a="pjSegSet" data-id="' + c.id + '" data-f="pjPoKind" data-v="' + o[0] + '" data-x="1" aria-pressed="' + (cur === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</span></div></div>';
}
/* 총 Qty: 아래 항차 Qty를 저절로 더함(항차가 없으면 자기 Qty). 판 P\u004f 이름 바로 옆 · 왼쪽 목록 */
function pjTotHtml(c) { var t = orderQtyText(c); return '<span class="pjtot' + (t ? '' : ' z') + '" title="아래 항차 Qty 합계 (자동)">총 <b>' + (t ? esc(t.replace(/대$/, '')) : '—') + '</b>' + (t ? '대' : '') + '</span>'; }
/* 항차 카드의 P\u004f 번호 칸(사용자 12/17): 여기선 못 씀. 위 P\u004f 이름 칸에 쓰면 저절로 뜸. 누르면 위 칸으로 */
function pjPoShow(o) { var po = String(o.pjPo || '').trim(), nm = String(o.name || '').trim(); if (/^새 PO( \(\d+\))?$/.test(nm)) nm = ''; return po && nm.indexOf(po) >= 0 ? po : nm || po; }
/* PO 번호 칸 = "PO No." · 비면 빨간 "미입력"(사용자 12/17 현황표 요청: "신규" 말고 "PO No. 미입력") */
function pjPoNo(o) { return ftext(o, 'pjPo', 'P\u004f No.', 'pjf').replace('placeholder="미확인"', 'placeholder="미입력"'); }
function pjPoRo(o) {
  var v = pjPoShow(o);
  return fc('pjPo', 'P\u004f No.', '<button type="button" class="pjporo' + (v ? '' : ' none') + '" data-a="pjPoUp" data-id="' + o.id + '" title="여기선 못 써. 위 P\u004f 이름 칸에 쓰면 저절로 떠 (누르면 그 칸으로)">' + (v ? esc(v) : '미입력') + '</button>', !v, v ? 'ro' : 'ro need');
}
ACT.pjPoUp = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return;
  closeFloat(); ui.editItem = ''; if (ui.fold) delete ui.fold[c.id]; ui.editCase = c.id; ui.focus = 'cedit'; ui.focusEnd = 1; render();
  var q = document.querySelector('.bd .crow[data-id="' + c.id + '"] .cedit'); if (q && q.scrollIntoView) q.scrollIntoView({ block: 'center' });
};
/* 중요 칸(P\u004f 번호 · 출하일 · 희망 도착일 · Qty · 장소 · 담당자)이 비면 class need(빈 칸 글은 다른 빈 칸과 같은 빨간 '미확인'). 판 위 챙길 것 '빈 칸'에도 모임. 칸 어디를 눌러도 바로 씀(이 파일 끝) */
function pjNeed(h) { return h.indexOf('class="ifc empty') < 0 ? h : h.replace('class="ifc empty', 'class="ifc empty need'); }
function pjBlanks(c) {
  if (c.closed || !pjLeaf(c)) return [];
  var o = pjOwner(c), B = [];
  if (isLot(c) && o !== c ? !pjPoShow(o) : pjIsPo(c) && !c.pjPo) B.push(['pjPo', 'P\u004f 번호']);
  if (!String(c.pjShip || '').trim()) B.push(['pjShip', '공장(GST) 예상 출하일']);
  if (!parseRdd(c.date || '')) B.push(['date', '희망 도착일']);
  if (!qtyBare(c.qty)) B.push(['qty', 'Qty']);
  if (!pjOwn(c, 'pjPlace')) B.push(['pjPlace', '장소']);
  if (!pjOwn(c, 'pjPpl')) B.push(['pjPpl', '담당자']);
  return B;
}
/* 제품 구분(사용자 12/18 "프로덕트는 칠러 스크러버가 아니고, 장비 또는 파츠로 나뉘어. 장비일 경우는 칠러, 스크러버고, 파츠는 그냥 파츠야"):
 * 1단 [장비 | 파츠] → 장비면 바로 옆 2단 [칠러 | 스크러버]. 관리표 Product · 장비 카드 제목 왼쪽 · 왼쪽 목록 딱지(CHI · SCR · PARTS) 모두 같음.
 * 자료 c.pjKind: 'chi' · 'scr'(= 장비, 옛 자료 그대로 장비로) · 'eq'(장비, 종류 아직) · 'parts' · ''. 칠러 = Ch(채널 수) · 스크러버 = Inlet 수, 파츠는 사양 트리 없음 */
var PJ_KIND = [['chi', 'Equip. · 칠러', 'CHI'], ['scr', 'Equip. · 스크러버', 'SCR'], ['parts', 'Parts', 'PARTS']];   // 보이는 이름 Equip. · Parts(사용자 12/19 밤 "제품은 장비 말고 Equip. Parts"), 저장 값 그대로
function pjIsEq(k) { return k === 'eq' || k === 'chi' || k === 'scr'; }
function pjKindName(k) { return k === 'eq' ? 'Equip.' : (PJ_KIND.filter(function (o) { return o[0] === k; })[0] || [0, ''])[1]; }
function pjKindSeg(c) {
  var cur = c.pjKind || '', eq = pjIsEq(cur);
  var b = function (v, t, on, tip) { return '<button type="button" class="pjsb k-' + v + (on ? ' on' : '') + '" data-a="pjKindSet" data-id="' + c.id + '" data-v="' + v + '" aria-pressed="' + on + '" title="' + tip + (on ? ' (다시 누르면 ' + (v === 'chi' || v === 'scr' ? '장비만 남김' : '비움') + ')' : '') + '">' + t + '</button>'; };
  return '<span class="pjkw"><span class="pjseg pjkind" role="group" aria-label="제품 구분">' + b('eq', 'Equip.', eq, '제품: Equip. (칠러 · 스크러버)') + b('parts', 'Parts', cur === 'parts', '제품: Parts') + '</span>' +
    (eq ? '<span class="pjk2w"><span class="pjkar" aria-hidden="true">›</span><span class="pjseg pjkind pjk2" role="group" aria-label="장비 종류">' + b('chi', '칠러', cur === 'chi', '장비 종류: 칠러') + b('scr', '스크러버', cur === 'scr', '장비 종류: 스크러버') + '</span></span>' : '') + '</span>';   // 줄이 좁으면 › 째로 다음 줄
}
ACT.pjKindSet = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v'), cur, n; if (!c || c.closed || !/^(eq|parts|chi|scr)$/.test(v)) return;
  cur = c.pjKind || '';
  n = v === 'eq' ? (pjIsEq(cur) ? '' : 'eq') : v === 'parts' ? (cur === 'parts' ? '' : 'parts') : (cur === v ? 'eq' : v);   // 장비 · 파츠를 또 누르면 비움, 칠러 · 스크러버를 또 누르면 장비만
  change(function () { c.pjKind = n; touch('cases', c); }, '제품: ' + (pjKindName(n) || '비움'));
};
/* 사양 트리 박스(사용자 12/17 현황표 수정 요청): 장비 카드 정보 줄에 테두리 박스 하나.
 *  칠러:    No. of Channel [n]  → ├ Ch1 [20~70] °C … └ ChN   (채널마다 온도 범위)
 *  스크러버: No. of Inlet [n] / No. of Channel [m] → ├ Ch1 ← Inlet 1 … (장비 챔버 → 배관 → Inlet → Channel, 보통 같은 수)
 *  비면 빨간 "미확인". 자료 c.pjCh(채널 수, 두 종류 같은 칸) · c.pjInlet · c.pjChT ['20~70', …] */
var PJ_CH_MAX = 12;
function pjN(v) { var n = parseInt(v, 10) || 0; return Math.min(Math.max(n, 0), PJ_CH_MAX); }
function pjChN(c) { return pjN(c.pjCh); }
var PJ_UNK = '<span class="iph unk">미확인</span>';
function pjTrRow(lab, body) { return '<div class="pjtr"><span class="pjtl">' + lab + '</span>' + body + '</div>'; }
function pjSpecBox(c) {
  if (c.pjKind !== 'chi' && c.pjKind !== 'scr') return '';
  var head, rows = '', n, i;
  if (c.pjKind === 'chi') {
    head = fnum(c, 'pjCh', 'No. of Channel', '', c.pjCh || '');
    n = pjChN(c); var t = c.pjChT || [];
    for (i = 0; i < n; i++) { var v = t[i] || '';
      rows += pjTrRow('Ch' + (i + 1), '<span class="ifv' + (v ? '' : ' empty') + '"><input class="fx n unk" data-c="pjChTSet" data-id="' + c.id + '" data-f="pjChT" data-k="' + i + '" value="' + esc(v) + '" placeholder="미확인" aria-label="Ch' + (i + 1) + ' 온도 범위 (예: 20 70)" title="온도 범위: 숫자 둘 (예: 20 70 → 20~70°C)" spellcheck="false" autocomplete="off"><span class="u">°C</span></span>'); }
  } else {
    head = fnum(c, 'pjInlet', 'No. of Inlet', '', c.pjInlet || '') + '<span class="pjsl" aria-hidden="true">/</span>' + fnum(c, 'pjCh', 'No. of Channel', '', c.pjCh || '');
    var ni = pjN(c.pjInlet), nc = pjChN(c); n = Math.max(ni, nc);
    for (i = 0; i < n; i++) rows += pjTrRow(i < nc ? 'Ch' + (i + 1) : PJ_UNK, '<span class="pjarr" aria-hidden="true">←</span><span class="pjtv">' + (i < ni ? 'Inlet ' + (i + 1) : PJ_UNK) + '</span>');
  }
  return '<div class="pjgb pjtree k-' + c.pjKind + '"><div class="pjth">' + head + '</div>' + (rows ? '<div class="pjtrs">' + rows + '</div>' : '') + '</div>';
}
/* Qty. 2 이상 + 도착지가 다르면 한 대(set)씩 트리: ├ #1 → [도착지] [따로 적을 것(출하일 · 상태)]. 같으면 한 줄(나누지 않음). 자료 c.pjSplit ('1'|'') · c.pjSets [{to, nt}] */
function pjQtyBox(c) {
  var q = pjN(qtyBare(c.qty)); if (q < 2 || c.pjSplit !== '1') return '';   // 도착지 같으면 박스 없음(머리 Qty. 옆 고르기만)
  return pjQtyTree(c, q, c.pjSets || [], '');
}
function pjSplitSeg(c) {
  if (pjN(qtyBare(c.qty)) < 2) return '';
  return '<span class="pjseg pjsplit" role="group" aria-label="도착지">' + [['', '도착지 동일'], ['1', '도착지 상이']].map(function (o) {
    return '<button type="button" class="pjsb' + ((c.pjSplit || '') === o[0] ? ' on' : '') + '" data-a="pjSegSet" data-id="' + c.id + '" data-f="pjSplit" data-v="' + o[0] + '" aria-pressed="' + ((c.pjSplit || '') === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</span>';
}
function pjQtyTree(c, q, S, seg) {
  var rows = '';
  for (var i = 0; i < q; i++) { var x = S[i] || {};
    rows += pjTrRow('#' + (i + 1), '<span class="pjarr" aria-hidden="true">→</span>' +
      '<input class="fx pjto unk" data-c="pjSetSet" data-id="' + c.id + '" data-f="pjSets" data-k="' + i + '" data-g="to" value="' + esc(x.to || '') + '" placeholder="미확인" aria-label="#' + (i + 1) + ' 도착지" spellcheck="false" autocomplete="off">' +
      '<input class="fx pjnt" data-c="pjSetSet" data-id="' + c.id + '" data-f="pjSets" data-k="' + i + 'n" data-g="nt" value="' + esc(x.nt || '') + '" placeholder="출하일 · 상태가 다르면" aria-label="#' + (i + 1) + ' 따로 적을 것 (출하일 · 상태)" spellcheck="false" autocomplete="off">'); }
  return '<div class="pjgb pjtree pjqty"><div class="pjth"><span class="ifc ro" data-f="qty"><span class="ifl">Qty.</span><span class="ifs">' + q + '</span></span>' + seg + '</div>' + (rows ? '<div class="pjtrs">' + rows + '</div>' : '') + '</div>';
}
CHG.pjSetSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), g = el.getAttribute('data-g') === 'nt' ? 'nt' : 'to'; if (!c || !(i >= 0 && i < PJ_CH_MAX)) return;
  var v = keepText(el.value), S = (c.pjSets || []).map(function (x) { return Object.assign({}, x); }); if (((S[i] || {})[g] || '') === v) return;
  change(function () { while (S.length <= i) S.push({ to: '', nt: '' }); S[i][g] = v; c.pjSets = S; touch('cases', c); });
};
function pjTempIn(v) {
  var m = String(v || '').replace(/[〜∼～]/g, '~').match(/-?\d+(?:\.\d+)?/g) || [];
  if (/^\s*\d/.test(v) && /\d\s*-\s*\d/.test(v) && m.length === 2 && m[1] < 0) m[1] = String(-m[1]);   // "20-70" = 20~70 (뒤 숫자 앞 - 는 이음표)
  return m.length >= 2 ? m[0] + '~' + m[1] : m[0] || '';
}
CHG.pjChTSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = +el.getAttribute('data-k'); if (!c || !(i >= 0 && i < PJ_CH_MAX)) return;
  var v = pjTempIn(el.value), t = (c.pjChT || []).slice(); if ((t[i] || '') === v) { el.value = v; return; }
  change(function () { while (t.length <= i) t.push(''); t[i] = v; c.pjChT = t; touch('cases', c); });
};
function pjKindTag(c) { var k = PJ_KIND.filter(function (o) { return o[0] === c.pjKind; })[0]; return k ? '<span class="pjktag k-' + k[0] + '" title="' + k[1] + '">' + k[2] + '</span>' : ''; }   // 장비(종류 아직)는 딱지 없음
function pjStageSeg(c) { return pjSeg(c, 'stage', '단계', SJ_STAGES, sjStageKey(c.stage)); }
function pjHlSeg(c) { var h = pjHealth(c); return pjSeg(c, 'pjHl', '상황', [['', '자동 · ' + pjHlName(h.auto ? h.v : pjHealthAuto(c)), 'hl-a'], ['bad', '문제', 'hl-bad'], ['stop', '멈춤', 'hl-stop'], ['ok', '진행 중', 'hl-ok']], c.pjHl || ''); }
/* 장비(항차) 카드 머리 (사용자 12/17): 제목 + Qty / 바로 밑 크게 출하일(Shipping Date) · 희망 도착일 / 묶음 칸 [P\u004f] [장비] [현장] / 자세히(진행 · 조건 · 대금 · 장비 상세) */
function pjDatesHtml(c) {
  var po = pjLotOfPo(c) || pjIsPo(c), df = po ? pjDateDiff(c) : 0, sd = pjDayOf(pjAnyDate(c.pjShip || '')), dl = pjDelivered(c);
  var qn = pjN(qtyBare(c.qty)), same = c.pjSplit === '1' && qn >= 2 && !(c.pjSets || []).some(function (x) { return x && x.nt; }) ? '<span class="pjdd pjsame" title="도착지 상이로 나눈 장비의 출하일이 모두 같음 (다르면 Qty. 트리의 그 줄에 적기)">' + qn + '대 동일</span>' : '';
  var prom = pjDayOf(c.date), tx = function (f) { return trkOldHtml(c, f) + trkBadges(c, f, prom, false, true).h; };   // 53-dates 항차 일정 표와 같은 자료 · 같은 딱지(옛 값 취소선 · 늦음 · 확인)
  return '<div class="pjdates">' + pjAdd(pjNeed(ftext(c, 'pjShip', '공장(GST) 예상 출하일 <small>Shipping Date</small>', 'pjf')), pjDd(sd && !dl ? sd : 0) + same + tx('pjShip')) +
    (po ? pjAdd(pjNeed(ftext(c, 'pjEta', '도착 <small>예정</small>', 'pjf')), (dl ? '' : pjDd(pjDayOf(pjAnyDate(c.pjEta || '')))) + tx('pjEta')) : '') +
    pjAdd(pjNeed(fdate(c, 'date', '희망 도착일', true)), (dl ? '' : pjDd(prom)) + tx('date') + (df ? '<span class="pjdiff" title="P\u004f 약속일과 메일 일정이 다름: 어느 쪽이 맞는지 고객에 확인">메일 ' + Math.abs(df) + '일 다름</span>' : '')) + '</div>';
}
function pjTilesHtml(c) {
  var o = pjOwner(c), po = pjLotOfPo(c) || pjIsPo(c), more = pjMoreOn(c);
  var empty = po && isLot(c) && !c.closed && !itemsOf(c.id).some(function (it) { return !it.del && !it.ended; });
  var h = pjDatesHtml(c) + '<div class="pjtiles">' + pjGrp('P\u004f', isLot(c) && o !== c ? pjPoRo(o) : pjIsPo(c) ? pjNeed(pjPoNo(o)) : pjPoNo(o)) + pjGrp('장비', ftext(c, 'model', '장비명', 'md', pjOwn(c, 'model'))) + pjSpecBox(c) + pjQtyBox(c) +
    pjGrp('현장', pjNeed(ftext(c, 'pjPlace', '장소', 'pjf', pjOwn(c, 'pjPlace'))) + pjNeed(ftext(c, 'pjPpl', '담당자', 'pjf', pjOwn(c, 'pjPpl')))) +
    '<span class="pjtend">' + (empty ? '<button type="button" class="pjflow" data-a="pjFlow" data-id="' + c.id + '" title="' + PJ_FLOW.map(function (x) { return x[0]; }).join(' → ') + '">+ 기본 흐름</button>' : '') +
    '<button type="button" class="pjmore" data-a="pjMore" data-id="' + c.id + '" aria-expanded="' + (more ? 'true' : 'false') + '" title="단계 · 상황 · 인코텀즈 · 결제 조건 · 배송지 · 메일 일정 · 승인 기한 · 대금 · 메인 장비 · 공정 · 모델 · 수량">' + (more ? '접기' : '자세히') + '</button></span></div>';
  if (more) h += '<div class="pjtiles pjsub">' + pjGrp('진행', pjStageSeg(c) + pjHlSeg(c), 'pjgseg') +
      pjGrp('조건' + (po ? ' · 대금' : ''), ftext(o, 'pjInco', '인코텀즈', 'pjf') + ftext(o, 'pjPay', '결제 조건', 'pjf') + ftext(o, 'pjShipTo', '배송지', 'pjf') +
      (po ? fdate(c, 'pjMail', '메일 일정') + fdate(c, 'pjAcc', '승인 기한') + pjSeg(c, 'pjPay1', '납품 대금', PJ_PAY_O, c.pjPay1 || '') + pjSeg(c, 'pjPay2', '승인 대금', PJ_PAY_O, c.pjPay2 || '') : '')) +
    pjGrp('장비 상세', ftext(c, 'pjTool', '메인 장비', 'pjf', pjOwn(c, 'pjTool')) + ftext(o, 'pjProc', 'Process', 'pjf') + ftext(c, 'pjItem', '모델 · 수량', 'pjf')) + '</div>';
  return h;
}
var PJ_PAY_O = [['', '아직'], ['bill', '청구함', 'pay-bill'], ['paid', '받음', 'pay-paid']];
function pjMoreOn(c) { return !!(ui.sjf.more && ui.sjf.more[c.id]); }
ACT.pjMore = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); ui.sjf.more = ui.sjf.more || {}; if (ui.sjf.more[id]) delete ui.sjf.more[id]; else ui.sjf.more[id] = 1; sjSaveUi(); render(); };
/* 항차 기본 흐름: ◆ P\u004f 받음 아래 층 다섯(위 → 아래 순서). 도착은 약속일, 승인은 승인 기한을 기한으로 */
ACT.pjFlow = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], p = c && parentOf(c); if (!c) return;
  change(function () {
    var h = sjNew(c.id, 'me', 'P\u004f 받음' + (p && p.pjPo ? ' ' + p.pjPo : ''), { kind: 'ev', at: sjToday(), noParse: true }); sjAppendO(h, sjTops(c.id).concat([h]));
    var kids = [];
    PJ_FLOW.forEach(function (x) { var it = sjNew(c.id, x[1], x[0], { parent: h.id, noParse: true }), t = x[2] && pjDayOf(c[x[2]]); if (t) { it.due = endOfDay(t); it.day = 1; } kids.push(it); });
    sjRenum(kids);
  });
};

/* ── 이력 띠: 소식 입력 + 월별 (이번 달 · 지난달 펼침, 그 전은 접힘) ── */
function pjMonthName(ym) { var y = +ym.slice(0, 4), m = +ym.slice(5, 7); return m + '월' + (y !== new Date(now()).getFullYear() ? ' \u2019' + String(y).slice(2) : ''); }
function pjAtText(at) { var r = parseRdd(at); if (!r) return ''; if (r.month) return ''; var d = new Date(r.t); return (d.getMonth() + 1) + '/' + d.getDate(); }
var PJ_HIST_ON = false;   // 사용자 12/17 "빼 이딴거": 판에서 소식 · 이력 띠를 없앰. 자료(doc.hist)는 그대로 두고 저장 · 찾기에만 씀
function pjHistHtml(c) {
  if (!PJ_HIST_ON) return '';
  var L = pjLog(c), cur = ymd(now()).slice(0, 7), prev = ymd(new Date(+cur.slice(0, 4), +cur.slice(5, 7) - 2, 1).getTime()).slice(0, 7), G = [], gm = {};
  L.forEach(function (x) { var m = x.at.slice(0, 7); if (m > cur) m = cur; if (!gm[m]) { gm[m] = { m: m, L: [] }; G.push(gm[m]); } gm[m].L.push(x); });
  var h = '<div class="pjhb" data-id="' + c.id + '"><div class="pjhh"><span class="pjhl0">소식 · 이력</span>' +
    '<textarea rows="1" class="pjnin autoh" data-fk="pjn-' + c.id + '" data-id="' + c.id + '" data-e="pjNews" data-nl="1" placeholder="' + (sjLay() === 'ph' ? '새 소식 + Enter' : '소식 한 줄 + Enter (예: 견적 제출 (12/10) · 고객 회신 없음 · 담당자 변경)') + '" aria-label="새 소식" spellcheck="false"></textarea></div>';
  var old = [];
  G.forEach(function (g) {
    var open = g.m >= prev || ui.pj.mo[c.id + g.m] || g === G[0];   // 가장 최근 달은 늘 펼침(오래 조용한 카드도 마지막 소식이 보이게)
    if (!open) { old.push(g); return; }
    h += '<div class="pjmo"><button type="button" class="pjmn" data-a="pjMo" data-k="' + c.id + g.m + '"' + (g.m >= prev || g === G[0] ? ' disabled' : '') + '>' + pjMonthName(g.m) + '</button><div class="pjml">' + g.L.map(function (x) { return pjRecHtml(c, x); }).join('') + '</div></div>';
  });
  if (old.length) h += '<div class="pjold">' + old.map(function (g) { return '<button type="button" class="pjmc" data-a="pjMo" data-k="' + c.id + g.m + '">' + pjMonthName(g.m) + ' <b>' + g.L.length + '</b></button>'; }).join('') + '</div>';
  return h + '</div>';
}
var PJ_MARK = { ev: '◆', done: '✓', fail: '✕' };
function pjRecHtml(c, x) {
  var r = x.r, d = pjAtText(x.at);
  if (x.k !== 'n') {
    var a = '<div class="pjr pjauto k-' + x.k + '" title="판에서: ' + (x.k === 'ev' ? '일어난 일' : x.k === 'done' ? '끝낸 줄' : '안 됨') + '"><span class="pjd">' + esc(d) + '</span><span class="pjk">' + PJ_MARK[x.k] + '</span><span class="pjtx">' + pjMark(x.tx) + '</span></div>';
    if (x.k !== 'ev' || x.it.ended || c.closed) return a;
    var g = pjEvSug(c, x.it), id = x.it.id;
    if (!g.fx && !g.sg.length) return a;
    return a + '<div class="pjsg">' + (g.fx ? '<span class="pjs"><button type="button" class="pjsa" data-a="pjEvFx" data-id="' + id + '" title="이 카드 단계 바꾸기">단계 → ' + esc(sjStageName(g.fx)) + '</button><button type="button" class="pjsx" data-a="pjEvFxNo" data-id="' + id + '" title="필요 없음" aria-label="필요 없음">' + ICO.x + '</button></span>' : '') +
      g.sg.map(function (o) { return pjSugBtn('pjEvSug', 'pjEvNo', id, o.i, o.s); }).join('') + '</div>';
  }
  if (ui.pj.ed === r.id) return '<div class="pjr pjedr"><textarea rows="1" class="pjnin pjre autoh" data-fk="pjre" data-id="' + r.id + '" data-e="pjNewsEdit" data-nl="1" aria-label="소식 고치기">' + esc((d ? d + ' ' : '') + r.tx) + '</textarea></div>';
  var sgOk = function (s, i) { return (r.sgd || []).indexOf(i) < 0 && !pjHave(r.caseId, s); }, sg = (r.sg || []).filter(sgOk);
  return '<div class="pjr" data-id="' + r.id + '"><span class="pjd">' + esc(d) + '</span>' + (ui.pj.tyOpen === r.id ? '<span class="pjseg pjtys" role="group" aria-label="종류">' + PJ_TY.map(function (t) { return '<button type="button" class="pjsb' + (t[0] === (r.ty || 'etc') ? ' on' : '') + '" data-a="pjTySet" data-id="' + r.id + '" data-v="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</span>'
      : '<button type="button" class="pjty t-' + (r.ty || 'etc') + '" data-a="pjTyOpen" data-id="' + r.id + '" title="눌러서 종류 고르기">' + pjTyName(r.ty) + '</button>') +
    '<span class="pjtx" data-a="pjNewsEd" data-id="' + r.id + '">' + pjMark(r.tx) + (r.fx ? ' <span class="pjfx">단계 → ' + esc(sjStageName(r.fx[1])) + '</span>' : '') + '</span>' +
    (TOUCH ? '' : '<button type="button" class="pjx" data-a="pjNewsDel" data-id="' + r.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button>') + '</div>' +
    (sg.length || pjDnList(r).length ? '<div class="pjsg">' + pjDnList(r).map(function (id) { return '<span class="pjs pjsd"><button type="button" class="pjsa" data-a="pjDn" data-id="' + r.id + '" data-it="' + id + '" title="이 소식으로 판의 그 줄을 끝내기">✓ ' + esc(IX.item[id].text) + ' <small>끝내기</small></button><button type="button" class="pjsx" data-a="pjDnNo" data-id="' + r.id + '" data-it="' + id + '" title="필요 없음" aria-label="필요 없음">' + ICO.x + '</button></span>'; }).join('') + (r.sg || []).map(function (s, i) { return !sgOk(s, i) ? '' : pjSugBtn('pjSugAdd', 'pjSugNo', r.id, i, s); }).join('') + '</div>' : '');
}
var PJ_COLN = { me: '내 차례', 'in': '내부', cu: '고객' };
function pjSugBtn(a, no, id, i, s) {
  if (s[3]) return '<span class="pjs"><button type="button" class="pjsa" data-a="' + a + '" data-id="' + id + '" data-i="' + i + '" title="판의 그 줄에 기한 넣기">기한 ' + esc(fmtMD(now() + s[2] * DAY)) + ' → ' + esc(s[0]) + '</button><button type="button" class="pjsx" data-a="' + no + '" data-id="' + id + '" data-i="' + i + '" title="필요 없음" aria-label="필요 없음">' + ICO.x + '</button></span>';
  return '<span class="pjs"><button type="button" class="pjsa" data-a="' + a + '" data-id="' + id + '" data-i="' + i + '" title="판에 할 일로 넣기 (' + PJ_COLN[s[1]] + ' 칸)">+ ' + esc(s[0]) + ' <small>' + PJ_COLN[s[1]] + ' · ' + (s[2] ? esc(fmtMD(now() + s[2] * DAY)) : '오늘') + '</small></button><button type="button" class="pjsx" data-a="' + no + '" data-id="' + id + '" data-i="' + i + '" title="필요 없음" aria-label="필요 없음">' + ICO.x + '</button></span>';
}
function pjAddTask(cid, s) { var ex = s[3] && IX.item[s[3]]; if (ex) { ex.due = endOfDay(now() + s[2] * DAY); ex.day = 1; touch('items', ex); return ex; } var it = sjNew(cid, s[1], s[0], { noParse: true }); it.due = endOfDay(now() + s[2] * DAY); it.day = 1; sjAppendO(it, sjTops(cid).concat([it])); touch('items', it); return it; }
ACT.pjEvSug = function (el, e) {
  if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), c = it && IX.cs[it.caseId], r = it && pjRule(it.text), s = r && r[2] && r[2][i]; if (!s || !c) return;
  change(function () { pjAddTask(c.id, s); it.pjSgd = (it.pjSgd || []).concat([i]); touch('items', it); });
};
ACT.pjEvNo = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'); if (!it) return; change(function () { it.pjSgd = (it.pjSgd || []).concat([i]); touch('items', it); }); };
ACT.pjEvFx = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], c = it && IX.cs[it.caseId]; if (!c) return; var g = pjEvSug(c, it); if (!g.fx) return; change(function () { c.stage = g.fx; touch('cases', c); it.pjFxNo = 1; touch('items', it); }, '단계: ' + sjStageName(g.fx)); };
ACT.pjEvFxNo = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; if (!it) return; change(function () { it.pjFxNo = 1; touch('items', it); }); };
ACT.pjMo = function (el, e) { if (e) e.stopPropagation(); var k = el.getAttribute('data-k'); if (ui.pj.mo[k]) delete ui.pj.mo[k]; else ui.pj.mo[k] = 1; render(); };
/* 소식 저장: 날짜 · 종류 읽기 → 단계 옮기기(그 소식이 가장 최근이고 앞 단계로 갈 때만, 반품 · 보류는 언제든) → 후속 할 일 제안 */
ENT.pjNews = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], v = lineText(el.value); if (!c || !v) return;
  var sp = pjSplit(v), at = sp.at || sjToday(), tx = sp.tx || v, rule = pjRule(tx), plan = pjPlan(v, sp.at || pjAnyDate(tx)), rec = { id: uid(), caseId: c.id, at: plan ? sjToday() : at, tx: tx, ty: pjGuess(tx), c: now() };
  var latest = !pjNews(c).some(function (r) { return pjAtKey(r.at) > pjAtKey(at); }), st = rule && rule[1], cur = sjStageKey(c.stage);
  if (st && latest && st !== cur && (st === 'hold' || !cur || cur === 'hold' || (PJ_ORD[st] || 0) > (PJ_ORD[cur] || 0))) rec.fx = [cur, st];
  var dn = pjCloses(c, tx); if (dn.length) rec.dn = dn;
  if (plan) { rule = null; rec.fx = null; var pt = (tx.replace(/^[^:：]{0,24}[:：]\s*/, '').replace(new RegExp('\\s*\\(?(' + PJ_DT + ')\\)?', 'g'), '').replace(/\s*(예정|계획)(이야|임|됨)?\s*$/, '').trim() || tx) + ' 확인', pm = pjMatch(c.id, pt, dn), pd = Math.max(0, Math.round((parseRdd(plan).t - new Date(new Date(now()).toDateString()).getTime()) / DAY));
    rec.sg = [pm ? [pm.text, 'me', pd, pm.id] : [pt, 'me', pd, '', 'plan']]; }   // 같은 일이 이미 판에 있으면 새 줄 대신 그 줄에 기한만   // "…예정 (2/17)" = 앞으로 할 일: 이력엔 오늘 소식으로, 그 날짜 기한의 할 일 제안
  else if (rule && rule[2] && pjAtKey(at) >= ymd(now() - 30 * DAY)) rec.sg = rule[2].map(function (s) { return s.slice(); });   // 30일 넘은 옛 소식은 제안 없이 기록만
  el.value = ''; ui.focus = window.__noFocus ? '' : el.getAttribute('data-fk');
  change(function () { put('hist', rec); if (rec.fx) { c.stage = rec.fx[1]; touch('cases', c); } });
};
/* 소식이 "회신 · 답 · 받음 · 확인 · 완료"이고 기다리는 줄 · 내 차례 줄과 낱말이 겹치면 → 그 줄 끝내기 제안 */
function pjCloses(c, tx) {
  if (!/회신|답|받음|받았|확인|완료|끝|됨|해결/.test(tx) || /없|안 ?(옴|왔|됨)|미회신|못|(회신|답|확인) ?예정|아직/.test(tx)) return [];
  var W = pjWords(tx);
  return itemsOf(c.id).filter(function (it) {
    if (it.ended || sjDone(it) || it.fail || sjK(it) === 'ev') return false;
    var X = pjWords(it.text); return X.some(function (w) { return w.length > 1 && !/^(확인|회신|답|받기|진행|일정|고객|고객사|내부)$/.test(w) && W.some(function (v) { return v.indexOf(w) >= 0 || w.indexOf(v) >= 0 && v.length > 2; }); });
  }).map(function (it) { return it.id; }).slice(0, 3);
}
ACT.pjDn = function (el, e) {
  if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')], iid = el.getAttribute('data-it'), it = IX.item[iid]; if (!x || !it) return;
  change(function () { setSide(it, 'done', '끝'); x.dnd = (x.dnd || []).concat([iid]); touch('hist', x); }, '끝으로 옮겼어: ' + it.text);
};
ACT.pjDnNo = function (el, e) { if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')]; if (!x) return; change(function () { x.dnd = (x.dnd || []).concat([el.getAttribute('data-it')]); touch('hist', x); }); };
function pjDnList(r) { return (r.dn || []).filter(function (id) { var it = IX.item[id]; return it && !it.del && !sjDone(it) && (r.dnd || []).indexOf(id) < 0; }); }
/* 앞으로 있을 일: "예정 · 계획"이 들어 있고 날짜가 있으면, 연도 없는 날짜는 오늘 뒤 가장 가까운 날로 */
function pjAnyDate(t) { var m = new RegExp('(?:^|[\\s(])(' + PJ_DT + ')(?=$|[\\s),])').exec(t || ''); return m ? pjParse(m[1]) || '' : ''; }
function pjPlan(tx, at) {
  if (!at || at.length !== 10 || !/예정|계획/.test(tx)) return '';
  var t = parseRdd(at).t, T = new Date(now()); T.setHours(0, 0, 0, 0);
  if (t < T.getTime() && !/\d{2,4}\s*[년\-./]\s*\d{1,2}\s*[-./월]/.test(tx)) { var d = new Date(t); d.setFullYear(d.getFullYear() + 1); if (d.getTime() >= T.getTime() && d.getTime() - T.getTime() < 300 * DAY) t = d.getTime(); }
  return t >= T.getTime() ? ymd(t) : '';
}
ACT.pjNewsEd = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); if (!IX.hm[id]) return; ui.pj.ed = id; ui.focus = 'pjre'; render(); };
ENT.pjNewsEdit = function (el) {
  var x = IX.hm[el.getAttribute('data-id')], v = lineText(el.value); if (ui.pj.ed === el.getAttribute('data-id')) ui.pj.ed = '';
  if (!x || !v) { render(); return; }
  var sp = pjSplit(v), at = sp.at || x.at, tx = sp.tx || v; if (at === x.at && tx === x.tx) { render(); return; }
  change(function () { x.at = at; x.tx = tx; touch('hist', x); });
};
document.addEventListener('focusout', function (e) { var el = e.target; if (!SJ || rendering || !el.classList || !el.classList.contains('pjre')) return; setTimeout(function () { if (document.activeElement !== el && ui.pj.ed === el.getAttribute('data-id') && !(el.value || '').trim()) { ui.pj.ed = ''; render(); } }, 0); });
if (SJ) document.addEventListener('keydown', function (e) { var el = e.target; if (e.key !== 'Escape' || !el.classList || !el.classList.contains('pjre')) return; e.preventDefault(); e.stopPropagation(); escAt = Date.now(); pendingCommit = null; ui.pj.ed = ''; render(); }, true);
ACT.pjNewsDel = function (el, e) { if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')]; if (!x) return; change(function () { x.del = 1; touch('hist', x); }, '소식을 지웠어 (Ctrl+Z로 되돌리기)'); };
ACT.pjSugAdd = function (el, e) {
  if (e) e.stopPropagation();
  var x = IX.hm[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), s = x && x.sg && x.sg[i]; if (!s) return;
  change(function () {
    pjAddTask(x.caseId, s);
    x.sgd = (x.sgd || []).concat([i]); touch('hist', x);
  });
};
ACT.pjSugNo = function (el, e) { if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')], i = +el.getAttribute('data-i'); if (!x) return; change(function () { x.sgd = (x.sgd || []).concat([i]); touch('hist', x); }); };

/* ── 판 위: 상황 합계(거르기) · 챙길 것 · 찾기 ── */
function pjQ() { return (ui.pj.q || '').trim().toLowerCase(); }
function pjMark(t) { var q = pjQ(), s = String(t || ''); var i = q ? s.toLowerCase().indexOf(q) : -1; if (i < 0) return esc(s).replace(/\n/g, '<br>'); return esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); }
function pjText(c) {
  var a = [c.name, sjStageName(c.stage), c.pjShip, c.story]; PJ_INFO.forEach(function (x) { a.push(c[x[0]]); });
  pjLog(c).forEach(function (x) { a.push(x.tx); }); itemsOf(c.id).forEach(function (it) { a.push(it.text); }); (Array.isArray(c.bgl) ? c.bgl : []).forEach(function (b) { a.push(b && b.t); });
  return a.join('\n').toLowerCase();
}
function pjOne(c) { var q = pjQ(), co = IX.company[c.companyId]; return (!q || pjText(c).indexOf(q) >= 0 || (co && co.name.toLowerCase().indexOf(q) >= 0)); }
function pjShow(c) { if (!pjQ()) return true; if (pjOne(c)) return true; if (isLot(c)) { var p = parentOf(c); return !!(p && pjQ() && pjOne(p)); } return lotsOfOrder(c).some(function (l) { return !l.closed && pjOne(l); }); }
function pjScopeCases() {
  var cos = ui.co && IX.company[ui.co] ? [IX.company[ui.co]] : companies(), out = [];
  cos.forEach(function (co) { casesOf(co.id, false).forEach(function (c) { if (!ui.only || c.id === ui.only || c.parent === ui.only) out.push(c); }); });
  return out;
}
/* 판 위 = 찾기만(사용자 12/19 밤 "뭐야 이딴 거 빼, 쓸데없는 거": 상황 합계 · 챙길 것 줄 코드째 뺌, 상황 · 빈 칸 자료는 그대로) */
function pjTopHtml() {
  return '<div class="pjtop"><div class="pjbar"><span class="pjsp"></span>' + (typeof presHeadBtn === 'function' ? presHeadBtn() : '') + '<label class="pjfind">' + svgIco('<circle cx="7" cy="7" r="4.5"></circle><path d="M10.5 10.5 14 14"></path>', 14) + '<input type="search" class="pjq" data-fk="pjq" data-i="pjFind" value="' + esc(ui.pj.q) + '" placeholder="찾기 (줄 · 배경까지)" aria-label="찾기"></label></div></div>';
}
ACT.pjFind = function (el) { ui.pj.q = el.value; ui.focus = 'pjq'; render(); };
/* 칸(이름표 + 값) 어디를 눌러도 그 칸을 바로 씀: 값이 작게 보이는 빈 칸("미확인")도 칸 전체가 누르는 자리 (사용자 12/17: 빈 칸으로 두면 고치기 어려움) */
if (SJ) document.addEventListener('click', function (e) {
  var t = e.target; if (!t.closest || t.closest('input,textarea,button,select')) return;
  var c = t.closest('.ifc[data-f]'); if (!c) return;   // 앞선 클릭 처리에서 판을 다시 그렸으면 t는 이미 떨어진 노드 → 아래에서 id로 다시 찾음
  var act = t.closest('[data-a]'); if (act && c.contains(act)) return;
  var crow = c.closest('.crow[data-id]'), cid = crow && crow.getAttribute('data-id'), f = c.getAttribute('data-f'), sub = !!c.closest('.pjsub');
  setTimeout(function () {
    var q = c.isConnected ? c : cid && document.querySelector('.bd .crow[data-id="' + cid + '"] ' + (sub ? '.pjsub ' : '') + '.ifc[data-f="' + f + '"]'); if (!q) return;
    var i = q.querySelector('input.fx, textarea'), b = q.querySelector('button');
    if (i && !i.readOnly) { focusQuiet(i); try { var n = i.value.length; i.setSelectionRange(n, n); } catch (x) {} } else if (b) b.click();
  }, 0);
});

/* ───────── 신규 수주 메인 화면 = 프로젝트 관리표 · Action Plan (12/17 사용자: 올린 관리표 양식 그대로 메인으로, 그 안에서 바로 고치기. SJ에서만) ─────────
 * 업체 색 띠 > P\u004f 한 줄 = [고객 · 사양] [P\u004f · 진행 알약] [배경 · 경과] [해결할 문제 + 번호 붙은 할 일 두 단] [궁극 목표]
 * 할 일 = 그 P\u004f에 바로 달린 줄(머리 없는 줄 + 모듈 ◆ 머리 아래 층). 줄은 판과 같은 함수(lineHtml) = 체크 · 우클릭 · 끌기 · 엑셀 칸 · Enter 다음 칸이 그대로.
 * 펼치면(▾) 그 아래에 원래 판(항차 카드 · 모듈 세 칸 흐름 · 채널 트리)이 열림. 펼친 동안 위 할 일 목록은 그림으로만(같은 줄이 아래 판에 있으니 고치기는 아래에서).
 * 날짜(사용자 12/17 "중요한 곳에 항상 날짜"): 경과 새 줄 = 맨 앞에 오늘 날짜, 할 일 체크 = 끝낸 날, 시점이 빈 할 일 = 빨간 "언제?", 진행 알약을 누르면 그날 날짜.
 * 자료(더하기만): P\u004f에 pjWhy(배경 Goal) · pjProb(해결할 문제) · pjEval · pjRmk · pjPoD(P\u004f 날짜) · pjPoNt(P\u004f 메모) · pjStN(알약 메모 {단계: 글}),
 *   줄에 dept('영업·기술') · when(시점 글) · src('o' 원문 · 'p' 제안 · 'c' 확인) */
var AP_DET = '';   // 펼친 칸 아래 판을 그리는 중인 P\u004f (그 P\u004f 경과는 위 줄에 있으니 아래 판에선 숨김)
var AP_DEPTS = ['영업', '기술', '물류', '생산', '품질'];
var AP_SRC = [['o', '원문'], ['p', '제안'], ['c', '확인']];
var AP_WHEN = ['즉시', 'P\u004f 전', '출하 전', '셋업 전', '회신 직후', '매주'];
var AP_PILLS = [['quote', '견적'], ['won', 'P\u004f'], ['ship', '출하'], ['setup', 'Set-up'], ['eval', '평가']];
var AP_MORE = [['run', '운영 중'], ['mass', '양산'], ['hold', '반품 · 보류']];
var AP_CC = ['#2f62c9', '#d0433f', '#23915a', '#7b52c9', '#cf7a1f', '#1f8f9e'];
var AP_FL = { pjTool: 'Main Tool', pjProc: 'Process', qty: 'Qty.', pjShip: 'Ship Date', pjEval: 'Eval. Period', pjRmk: 'Remarks', pjPlace: 'Place', pjPpl: '담당자', pjPo: 'P\u004f No.', pjPoD: 'P\u004f 날짜', pjFab: '팹명', pjCountry: '국가명', pjPlant: '공장명', pjEndU: 'End-user', pjAgent: '고객사', pjPoNt: 'P\u004f 메모', pjWhy: '배경 (Goal)', pjProb: '해결할 문제', pjProb2: 'Task2 해결할 문제', pjProb3: 'Task3 해결할 문제', pjProb4: 'Task4 해결할 문제', pjGoal: '궁극 목표' };
var AP_LONG = { pjWhy: 1, pjProb: 1, pjProb2: 1, pjProb3: 1, pjProb4: 1, pjGoal: 1, pjRmk: 1, pjPoNt: 1 };
function apOn() { return SJ && !ui.sjf.apOff; }
/* 날짜: 올해면 12.17, 다른 해면 '27.01.30 (관리표 모양) */
function apMD(t) { return fmtYMD(t); }   // 날짜는 어디서나 연도까지 2026.12.17 (사용자 규칙 12/17: 같은 종류는 같은 규칙)
function apToday() { return apMD(now()); }
function apDateTxt(v) { var r = parseRdd(v || ''); return r && !r.month ? apMD(r.t) : String(v || '').replace(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/g, function (m, y, mo, dd) { return y + '.' + (+mo) + '.' + (+dd); }); }   // 글 속 2026-07-09도 2026.7.9로
var AP_DATE_RE = /^(?:'?\d{2,4}[./-])?\d{1,2}[./]\d{1,2}(?![\d])|^\d{4}-\d{1,2}-\d{1,2}|^\d{1,2}\s*월/;
function apColor(co) { var L = companies(), i = L.indexOf(co); return AP_CC[(i < 0 ? 0 : i) % AP_CC.length]; }
function apTops(co, closed) { return casesOf(co.id, closed).filter(function (c) { var p = parentOf(c); return !(isLot(c) && p && p.companyId === co.id); }); }
function apLots(c) { return isLot(c) ? [] : lotsOfOrder(c).filter(function (l) { return !l.closed === !c.closed; }); }
/* 펼치기 · 접기 단추 없음(사용자 12/19 "이 펼치기 접기는 뭐야? 없애 그냥"): 왼쪽 목록에서 그 P\u004f(나 항차)를 고르면 깊은 내용(항차 카드 · 모듈 흐름 · 채널 트리)이 늘 아래에 보임 */
function apOpen() { return false; }   // 12/19 밤 사용자 "쓸데없는 창 걍 없애, 뭐 이리 복잡해": P\u004f · \ud56d\ucc28를 골라도 아래에 옛 판(P\u004f 띠 · 장비 카드 · 칸 머리)을 안 그림. 고르면 그 P\u004f 상자만(ui.only), \ud56d\ucc28는 선적 띠의 그 줄 강조
function apLotName(l) { var m = /^\s*(\d+\s*차)/.exec(l.name || ''); return (m ? m[1] + ' ' : '') + (l.model || (m ? '' : l.name) || ''); }

/* ── 본문: 업체 띠 + 줄들 + 새 줄 ── */
function apBodyHtml(list, full) {
  var h = '<div class="apw"><div class="aptb">', after = '';   // 12/18 표(.aptb) = 칸 폭이 내용만큼(지금 폭이 최대) + 바깥 테. 칸 머리는 apFitHead가 같은 폭으로 맞춤
  list.forEach(function (co) {
    var open = full || !(ui.coFold && ui.coFold[co.id]), tops = apTops(co, false);
    if (ui.only) tops = tops.filter(function (c) { return c.id === ui.only; });
    var MI = ui.only ? [] : tops.filter(isMini);   // 간단히 보기 P\u004f는 줄에서 빼고 작은 카드로(46-mini.js). 왼쪽 목록에서 누르면(ui.only) 원래 줄
    if (MI.length) tops = tops.filter(function (c) { return !isMini(c); });
    var shown = tops.filter(pjShow);
    h += '<section class="apcog cog' + (full ? ' full' : '') + '" data-co="' + co.id + '" style="--cc:' + apColor(co) + '">' + apCoBand(co, tops.length, open, full);
    if (open) {
      h += apCoBg(co);
      shown.forEach(function (c) { h += apRowWrap(c); });
      if (!tops.length && MI.length) h += '<div class="apnone"><button type="button" class="lnk" data-a="goMini">P\u004f ' + MI.length + '개가 모두 간단히 보기에 있어</button></div>';
      // 사용자 12/19 "헷갈려, 지워": P\u004f가 없을 때 안내 글 · 맨 아래 "새 PO 입력용" 빈 줄 없음. 새 P\u004f = 업체 띠 "+ PO 추가"(다른 곳과 같은 방식)
      if (full && MI.length) after += miniGridHtml(MI, co.id, '간단히 보기');   // 간단 카드는 표 밖(표 아래 회색 바닥)에
      var closed = full && !ui.only ? apTops(co, true) : [];
      if (closed.length) { h += '<button type="button" class="closedb apclosed" data-a="toggleClosed" aria-expanded="' + !!ui.showClosed + '">끝난 PO ' + closed.length + '</button>'; if (ui.showClosed) closed.forEach(function (c) { h += apRowWrap(c); }); }
    }
    h += '</section>';
  });
  var ML = full ? [] : miniAll();
  return h + '</div>' + after + (ML.length ? miniGridHtml(ML, '', '간단히 보기') : '') + '</div>';
}
function apRowWrap(c) { var inner = apRowHtml(c); return inner.replace('<div class="apr', '<div data-hh="' + strHash(inner) + '" class="apr'); }   // 글 지문: 바뀐 줄만 다시 그림(30-core patchKeep)
function apHeadHtml() {
  return '<div class="colh aph0" aria-hidden="true"><span>Task</span></div>';
}
function apCoBand(co, n, open, full) {
  return '<div class="apco" data-id="' + co.id + '">' + (full ? '' : pmBtn(open, 'coFold', co.id, '업체')) +
    '<button type="button" class="apcon" data-a="goCo" data-id="' + co.id + '" title="' + esc(co.name) + ' 안으로 들어가기"><strong>' + esc(co.name) + '</strong>' + (co.full ? '<span class="apcof">(' + esc(co.full) + ')</span>' : '') + '<span class="apcoc">· ' + n + 'PO</span></button>' +
    urgDot(urgOfCo(co), 'cod', 'co', co.id) + coToolsHtml(co) + '</div>';
}
/* 업체 배경(사용자 12/17: 무엇을 고르든 업체 맨 위에 같은 모양) = 띠 밑 한 줄 칸 */
function apCoBg(co) { return '<div class="apcobg" data-xcol="s">' + sjBgHtml(co, true, true, '목표', true, true) + '</div>'; }

/* ── P\u004f 한 줄 ── */
function apRowHtml(c) {
  var open = apOpen(c), live = !c.closed, lots = apLots(c), t4 = apTk4(c, lots, open, live);
  var F = ui.fold || {}, fp = !!F['pc:' + c.id], ft = !!F['tk:' + c.id];   // 수주 104 사용자 "태스크랑 저 위에 둘 다 다른 내용이잖아. 화살표 만들어서 접을 수 있게 해, 각각" = P\u004f 카드 · Task 칸 따로 접기(이 기기에 기억)
  return '<div class="apr' + (open ? ' open' : '') + (c.closed ? ' closed' : '') + (fp ? ' fp' : '') + (ft ? ' ft' : '') + '" data-id="' + c.id + '">' + pohHtml(c, open, live) + '<div class="apg tk4' + ((t4.match(/class="aptk k\d tkf"/g) || []).length > 1 ? ' tkm' : '') + '">' +   // 맨 위 = P\u004f 머리(55-pohead.js). tkm = 할 일 적힌 Task 칸이 둘 이상(좁은 창에선 2열로)
    t4 + '</div>' + '</div>';   // 아래 줄 = Task 칸 하나(해결할 문제 + 번호 할 일). 사양 · 평가 · 진행 알약 · 메모 · 배경 · 경과 · 목표는 화면에서 뺌(사용자 12/19 "통째로 없애라 했지 … 해결할 문제 있는 컬럼만 남기자. 대신 헤딩은 Task"). 저장 값 그대로
}
function apKV(lab, v, cls) { return '<div class="apkv' + (cls ? ' ' + cls : '') + '"><span class="apk">' + lab + '</span><span class="apv">' + v + '</span></div>'; }
function apRo(v) { return v ? '<span class="apro">' + esc(v) + '</span>' : DASH; }
/* 칸 = 글처럼 보이는 쓰는 칸. Enter = 저장하고 다음 칸, Shift/Alt+Enter = 칸 안 줄바꿈, Esc = 취소. 비면 빨간 "미확인" */
function apF(c, f, ph, cls) {
  var v = c[f] || '';
  return '<textarea rows="1" class="apf autoh' + (cls ? ' ' + cls : '') + (ph === '—' ? ' soft' : '') + '" data-fk="apf-' + c.id + '-' + f + '" data-id="' + c.id + '" data-f="' + f + '" data-c="apSet" data-e="apFEnter" data-nl="1" placeholder="' + esc(ph || '미확인') + '" aria-label="' + esc(AP_FL[f] || f) + '" spellcheck="false"' + (c.closed ? ' readonly' : '') + '>' + esc(v) + '</textarea>';
}
/* 사양 · 평가: 스펙(항차 · 채널 트리) · Eval. Period · Remarks. P\u004f 번호 · 제품 · 모델 · 수량 · 출하일 · 장소 · 담당자 · Main Tool은 위 P\u004f 머리로 옮김(12/19) */
function apC1(c, lots, open) {
  var h = '<div class="apc1"><div class="apkvs">';
  var spec = lots.length ? lots.map(function (l) { var t = apSpecTxt(l); return t ? '<div class="aplsp"><b>' + esc(apLotName(l)) + '</b> ' + esc(t) + '</div>' : ''; }).join('') : '';
  if (spec) h += apKV('스펙', spec, 'apspec');   // 항차마다 적어 둔 칠러 채널 · 온도만(있을 때). P\u004f 칠러 채널 수 · 온도는 위 P\u004f 머리 Main Tool(12/19), 스크러버 Inlet · Channel · Qty. · 도착지도 머리(같은 자료)
  h += apKV('Eval. Period', apF(c, 'pjEval', '예: 3개월')) + apKV('Remarks', apF(c, 'pjRmk', '예: 데모 후 구매 결정'));
  return h + '</div></div>';
}
/* 항차 사양 한 줄 글(펼치지 않아도 보이게): 칠러 = 채널 수 + 채널별 온도 (스크러버 Inlet · Channel은 위 P\u004f 머리) */
function apSpecTxt(l) {
  if (l.pjKind === 'chi' && l.pjCh) { var t = (l.pjChT || []).slice(0, pjChN(l)).map(function (v, i) { return v ? 'Ch' + (i + 1) + ' ' + v + '°C' : ''; }).filter(Boolean); return 'No. of Channel ' + l.pjCh + (t.length ? ' (' + t.join(' · ') + ')' : ''); }
  return '';
}
/* 진행: 진행 알약(끝남 · 진행 중 · 대기 · 아직) + P\u004f 메모 */
function apC2(c) { return '<div class="apc2">' + apPills(c) + apKV('메모', apF(c, 'pjPoNt', '예: 분할 출하 가능')) + '</div>'; }   // P\u004f No. · 날짜는 위 P\u004f 머리로
function apAutoNote(c, k) {
  if (k === 'won') return c.pjPoD ? apDateTxt(parseDateIn(c.pjPoD, now(), true) || c.pjPoD) : '';
  if (k === 'ship') { var v = c.pjShip, L = apLots(c); if (!v && L.length) { var ds = L.map(function (l) { return l.pjShip || l.date || ''; }).filter(Boolean); v = ds.length ? ds[0] + (ds.length > 1 ? ' ~' : '') : ''; } return v ? apDateTxt(String(v).replace(/ ~$/, '')) + (/ ~$/.test(v) ? ' ~' : '') : ''; }
  if (k === 'eval') return c.pjEval || '';
  return '';
}
function apWaitNow(c) { var k = sjStageKey(c.stage); return (k === 'won' && !c.pjPo && !c.pjPoD) || pjHealth(c).v === 'stop'; }
function apPills(c) {
  var k = sjStageKey(c.stage), ord = PJ_ORD[k] || 0, N = c.pjStN || {}, wait = apWaitNow(c), live = !c.closed, h = '';
  var pill = function (p, sm) {
    var o = PJ_ORD[p[0]], st = !ord ? 'todo' : k === 'hold' ? (p[0] === 'hold' ? 'hold' : 'todo') : o < ord ? 'done' : o === ord ? (wait ? 'wait' : 'now') : 'todo';
    if (p[0] === 'won' && st === 'done' && !c.pjPo && !c.pjPoD) st = 'unk';
    var note = N[p[0]] || apAutoNote(c, p[0]), ed = ui.apPn === c.id + '|' + p[0];
    var nm = { done: '끝남', now: '진행 중', wait: '대기', todo: '아직', unk: '기록 없음', hold: '보류' }[st];
    return '<span class="app s-' + st + (sm ? ' sm' : '') + '">' + '<button type="button" class="appb" data-a="apStage" data-id="' + c.id + '" data-v="' + p[0] + '" aria-pressed="' + (p[0] === k) + '" title="' + p[1] + ': ' + nm + (live ? ' · 누르면 지금 단계로 (그날 날짜가 찍힘)' : '') + '"' + (live ? '' : ' disabled') + '>' + p[1] + (st === 'unk' ? ' ?' : '') + '</button>' +
      (ed ? '<input class="appin" data-fk="appn" data-id="' + c.id + '" data-v="' + p[0] + '" data-c="apPnSet" data-e="blur" value="' + esc(note) + '" placeholder="날짜 · 메모" aria-label="' + p[1] + ' 날짜 · 메모" spellcheck="false" autocomplete="off">'
        : (sm && !note ? '' : '<button type="button" class="appd' + (note ? '' : ' z') + (N[p[0]] ? '' : ' auto') + '" data-a="apPnOpen" data-id="' + c.id + '" data-v="' + p[0] + '" title="' + p[1] + ' 날짜 · 메모 고치기"' + (live ? '' : ' disabled') + '>' + (note ? esc(note) : '+') + '</button>')) + '</span>';
  };
  AP_PILLS.forEach(function (p) { h += pill(p); });
  var more = AP_MORE.map(function (p) { return pill(p, true); }).join('');
  return '<div class="appl" role="group" aria-label="진행">' + h + '</div><div class="appl apm" role="group" aria-label="그 뒤 단계">' + more + '</div>';
}
/* 배경 · 경과: 배경(Goal) 글 + 경과 = 배경 줄 칸(판과 같은 함수: Enter · 방향키 · 끌기 · 우클릭 하위 · ✕). 다 보임 */
function apC3(c, lots, open, live) {
  var h = '<div class="apc3"><div class="apsec"><span class="apl0">배경 (Goal)</span>' + apF(c, 'pjWhy') + '</div><div class="apsec aps" data-xcol="s"><span class="apl0">경과 (Status)<em>새 줄은 맨 앞에 오늘 날짜</em></span>' + sjBgHtml(c, live, false, '경과', true) + '</div>';
  lots.forEach(function (l, i) {   // 항차에만 적힌 경과(옛 판에서만 고치던 것) = 여기서 바로 고침. 없는 항차는 안 그림
    if (!sjBg(l).length) return;
    h += '<div class="apsec aps aplbg" data-xcol="s' + i + '"><span class="apl0">' + esc(pohLotLab(l, i)) + ' 경과</span>' + sjBgHtml(l, live, false, '경과', true) + '</div>';
  });
  return h + '</div>';
}
/* Task 칸 넷(사용자 12/19 "그 열을 한 네 개 만들자, 1행 4열, 헤딩은 Task1~Task4" · "당면한 거 색칠 색깔 다르게, 동시에 task 4열 다 써도 알아보게"):
 * 칸마다 해결할 문제(Task1 = pjProb, 2~4 = pjProb2~4) + 번호 할 일(맨 윗줄 it.tk) + 쓰는 줄. 지금 할 일 색 = Task1 주황 · 2 파랑 · 3 초록 · 4 보라. 항차 할 일 묶음은 Task1 */
function apTk4(c, lots, open, live) { return TKS.map(function (tk, i) { var h = apC4(c, i ? [] : lots, open, live, tk); return '<div class="aptk k' + (i + 1) + (/class="apu[ "]/.test(h) ? ' tkf' : '') + '" data-tk="' + tk + '"><span class="aptl">' + (i ? '' : apFoldBtn(c, 'tk', 'Task 칸')) + 'Task' + (i + 1) + '</span>' + h + '</div>'; }).join(''); }
/* 접기 화살표(P\u004f 카드 머리 맨 왼쪽 · Task 머리 맨 왼쪽). 접으면 머리 줄만 남음 */
function apFoldBtn(c, k, what) {
  var on = !!(ui.fold || {})[k + ':' + c.id];
  return '<button type="button" class="apfold' + (on ? ' on' : '') + '" data-a="apFold" data-id="' + c.id + '" data-k="' + k + '" aria-expanded="' + !on + '" title="' + what + (on ? ' 펼치기' : ' 접기') + '" aria-label="' + what + (on ? ' 펼치기' : ' 접기') + '"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button>';
}
ACT.apFold = function (el, e) {
  if (e) e.stopPropagation(); var k = el.getAttribute('data-k') + ':' + el.getAttribute('data-id');
  ui.fold = ui.fold || {}; if (ui.fold[k]) delete ui.fold[k]; else ui.fold[k] = 1; saveUi(); render();
};   // tkf = 할 일이 적힌 칸
/* Action Plan: 해결할 문제 + 번호 붙은 할 일 + 맨 아래 쓰는 줄 */
function apC4(c, lots, open, live, tk) {
  tk = tk || ''; var ek = c.id + ':ap' + tk, show = !!ui.sjf.endOpen[ek], R = apUnits(c, show, tk);
  var h = '<div class="apc4"><div class="approb"><span class="apl0">해결할 문제</span>' + apF(c, 'pjProb' + tk) + '</div>' + apList(c, R, live, false, tk);
  if (R.endedN || show) h += '<button type="button" class="dmore apend" data-a="sjEndMore" data-k="' + ek + '">' + (show ? '끝난 것 접기' : '끝난 것 ' + R.endedN) + '</button>';
  lots.forEach(function (l, i) {   // 항차에만 있는 할 일 · 모듈(옛 판에서만 고치던 것) = PO 할 일 밑에 "n항차" 묶음으로, 판 줄과 같은 조작. 없는 항차는 안 그림
    if (!sjTops(l.id).length) return;
    var sh = !!ui.sjf.endOpen[l.id + ':ap'], Q = apUnits(l, sh);
    h += '<div class="aplot" data-id="' + l.id + '"><span class="apl0">' + esc(pohLotLab(l, i)) + ' 할 일</span>' + apList(l, Q, live, true);
    if (Q.endedN || sh) h += '<button type="button" class="dmore apend" data-a="sjEndMore" data-k="' + l.id + ':ap">' + (sh ? '끝난 것 접기' : '끝난 것 ' + Q.endedN) + '</button>';
    h += '</div>';
  });
  return h + '</div>';
}
function apC5(c) { return '<div class="apc5"><span class="apl0 apgl">목표</span>' + apF(c, 'pjGoal', '미확인', 'apgoal') + '</div>'; }

/* 할 일 단위: 머리 없는 줄(번호) · 모듈 머리(◆) · 모듈 층(번호, 동시에는 같은 번호) · 중간에 일어난 일 · 만약 */
function apUnits(c, show, tk) {   // tk = Task 칸('' · '2' · '3' · '4'), 안 주면 다(간단히 보기 카드)
  var U = [], n = 0, endedN = 0, all = tk == null;
  var ifs = function (x, d) { sjIfs(x).forEach(function (y) { if (y.ended && !show) { endedN++; return; } U.push({ t: 'if', it: y, d: d }); ifs(y, d + 1); }); };
  sjTops(c.id).forEach(function (t) {
    if (!all && (t.tk || '') !== tk) return;
    if (t.ended && !show) { endedN++; return; }
    if (!sjIsHead(t)) { n++; U.push({ t: 'it', it: t, n: n }); ifs(t, 1); return; }
    U.push({ t: 'hd', it: t });
    sjLayers(t).forEach(function (ly) {
      if (ly.ev) { if (ly.ev.ended && !show) { endedN++; return; } U.push({ t: 'mid', it: ly.ev }); return; }
      var vis = ly.items.filter(function (x) { if (x.ended && !show) { endedN++; return false; } return true; });
      if (!vis.length) return; n++;
      vis.forEach(function (x, i) { U.push({ t: 'it', it: x, n: n, par: i > 0 }); ifs(x, 1); });
    });
  });
  /* 지금 할 일 = 체크 안 된 줄 중 제일 위(하위 포함, 우클릭으로 직접 지정 가능) — 40-board.js nowLineId. 번호 줄이면 번호가 주황, 하위면 그 줄 앞 주황 동그라미 */
  var ns = {}; (all ? TKS : [tk]).forEach(function (k) { var nid = nowLineId(c.id, k); if (nid) ns[nid] = 1; });
  return { U: U, endedN: endedN, ns: ns, n: n };
}
/* 두 단으로 나눌 자리: 글 길이로 반쯤. 만약 · 동시에 줄로 오른쪽 단을 시작하지 않고, 왼쪽 단을 ◆ 머리로 끝내지 않음 */
function apCut(U) {
  if (U.length < 4) return U.length;
  var w = U.map(function (u) { return 1 + String(u.it.text || '').length / 42 + sjSubs(u.it).length * 0.8; }), tot = w.reduce(function (a, b) { return a + b; }, 0), acc = 0, k = 0;
  while (k < U.length && acc + w[k] / 2 < tot / 2) { acc += w[k]; k++; }
  while (k < U.length && (U[k].t === 'if' || U[k].par)) k++;
  while (k > 0 && k < U.length && U[k - 1].t === 'hd') k--;
  return k <= 0 ? U.length : k;
}
function apList(c, R, live, noQ, tk) {   // noQ = 쓰는 줄 없음(항차 할 일 묶음: 줄 우클릭 · Ctrl+Enter로 행 추가, 칸마다 빈 쓰는 줄이 쌓이지 않게). tk = Task 칸(있으면 두 단으로 안 나눔: 칸이 좁음)
  var U = R.U, n = U.length, cut = tk != null ? n : apCut(U), fk = 'apq-' + c.id + (tk ? '-' + tk : '');
  var col = function (a, b, k) { var s = ''; for (var i = a; i < b; i++) s += apUnitHtml(U[i], live, R); return '<div class="apcol" data-xcol="a' + k + '">' + s + '</div>'; };
  var tka = tk != null ? ' data-tk="' + tk + '"' : '';
  var h = '<div class="apl' + (cut < n ? ' two' : '') + '" data-case="' + c.id + '"' + tka + '>' + (n ? col(0, cut, 1) + (cut < n ? col(cut, n, 2) : '') : '');
  if (live && !noQ) h += '<div class="apqw" data-xcol="ah"><span class="apnum q" aria-hidden="true">' + (R.n + 1) + '</span><textarea rows="1" class="qline autoh apq" data-a="noop" data-fk="' + fk + '" data-case="' + c.id + '"' + tka + ' data-e="apAdd" data-nl="1" placeholder="여기에 입력하세요" aria-label="할 일 쓰기: 부서 · 할 일 · (언제)"></textarea>' + tplBtnHtml(c, fk) + '</div>';
  return h + '</div>';
}
function apUnitHtml(u, live, R) {
  var it = u.it, id = it.id;
  if (u.t === 'hd') {
    var edit = ui.editItem === id;
    return '<div class="apu aphd" data-id="' + id + '"><span class="sjdm" aria-hidden="true"></span>' + (ui.sjDate === id ? sjDateIn(it) : sjDateChip(it)) +
      '<div class="ln sjhx aphx' + (edit ? ' editing' : '') + sjLkCls(it) + '" draggable="false" data-sdg="1" data-a="itemOpen" data-id="' + id + '">' +
      (edit ? '<textarea rows="1" class="inp tedit autoh" data-nl="1" data-fk="tedit" data-c="itemRename" data-e="teditDone" data-id="' + id + '" placeholder="무슨 일이 벌어졌는지 쓰고 Enter" aria-label="모듈 머리 고치기">' + esc(it.text) + '</textarea>' : '<span class="tx">' + esc(it.text) + '</span>') +
      (TOUCH || !live || edit ? '' : '<span class="tail"><button type="button" class="xdel" data-a="sjIssueDel" data-id="' + id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button></span>') + '</div></div>';
  }
  if (u.t === 'mid') return '<div class="apu apmid" data-id="' + id + '">' + sjEvHtml(it, live) + '</div>';
  var ap = { n: u.t === 'if' ? '' : u.n, now: !!R.ns[id] };
  return '<div class="apu' + (u.t === 'if' ? ' apif' : '') + (u.par ? ' appar' : '') + '" data-id="' + id + '"' + (u.t === 'if' && u.d > 1 ? ' style="--ifd:' + Math.min(u.d, 3) + '"' : '') + '>' + apTile(it, ap, !!ui.sjf.endOpen[it.caseId + ':ap' + tkOf(it)]) + '</div>';
}
function apTile(x, ap, show) {
  var t = lineHtml(x, 'board', { d: 0, ap: ap });
  var sub = function (y, d) {
    var s = lineHtml(y, 'board', { d: d, ap: {} });
    sjSubs(y).forEach(function (z) { if (!z.ended || show) s += sub(z, d + 1); });
    if (ui.add && ui.add.parent === y.id && ui.add.caseId === y.caseId) s += subAddHtml(d + 1);
    return s;
  };
  sjSubs(x).forEach(function (y) { if (!y.ended || show) t += sub(y, 1); });
  if (ui.add && ui.add.parent === x.id && ui.add.caseId === x.caseId) t += subAddHtml(1);
  return '<div class="lu' + (x.ended ? ' endd' : '') + '">' + t + '</div>';
}
/* 업체마다 맨 아래 빈 줄(관리표 "새 PO 입력용"): 모델 쓰고 Enter = 새 P\u004f 한 줄(위에 P\u004f 머리), 커서는 수량으로 */
function apNewRow(co) {
  return '<div class="apr apnew" data-co="' + co.id + '"><div class="apg"><div class="apc1"><span class="apnl">새 PO 입력용</span><textarea rows="1" class="qline autoh apnq" data-a="noop" data-fk="apn-' + co.id + '" data-co="' + co.id + '" data-e="apNew" data-nl="1" placeholder="여기에 입력하세요" aria-label="새 PO: 모델 쓰기"></textarea>' +
    '<div class="apghost">위에 P\u004f 머리(기본 · 선적 · Main Tool) · 스펙 · Eval. Period · Remarks</div></div>' +
    '<div class="apc2 apghost">진행 · 메모</div><div class="apc3 apghost">배경 (Goal)<br>경과 (Status)</div><div class="apc4 apghost">해결할 문제<br>1 누가 무엇을 하기 (언제)</div><div class="apc5 apghost">목표</div></div></div>';
}

/* ── 줄에 붙는 것 (lineHtml → sjLnPre · sjLnPost가 o.ap일 때 부름) ── */
/* PIC(담당자) = 원래 앱 담당자(it.pids, 사람 목록) 그대로. 정했으면 이름, 안 정했으면 옅은 "PIC" — 눌러서 줄 밑 칸에서 고르기 · 새 이름은 쓰고 Enter */
function apPicHtml(it, ro) {
  if (sjK(it) === 'ev') return '';
  var ps = pidsOf(it), nm = ps.map(function (id) { return IX.person[id].name; });
  if (!ps.length && (ro || sjDone(it) || it.ended)) return '';
  var lab = ps.length ? esc(nm[0]) + (ps.length > 1 ? ' +' + (ps.length - 1) : '') : 'PIC';
  var tt = ps.length ? 'PIC(담당자): ' + ps.map(function (id) { return personLabel(IX.person[id]); }).join(', ') + ' · 눌러서 바꾸기 · 더하기' : 'PIC(담당자) 정하기';
  var pc = ps.length ? pColCls(IX.person[ps[0]]) : '', op = ui.pop && ui.pop.type === 'pic' && ui.pop.id === it.id;
  return ro ? '<span class="appic on' + pc + '">' + lab + '</span>' : '<button type="button" class="appic' + (ps.length ? ' on' : '') + pc + (op ? ' open' : '') + '" data-a="apPic" data-id="' + it.id + '" title="' + esc(tt) + '">' + lab + '</button>';
}
ACT.apPic = function (el, e) {   // 메뉴의 PIC 줄에서 눌러도 창은 그 줄 PIC 딱지 옆에
  var id = el.getAttribute('data-id'), chip = el.classList.contains('appic') ? el : document.querySelector('.apl .ln[data-id="' + id + '"] .appic');
  if (ui.pop && ui.pop.type !== 'pic') ui.pop = null; ACT.pPick(chip || el, e);
};
function apDeptHtml(it, ro) {
  return String(it.dept || '').split('·').filter(Boolean).map(function (d) { var k = AP_DEPTS.indexOf(d); return ro ? '<span class="apdp dp' + (k + 1) + '">' + esc(d) + '</span>' : '<button type="button" class="apdp dp' + (k + 1) + '" data-a="apMenu" data-id="' + it.id + '" title="부서 · 시점 · 출처 고르기">' + esc(d) + '</button>'; }).join('');
}
function apWhenHtml(it, ap, ro) {
  if (sjK(it) === 'ev') return '';
  var tag = ro ? 'span' : 'button', at = ro ? '' : ' type="button" data-a="apMenu" data-id="' + it.id + '"';
  if (it.when) return '<' + tag + at + ' class="apwh" title="시점">' + esc(it.when) + '</' + tag + '>';
  if (it.due) { var dd = dayDiff(it.due, now()), dn = sjDone(it); return '<' + tag + at + ' class="apwh dt' + (!dn && dd < 0 ? ' late' : !dn && dd === 0 ? ' td' : '') + '" title="기한">' + (dd === 0 && !dn ? '오늘' : apMD(it.due)) + '</' + tag + '>'; }
  if (ap && ap.n && !sjDone(it) && !it.ended && !ro && !tplIsCase(it.caseId)) return '<button type="button" class="apwh need" data-a="apMenu" data-id="' + it.id + '" title="언제 할지 정하기 (즉시 · 이번 주 · 날짜)">언제?</button>';
  return '';
}
function apDoneHtml(it) { return sjDone(it) && it.doneAt ? '<span class="apdd" title="끝낸 날">✓ ' + apMD(it.doneAt) + '</span>' : ''; }
function apSrcHtml(it) { for (var i = 0; i < AP_SRC.length; i++) if (AP_SRC[i][0] === it.src) return '<span class="apsrc s-' + it.src + '">' + AP_SRC[i][1] + '</span>'; return ''; }
function apPre(it, ap) {
  if (!ap || ap.n == null || ap.n === '') return '';
  var dn = sjDone(it), tk = tkOf(it), cls = (dn ? ' d' : sjFailed(it) ? ' f' : ap.now ? ' n' : '') + (tk ? ' tk' + tk : '');   // tk = Task 칸 색(지금 할 일 꽉 찬 색, 아직 = 연한 테)
  return '<b class="apnum' + cls + '" aria-label="' + ap.n + '번">' + ap.n + '</b>';
}
function apPost(it, ap) { return apWhenHtml(it, ap) + apDoneHtml(it) + apSrcHtml(it); }

/* ── 쓰기 ── */
/* 맨 아래 쓰는 줄: "영업 · 기술 고객에게 일정 확인하기 (즉시)" → 부서 딱지 · 할 일 · 시점. 마지막이 모듈이면 그 모듈 맨 아래 층, 아니면 머리 없는 줄 맨 끝 */
var AP_DEPT_RE = /^((?:영업|기술|물류|생산|품질)(?:\s*[·,/]\s*(?:영업|기술|물류|생산|품질))*)\s*[:：]?\s+/;
function apWhenOk(s) { return /^(즉시|ASAP|매주|매일|매달|오늘|내일|이번\s?주|다음\s?주|\S+\s?(전|후|직후|중|내|까지|즉시)|\d{1,2}[/.]\d{1,2}(\s?(까지|전|중))?|\d{1,2}월(\s?(초|중|말|내|중순))?|'?\d{2,4}[./-]\d{1,2}[./-]\d{1,2})$/i.test(String(s).trim()); }
function apParse(t) {
  var o = { text: t, dept: '', when: '', due: 0 }, m = AP_DEPT_RE.exec(o.text);
  if (m) { o.dept = m[1].split(/\s*[·,/]\s*/).join('·'); o.text = o.text.slice(m[0].length); }
  var w = /\s*\(([^()]{1,24})\)\s*$/.exec(o.text);
  if (w && apWhenOk(w[1])) { o.text = o.text.slice(0, w.index); apWhenTo(o, w[1].trim()); }
  if (m || o.text !== t) o.text = o.text.trim() || t;   // 앞 부서 · 뒤 (시점)을 떼어 냈을 때만 그 자리 공백 정리, 아니면 친 그대로
  return o;
}
function apWhenTo(o, v) {   // 날짜면 기한(늦으면 빨강), 아니면 시점 글
  o.when = ''; o.due = 0;
  if (/^('?\d{2,4}[./-])?\d{1,2}[./-]\d{1,2}$/.test(v)) { var s = parseDateIn(v.replace(/^'/, ''), now()), r = s && parseRdd(s); if (r && !r.month) { o.due = r.t; return; } }
  o.when = v;
}
ENT.apAdd = function (el) {
  var cid = el.getAttribute('data-case'), c = IX.cs[cid], raw = lineText(el.value), tk = el.getAttribute('data-tk') || ''; if (!raw || !c || c.closed) return;
  var P = apParse(raw); el.value = ''; ui.focus = window.__noFocus ? '' : el.getAttribute('data-fk');
  change(function () {
    var tops = sjTops(cid).filter(function (x) { return !x.ended && (x.tk || '') === tk; }), last = tops[tops.length - 1], h = last && sjIsHead(last) ? last : null;   // 그 Task 칸 안에서만
    var sibs = h ? sjKids(h).slice() : sjTops(cid).slice(), it = sjNew(cid, 'me', P.text, { parent: h ? h.id : '', noParse: true });
    if (!h) tkSet(it, tk);
    if (P.dept) it.dept = P.dept; if (P.when) it.when = P.when; if (P.due) it.due = P.due;
    sjAppendO(it, sibs.concat([it])); touch('items', it);
  });
};
/* 위 · 아래에 새로 넣은 행에 처음 쓴 글: 쓰는 줄과 같이 부서 · (언제)를 알아들음 */
function apFillNew(it) { var P = apParse(it.text); if (!P.text) return; it.text = P.text; if (P.dept && !it.dept) it.dept = P.dept; if (P.when && !it.when) it.when = P.when; if (P.due && !it.due) it.due = P.due; }
/* 새 P\u004f: 모델 글에 칠러 · 스크러버가 있으면 제품 종류로 */
ENT.apNew = function (el) {
  var coId = el.getAttribute('data-co'), raw = keepLine(el.value); if (!raw || !IX.company[coId]) return;
  el.value = ''; var x;
  var kind = /chiller|칠러/i.test(raw) ? 'chi' : /scrubber|스크러버/i.test(raw) ? 'scr' : /\bparts?\b|파츠|부품/i.test(raw) ? 'parts' : '', model = raw.replace(/\b(chiller|scrubber|parts?)\b|칠러|스크러버|파츠|부품/ig, '').replace(/\s+/g, ' ').trim();
  var k0 = 'voy', tops = casesOf(coId, false).filter(function (c) { return !isLot(c); }).sort(function (a, b) { return (b.c || 0) - (a.c || 0); }); if (tops[0]) k0 = tops[0].kind;
  change(function () { x = addTopCase(coId, k0, raw); x.model = model || raw; x.stage = 'quote'; if (kind) x.pjKind = kind; touch('cases', x); if (ui.coFold) delete ui.coFold[coId]; }, '새 PO 한 줄을 만들었어 (Ctrl+Z로 되돌리기)');
  if (x && !window.__noFocus) { ui.focus = 'pohm-' + x.id + '-0-q'; render(); }   // 모델 다음 = 수량
};
CHG.apSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c || !AP_FL[f] || c.closed) return;
  var v = AP_LONG[f] ? keepText(el.value) : keepLine(el.value);
  if (f === 'qty') v = qtyBare(v);
  if ((f === 'pjShip' || f === 'pjPoD') && v && !dateOk(v, f === 'pjShip')) return dateBad(el, true);   // 이상한 날짜는 저장 안 함(12/20)
  if (f === 'pjShip' || f === 'pjPoD') { var dv = parseDateIn(v, now(), f === 'pjPoD'), r = dv && parseRdd(dv); if (r && !r.month) v = fmtYMD(r.t); }   // 날짜만 쓰면 연도까지(사용자 12/17). 출하일 = 앞으로 올 날, PO 날짜 = 지난 날
  var sel = '[data-fk="apf-' + c.id + '-' + f + '"]';
  if ((c[f] || '') === v && !(f === 'pjEndU' && c.pjEuSame)) { showSaved(sel, v); return; }   // End-user "직접 입력"으로 같은 글을 다시 적어도 동일 표시는 풂
  change(function () {
    if (f === 'pjAgent' && !c.pjEuSame && typeof pjEuSame === 'function' && pjEuSame(c)) c.pjEuSame = '1';   // 예전 자료(End-user 글 = 고객사 글)는 고객사를 고쳐도 계속 "고객사와 동일"(12/20)
    if (f === 'pjEndU' && c.pjEuSame) c.pjEuSame = '';   // 직접 적은 End-user = 고객사와 동일 아님
    c[f] = v; if (f === 'pjEndU') c.pjEndUMe = '1'; if (c.pjDq && c.pjDq[f]) { c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq[f]; }   // 고쳐 쓰면 확인한 것으로
    if (f === 'pjPo' && v && !isLot(c) && (/^P\u004f \S+$/.test(c.name || '') ? c.name !== 'P\u004f ' + v : String(c.name || '').indexOf(v) < 0)) { if (!c.pjItem && c.name && !/^P\u004f \S+$/.test(c.name)) c.pjItem = c.name; c.name = 'P\u004f ' + v; }   // P\u004f가 공식 기준 = 이름이 P\u004f 번호 (날짜는 P\u004f Date 칸에만, 12/19 밤 사용자)
    touch('cases', c);
  });
  showSaved(sel, c[f] || '');
};
/* Enter = 저장하고 같은 줄의 다음 칸 (마지막 칸이면 끝) */
/* 칸마다 저장 함수(data-c): 사이트 = pohSite(지역 · Fab 합침), 나머지 = apSet */
function apSave(el) { var f = CHG[el.getAttribute('data-c')]; return (typeof f === 'function' ? f : CHG.apSet)(el); }
ENT.apFEnter = function (el) {
  var nf = window.__noFocus, row = el.closest('.apr'), L = row ? pohNavList(row) : [], nx = L[L.indexOf(el) + 1], nfk = nx ? nx.getAttribute('data-fk') : '';   // P\u004f 머리 칸(55-pohead)과 이어서
  apSave(el);
  if (nf) return;
  var q = nfk && document.querySelector('[data-fk="' + nfk + '"]');
  if (q) { focusQuiet(q); var n = q.value.length; try { q.setSelectionRange(n, n); } catch (x) {} }
  else { var a = document.activeElement; if (a && a.blur) a.blur(); }
};
/* Tab = 저장하고 같은 줄 다음 칸(사양 트리 칸 포함), Shift+Tab = 앞 칸. Esc = 쓰던 것 버리고 원래 값 */
function apTab(el, dir) {
  var row = el.closest('.apr'), rid = row && row.getAttribute('data-id'); if (!rid) return;
  var keyOf = function (x) { return x.getAttribute('data-fk') ? '[data-fk="' + x.getAttribute('data-fk') + '"]' : sjFxKey(x); }, me = keyOf(el);
  window.__noFocus = true; try { if (el.tagName === 'TEXTAREA') apSave(el); } finally { window.__noFocus = false; }
  var a = document.activeElement; if (a && a.blur) a.blur();
  setTimeout(function () {
    var r2 = document.querySelector('.apr[data-id="' + rid + '"]'); if (!r2) return;
    var L = pohNavList(r2);
    var cur = r2.querySelector(me), n = L[L.indexOf(cur) + dir]; if (!n) return;
    focusQuiet(n); if (n.tagName === 'INPUT') { try { n.select(); } catch (er) {} } else { var q = n.value.length; try { n.setSelectionRange(q, q); } catch (er) {} }
  }, 0);
}
if (SJ) document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el.classList || !el.closest || !el.closest('.apr')) return;
  if (!el.classList.contains('apf') && !el.classList.contains('fx')) return;
  if (e.key === 'Escape' && el.classList.contains('apf')) { el.value = el.defaultValue; return; }   // 그다음 앱 Esc 처리가 칸을 빠져나감
  if (e.key === 'Tab' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); e.stopImmediatePropagation(); apTab(el, e.shiftKey ? -1 : 1); return; }
  /* 고치는 중 ↑ ↓ = 글 안에서만(수주 105, 12/20 사용자 "이 텍스트 내에서 제일 앞으로 가야지 HOME버튼처럼"): 첫 줄 ↑ = 맨 앞, 끝 줄 ↓ = 맨 끝.
   * 예전(12/17)엔 맨 앞 · 맨 끝에서 위 · 아래 칸으로 나갔음 → 이제 칸 이동은 고른 칸 상태(Enter · Esc 뒤, 55-pohead window 처리)에서만 */
  if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && !e.altKey && !e.ctrlKey && !e.metaKey && !e.isComposing && e.keyCode !== 229 && el.tagName === 'TEXTAREA' && !el.classList.contains('pnav')) { txtArrow(el, e); e.stopImmediatePropagation(); }
}, true);
function apWrapped(el, at, dir) { return txtWrapped(el, at, dir); }   // 30-core txtWrapped로 옮김
/* 펼치기 · 접기 (하나 · 모두) */
ACT.apOpen = function (el, e) { if (e) e.stopPropagation(); ACT.goCase(el); };   // 항차 이름 등을 누르면 그 P\u004f를 골라 깊은 내용까지(왼쪽 목록에서 고른 것과 같음)
ACT.apAll = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; ui.sjf.apAll = !ui.sjf.apAll; ui.sjf.apOpen = {}; sjSaveUi(); render(); };
/* 진행 알약: 누르면 지금 단계로. 그 단계 메모가 비어 있으면 오늘 날짜를 찍음(출하 · 평가 · P\u004f는 칸 값이 먼저) */
ACT.apStage = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!c || c.closed || sjStageKey(c.stage) === v) return;
  change(function () { c.stage = v; var N = Object.assign({}, c.pjStN || {}); if (!N[v] && !apAutoNote(c, v)) { N[v] = apToday(); c.pjStN = N; } touch('cases', c); }, '단계: ' + sjStageName(v) + ' (' + apToday() + ', Ctrl+Z로 되돌리기)');
};
ACT.apPnOpen = function (el, e) { if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return; ui.apPn = c.id + '|' + el.getAttribute('data-v'); ui.focus = 'appn'; render(); var q = document.querySelector('[data-fk="appn"]'); if (q) q.select(); };
CHG.apPnSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], k = el.getAttribute('data-v'), v = keepText(el.value); ui.apPn = '';
  if (!c) { render(); return; }
  v = leadDate(v, (PJ_ORD[k] || 0) <= (PJ_ORD[sjStageKey(c.stage)] || 0));   // 메모 맨 앞 날짜도 연도까지: 끝났거나 지금인 단계 = 지난 날, 아직인 단계 = 앞으로 올 날
  var N = Object.assign({}, c.pjStN || {}), cur = N[k] || apAutoNote(c, k);
  if (v === cur) { render(); return; }
  change(function () { if (!v || v === apAutoNote(c, k)) delete N[k]; else N[k] = v; c.pjStN = N; touch('cases', c); });
};
document.addEventListener('focusout', function (e) { var el = e.target; if (!SJ || rendering || !el.classList || !el.classList.contains('appin')) return; setTimeout(function () { if (document.activeElement === el || !ui.apPn) return; ui.apPn = ''; if (!typing()) render(); }, 0); });

/* ── 줄 메뉴(우클릭 · 딱지 누르기)에 더하는 것: 누구 차례 · 부서 · 출처 · 시점 ── */
ACT.apMenu = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var id = el.getAttribute('data-id'); if (!IX.item[id]) return;
  var lr = el.getBoundingClientRect(); ui.pop = { type: 'item', id: id, ap: 1, x: Math.max(8, Math.min(lr.left, window.innerWidth - 300)), y: Math.max(8, lr.bottom + 4), ay: lr.top }; render();
};
function apPopHtml(it) {
  var id = it.id, D = String(it.dept || '').split('·').filter(Boolean);
  var dept = '<div class="psub"><span class="psl">부서</span><span class="pseg">' + AP_DEPTS.map(function (d) { var on = D.indexOf(d) >= 0; return '<button type="button" data-a="apDept" data-id="' + id + '" data-v="' + d + '"' + (on ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + d + '</button>'; }).join('') + '</span></div>';
  var w = it.when || '', wv = w || (it.due ? (new Date(it.due).getMonth() + 1) + '/' + new Date(it.due).getDate() : '');
  var when = '<div class="psub"><span class="psl">시점</span><span class="pseg">' + AP_WHEN.map(function (x) { return '<button type="button" data-a="apWhen" data-id="' + id + '" data-v="' + x + '"' + (w === x ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + x + '</button>'; }).join('') + '</span></div>' +
    '<div class="psub apwi"><span class="psl"></span><input class="apwin" data-fk="apwin" data-id="' + id + '" data-c="apWhenSet" data-e="blur" value="' + esc(wv) + '" placeholder="직접: 12/20 · 1월 중 · 회신 오면 (비우면 없음)" aria-label="시점 직접 쓰기" spellcheck="false" autocomplete="off"></div>';
  var ps = pidsOf(it), pic = '<div class="psub"><span class="psl">PIC</span><span class="pseg"><button type="button" data-a="apPic" data-id="' + id + '"' + (ps.length ? ' class="on"' : '') + '>' + (ps.length ? esc(ps.map(function (x) { return IX.person[x].name; }).join(', ')) + ' · 바꾸기' : '담당자 정하기') + '</button></span></div>';
  return sjSeg('누구 차례', 'sideSet', id, [['in', '← 내부'], ['me', '내 차례'], ['cu', '고객 →']], colKey(it)) + pic + dept + when + sjSeg('출처', 'apSrc', id, [['', '없음']].concat(AP_SRC), it.src || '');
}
ACT.apDept = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!it || AP_DEPTS.indexOf(v) < 0) return;
  var D = String(it.dept || '').split('·').filter(Boolean), i = D.indexOf(v); if (i >= 0) D.splice(i, 1); else D.push(v);
  D.sort(function (a, b) { return AP_DEPTS.indexOf(a) - AP_DEPTS.indexOf(b); });
  change(function () { if (D.length) it.dept = D.join('·'); else delete it.dept; touch('items', it); });   // 메뉴는 열어 둠(여러 부서)
};
ACT.apSrc = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); ui.pop = null; if (!it || (it.src || '') === v) { render(); return; } change(function () { if (v) it.src = v; else delete it.src; touch('items', it); }); };
ACT.apWhen = function (el, e) {
  if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); ui.pop = null; if (!it) { render(); return; }
  change(function () { if (it.when === v) delete it.when; else { it.when = v; it.due = 0; } touch('items', it); });
};
CHG.apWhenSet = function (el) {
  var it = IX.item[el.getAttribute('data-id')], v = keepText(el.value); if (!it) return;
  var o = { when: '', due: 0 }; if (v) apWhenTo(o, v);
  if ((it.when || '') === o.when && (it.due || 0) === o.due) return;
  ui.pop = null;
  change(function () { if (o.when) it.when = o.when; else delete it.when; it.due = o.due; touch('items', it); });
};

/* ── 경과 새 줄: 맨 앞에 오늘 날짜 (이미 날짜로 시작하면 그대로) ── */
function apStamp(o, v, lv) { return SJ && !lv && o && IX.cs[o.id] === o && v && !AP_DATE_RE.test(v) ? apToday() + ' ' + v : v; }

/* ── 칸 머리 = 표와 같은 칸 폭 (12/18 사용자 "좌우 여백 너무 많아 → 지금 폭은 최대, 시작은 내용만큼") ──
 * 표(.aptb)는 칸마다 fit-content(지금 비율 폭)라 내용이 짧으면 칸이 좁아지고 표 전체도 줄어듦. 칸 머리는 표 밖(업체 안에선 위 고정 띠)에 있어서
 * 표가 실제로 잡은 칸 폭을 읽어 그대로 씀. 다시 그릴 때 · 창 폭 · 표 폭이 바뀔 때(칸에 글을 쓰다 칸이 넓어질 때) 다시 맞춤 */
var apRO = null, apROel = null;
/* 모델 줄 = [우리 장비] → [물리는 Main Tool] 두 상자 나란히(12/20). 상자가 카드 오른쪽 밖으로 나가면 위아래로(.st, 화살표는 아래로) — 12/19 밤 사용자 "안 잘리게 해" */
/* 모델 표: 두 쪽이 나란히 안 들어가면 위아래(.st). P\u004f 합계(.posum)는 표 오른쪽 끝, 표 옆에 안 들어가면 "+ 모델 추가" 줄 오른쪽(.sb, 표가 좁아지지 않게) */
var POH_SUMGAP = 24, POH_SUMMIN = 190, POH_SUMMAX = 300;   // 표 ↔ P\u004f 합계 상자 최소 사이 · 상자 폭(좁으면 .sb)
function pohBrFit() {
  [].forEach.call(document.querySelectorAll('.poh .pomods'), function (m) {
    m.classList.remove('st'); m.classList.add('sb');   // 먼저 합계를 아래로 → 표가 폭을 다 씀
    var box = m.closest('.pobc'), lim = box ? box.getBoundingClientRect().right - (parseFloat(getComputedStyle(box).paddingRight) || 0) + 1 : 1e9, over = false, right = 0;
    [].forEach.call(m.querySelectorAll('.pomc>.pomt, .pomc>.pohx'), function (t) { var r = t.getBoundingClientRect(); if (r.right > lim) over = true; right = Math.max(right, r.right); });
    if (over) { m.classList.add('st'); pohFlow(m, false); return; }
    var s = m.querySelector(':scope > .posum'); if (!s) { m.classList.remove('sb'); return; }
    [].forEach.call(m.querySelectorAll('.pomhd>.pomgt'), function (t) { right = Math.max(right, t.getBoundingClientRect().right); });
    var free = Math.floor(lim - right - POH_SUMGAP) - 4;   // 4 = 소수점 폭 여유(표가 1px 모자라 비고가 다음 줄로 꺾이지 않게)
    if (free < POH_SUMMIN) { pohFlow(m, false); return; }   // 표 옆에 상자가 안 들어감 → "+ 모델 추가" 줄 오른쪽 한 줄(.sb 그대로)
    var w = Math.min(POH_SUMMAX, free); if (m.style.getPropertyValue('--posw') !== w + 'px') m.style.setProperty('--posw', w + 'px');
    s.classList.toggle('nn', w < 250);   // 좁은 상자 = 모델명 빼고 번호 · 수량 · 금액만
    m.classList.remove('sb'); pohFlow(m, true);
  });
}
/* P\u004f 합계 상자 안 모델 줄 = 왼쪽 그 모델 금액(= $…)과 같은 높이(엑셀 합계처럼 옆으로 읽힘, 앞 빈 칸 .posgap 높이로 맞춤).
 * 수주 97엔 금액 → 줄 화살표가 있었으나 12/20 사용자 "화살표만 없애자, 엑셀처럼 합계 나타내는 느낌이라 이해는 편하네" → 수주 99에서 뺌.
 * 금액이 없는 모델(단가 · 수량 빈 칸)은 단가 칸 높이에. */
function pohFlow(m, on) {
  var s = m.querySelector(':scope > .posum'), G = s ? s.querySelectorAll('.posl > .posgap') : [];
  [].forEach.call(G, function (g) { if (g.style.height) g.style.height = ''; });
  if (s) [].forEach.call(s.querySelectorAll(':scope > .posln'), function (x) { x.remove(); });
  if (!on || !s) return;
  var rows = m.querySelectorAll(':scope > .pombx > .pomc'), N = s.querySelectorAll('.posl > .posit > .posno');
  var Y = [].map.call(rows, function (row) { var anc = row.querySelector('.pomprw .posub') || row.querySelector('.pomprw'); if (!anc) return null; var A = anc.getBoundingClientRect(); return A.height ? (A.top + A.bottom) / 2 : null; });
  [].forEach.call(G, function (g, k) {   // 앞 줄부터
    var n = N[k]; if (Y[k] == null || !n) return;
    var r = n.getBoundingClientRect(), d = Math.round(Y[k] - (r.top + r.bottom) / 2); if (d > 0) g.style.height = d + 'px';
  });
  /* 수주 104 (12/20 사용자 "좌측에 라인이 있는데 왜 우측 합계에는 라인이 없냐 · 통일성도 기본이다"): 왼쪽 모델 줄 사이 선을 PO 합계 상자에도 같은 높이 · 같은 선으로 */
  var S = s.getBoundingClientRect(), z = window.ZM || 1, bt = parseFloat(getComputedStyle(s).borderTopWidth) || 0;
  [].forEach.call(rows, function (row, k) {
    if (!k) return; var t = row.getBoundingClientRect().top; if (t <= S.top || t >= S.bottom) return;
    var ln = document.createElement('i'); ln.className = 'posln'; ln.setAttribute('aria-hidden', 'true'); ln.style.top = Math.round((t - S.top) / z - bt) + 'px'; s.appendChild(ln);
  });
}
function apFitHead() {
  if (!SJ || typeof document === 'undefined') return;
  pohBrFit(); if (typeof pohModeFit === 'function') pohModeFit(); if (typeof pohDaysFit === 'function') pohDaysFit(); if (typeof pohBrLineFit === 'function') { pohBrLineFit(); requestAnimationFrame(pohBrLineFit); }
  var hd = document.querySelector('.main.sj.ap .colh.aph0'), t = document.querySelector('.main.sj.ap .aptb');
  if (t && typeof ResizeObserver === 'function' && apROel !== t) { if (!apRO) apRO = new ResizeObserver(function () { apFitHead(); }); if (apROel) apRO.unobserve(apROel); apRO.observe(t); apROel = t; }
  if (!hd) return;
  var cs = t && getComputedStyle(t), on = cs && cs.display === 'grid';
  var cols = on ? cs.gridTemplateColumns : '', w = on ? Math.round(t.getBoundingClientRect().width * 100) / 100 + 'px' : '';
  if (hd.style.gridTemplateColumns !== cols) hd.style.gridTemplateColumns = cols;
  if (hd.style.width !== w) hd.style.width = w;
}
if (SJ && typeof window !== 'undefined') window.addEventListener('resize', function () { apFitHead(); });

/* ── 검사용 (읽기만) ── */
if (SJ) window.__apUnits = function (cid) { var c = IX.cs[cid]; if (!c) return null; var R = apUnits(c, false); return R.U.map(function (u) { return { t: u.t, id: u.it.id, n: u.n || 0 }; }); };
/* 글꼴(Pretendard)이 늦게 오면 먼저 잰 칸 높이가 틀려 글이 잘리거나 빈 줄이 생김 → 글꼴이 다 오면 칸 높이를 다시 잼(값 자르지 말기, 사용자 12/17) */
(function () {
  if (!SJ || typeof document === 'undefined' || !document.fonts) return;
  var t = 0, again = function () { clearTimeout(t); t = setTimeout(function () { var m = document.querySelector('.main'); if (m) autoHAll(m); sjArrows(); pohBrFit(); }, 30); };   // 줄 자리가 바뀌니 화살표도 다시(P\u004f 합계 화살표 포함)
  if (document.fonts.ready) document.fonts.ready.then(again);
  if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', again);
})();

/* ───────── 줄마다 날짜 (사용자 12/18 "모든 항목에 날짜를 적을 수 있어야 해", 두 앱) ─────────
 * 모든 할 일 줄(하위 · 만약 · 간단히 보기 카드 줄 포함)에 날짜 = it.due(기한, 하루 단위 day=1). 있으면 글 앞 날짜 딱지(경과 · 일어난 일처럼 날짜가 맨 앞, 누르면 그 자리에서 고침),
 * 없으면 줄에 올렸을 때 꼬리에 "+ 날짜". 관리표 줄은 원래 시점 딱지(언제? · 날짜)가 그 자리라 번호 없는 줄만 "+ 날짜".
 * 쓰는 법: 12/20 · 2027.1.5 · 1/15(연도 규칙 = 앞으로 올 날) 쓰고 Enter, 비우고 Enter = 날짜 빼기, Esc = 그대로.
 * 배경 · 경과 줄은 글 맨 앞 날짜가 그 줄 날짜(줄에 올리면 "날짜" 단추 = 오늘 날짜를 맨 앞에 넣고 바로 고칠 수 있게 골라 둠). ◆ 일어난 일은 원래 날짜 딱지 */
function lnDateTxt(it) { var dd = dayDiff(it.due, now()); return dd === 0 ? '오늘' + (it.day ? '' : ' ' + fmtHM(it.due)) : fmtYMD(it.due); }
function lnDateHtml(it, o) {
  if (ui.lnDate === it.id) return '<input class="inp lndin" data-fk="lnd-' + it.id + '" data-id="' + it.id + '" data-c="lnDateSet" data-e="lnDateSet" value="' + esc(it.due ? fmtYMD(it.due) : '') + '" placeholder="12/20" spellcheck="false" autocomplete="off" aria-label="날짜 (비우면 빼기)">';
  if (!it.due || (SJ && o && o.ap)) return '';   // 관리표 줄은 시점 딱지(apWhenHtml)가 날짜를 보여 줌
  var dd = dayDiff(it.due, now()), dn = showSide(it) === 'done';
  return '<button type="button" class="lnd' + (!dn && dd < 0 ? ' late' : !dn && dd === 0 ? ' td' : '') + '" data-a="lnDateOpen" data-id="' + it.id + '" title="날짜 · 눌러서 고치기">' + esc(lnDateTxt(it)) + '</button>';
}
/* 꼬리 "+ 날짜": 날짜 딱지(또는 관리표 시점 딱지)가 없는 줄만 */
function lnDateQa(it, o) {
  if (it.due || ui.lnDate === it.id || it.ended) return '';
  if (SJ && (sjK(it) === 'ev' || (o && o.ap && (it.when || (o.ap.n != null && o.ap.n !== ''))))) return '';
  return '<button type="button" class="tdate" data-a="lnDateOpen" data-id="' + it.id + '" title="이 줄에 날짜 적기 (12/20 · 2027.1.5)" aria-label="날짜 적기">' + tlab('cal', '+ 날짜') + '</button>';
}
/* 우클릭 메뉴: 모든 줄 같은 단추 */
function lnDateMenuBtn(it) { return it.ended ? '' : '<button type="button" data-a="lnDateOpen" data-id="' + it.id + '">' + (it.due ? '날짜 고치기 <span class="mut">(' + esc(fmtYMD(it.due)) + ')</span>' : '날짜 적기') + '</button>'; }
ACT.lnDateOpen = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var id = el.getAttribute('data-id'); if (!IX.item[id]) return;
  ui.pop = null; ui.lnDate = id; ui.focus = 'lnd-' + id; render();
  var q = document.querySelector('[data-fk="lnd-' + id + '"]'); if (q) { focusQuiet(q); try { q.select(); } catch (x) {} }
};
CHG.lnDateSet = function (el) {
  var id = el.getAttribute('data-id'), it = IX.item[id];
  var v = String(el.value || '').trim(), s = v ? parseDateIn(v, now()) : '', r = s && parseRdd(s);
  if (it && v && !(r && !r.month) && document.activeElement === el) { dateBad(el); return; }   // Enter인데 날짜로 못 읽음: 칸 그대로 빨간 테 + 글 골라 둠(고쳐 쓰거나 Esc)
  if (ui.lnDate === id) ui.lnDate = '';
  if (!it || (v && !(r && !r.month))) { render(); return; }   // 밖을 눌러 떠났는데 못 읽음 = 그대로 둠
  var due = r ? endOfDay(r.t) : 0;
  if ((it.due || 0) === due && (!due || it.day)) { render(); return; }
  change(function () { it.due = due; it.day = due ? 1 : 0; it.wk = ''; it.m = now(); touch('items', it); }, due ? '날짜: ' + fmtYMD(due) + ' (Ctrl+Z로 되돌리기)' : '날짜를 뺐어 (Ctrl+Z로 되돌리기)');
};
ENT.lnDateSet = function (el) { CHG.lnDateSet(el); };
document.addEventListener('keydown', function (e) {
  var el = e.target; if (e.key !== 'Escape' || !el.classList || !el.classList.contains('lndin')) return;
  e.preventDefault(); e.stopPropagation(); escAt = Date.now(); ui.lnDate = ''; render();
}, true);
document.addEventListener('focusout', function (e) {   // 아무것도 안 바꾸고 밖을 누르면 칸만 닫힘
  var el = e.target; if (rendering || !el.classList || !el.classList.contains('lndin')) return;
  setTimeout(function () { if (document.activeElement === el || ui.lnDate !== el.getAttribute('data-id')) return; ui.lnDate = ''; if (!typing()) render(); }, 0);
});
/* 배경 · 경과 줄: 날짜가 없으면 올렸을 때 "날짜" 단추 → 오늘 날짜를 맨 앞에 넣고 그 날짜를 골라 둠(바로 다른 날짜를 치면 바뀜) */
function sjsDateBtn(o, i, x, live) {
  if (!live || TOUCH || AP_DATE_RE.test(sjIn(x.t || ''))) return '';
  return '<button type="button" class="sjsdt" data-a="sjsDate" data-id="' + o.id + '" data-i="' + i + '" title="이 줄 맨 앞에 날짜 넣기 (오늘 날짜가 들어가고, 바로 다른 날짜를 쳐도 됨)" aria-label="날짜 넣기">' + ICO_CAL + '</button>';
}
ACT.sjsDate = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var o = sjOwner(el.getAttribute('data-id')), i = +el.getAttribute('data-i'); if (!o) return;
  var L = sjBg(o); if (!L[i]) return;
  var d = fmtYMD(now()), fk = 'sjs-' + o.id + '-' + i;
  change(function () { L[i].t = d + ' ' + L[i].t; sjBgSave(o, L); }, '날짜를 넣었어 (Ctrl+Z로 되돌리기)');
  var q = document.querySelector('[data-fk="' + fk + '"]'); if (q) { focusQuiet(q); try { q.setSelectionRange(0, d.length); } catch (x) {} }
};
var ICO_CAL = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.5" y="3.5" width="11" height="10" rx="1.6"/><path d="M2.5 6.6h11M5.5 2v3M10.5 2v3"/></svg>';

/* ───────── 항차 일정 표 (사용자 12/18 손그림: "항차마다 출하 · 도착도 트래킹해야 한다는 걸 보여 주는 것", 신규 수주 관리표) ─────────
 * 관리표 P\u004f 줄 아래 전체 폭 작은 표: 행 = 항차(1차 · 2차 …, 모델 · Qty), 열 = P\u004f 약속일(Supplier Commitment = 70% 납품) · 공장 출하 · 도착 · 70% 납품 대금 · 30% 승인(날짜 · 대금).
 * 자료는 펼친 판 항차 카드와 같음: date(P\u004f 약속일 = 카드 '희망 도착일') · pjShip(출하일) · pjEta(도착, 새 칸) · pjAcc(승인 기한) · pjPay1 · pjPay2.
 * 날짜를 바꾸면 옛 값은 c.pjDh[f] = [{v, at}]에 기록만 남음(화면엔 안 보임, 사용자 12/19). 확인 딱지 = c.pjDq[f](누르면 확인함).
 * 칸 = 글처럼 보이는 쓰는 칸: Enter = 저장하고 아래 항차, Shift+Enter · ↑ = 위, ↓ = 아래, Tab · Shift+Tab = 옆 칸, Esc = 원래 값, F2 = 글 끝으로.
 * "5월 초"처럼 대략 쓴 값도 그대로(늦음은 가장 이른 날로 따짐). 빈 칸 = 빨간 "미확인". 약속일보다 늦으면 빨강 + 며칠, 14일 안이면 D-n */
var TRK_F = ['date', 'pjShip', 'pjEta', 'pjAcc'];
var TRK_LAB = { date: 'P\u004f 약속일', pjShip: '공장(GST) 예상 출하일', pjEta: '도착', pjAcc: '30% 승인' };
function trkIso(f) { return f === 'date' || f === 'pjAcc'; }
/* 칸 글 → { t: 가장 이른 날, ap: 대략인지 } */
var TRK_WD_RE = /(\d)\s*\(\s*[일월화수목금토]\s*\)/g;   // "2027.3.15(월)"의 요일은 읽을 때 뗌(요일은 그릴 때 자동으로 붙임)
function trkLoose(v) {
  v = String(v || '').replace(TRK_WD_RE, '$1').trim(); if (!v) return null;
  var r = parseRdd(v); if (r) return r.month ? { t: new Date(new Date(r.t).getFullYear(), r.m - 1, 1).getTime(), ap: true } : { t: r.t, ap: false };
  var m = /^(\d{4})[.\-\/](\d{1,2})[.\-\/](\d{1,2})/.exec(v); if (m) return { t: new Date(+m[1], +m[2] - 1, +m[3]).getTime(), ap: false };
  var s = parseDateIn(v.split(/[\s(]/)[0], now()); r = s && parseRdd(s); if (r && !r.month) return { t: r.t, ap: false };
  m = /(?:(\d{4})\s*년\s*)?(\d{1,2})\s*월\s*(초순|초|중순|중|하순|말|내|안|경)?/.exec(v);
  if (!m || +m[2] < 1 || +m[2] > 12) return null;
  var mo = +m[2], y = m[1] ? +m[1] : new Date(now()).getFullYear();
  if (!m[1] && new Date(y, mo, 0).getTime() < now() - 90 * DAY) y++;   // 앞으로 올 날 규칙(10-model parseDateIn과 같음)
  var d = /^중/.test(m[3] || '') ? 11 : /^(말|하순)$/.test(m[3] || '') ? 21 : 1;
  return { t: new Date(y, mo - 1, d).getTime(), ap: true };
}
/* 보이는 글: 날짜면 요일까지 자동(사용자 12/19 "3/15(월)"), 달이면 '2027년 5월', 나머지("5월 초")는 친 그대로 */
function trkTxt(v, f) {
  var r = trkIso(f) && parseRdd(v || ''); if (r) return r.month ? new Date(r.t).getFullYear() + '년 ' + r.m + '월' : pohWd(r.t);
  var m = /^(\d{4})\.(\d{1,2})\.(\d{1,2})$/.exec(String(v || '').trim()); return m ? pohWd(new Date(+m[1], +m[2] - 1, +m[3]).getTime()) : String(v || '');
}
/* 저장할 값. 약속일 · 승인은 카드 날짜 칸과 같은 모양이어야 해서 날짜('2027-04-07')나 달('2027-05')만, 못 읽으면 null(저장 안 함) */
function trkNorm(f, v) {
  v = keepLine(v).replace(TRK_WD_RE, '$1').trim(); if (!v) return '';
  var s = parseDateIn(v, now()), r = s && parseRdd(s);
  if (r && !r.month) return trkIso(f) ? s : fmtYMD(r.t);   // 날짜만 쓰면: 약속일 · 승인 = 카드와 같은 2027-04-07, 출하 · 도착 = 2027.4.7
  if (!trkIso(f)) return v;   // "5월 초" · "12월 내 ASAP (항공)" 등은 친 그대로
  if (/^\d{4}-\d{1,2}$/.test(v) && parseRdd(v)) return v;
  var lo = trkLoose(v); if (lo && /^(\d{4}\s*년\s*)?\d{1,2}\s*월(\s*중)?$/.test(v)) { var d = new Date(lo.t); return d.getFullYear() + '-' + p2(d.getMonth() + 1); }
  return null;
}
function trkPut(c, f, v) {
  var old = c[f] || ''; if (old === v) return false;
  var a = trkLoose(old), b = trkLoose(v), same = a && b && !a.ap && !b.ap && a.t === b.t;
  if (old && !same && TRK_F.indexOf(f) >= 0) { c.pjDh = Object.assign({}, c.pjDh || {}); var H = (c.pjDh[f] || []).slice(); H.push({ v: old, at: now() }); c.pjDh[f] = H.slice(-12); }
  if (c.pjDq && c.pjDq[f]) { c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq[f]; }   // 고쳐 쓰면 확인한 것으로
  c[f] = v; if (f === 'pjShip') c.shipAuto = 0;
  return true;
}
function trkOldHtml(l, f) { return ''; }   // 옛 값 취소선 · 바뀐 기록은 화면 어디에도 안 보임(사용자 12/19 "지워진 표시 있는 이상한 거 그냥 다 없애" · "내가 실수 많은 인간이라고 홍보하냐"). 기록(c.pjDh)만 남음
function trkDd(t) { var dd = dayDiff(t, now()); return dd >= 0 && dd <= 14 ? '<span class="trkb dd" title="' + fmtYMD(t) + '까지 ' + dd + '일">' + (dd === 0 ? 'D-day' : 'D-' + dd) + '</span>' : ''; }
/* 칸 뒤 딱지: 약속일보다 늦음(+n일) · D-n · 지남 · 확인. 표와 펼친 판 항차 카드가 같이 씀 */
function trkBadges(l, f, prom, dd, card) {
  var lo = trkLoose(l[f] || ''), late = 0, b = '';
  if (card && lo && !lo.ap) { var wd = new Date(lo.t).getDay(); b += '<span class="trkwd' + (f === 'pjShip' && wd !== 1 && wd !== 2 ? ' bad' : '') + '"' + (f === 'pjShip' && wd !== 1 && wd !== 2 ? ' title="' + POH_SHIPW + '"' : '') + '>(' + WD[wd] + ')</span>'; }   // 펼친 카드: 날짜 뒤 요일(출하일이 월 · 화가 아니면 빨강)
  if ((f === 'pjShip' || f === 'pjEta') && prom && lo && lo.t > prom) late = dayDiff(lo.t, prom);
  if (late) b += '<span class="trkb late" title="P\u004f 약속일 ' + fmtYMD(prom) + '보다 ' + (lo.ap ? '적어도 ' : '') + late + '일 늦음">+' + (lo.ap ? '약 ' : '') + late + '일</span>';
  else if (dd && lo && !lo.ap) b += trkDd(lo.t);
  if (f === 'date' && lo && !lo.ap && dayDiff(lo.t, now()) < 0 && !pjDelivered(l) && !(l.pjEta && trkLoose(l.pjEta))) b += '<span class="trkb late" title="약속일이 지났는데 도착 기록 없음">지남</span>';
  if (l.pjDq && l.pjDq[f]) b += '<button type="button" class="trkb chk" data-a="trkOk" data-id="' + l.id + '" data-f="' + f + '" title="확인이 필요한 값(손글씨 등) · 누르면 확인함">확인</button>';
  return { h: b, late: late };
}
function trkCell(l, f, live, prom) {
  var v = l[f] || '', bb = trkBadges(l, f, prom, true), late = bb.late, b = bb.h;
  return '<div class="trkc' + (late ? ' late' : '') + (v ? '' : ' empty') + '" data-f="' + f + '">' + trkOldHtml(l, f) +
    '<input class="trkin" data-fk="trk-' + l.id + '-' + f + '" data-id="' + l.id + '" data-f="' + f + '" data-c="trkSet" value="' + esc(trkTxt(v, f)) + '" size="' + Math.max(4, trkTxt(v, f).length + 1) + '" placeholder="미확인" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l) + ' ' + TRK_LAB[f]) + '"' + (live ? '' : ' readonly') + (v && !dateOk(v, true) ? ' aria-invalid="true" title="' + DATE_BAD + '"' : '') + '>' + dateWarnHtml(v && !dateOk(v, true)) + b + '</div>';
}
function trkPay(l, f, live) {
  var cur = l[f] || '';
  return '<span class="trkseg" role="group" aria-label="' + (f === 'pjPay1' ? '70% 납품 대금' : '30% 승인 대금') + '">' + PJ_PAY_O.map(function (o) {
    var on = cur === o[0]; return '<button type="button" class="' + (on ? 'on ' + (o[2] || 'pay-no') : '') + '" data-a="trkPay" data-id="' + l.id + '" data-f="' + f + '" data-v="' + o[0] + '" aria-pressed="' + on + '"' + (live ? '' : ' disabled') + '>' + o[1] + '</button>';
  }).join('') + '</span>';
}
CHG.trkSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c || TRK_F.indexOf(f) < 0 || c.closed) return false;
  var v = trkNorm(f, el.value), sel = '[data-fk="trk-' + c.id + '-' + f + '"]';
  if (v === null || !dateOk(el.value, true)) return dateBad(el, true);   // 날짜로 못 읽으면 저장 안 함, 커서 그대로(12/20)   // 약속일 · 승인은 날짜(예: 4/7 · 2027.4.7 · 5월)만
  if ((c[f] || '') === v) { showSaved(sel, trkTxt(v, f)); return false; }
  var noY = !/\d{4}/.test(el.value) && /^\s*\d{1,2}\s*[.\/\-월]/.test(el.value);   // 연도 안 쓰고 적음 → 올해가 아닌 해로 읽었으면 칸 밑에 "연도 확인"(12/19 밤 사용자 "희망일 지났네")
  change(function () { if (trkPut(c, f, v)) { var lo = trkLoose(v), y = lo && !lo.ap ? new Date(lo.t).getFullYear() : 0; c.pjDy = Object.assign({}, c.pjDy || {}); if (noY && y && y !== new Date(now()).getFullYear()) c.pjDy[f] = y; else delete c.pjDy[f]; touch('cases', c); } }, apLotName(c) + ' ' + TRK_LAB[f] + ': ' + (trkTxt(v, f) || '비움') + ' (Ctrl+Z로 되돌리기)');
  showSaved(sel, trkTxt(c[f], f));
  return true;
};
ACT.trkPay = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = el.getAttribute('data-v') || ''; if (!c || !/^pjPay[12]$/.test(f) || c.closed) return;
  if ((c[f] || '') === v) return;
  change(function () { c[f] = v; touch('cases', c); }, (f === 'pjPay1' ? '70% 납품 대금: ' : '30% 승인 대금: ') + PJ_PAY[v]);
};
ACT.trkOk = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c || !c.pjDq || !c.pjDq[f]) return;
  change(function () { c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq[f]; touch('cases', c); }, '확인함 (Ctrl+Z로 되돌리기)');
};
/* 날짜로 못 읽은 칸: 빨간 테 + 글을 골라 둠. 다시 치면 테가 사라짐 (알림 창은 안 띄우는 규칙) */
/* 12/20 사용자 "날짜 이상하면 입력 안 되게 해 · 경고창 · 경고 문구 아래에 빨갛게": 모든 날짜 칸 공통.
 * 날짜로 못 읽는 값(21/11 · 2/31 · 글자 섞임)은 저장 안 함 → 칸에 빨간 테 + 칸 바로 아래 빨간 글(팝업 없음), 커서는 그 칸 그대로. Esc = 원래 값.
 * 이미 저장된 이상한 값은 지우지 않고 빨간 테 + 같은 글(그릴 때 dateWarnHtml). approx = 출하 · 도착 칸처럼 "5월 초"도 받는 칸 */
var DATE_BAD = '날짜를 확인하세요 (예: 3/15, 2026-03-15)';
function dateOk(v, approx) {
  v = String(v == null ? '' : v).replace(/(\d)\s*\(\s*[일월화수목금토]\s*\)/g, '$1').trim(); if (!v) return true;
  if (parseDateIn(v, now())) return true;
  var m = /^(\d{4})-(\d{1,2})$/.exec(v); if (m) return +m[2] >= 1 && +m[2] <= 12;
  if (!approx || /\d\s*[.\/\-]\s*\d|\d\s*일/.test(v)) return false;
  return !!trkLoose(v);
}
function dateWarnHtml(bad) { return bad ? '<span class="dwarn" role="alert">' + DATE_BAD + '</span>' : ''; }
function dateClear(el) {
  if (!el || !el.classList) return;
  var n = el.nextElementSibling; if (n && n.classList.contains('dwarn')) n.remove();
  if (el.classList.contains('bad') || el.getAttribute('aria-invalid')) { el.classList.remove('bad'); el.removeAttribute('aria-invalid'); if (el.title === DATE_BAD) el.removeAttribute('title'); }
}
function dateBad(el, back) {
  if (!el || !document.contains(el)) return false;
  dateClear(el); el.classList.add('bad'); el.setAttribute('aria-invalid', 'true'); el.title = DATE_BAD;
  var w = document.createElement('span'); w.className = 'dwarn'; w.setAttribute('role', 'alert'); w.textContent = DATE_BAD;
  el.insertAdjacentElement('afterend', w);
  w.style.left = el.offsetLeft + 'px'; w.style.top = (el.offsetTop + el.offsetHeight + 2) + 'px';
  var sel = function () { try { el.select(); } catch (x) {} };
  if (back && document.activeElement !== el) { pendingCommit = null; setTimeout(function () { if (document.contains(el)) { focusQuiet(el); sel(); } }, 0); } else sel();   // 다른 곳을 눌러 떠나도 커서는 그 칸에
  return false;
}
function trkBad(el) { dateBad(el); }
document.addEventListener('input', function (e) { var el = e.target; if (el && el.classList && (el.classList.contains('bad') || el.getAttribute('aria-invalid'))) dateClear(el); }, true);
/* 칸의 빈 자리를 눌러도 그 칸에 쓰기 */
document.addEventListener('mousedown', function (e) {
  var c = e.target && e.target.classList && (e.target.classList.contains('trkc') || e.target.classList.contains('trkc2')) ? e.target : null; if (!c) return;
  var q = c.querySelector('input.trkin:not([readonly])'); if (!q) return;
  e.preventDefault(); focusQuiet(q); try { var n = q.value.length; q.setSelectionRange(n, n); } catch (x) {}
});
/* 칸의 저장된 값(Esc로 되돌릴 글): 날짜 칸 · 모델 · 수량 · 도착지 · 대별 도착지 */
function trkVal(el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c) return el.value;
  if (f === 'qty') return qtyBare(c.qty);
  if (f === 'model' || f === 'dest') return String(c[f] || '');
  if (f === 'pjSets') { var x = (c.pjSets || [])[parseInt(el.getAttribute('data-k'), 10)] || {}; return x[el.getAttribute('data-g') === 'nt' ? 'nt' : 'to'] || ''; }
  return trkTxt(c[f], f);
}
/* 엑셀처럼: 칸 사이 이동 */
function trkGo(el, dr, dc) {
  var row = el.closest('.trkr'), tb = el.closest('.trk'); if (!row || !tb) return '';
  var R = [].slice.call(tb.querySelectorAll('.trkr[data-id]')), cells = function (r) { return [].filter.call(r.querySelectorAll('input.trkin'), function (x) { return !x.readOnly; }); };
  var ri = R.indexOf(row), ci = cells(row).indexOf(el);
  if (dc) { ci += dc; if (ci < 0) { ri--; ci = 99; } else if (ci >= cells(row).length) { ri++; ci = 0; } }
  else ri += dr;
  var r = R[ri]; if (!r) return ''; var L = cells(r), t = L[Math.min(ci, L.length - 1)];
  return t ? t.getAttribute('data-fk') : '';
}
if (SJ) document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el || !el.classList || !el.classList.contains('trkin') || e.isComposing || e.keyCode === 229 || e.ctrlKey || e.metaKey || e.altKey) return;
  var k = e.key, dr = 0, dc = 0;
  if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); escAt = Date.now(); el.value = trkVal(el); dateClear(el); el.blur(); return; }
  if (k === 'F2') { e.preventDefault(); e.stopPropagation(); var n = el.value.length; el.setSelectionRange(n, n); return; }
  if ((k === 'ArrowUp' || k === 'ArrowDown') && !el.classList.contains('pnav')) {   // 수주 105(사용자 "HOME버튼처럼"): 고치는 중 = 먼저 글 맨 앞 · 맨 끝. P\u004f 카드 칸은 칸 이동을 고른 칸 상태에서만, 고른 상태가 없는 칸(카드 밖)은 이미 맨 앞 · 맨 끝일 때 한 번 더 = 위 · 아래 줄
    var ta = txtArrow(el, e); if (ta !== 'edge' || el.closest('.poh')) { e.stopPropagation(); return; }
  }
  if (k === 'Enter') dr = e.shiftKey ? -1 : 1; else if (k === 'ArrowDown') dr = 1; else if (k === 'ArrowUp') dr = -1; else if (k === 'Tab') dc = e.shiftKey ? -1 : 1; else return;
  e.preventDefault(); e.stopPropagation();
  var to = trkGo(el, dr, dc);
  var dc = el.getAttribute('data-c') || 'trkSet';
  if (dc === 'trkSet' && (trkNorm(el.getAttribute('data-f'), el.value) === null || !dateOk(el.value, true))) { dateBad(el); return; }   // 날짜로 못 읽으면 그 칸에 그대로(빨간 테, Esc = 원래 값)
  ui.focus = to; var did = CHG[dc] ? CHG[dc](el) : false; ui.focus = '';
  var q = to && document.querySelector('[data-fk="' + to + '"]');
  if (q) { focusQuiet(q); try { q.select(); } catch (x) {} } else if (!did || document.activeElement === el) el.blur();
}, true);
/* 날짜 칸을 고치려고 들어가면(누르기 · F2 · 바로 치기) 칸 안은 요일 없이 "2027.3.2"만 — 어떤 꼴로 치면 되는지 보이게(12/20 사용자 "요일은 빼고, 아니면 벙찌니까").
 * 보여 줄 땐 그대로 "2027.3.2(화)". 안 고치고 나오면 원래 글로 되돌림(저장 안 함). 앱의 모든 날짜 칸 같은 규칙 */
var DATE_WD_ONLY = /^(\d{4}\.\d{1,2}\.\d{1,2})\s*\(\s*[일월화수목금토]\s*\)$/;
function dateEditStrip(el) {
  if (!SJ || !el || el.tagName !== 'INPUT' || el.readOnly || el.hasAttribute('data-wd0')) return;
  var m = DATE_WD_ONLY.exec(String(el.value || '').trim()); if (!m) return;
  el.setAttribute('data-wd0', el.value); el.value = m[1];
  try { if (el.selectionStart != null) { var n = el.value.length; el.setSelectionRange(n, n); } } catch (x) {}
}
if (typeof document !== 'undefined') {
  document.addEventListener('focusin', function (e) {
    var el = e.target; if (!SJ || !el || el.tagName !== 'INPUT' || el.readOnly) return;
    if (typeof pohCellOf === 'function' && pohCellOf(el) && el !== pohEd) return;   // P/O 칸을 키로 고르기만 한 상태(엑셀 고른 칸) = 보여 주는 글 그대로. 고치기 시작할 때(pohEdit) 뺌
    dateEditStrip(el);
  }, true);
  document.addEventListener('focusout', function (e) {
    var el = e.target; if (!el || !el.hasAttribute || !el.hasAttribute('data-wd0')) return;
    var o = el.getAttribute('data-wd0'), m = DATE_WD_ONLY.exec(o); el.removeAttribute('data-wd0');
    setTimeout(function () { if (document.contains(el) && m && el.value === m[1] && document.activeElement !== el) el.value = o; }, 0);
  }, true);
}

/* ───────── 모듈 틀 (사용자 12/18: "하나의 모듈이거든? PO 접수 완료 시 모듈. 그렇게 세트 구성으로 만들어서 저장할 곳" · "아예 딱 그런 섹션을 만드는 거지, 빈 공간에 탭 만들어서 모듈 작성") ─────────
 * 틀 = 자주 쓰는 할 일 묶음(윗줄 + 하위 · 만약 · ◆ 모듈째). 판 위 오른쪽 탭 "모듈 틀"에서 카드로 만들고 고침.
 * 자료: 숨은 업체 TPL_CO(hid = 1) 안의 PO 한 줄 = 틀 하나, 그 안의 줄 = 진짜 줄. 그래서 틀 카드 안 줄 조작은 판과 똑같음
 *   (Enter 다음 칸 · 방향키 · F2 · Delete · 하위 · PIC · 부서 · 시점 · 끌기 반투명 + 밀려남 · 우클릭 위 · 아래 행 추가 · 복제 · Ctrl+Z).
 *   숨은 업체는 companies()가 빼므로 왼쪽 목록 · 판 · 관리표 · 보고 · 찾기 · 챙길 것 어디에도 안 나옴. 다른 기기와는 원래 자료처럼 같이 저장 · 합쳐짐.
 * 넣기: 할 일 쓰는 칸에서 "/mod"(뒤에 글을 치면 이름으로 좁힘) · 칸 오른쪽 "모듈 틀" 단추 · (수주 판) "+ 모듈 추가" 밑 틀 목록.
 *   고르면 그 PO(항차) 할 일 맨 아래에 통째로 복사. 체크 · 끝낸 날 · 날짜 · 급한 색 · 끝 · 안 됨 · 연결 같은 '그 건 값'은 비움. 일어난 일(◆) 날짜 = 넣은 날.
 * 저장: 판의 줄 우클릭 "모듈 틀로 저장" = 그 줄 + 딸린 줄 전부를 새 틀로(그 건 값은 비움, PIC · 부서 · 시점 · 누구 차례 · 순서는 그대로).
 * 틀을 고쳐도 이미 깐 것은 안 바뀜(복사본). 지운 틀은 "삭제한 것"에 7일 */
var TPL_CO = 'modtpl';
var TPL_IN = 'textarea[data-e="apAdd"],textarea[data-e="qlineSave"],textarea[data-e="sjqAdd"],textarea[data-e="sjEvAdd"],textarea[data-e="sjWrap"],[data-fk="add"][data-e="addSave"]';
function tplCo() { return IX.company[TPL_CO] || null; }
function tplIsCase(c) { if (typeof c === 'string') c = IX.cs[c]; return !!c && c.companyId === TPL_CO; }
function tplList() { return tplCo() ? casesOf(TPL_CO, false) : []; }
function tplEnsure() {
  if (tplCo()) return;
  var old = doc.companies.filter(function (r) { return r.id === TPL_CO; })[0];
  if (old) { old.del = 0; old.hid = 1; touch('companies', old); return; }
  put('companies', { id: TPL_CO, name: '모듈 틀', hid: 1, full: '', contact: '', order: 0, domains: '' });
}
/* 그 건에만 맞는 값은 비움 (틀로 저장할 때 · 판에 넣을 때 둘 다) */
function tplClean(r) {
  if (r.side === 'done') r.side = r.prev === 'wait' ? 'wait' : 'me';
  ['prev', 'doneAt', 'ended', 'stay', 'fail', 'failAt', 'urg', 'rep', 'at', 'ord', 'os', 'pjSgd', 'pjFxNo', 'delAt', 'delBy', 'planb'].forEach(function (k) { delete r[k]; });
  r.due = 0; r.day = 0; r.wk = ''; r.stepId = ''; r.del = 0;
  if (Array.isArray(r.bgl)) r.bgl = r.bgl.filter(function (x) { return x && String(x.t || '').trim(); }).map(function (x) { var y = { t: String(x.t) }; if (x.lv > 0) y.lv = x.lv; return y; });
  return r;
}
/* 줄 묶음 S(옛 순서대로)를 다른 PO(toCase)로: 새 id, 안끼리 이은 윗줄 · 화살표만 따라감 */
function tplCopy(S, fromCase, toCase, base) {
  var M = {}, NEW = {}; M[fromCase] = toCase;
  S.forEach(function (x) { M[x.id] = uid(); NEW[M[x.id]] = 1; });
  return S.map(function (x, k) {
    var r = tplClean(dupRemap(clone(x), M)), P = predIds(r).filter(function (id) { return NEW[id]; });
    r.ref = P[0] || ''; r.also = P.slice(1); r.c = base + k; r.m = base; r.caseId = toCase;
    if (r.parent && !NEW[r.parent]) r.parent = '';
    return r;
  });
}
function tplBySeq(list) { return list.slice().sort(function (a, b) { return (a.c || 0) - (b.c || 0); }); }
/* 판의 줄 하나 + 딸린 줄(끝으로 치운 것은 빼고) → 새 틀 */
function tplFromItem(it) {
  var all = itemsOf(it.caseId).filter(function (x) { return !x.del; }), D = [it], q = [it], n = 0;
  while (q.length && n++ < 3000) { var x = q.shift(); all.forEach(function (y) { if (y.parent === x.id && !y.ended && D.indexOf(y) < 0) { D.push(y); q.push(y); } }); }
  var name = String(itemText(it) || '').split('\n')[0].trim() || '새 틀';
  tplEnsure();
  var tc = addTopCase(TPL_CO, 'misc', name), N = tplCopy(tplBySeq(D), it.caseId, tc.id, now());
  N.forEach(function (r) { if (r.id === N[0].id || !r.parent) { r.parent = ''; delete r.par; delete r.sjo; } put('items', r); });
  return tc;
}
/* 틀 → 판: tg = { caseId, replace(빈 새 머리 줄을 이 틀로 바꿈) }. 맨 위 단계 맨 아래에 붙임. 돌려주는 값 = 새 맨 윗줄 id들 */
function tplApply(tc, tg) {
  var src = itemsOf(tc.id).filter(function (x) { if (x.del) return false; for (var p = x, n = 0; p && n < 40; p = parentOf2(p), n++) if (p.ended) return false; return true; });
  if (!src.length || !IX.cs[tg.caseId]) return [];
  var N = tplCopy(tplBySeq(src), tc.id, tg.caseId, now()), tops = N.filter(function (r) { return !r.parent; }), today = typeof sjToday === 'function' ? sjToday() : ymd(now());
  N.forEach(function (r) { if (r.kind === 'ev') r.at = today; });
  if (SJ) {
    var gone = tg.replace && IX.item[tg.replace], L = sjTops(tg.caseId).filter(function (x) { return !gone || x.id !== gone.id; }), at = gone ? sjTops(tg.caseId).indexOf(gone) : -1;
    var srt = tops.slice().sort(sjCmp); srt.forEach(function (r) { delete r.par; tkSet(r, tg.tk); });   // 넣은 Task 칸으로
    if (at < 0 || at > L.length) at = L.length;
    L.splice.apply(L, [at, 0].concat(srt));
    N.forEach(function (r) { put('items', r); }); sjRenum(L);
  } else N.forEach(function (r) { put('items', r); });
  if (tg.replace && IX.item[tg.replace]) { var g = IX.item[tg.replace]; g.del = 1; touch('items', g); if (ui.editItem === g.id) ui.editItem = ''; }
  return tops.map(function (r) { return r.id; });
}

/* ── 위쪽 탭 ── */
function tplTabBtn() {
  var n = tplList().length, hot = ui.tplHot && Date.now() - ui.tplHot < 1600;
  return '<button type="button" role="tab" class="sjtab tpltab' + (hot ? ' hot' : '') + '" data-a="mtView" aria-selected="' + !!ui.tplView + '" title="자주 쓰는 할 일 묶음(모듈 틀) 만들기 · 고치기">모듈 틀<small>' + n + '개</small></button>';
}
function tplTabsHtml() {   // 원래 앱: 판 | 모듈 틀 (수주 앱은 판 위 크롬 탭 sjTabStrip)
  return '<div class="sjbar"><span class="sjtabs" role="tablist"><button type="button" role="tab" class="sjtab" data-a="mtBack" aria-selected="' + !ui.tplView + '">판<small>할 일</small></button>' + tplTabBtn() + '</span></div>';
}
/* 수주 12/19 밤 사용자: 판 위 단추 줄("쓸데없는 거 다 없애 · 모듈만 남겨") → "꼭 필요한 게 있다면 크롬처럼 탭으로". 판 | 모듈 틀 두 탭, 고른 탭은 아래 판과 한 바탕 */
function sjTabStrip() {
  var n = tplList().length, hot = ui.tplHot && Date.now() - ui.tplHot < 1600;
  var T = {   // 순서 = 사용자가 끌어 놓은 대로(59-pjt.js tabOrder)
    board: '<button type="button" role="tab" class="ctab" data-a="mtBack" data-tab="board" aria-selected="' + !ui.tplView + '">Dashboard</button>',
    tpl: '<button type="button" role="tab" class="ctab tpltab' + (hot ? ' hot' : '') + '" data-a="mtView" data-tab="tpl" aria-selected="' + (ui.tplView === 1) + '" title="자주 쓰는 할 일 묶음(모듈 틀) 만들기 · 고치기">모듈 틀<small>' + n + '</small></button>',
    duty: dutyTab(), spec: specTab(), pjt: pjtTab(), chg: wkTab(), memo: memoTab() };
  if (typeof presOn === 'function' && presOn()) return presBar();   // 프레젠테이션(61-pres.js): 탭 줄 대신 읽기 전용 띠
  return '<div class="ctabs" role="tablist">' + tabOrder().map(function (k) { return tabWrap(k, T[k] || ''); }).join('') + (typeof presTab === 'function' ? presTab() : '') + (typeof chlogTab === 'function' && SJ ? tabWrap('chlog', chlogTab()) : '') + '</div>';   // 맨 오른쪽 고정 = 업데이트 내역(12/20 사용자 "항상 제일 오른쪽 탭으로 고정")   // 맨 오른쪽 = 프레젠테이션(끌어 옮기는 탭 아님)
}
function tplBoardHtml(cos) {
  var L = tplList();
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(SJ ? tabLab('tpl') : '모듈 틀') + '</h2></div>' + (SJ ? '' : tplTabsHtml()) + '</div>';
  var body = '<section class="mgw tgw"><div class="tgrid">' + L.map(tplCardHtml).join('') + '</div>' +
    '<div class="mnew"><button type="button" class="mnewb" data-a="mtNew"><span class="mplus" aria-hidden="true">' + ICO.plus + '</span>새 틀 만들기</button></div></section>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });   // 틀 화면에선 목록에 고른 표시 없음(업체가 골라진 것처럼 안 보이게)
  return '<main class="main board tplv' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + body + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
function tplCardHtml(c) {
  var n = itemsOf(c.id).filter(function (x) { return !x.ended; }).length, body = '';
  if (SJ) body = sjMiniList(c);
  else { body = miniLinesHtml(c, { n: 0 }); }
  var nm = ui.editCase === c.id ? '<textarea rows="1" class="inp cedit autoh mnmin" data-fk="cedit" data-c="caseRename" data-e="mtNameDone" data-case="' + c.id + '" placeholder="틀 이름 쓰고 Enter (예: P\u004f 접수 완료)" aria-label="틀 이름">' + esc(c.name) + '</textarea>'
    : '<button type="button" class="mnm" data-a="mtRename" data-id="' + c.id + '" title="눌러서 이름 바꾸기">' + esc(c.name || '이름 없음') + '</button>';
  var inner = '<div class="mhd">' + nm + '<span class="tcn">' + n + '줄</span>' +
    (TOUCH || SJ ? '' : '<button type="button" class="xdel" data-a="caseDelQuick" data-id="' + c.id + '" title="삭제하기 (Ctrl+Z로 되돌리기 · 삭제한 것에 7일 보관)" aria-label="삭제하기">' + ICO.x + '</button>') + '</div>' +
    '<div class="mkbody">' + body + '</div>' +
    (SJ || ui.linkFrom ? '' : '<div class="mq"><textarea rows="1" class="qline autoh" data-a="noop" data-fk="mq-' + c.id + '" data-case="' + c.id + '" data-side="me" data-who="" data-e="qlineSave" data-nl="1" placeholder="여기에 입력하세요" aria-label="' + esc(c.name) + ' 틀에 할 일 쓰기"></textarea></div>');
  /* 글 지문(data-hh): 판처럼 바뀐 카드만 다시 그림. 쓰고 있는 카드 · 칸은 그대로 남아 한글 조합 · 커서 · 높이가 안 흔들림 (12/19 "작성하고 있는데 화면이 위아래로") */
  return '<div class="mcard tcard" data-id="' + c.id + '" data-co="' + TPL_CO + '" data-hh="' + strHash(inner) + '">' + inner + '</div>';
}
function tplPopHtml(p) {   // 틀 카드 우클릭
  var c = IX.cs[p.id]; if (!c) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(c.name || '이름 없음') + '</div>' +
    '<button data-a="mtRename" data-id="' + c.id + '">이름 바꾸기</button><button data-a="blkDup">복제 <span class="mut">Ctrl+D</span></button>' +
    '<button class="pdel" data-a="blkDel">삭제하기 <span class="mut">(Ctrl+Z · 7일 보관)</span></button></div>';
}
function tplLeave() { var was = !!ui.tplView; ui.tplView = 0; return was; }
ACT.mtView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 1; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0;
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
ACT.mtBack = function (el, e) { if (e) e.stopPropagation(); if (!tplLeave()) return; closeFloat(); ui.editCase = ''; ui.cur = null; render(); };
/* 탭 · 목록으로 다른 곳에 가면 틀 화면은 닫힘 */
['goCo', 'goCase', 'goMini', 'railMiniItem'].forEach(function (k) {
  var f = ACT[k]; if (!f) return;
  ACT[k] = function (el, e) { var was = tplLeave(); if (was) ui.cur = null; var r = f.apply(this, arguments); if (was && ui.tplView === 0 && document.querySelector('.main.tplv')) render(); return r; };
});
window.addEventListener('popstate', function () { if (tplLeave()) render(); });
ACT.mtNew = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.editItem = '';
  var pend = ui.newCase && IX.cs[ui.newCase];
  if (pend && !pend.del && tplIsCase(pend.id) && tplJunkName(pend.name)) {   // 이름 안 쓴 새 틀이 이미 있으면 새로 안 만들고 그 이름 칸으로 (빨리 두 번 눌러 빈 틀이 둘 남던 것)
    ui.editCase = pend.id; ui.focus = 'cedit'; render();
    var q = document.querySelector('[data-fk="cedit"]'); if (q && q.scrollIntoView) q.scrollIntoView({ block: 'nearest' }); return;
  }
  change(function () { tplEnsure(); var x = addTopCase(TPL_CO, 'misc', ''); ui.newCase = x.id; ui.editCase = x.id; ui.focus = 'cedit'; }, '새 틀을 만들었어');
  var inp = document.querySelector('[data-fk="cedit"]'); if (inp && inp.scrollIntoView) inp.scrollIntoView({ block: 'nearest' });
};
ACT.mtRename = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')]; ui.pop = null; if (!c) { render(); return; }
  ui.editCase = c.id; ui.focus = 'cedit'; render(); var q = document.querySelector('[data-fk="cedit"]'); if (q) q.select();
};
/* 틀 이름이 비었거나 한글 낱자(ㅇ · ㄱ…)만이면 이름이 아님: 막 만든 빈 틀을 이렇게 두고 나가면 그 틀은 사라짐
 * (12/19 실제로 "ㅇ 0줄" 틀이 남음 = 이름 칸에 첫 글자만 치다 다른 곳을 누른 것. 조합 중인 낱자가 그대로 이름으로 저장됐음) */
function tplJunkName(v) { return /^[\s\u3131-\u318E]*$/.test(String(v || '')); }
(function () { var f = CHG.caseRename; CHG.caseRename = function (el) {
  var c = IX.cs[el.getAttribute('data-case')];
  if (c && ui.newCase === c.id && tplIsCase(c.id) && tplJunkName(el.value) && !itemsOf(c.id).length) el.value = '';
  return f.apply(this, arguments);
}; })();
ENT.mtNameDone = function (el) {   // 이름 Enter = 저장하고 그 틀의 할 일 쓰는 칸으로
  var id = el.getAttribute('data-case'), nf = window.__noFocus; CHG.caseRename(el);
  if (!nf && IX.cs[id]) { ui.focus = (SJ ? 'apq-' : 'mq-') + id; render(); }
};
/* 판의 줄 우클릭 → "모듈 틀로 저장" */
function tplSaveBtn(it) { return it && !tplIsCase(it.caseId) ? '<button data-a="mtSave" data-id="' + it.id + '">모듈 틀로 저장 <span class="mut">이 줄 + 딸린 줄</span></button>' : ''; }
ACT.mtSave = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; }
  var tc; ui.tplHot = Date.now();
  change(function () { tc = tplFromItem(it); }, '모듈 틀로 저장했어: ' + (String(itemText(it) || '').split('\n')[0]));
  setTimeout(function () { if (ui.tplHot && Date.now() - ui.tplHot >= 1600) { ui.tplHot = 0; var t = document.querySelector('.tpltab.hot'); if (t) t.classList.remove('hot'); } }, 1700);
};
/* 할 일 쓰는 칸 오른쪽 "모듈 틀" 단추 (칸이 비었을 때 올리거나 쓰는 중에만 보임) */
/* 모듈 틀 여는 말 = "/mod"(사용자 12/19 밤 "/PO가 아니라 /MOD 이렇게 해서 모듈들 딱 드롭다운으로"), 대소문자 상관없음(한글 자판은 안 봄, 사용자 "대소문자만"). 뒤 글 = 틀 이름 찾기. "/" 하나 · 날짜 "3/15"로는 안 열림 */
var TP_CMD = /^\/mod(?![a-z])\s*/i;
function tpCmd(v) { return TP_CMD.test(String(v || '')) && String(v).indexOf('\n') < 0; }
function tpQ(v) { return String(v || '').replace(TP_CMD, ''); }
function tplBtnHtml(c, fk) { return c && !tplIsCase(c) && !c.closed ? '<button type="button" class="tplb" data-keep="1" data-a="mtPickBtn" data-for="' + fk + '" tabindex="-1" title="모듈 틀 넣기 (칸에 /mod 를 쳐도 돼)">모듈 틀<kbd>/mod</kbd></button>' : ''; }
ACT.mtPickBtn = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var t = document.querySelector('[data-fk="' + el.getAttribute('data-for') + '"]'); if (!t) return;
  t.focus({ preventScroll: true }); t.value = '/mod '; var m = t.getAttribute('data-m'); if (m) setPath(m, '/mod '); autoH(t);
  try { t.setSelectionRange(5, 5); } catch (x) {}
  tpOpen(t, false);
};

/* ── 틀 고르기 창: 칸 바로 밑에 뜸. ↑↓ = 고르기, Enter = 넣기, Esc = 닫고 "/mod" 지움. 마우스로 눌러도 됨 ── */
var TP = null;   // { el, fk, q, i, passive }
function tpTarget(el) {
  if (!el || !el.getAttribute) return null;
  if (el.classList.contains('tedit')) { var h = IX.item[ui.editItem]; return h && !String(h.text || '').trim() && sjK(h) === 'ev' && !parentOf2(h) ? { caseId: h.caseId, replace: h.id, tk: h.tk || '' } : null; }
  var cid = el.getAttribute('data-e') === 'addSave' ? ui.add && ui.add.caseId : el.getAttribute('data-case'), c = IX.cs[cid];
  return c && !c.closed ? { caseId: c.id, tk: el.getAttribute('data-tk') || '' } : null;   // tk = 관리표 Task 칸
}
function tpItems() {
  var tg = TP && tpTarget(TP.el), q = TP ? String(TP.q || '').trim().toLowerCase() : '';
  return tplList().filter(function (c) {
    if (tg && c.id === tg.caseId) return false;   // 틀 안에서 자기 자신은 빼기
    if (!q) return true;
    if (String(c.name || '').toLowerCase().indexOf(q) >= 0) return true;
    return itemsOf(c.id).some(function (x) { return String(x.text || '').toLowerCase().indexOf(q) >= 0; });
  });
}
function tpTops(c) { return (SJ ? sjTops(c.id) : tplBySeq(itemsOf(c.id).filter(function (x) { return !parentOf2(x); }))).filter(function (x) { return !x.ended; }); }
function tpDraw() {
  if (!TP) return;
  var box = document.getElementById('tplpk'); if (!box) { box = document.createElement('div'); box.id = 'tplpk'; box.className = 'tplpk'; box.setAttribute('role', 'listbox'); document.body.appendChild(box); }
  var L = tpItems(); if (TP.i >= L.length) TP.i = L.length - 1; if (TP.i < 0) TP.i = 0;
  var h = '<div class="tpkh"><b>모듈 틀</b>' + (TP.passive ? '<span>골라서 한 번에 깔기 · 그냥 쓰면 새 모듈 머리</span>' : '<span>↑↓ 고르기 · Enter 넣기 · Esc 닫기</span>') + '</div>';
  if (!L.length) h += '<div class="tpke">' + (tplList().length ? '"' + esc(TP.q) + '" 이(가) 든 틀이 없어' : '저장한 틀이 없어. ' + (SJ ? 'Dashboard' : '판') + '의 줄 우클릭 → 모듈 틀로 저장') + '</div>';
  h += L.map(function (c, k) {
    var n = itemsOf(c.id).filter(function (x) { return !x.ended; }).length, tops = tpTops(c);
    if (tops.length === 1 && String(itemText(tops[0]) || '').split('\n')[0].trim() === String(c.name || '').trim())   // 머리 줄 = 틀 이름이면 미리 보기는 그 밑 줄들
      tops = itemsOf(c.id).filter(function (x) { return x.parent === tops[0].id && !x.ended; }).sort(function (a, b) { return a.c - b.c; });
    var pv = tops.slice(0, 3).map(function (x) { return String(itemText(x) || '').split('\n')[0]; }).join(' · ') + (tops.length > 3 ? ' …' : '');
    return '<button type="button" class="tpkr' + (k === TP.i ? ' on' : '') + '" role="option" aria-selected="' + (k === TP.i) + '" data-i="' + k + '"><span class="tpkn">' + esc(c.name || '이름 없음') + '</span><span class="tpkc">' + n + '줄</span>' + (pv ? '<span class="tpkp">' + esc(pv) + '</span>' : '') + '</button>';
  }).join('');
  h += '<button type="button" class="tpkf" data-go="1">모듈 틀 탭에서 만들기 · 고치기</button>';
  box.innerHTML = h;
  tpPlace();
}
function tpPlace() {
  var box = document.getElementById('tplpk'); if (!box || !TP || !TP.el) return;
  var z = window.ZM || 1, r = TP.el.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight;
  var w = Math.min(420, Math.max(300, r.width)) * z, left = Math.max(8, Math.min(r.left, W - w - 8)), bh = box.getBoundingClientRect().height, top = r.bottom + 4;
  if (top + bh > H - 8 && r.top - bh - 4 > 8) top = r.top - bh - 4;
  box.style.width = w / z + 'px'; box.style.left = left / z + 'px'; box.style.top = Math.max(8, top) / z + 'px';
}
function tpOpen(el, passive) {
  if (!el || !tpTarget(el)) return;
  TP = { el: el, fk: el.getAttribute('data-fk') || '', q: passive ? '' : tpQ(el.value), i: 0, passive: !!passive };
  tpDraw();
}
function tpClose(clear) {
  if (!TP) return;
  var el = TP.el; TP = null;
  var box = document.getElementById('tplpk'); if (box) box.remove();
  if (clear && el && tpCmd(el.value)) { el.value = ''; var m = el.getAttribute('data-m'); if (m) setPath(m, ''); autoH(el); }
}
function tpPick(i) {
  if (!TP) return;
  var tc = tpItems()[i], el = TP.el, tg = tpTarget(el), fk = TP.fk;
  tpClose(false);
  if (!tc || !tg) return;
  if (!tg.replace) { el.value = ''; var m = el.getAttribute('data-m'); if (m) setPath(m, ''); autoH(el); }
  var ids = [];
  if (el.getAttribute('data-e') === 'addSave') ui.add = null;
  else if (!tg.replace && fk) ui.focus = fk;   // 넣은 뒤에도 같은 쓰는 칸에 커서 (이어서 쓰기)
  if (tg.replace) ui.editItem = '';
  change(function () { ids = tplApply(tc, tg); }, '모듈 틀을 넣었어: ' + (tc.name || ''));
  ids.forEach(function (id) { var ln = document.querySelector('.bd .ln[data-id="' + id + '"]'); if (ln) { ln.classList.add('flash'); setTimeout(function () { ln.classList.remove('flash'); }, 1400); } });
  var f = ids[0] && document.querySelector('.bd .ln[data-id="' + ids[0] + '"]'); if (f && f.scrollIntoView) { var rr = f.getBoundingClientRect(); if (rr.top < 0 || rr.bottom > window.innerHeight) f.scrollIntoView({ block: 'nearest' }); }
}
/* 다시 그린 뒤: 쓰는 칸이 새로 그려졌으면 그 칸을 다시 잡고, 없어졌으면 닫음 */
function tpSync() {
  if (!TP) return;
  var el = TP.fk ? document.querySelector('[data-fk="' + TP.fk + '"]') : null;
  if (!el || (!TP.passive && !tpCmd(el.value)) || !tpTarget(el)) { tpClose(false); return; }
  TP.el = el; tpDraw();
}
(function () { var r0 = render; render = function () { r0.apply(this, arguments); tpSync(); }; })();
window.addEventListener('input', function (e) {
  var el = e.target; if (!el || !el.matches) return;
  var ok = el.matches(TPL_IN) || (TP && TP.passive && el === TP.el);
  if (!ok) return;
  var v = el.value || '';
  if (tpCmd(v)) { if (!TP || TP.el !== el || TP.passive) tpOpen(el, false); else { TP.q = tpQ(v); TP.i = 0; tpDraw(); } }
  else if (TP && TP.el === el) tpClose(false);
}, true);
window.addEventListener('keydown', function (e) {
  if (!TP || TP.passive || e.target !== TP.el) return;
  var k = e.key, L;
  if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); e.stopImmediatePropagation(); L = tpItems(); if (L.length) { TP.i = (TP.i + (k === 'ArrowDown' ? 1 : -1) + L.length) % L.length; tpDraw(); } return; }
  if ((k === 'Enter' || e.code === 'NumpadEnter') && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey) {
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.isComposing || e.keyCode === 229) { TP.soon = 1; return; }   // 한글 조합 중 Enter: 조합이 끝나면 넣기
    tpPick(TP.i); return;
  }
  if (k === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); tpClose(true); return; }
  if (k === 'Tab') tpClose(true);
}, true);
window.addEventListener('compositionend', function (e) { if (TP && TP.soon && e.target === TP.el) { TP.soon = 0; setTimeout(function () { if (TP) tpPick(TP.i); }, 0); } }, true);
window.addEventListener('focusout', function (e) {   // 다른 곳으로 나가면 닫고, 친 "/"는 할 일로 저장되지 않게 지움
  if (!TP || e.target !== TP.el || rendering) return;
  tpClose(!TP.passive);
}, true);
window.addEventListener('mousedown', function (e) { if (e.target.closest && e.target.closest('#tplpk')) e.preventDefault(); }, true);   // 쓰는 칸의 커서가 안 빠지게
window.addEventListener('mouseover', function (e) { var r = TP && e.target.closest && e.target.closest('#tplpk .tpkr'); if (r && +r.getAttribute('data-i') !== TP.i) { TP.i = +r.getAttribute('data-i'); [].forEach.call(document.querySelectorAll('#tplpk .tpkr'), function (b) { var on = b === r; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); }); } });
window.addEventListener('click', function (e) {
  var box = e.target.closest && e.target.closest('#tplpk'); if (!box) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var r = e.target.closest('.tpkr'); if (r) { tpPick(+r.getAttribute('data-i')); return; }
  if (e.target.closest('.tpkf')) { tpClose(true); ACT.mtView(null, null); }
}, true);
window.addEventListener('resize', tpPlace);
document.addEventListener('scroll', tpPlace, true);
/* 수주 판 "+ 모듈 추가": 빈 머리 칸 밑에 틀 목록(누르면 그 틀로 통째로, 그냥 쓰면 원래대로 새 모듈 머리) */
if (ACT.sjModAdd) (function () { var f = ACT.sjModAdd; ACT.sjModAdd = function () { var r = f.apply(this, arguments); if (tplList().length) { var t = document.querySelector('[data-fk="tedit"]'); if (t) tpOpen(t, true); } return r; }; })();

/* ───────── P\u004f 머리 (사용자 12/19 손그림 세 장 + 말: "PO 정보가 이렇게 깔끔하게 뜨게") — 신규 수주 관리표 P\u004f 줄 맨 위 ─────────
 * 맨 위 한 줄: (이름) · P\u004f No. · 날짜(요일) · 제품 [장비 | 파츠] › [칠러 | 스크러버] · (P\u004f 종류 · 급함 · 펼치기)
 * 왼쪽: [End-user | Agent] 고객 상자(+ 고객 담당자) / 현장 상자(지역 · Fab) / Main Tool 정보 표(장비명 · Process · 공정, + 장비)
 * 오른쪽: 모델 표(모델 · Qty + 사양: 왼쪽 묶음 = 모델 × 판매 수량 · 칠러 채널 수 / 스크러버 인렛 수 → 오른쪽 묶음 = 물리는 Main Tool. Main Tool 쪽엔 인렛 말을 안 씀)
 *   → 몇 항차? [n] 항차 → 항차 줄(묶음 선) = 항차 · 모델 · Qty · 출하일 · 희망 도착일 · 도착지 · 도착 예정 · 70% · 30% 승인 · 대금
 *   날짜 = 요일까지 자동(2027.3.15(월)). 출하일은 월 · 화만(사용자 12/19) → 아니면 그 줄 밑 빨간 경고. 도착지가 대마다 다르면 항차 안에서 나눔(#1 → 도착지), 원하면 다른 항차로 떼기.
 *   맨 아래 경고: 빨강 = 모델별 항차 합 ≠ P\u004f 대수 · 항차 모델이 P\u004f에 없음, 노랑 = 출하 순서가 항차 순서와 뒤집힘
 * 자료(더하기만): P\u004f c.pjMods [{m, q, in, ch, u, x}] · c.pjFab · c.pjTools [{t, p, s}] · c.pjCuT('end'|'agent') · c.pjEndU · c.pjEuSame(End-user = 고객사와 동일, 12/20) · c.pjAgent(고객사), 항차 l.dest(도착지), 사양 이름 meta().pohLab.
 *   항차가 없는 P\u004f = 자기 자신이 1차 한 줄. 모델을 고치면 c.model(이름 + 이름) · c.qty(합)도 같이. 항차가 있으면 c.pjMods(없으면 항차에서 모아 보여 줌).
 *   Main Tool 표를 고치면 c.pjTool · c.pjProc도 같이(펼친 카드 · 보고 그대로). 예전 칸(Product · Main Tool · Process · Qty. · Ship Date · Place · 담당자 · P\u004f No. · 날짜)은 여기로 옮김 */
var POH_SHIPW = '매주 수·목만 선적 가능 (공휴일?)';
var POH_LAB0 = { 'in': 'No. of Inlet', ch: 'No. of Channel', u: '모르겠다 수', x: '특이사양' };   // 12/19 밤 사용자 "이거 뭐냐고 기타" → 특이사양
function pohLab(k) { var L = meta().pohLab || {}; return L[k] || POH_LAB0[k] || k; }
function pohSpecKeys(kind) { return kind === 'chi' ? ['ch'] : kind === 'scr' ? ['in'] : []; }   // 모델 줄 왼쪽 묶음 사양 = 칠러 채널 수 · 스크러버 인렛 수(사용자 12/19 밤 "GST 스크러버 모델명 · 판매 수량 · 인렛 수 하나의 테두리")
var POH_SPLAB = { ch: '채널 수', 'in': '인렛 수' };
function pohToolOf(c, t) { t = String(t || '').trim(); return t ? pohTools(c).filter(function (y) { return String(y.t || '').trim() === t; })[0] || null : null; }
/* 모델 줄 사양 값 = 모델(항차 pjCh · pjInlet와 같은 자료) → 없으면 물린 Main Tool 카드에 예전에 적은 값 → 스크러버는 처음 4 */
function pohModSpecV(c, x, k) {
  var v = String(x[k] || ''); if (!v && typeof specVal === 'function') v = specVal(x, k); if (!v) { var T = pohToolOf(c, x.mt); if (T) v = String(k === 'ch' ? T.ch || '' : T.inl != null ? T.inl : ''); }
  return v || (k === 'in' ? POH_INL0 : '');
}
function pohSplit(v) { return String(v || '').split(/\s*(?:·|,|\n)\s*/).map(function (s) { return s.trim(); }).filter(Boolean); }
function pohUniq(a) { var o = []; a.forEach(function (x) { if (x && o.indexOf(x) < 0) o.push(x); }); return o; }
function pohKey(m) { return String(m || '').toUpperCase().replace(/[^0-9A-Z가-힣]/g, ''); }
function pohLots(c) { return isLot(c) ? [] : lotsOfOrder(c); }
function pohLotLab(l, i) { var p = l && isLot(l) && IX.cs[l.parent]; return p && lotsOfOrder(p).length > 1 ? (i + 1) + '\ud56d\ucc28' : '단일'; }   // \ud56d\ucc28가 하나뿐이면 "단일" + 작은 테(사용자 12/19 "그냥 단일만 적자, 약간 테두리 하나 해주고")   // 순서대로 번호(이름에 같은 "1차"가 둘이어도 1\ud56d\ucc28 · 2\ud56d\ucc28, 머리 "몇 \ud56d\ucc28" 수와 같음)   // "1\ud56d\ucc28 2\ud56d\ucc28"(12/19 밤 사용자 "이것도 \ud56d\ucc28로 바꿔")
function pohLotAuto(i, model) { return lotNo(i) + (model ? ' ' + model : ''); }   // 대수는 목록 오른쪽 숫자로 (12/19 밤 사용자: 오른쪽에 대수 있으니 지워)
function pohLotWasAuto(nm, k, o) { return nm === pohLotAuto(k, o.model) || nm === pohLotAuto(k, o.model) + (o.qty ? ' ' + o.qty + '대' : ''); }
/* 왼쪽 목록 이름(12/19 밤 사용자 "상위는 P\u004f No., 그 밑에는 1\ud56d\ucc28 2\ud56d\ucc28 3\ud56d\ucc28"): 보이는 글만, 저장 이름은 그대로(두 번 눌러 고치면 원래 이름) */
function sjRailLot(c) { var p = parentOf(c); return pohLotLab(c, p ? lotsOfOrder(p).indexOf(c) : 0); }
function pohLotTag(t) { return t === '단일' ? ' one' : ''; }   // "단일" = 작은 테 딱지   // 왼쪽 목록 항차 줄 앞 작은 회색 "1항차"(가지 선 바로 뒤, 사용자 12/19 밤 그림)
function sjPoNum(c) { return String(c.pjPo || '').trim().replace(/^p\.?\s*o(?![a-z가-힣])\.?\s*(?:no(?![a-z가-힣])\.?)?\s*[:#.]?\s*/i, ''); }   // 적은 P\u004f 번호(앞에 "P\u004f" · "P\u004f No."를 붙여 적었으면 뺌). 12/20 사용자 "왜 잘리는데 글씨": "Power Supply"의 Po를 떼던 것 → 뒤에 글자가 이어지면 안 뗌
function sjRailPo(c) {   // 왼쪽 목록 P\u004f 줄 = [제품 딱지] 번호, 그 밑 연한 작은 글 한 줄 "모델 ×n · 모델 ×n → 도착(도시)"
  /* 수주 112: 사용자 "PO 번호 밑으로 · 조금 작은 글씨로 모델명 · (모델)(2대) -> (고객사)(도시)" → 번호 밑 줄.
   * 수주 114(12/20 사용자 "너무 지저분하고 너무 글씨가 많은데"): "P\u004f No." 이름표 뺌(번호만, 빈 번호 "확인 필요"는 그대로) · 밑 줄 = 한 줄 · 한 단계 연한 회색 ·
   * 도착 = 최종 받는 곳만(3자 무역 중간 단계 뺌), 업체 이름과 같으면(대소문자 무시) 도시만 · \ud56d\ucc28 줄이 있는 P\u004f는 밑 줄 없음(모델이 \ud56d\ucc28 줄에 나옴) */
  var n = sjPoNum(c), A = String(c.pjAgent || '').trim(), E = pjEuName(c), city = String(c.pjPlace || '').trim(), lots = [];
  try { lots = lotsOfOrder(c) || []; } catch (e) { lots = []; }
  var co = IX.company && IX.company[c.companyId], cn = co ? String(co.name || '').trim().toLowerCase() : '', who = E || A;
  if (who && who.toLowerCase() === cn) who = '';
  var dest = who ? who + (city ? '(' + city + ')' : '') : city;
  var M = []; if (!lots.length) { try { M = pohMods(c, lots).filter(function (x) { return String(x.m || '').trim() || String(x.q || '').trim(); }); } catch (e) { M = []; } }
  var ms = M.map(function (x) { var m = String(x.m || '').trim() || '모델 ?', q = qtyBare(x.q); return m + (q ? ' ×' + q : ''); }).join(' · ');
  var s = lots.length ? '' : ms + (dest ? (ms ? ' → ' : '→ ') + dest : '');
  var sub = s ? '<span class="rlmd" title="' + esc(s) + '">' + esc(s) + '</span>' : '';
  var top = rfqIs(c) ? '<span class="rlrfq" title="견적 요청(RFQ) 단계 · P\u004f 전">RFQ</span>' : (n ? '<span class="tx" title="P\u004f No. ' + esc(n) + '">' + esc(n) + '</span>' : '<span class="tx need' + (bangIsOff(c, 'apf-pjPo') ? ' nb' : ' bang') + '">확인 필요</span>') + rfqRailHtml(c);
  return sjRailKinds(c) + (sub ? '<span class="rlpo"><span class="rlpo1">' + top + '</span><span class="rlmods">' + sub + '</span></span>' : top);
}
/* 목록 P\u004f 줄 두 번 눌러 고치기 = P\u004f 번호(머리 P\u004f No. 칸과 같은 자료, 이름도 따라감). 비우면 번호만 지움 */
function sjPoRailSet(el) {
  var c = IX.cs[el.getAttribute('data-id')]; ui.railEdit = null; if (!c || isLot(c)) { render(); return; }
  var v = keepLine(el.value).replace(/^p\.?\s*o(?![a-z가-힣])\.?\s*(?:no(?![a-z가-힣])\.?)?\s*[:#.]?\s*/i, '');
  if (!v && dropNewCase(c)) return;
  if (ui.newCase === c.id) ui.newCase = '';
  if (v === sjPoNum(c)) { render(); return; }
  change(function () {
    c.pjPo = v; if (c.pjDq && c.pjDq.pjPo) { c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq.pjPo; }
    if (v && (/^P\u004f \S+$/.test(c.name || '') ? c.name !== 'P\u004f ' + v : String(c.name || '').indexOf(v) < 0)) { if (!c.pjItem && c.name && !/^P\u004f \S+$/.test(c.name)) c.pjItem = c.name; c.name = 'P\u004f ' + v; }   // 머리 칸(apSet)과 같은 규칙
    touch('cases', c);
  });
}
function sjRailName(c) {
  if (isLot(c)) { var m = String(c.model || '').trim() || String(c.name || '').replace(/^\s*\d+\s*차\s*/, '').replace(/\s*\d+(?:\.\d+)?대$/, ''), q = qtyBare(c.qty); return m + (q ? '(' + q + '대)' : ''); }   // 모델(대수) = 사용자 12/19 밤 "CHI 다음에 M-10(4대)"
  var po = String(c.pjPo || '').trim(); return po ? 'P\u004f ' + po : c.name || '';
}
/* 왼쪽 목록 P\u004f 줄 맨 앞 CHI/SCR 딱지(12/19 밤 사용자 "이건 왜 칠러 스크러버 안 뜨냐?" → "\ud56d\ucc28가 아니라 P\u004f에 뜨게"). \ud56d\ucc28 종류가 섞였으면 둘 다, \ud56d\ucc28 줄엔 딱지 없음 */
function sjRailKinds(c) {
  var L = lotsOfOrder(c), K = pohUniq((L.length ? L : [c]).map(function (l) { return l.pjKind || ''; }));
  if (!K.length && c.pjKind) K = [c.pjKind];
  return K.map(function (k) { var o = PJ_KIND.filter(function (x) { return x[0] === k; })[0]; return o ? '<span class="pjktag k-' + o[0] + '" title="' + o[1] + '">' + o[2] + '</span>' : ''; }).join('');
}
function pohWd(t) { return fmtYMD(t) + '(' + WD[new Date(t).getDay()] + ')'; }
function pohRO(live) { return live ? '' : ' readonly'; }
function pohChk(c, f) {
  var q = c.pjDq && c.pjDq[f]; if (!q) return '';
  return '<button type="button" class="trkb chk" data-a="trkOk" data-id="' + c.id + '" data-f="' + f + '" title="' + esc((typeof q === 'string' ? q : '확인이 필요한 값') + ' · 누르면 확인함') + '">확인</button>';
}
function pohDqOff(c, f) { if (c.pjDq && c.pjDq[f]) { c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq[f]; } }

/* ── 모델 줄 ── */
/* 스크러버 No. of Inlet · No. of Channel = 펼친 카드 사양 트리와 같은 자료(pjInlet · pjCh). 모델마다 그 모델 항차들(항차 없으면 PO 하나)에서 읽고 쓴다 */
var POH_SPECF = { 'in': 'pjInlet', ch: 'pjCh' };
function pohSpecSrc(c, lots, M, i) { return lots.length ? lots.filter(function (l) { return pohKey(l.model) === pohKey(M[i].m); }) : M.length === 1 ? [c] : []; }
function pohMods(c, lots) {
  var M = pohMods0(c, lots);
  M.forEach(function (x, i) { Object.keys(POH_SPECF).forEach(function (k) { var v = ''; pohSpecSrc(c, lots, M, i).forEach(function (l) { if (!v && l[POH_SPECF[k]]) v = String(l[POH_SPECF[k]]); }); if (v) x[k] = v; }); });
  return M;
}
function pohMods0(c, lots) {
  var P = Array.isArray(c.pjMods) ? c.pjMods : null, cp = function (x) { return Object.assign({ m: '', q: '' }, x); };
  if (lots.length) {
    if (P && P.length) return P.map(cp);
    var M = [], by = {};
    lots.forEach(function (l) {
      var m = String(l.model || '').trim(), k = pohKey(m), q = qtyBare(l.qty); if (!m) return;
      if (!by[k]) { by[k] = { m: m, n: 0, ok: true, auto: 1 }; M.push(by[k]); }
      if (/^\d+$/.test(q)) by[k].n += +q; else by[k].ok = false;
    });
    return M.map(function (x) { return { m: x.m, q: x.ok && x.n ? String(x.n) : '', auto: 1 }; });
  }
  if (P && P.length > 1) return P.map(cp);
  return [Object.assign({}, P && P[0] || {}, { m: String(c.model || '').trim(), q: qtyBare(c.qty) })];
}
function pohModsPut(c, lots, M) {
  M = M.map(function (x) { var o = Object.assign({}, x); delete o.auto; o.m = keepLine(o.m || '').trim(); o.q = qtyBare(o.q || ''); return o; });
  c.pjMods = M;
  if (!lots.length) {
    c.model = pohUniq(M.map(function (x) { return x.m; })).join(' + ');
    if (M.length === 1) c.qty = M[0].q;
    else if (M.every(function (x) { return !x.q || /^\d+$/.test(x.q); })) { var s = 0; M.forEach(function (x) { s += +x.q || 0; }); c.qty = s ? String(s) : ''; }
  }
  pohDqOff(c, 'pjMods');
}
function pohTotal(M) {
  var n = 0, any = false, ap = false;
  M.forEach(function (x) { var q = qtyBare(x.q); if (!q) return; if (/^\d+$/.test(q)) { n += +q; any = true; } else { ap = true; var k = qtyNum(q); if (k != null) { n += k; any = true; } } });
  return any ? (ap ? '약 ' : '') + n + '대' : '';
}
/* 제품 구분: 항차가 있으면 항차 것(모두 같으면 그 값), 고르면 P\u004f와 항차 모두 */
function pohKindCur(c, lots) {
  if (!lots.length) return c.pjKind || '';
  var K = pohUniq(lots.map(function (l) { return l.pjKind || ''; }));
  return K.length === 1 ? K[0] : K.length ? 'mix' : c.pjKind || '';
}
/* 고르는 칸 = 드롭다운(사용자 12/19 밤 "가로로 나오는 게 싫어, 하나 고르면 다른 건 없어지고 다시 누르면 드롭다운"): 고른 값 하나만 보이고 누르면 세로 목록.
 * 안 골랐으면 잘 보이는 색 "확인 필요"(목록 안엔 없음). noEmpty = 늘 값 하나(동일 | 상이). 저장 = CHG.pohPick */
function pohPick(o, f, v, opts, lab, live, noEmpty) {
  return '<select class="pgi pgsel pohpk' + (v || noEmpty ? '' : ' need') + '" data-fk="pohp-' + o.id + '-' + f + '" data-id="' + o.id + '" data-f="' + f + '" data-c="pohPick" aria-label="' + esc(lab) + '" title="' + esc(lab + ' 고르기') + '"' + (live ? '' : ' disabled tabindex="-1"') + '>' +
    (noEmpty ? '' : v ? '<option value="">확인 필요</option>' : '<option value="" selected hidden>확인 필요</option>') +
    opts.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === v ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select>';
}
ACT.pohSplitTog = function (el) {
  var l = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v') || ''; if (!l || l.closed || (l.pjSplit || '') === v) return;
  change(function () { l.pjSplit = v; touch('cases', l); }, v ? '도착지 두 곳 이상' : '도착지 한 곳');
};
CHG.pohPick = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = el.value, fk = el.getAttribute('data-fk'); if (!c || c.closed) return false;
  if (f === 'k1' || f === 'k2') {   // 제품: [장비 | 파츠] › [칠러 | 스크러버], \ud56d\ucc28까지 같이
    var lots = pohLots(c), cur = pohKindCur(c, lots), n = f === 'k2' ? (v === 'chi' || v === 'scr' ? v : 'eq') : v === 'parts' ? 'parts' : v === 'eq' ? (pjIsEq(cur) || cur === 'mix' ? null : 'eq') : '';
    if (n === null || n === cur) return false;
    ui.focus = fk; change(function () { c.pjKind = n; touch('cases', c); lots.forEach(function (l) { if (!l.closed) { l.pjKind = n; touch('cases', l); } }); }, '제품: ' + (pjKindName(n) || '비움'));
    return true;
  }
  if (!/^(pjCuT|pjSplit|pjPoKind|mode|pjInco)$/.test(f) || (c[f] || '') === v) return false;   // mode = \ud56d\ucc28 운송 방식(해운 | 항공, 원래 앱과 같은 칸 c.mode)
  ui.focus = fk; change(function () { c[f] = v; touch('cases', c); });   // 사용자가 안 적은 값은 어떤 칸에도 넣지 않음(12/19 밤 "엔드유저는 왜 니 멋대로 적어?")
  return true;
};
function pohKindSeg(c, cur, live) {
  var eq = pjIsEq(cur) || cur === 'mix';
  return '<span class="pjkw">' + pohPick(c, 'k1', cur === 'parts' ? 'parts' : eq ? 'eq' : '', [['eq', 'Equip.'], ['parts', 'Parts']], '제품', live) +
    '<span class="pjk2w' + (eq ? '' : ' off') + '"' + (eq ? '' : ' aria-hidden="true"') + '><span class="pjkar" aria-hidden="true">›</span>' + pohPick(c, 'k2', cur === 'chi' || cur === 'scr' ? cur : '', [['chi', '칠러'], ['scr', '스크러버']], '장비 종류', live && eq) + (cur === 'mix' ? '<small class="pohmix">\ud56d\ucc28마다 다름</small>' : '') + '</span></span>';   // 파츠여도 자리는 그대로(옆 칸이 안 움직이게, 사용자 12/19)
}
ACT.pohKind = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!c || c.closed || !/^(eq|parts|chi|scr)$/.test(v)) return;
  var lots = pohLots(c), cur = pohKindCur(c, lots); if (cur === 'mix') cur = 'eq';
  var n = v === 'eq' ? (pjIsEq(cur) ? '' : 'eq') : v === 'parts' ? (cur === 'parts' ? '' : 'parts') : (cur === v ? 'eq' : v);   // 장비 · 파츠를 또 누르면 비움, 칠러 · 스크러버를 또 누르면 장비만 (51-sjproj pjKindSet과 같은 규칙)
  change(function () { c.pjKind = n; touch('cases', c); lots.forEach(function (l) { if (!l.closed) { l.pjKind = n; touch('cases', l); } }); }, '제품: ' + (pjKindName(n) || '비움'));
};
CHG.pohModSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), f = el.getAttribute('data-f'); if (!c || c.closed || isLot(c) || !(i >= 0) || !/^(m|q|in|ch|u|x|mt|up|cap|w)$/.test(f)) return false;
  var lots = pohLots(c), M = pohMods(c, lots), v = keepLine(el.value).trim(); if (f === 'q') v = qtyBare(v); if (f === 'cap') v = v.replace(/\s*slm$/i, '').replace(/[^\d.,]/g, '');   // 최대 처리 용량 = 숫자만(SLM)
  if (f === 'up') { var un = pohNum(v); v = un == null ? '' : String(un); }   // 단가 = 숫자만 저장, 화면엔 쉼표 if (f === 'in' || f === 'ch' || f === 'u') v = v.replace(/\s*개$/, '');
  var fk = 'pohm-' + c.id + '-' + i + '-' + f, sel = '[data-fk="' + fk + '"]';
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }   // 물리는 Main Tool "직접 입력"
  if (ui.pohOwn === fk && el.tagName === 'INPUT') { ui.pohOwn = ''; pohOwnRec(f, v); if (((M[i] || {})[f] || '') === v) { render(); return false; } }
  if (!M[i] || (M[i][f] || '') === v) { showSaved(sel, f === 'up' ? pohMoney((M[i] || {})[f]) : (M[i] || {})[f] || ''); return false; }
  var oldMt = String(M[i].mt || '').trim();
  change(function () {
    M[i][f] = v; pohModsPut(c, lots, M); touch('cases', c);
    if (POH_SPECF[f]) pohSpecSrc(c, lots, M, i).forEach(function (l) { if (l.closed && l !== c) return; l[POH_SPECF[f]] = v; touch('cases', l); });
    if ((f === 'ch' || f === 'in') && M[i].mt) { var T1 = pohTools(c), t1 = String(M[i].mt).trim(); T1.forEach(function (x, j) { if (String(x.t || '').trim() === t1) { if (f === 'ch') { x.ch = v; if (j === 0 && pohKindOf(c) === 'chi') c.pjCh = v; } else x.inl = v; } }); pohToolsPut(c, T1); }   // 물린 Main Tool 카드도 같은 수(카드는 따라만 감)
    var own = el.tagName === 'INPUT', oT = pohTools(c), oi = oT.findIndex(function (x) { return String(x.t || '').trim() === oldMt; });
    if (f === 'mt' && v && own && oldMt && oi >= 0 && !oT.some(function (x) { return String(x.t || '').trim() === v; }) && !M.some(function (m, j) { return j !== i && String(m.mt || '').trim() === oldMt; })) { oT[oi].t = v; pohToolsPut(c, oT); }   // 직접 입력으로 이름을 고치면 = 그 카드 이름도(카드 장비명은 읽기만, 12/19 밤 사용자 "위에서 장비명 쓰면 밑에는 수정 안 되게")
    else if (f === 'mt' && v) {   // 물리는 Main Tool에 새 이름 = Main Tool 띠에 그 이름 카드가 저절로(사용자 12/19 밤 "기본에 적으면 아래에 안 적어도 되는 거 아니야?"). 이름 없는 카드가 있으면 그 칸에
      var T = pohTools(c); if (!T.some(function (x) { return String(x.t || '').trim() === v; })) { var e0 = T.filter(function (x) { return !String(x.t || '').trim(); })[0]; if (e0) e0.t = v; else T.push({ t: v, p: '', s: '', ch: '' }); pohToolsPut(c, T); }
    }
  });
  showSaved(sel, f === 'up' ? pohMoney(v) : v); return true;
};
ACT.pohModAdd = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return;
  var lots = pohLots(c), M = pohMods(c, lots); M.push({ m: '', q: '' });
  ui.focus = 'pohm-' + c.id + '-' + (M.length - 1) + '-m';
  change(function () { pohModsPut(c, lots, M); touch('cases', c); });
};
ACT.pohModDel = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10); if (!c || c.closed) return;
  var lots = pohLots(c), M = pohMods(c, lots); if (!M[i] || M.length < 2) return;
  change(function () { M.splice(i, 1); pohModsPut(c, lots, M); bangShift(c, i); touch('cases', c); }, '모델 줄을 뺐어 (Ctrl+Z로 되돌리기)');
};
/* 사양 칸 이름: 누르면 그 자리에서 고침(모든 P\u004f에 같이). 비우면 원래 이름 */
ACT.pohLabOpen = function (el, e) { if (e) e.stopPropagation(); ui.pohLab = el.getAttribute('data-k') + '|' + (el.getAttribute('data-t') || ''); ui.focus = 'pohlab'; render(); var q = document.querySelector('[data-fk="pohlab"]'); if (q) try { q.select(); } catch (x) {} };
CHG.pohLabSet = function (el) {
  var k = el.getAttribute('data-k'), v = keepLine(el.value).trim(); ui.pohLab = ''; if (!POH_LAB0[k]) { render(); return; }
  var m = meta(), L = Object.assign({}, m.pohLab || {}); if (!v || v === POH_LAB0[k]) delete L[k]; else L[k] = v;
  if ((m.pohLab || {})[k] === L[k]) { render(); return; }
  change(function () { m.pohLab = L; touch('meta', m); });
};
document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el.classList || !el.classList.contains('pohlabin') || e.isComposing || e.keyCode === 229) return;
  if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); CHG.pohLabSet(el); }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); escAt = Date.now(); ui.pohLab = ''; render(); }
}, true);

/* ── 고객 · 현장 · Main Tool ── */
function pohTools(c) {
  var T = Array.isArray(c.pjTools) ? c.pjTools : null, names = pohSplit(c.pjTool), procs = pohSplit(c.pjProc), rows;
  if (T && T.map(function (x) { return x.t; }).filter(Boolean).join(' · ') === names.join(' · ')) rows = T.map(function (x) { return Object.assign({ t: '', p: '', s: '', ch: '' }, x); });
  else rows = names.map(function (t, i) { return { t: t, p: T && T[i] ? T[i].p || '' : '', s: T && T[i] ? T[i].s || '' : '', ch: T && T[i] ? T[i].ch || '' : '' }; });   // 펼친 카드에서 메인 장비 글을 바꿨으면 그 이름들로(같은 자리 Process · 공정은 그대로)
  if (pohUniq(rows.map(function (x) { return x.p; })).join(' · ') !== procs.join(' · ')) {
    if (procs.length === rows.length) rows.forEach(function (x, i) { x.p = procs[i]; });
    else if (procs.length === 1) rows.forEach(function (x) { x.p = procs[0]; });
    else if (!rows.length && procs.length) rows = [{ t: '', p: procs.join(' · '), s: '', ch: '' }];
  }
  if (pohKindOf(c) === 'scr') rows.forEach(function (x) { if (x.inl == null) x.inl = POH_INL0; });
  if ((c.pjCh || (c.pjChT || []).some(Boolean)) && pohKindOf(c) === 'chi') {   // 칠러: 첫 장비 줄 채널 = P\u004f pjCh · pjChT
    if (!rows.length) rows = [{ t: '', p: '', s: '', ch: '' }];
    if (!rows[0].ch && !(rows[0].chT || []).some(Boolean)) { rows[0].ch = c.pjCh || ''; rows[0].chT = (c.pjChT || []).slice(); }
  }
  return rows;
}
function pohToolsPut(c, T) {
  T = T.map(function (x) { var o = { t: keepLine(x.t || '').trim(), p: keepLine(x.p || '').trim(), s: keepLine(x.s || '').trim() }, ch = keepLine(x.ch || '').trim(); if (ch) o.ch = ch; if ((x.chT || []).some(Boolean)) o.chT = x.chT.slice(); if (x.inl != null) o.inl = keepLine(String(x.inl)).trim(); if (x.cn) o.cn = keepLine(x.cn).trim(); ['chL', 'chM', 'chW'].forEach(function (f) { if ((x[f] || []).some(Boolean)) o[f] = x[f].slice(); }); if (x.chQ) o.chQ = keepLine(x.chQ).trim(); if (x.nf3) o.nf3 = '1'; if (x.sp) o.sp = keepLine(String(x.sp)).trim(); if (x.slm) o.slm = keepLine(String(x.slm)).trim(); return o; });
  c.pjTools = T; c.pjTool = T.map(function (x) { return x.t; }).filter(Boolean).join(' · '); c.pjProc = pohUniq(T.map(function (x) { return x.p; })).join(' · ');
  pohDqOff(c, 'pjTools');
}
CHG.pohToolSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), f = el.getAttribute('data-f'); if (!c || c.closed || !(i >= 0) || !/^(t|p|s|sp|ch|inl|cn|slm|chQ|chm)$/.test(f)) return false;
  var T = pohTools(c), v = keepLine(el.value).trim(), fk = 'poht-' + c.id + '-' + i + '-' + f, sel = '[data-fk="' + fk + '"]';
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }   // 직접 입력 → 그 자리 글 칸(적힌 값 골라 둠 = 치면 바뀜)
  if (f === 'ch') v = v.replace(/\s*(ch|채널|개)$/i, '');
  if (f === 'inl') v = v.replace(/\s*(inlet|인렛|개)$/i, '');
  if (f === 'chm') v = v.replace(/\s*(chamber|챔버|개)$/i, '');
  if (f === 'slm') v = v.replace(/\s*slm$/i, '').replace(/[^\d.,]/g, '');   // 총 배기량 = 숫자만(사용자 12/19)
  if (ui.pohOwn === fk && el.tagName === 'INPUT') { ui.pohOwn = ''; pohOwnRec(f, v); if (((T[i] || {})[f] || '') === v) { render(); return false; } }
  while (T.length <= i) T.push({ t: '', p: '', s: '', ch: '' });
  var mt0 = String(el.getAttribute('data-mt') || '').trim(); if (mt0 && !String(T[i].t || '').trim()) T[i].t = mt0;   // 기본 띠에서 고른 장비에 카드 자료가 아직 없으면 그 이름으로
  if ((T[i][f] || '') === v) { showSaved(sel, v); return false; }
  var old = String(T[i][f] || '').trim();
  change(function () {
    T[i][f] = v; pohToolsPut(c, T); if (f === 'ch' && i === 0 && pohKindOf(c) === 'chi') c.pjCh = v;
    if (f === 't' && old && v) { var lots = pohLots(c), M = pohMods(c, lots), hit = 0; M.forEach(function (m) { if (String(m.mt || '').trim() === old) { m.mt = v; hit = 1; } }); if (hit) pohModsPut(c, lots, M); }   // 장비명 = 한 자료: 카드에서 고치면 기본 띠 "→ 물리는 Main Tool"도 같이
    touch('cases', c);
  });
  showSaved(sel, v); return true;
};
/* 칠러 채널별 위치 · 제어 · Switching (12/19 밤 사용자 "A안": Main Tool 칠러 카드 채널 줄마다. 비면 "확인 필요") = pjTools[i].chL · chM · chW 배열(chT와 같은 자리) */
var POH_CHL = ['Top', 'Bottom(ESC)'], POH_CHM = ['Remote', 'Local'], POH_CHW = ['있음', '없음'];   // 비운 칸 = "확인 필요"(목록 맨 위)
function pohChSel(c, i, j, f, v, opts, lab, live, own) {
  var fk = 'pohc-' + c.id + '-' + i + '-' + j + '-' + f, need = !v || v === '확인 필요';
  if (own && live && ui.pohOwn === fk) return '<input class="pgi poch' + f + '" data-fk="' + fk + '" data-id="' + c.id + '" data-k="' + i + '" data-j="' + j + '" data-f="' + f + '" data-c="pohChSet" value="' + esc(v || '') + '" placeholder="예: Middle" aria-label="' + esc(lab) + '" spellcheck="false" autocomplete="off">';
  return pohSel(c, i, f, v, opts, '확인 필요', 'poch' + f + (need ? ' need' : ''), lab, 'pohChSet', 'pohc', live, own).replace('data-fk="pohc-' + c.id + '-' + i + '-' + f + '"', 'data-fk="' + fk + '" data-j="' + j + '"').replace('>비우기</option>', '>확인 필요</option>').replace('<option value="" selected hidden>확인 필요</option>', '<option value="" selected>확인 필요</option>');   // 비우기 = 확인 필요로 되돌림, 비면 닫힌 칸 = 확인 필요
}
CHG.pohChSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), j = parseInt(el.getAttribute('data-j'), 10), f = el.getAttribute('data-f');
  if (!c || c.closed || !(i >= 0) || !(j >= 0) || !/^(chL|chM|chW)$/.test(f)) return false;
  var T = pohTools(c), fk = 'pohc-' + c.id + '-' + i + '-' + j + '-' + f, sel = '[data-fk="' + fk + '"]', v = keepLine(el.value).trim();
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  while (T.length <= i) T.push({ t: '', p: '', s: '', ch: '' });
  var A = (T[i][f] || []).slice();
  if (ui.pohOwn === fk && el.tagName === 'INPUT') { ui.pohOwn = ''; pohOwnRec(f, v); if ((A[j] || '') === v) { render(); return false; } }
  if ((A[j] || '') === v) { showSaved(sel, v); return false; }
  while (A.length <= j) A.push(''); A[j] = v;
  change(function () { T[i][f] = A; pohToolsPut(c, T); touch('cases', c); });
  showSaved(sel, v); return true;
};
/* 칠러 채널 온도 [lo] ~ [hi] ℃ */
CHG.pohChTSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), j = parseInt(el.getAttribute('data-j'), 10), f = el.getAttribute('data-f');
  if (!c || c.closed || !(i >= 0) || !(j >= 0) || !/^(lo|hi)$/.test(f)) return false;
  var T = pohTools(c), sel = '[data-fk="pohc-' + c.id + '-' + i + '-' + j + '-' + f + '"]', v = keepLine(el.value).trim().replace(/\s*(℃|°C|°|도)$/i, '');
  while (T.length <= i) T.push({ t: '', p: '', s: '', ch: '' });
  var A = (T[i].chT || []).slice(), cur = pohChSplit(A[j]);
  if (cur[f] === v) { showSaved(sel, v); return false; }
  cur[f] = v; while (A.length <= j) A.push(''); A[j] = cur.lo || cur.hi ? cur.lo + '~' + cur.hi : '';
  change(function () { T[i].chT = A; pohToolsPut(c, T); if (i === 0 && pohKindOf(c) === 'chi') c.pjChT = A.slice(); touch('cases', c); });
  showSaved(sel, v); return true;
};
function pohChIn(c, i, j, f, v, live) {
  return '<input class="pgi pochi' + (v ? '' : ' z') + '" data-fk="pohc-' + c.id + '-' + i + '-' + j + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-j="' + j + '" data-f="' + f + '" data-c="pohChTSet" value="' + esc(v || '') + '" size="2" inputmode="decimal" aria-label="Main Tool ' + (i + 1) + ' 채널 ' + (j + 1) + (f === 'lo' ? ' 낮은' : ' 높은') + ' 온도" spellcheck="false" autocomplete="off"' + pohRO(live) + '>';
}
ACT.pohToolAdd = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return;
  var T = pohTools(c); if (!T.length) T.push({ t: '', p: '', s: '', ch: '' }); T.push({ t: '', p: '', s: '', ch: '' });
  ui.focus = 'poht-' + c.id + '-' + (T.length - 1) + '-p'; if (ui.sjf.mtf) delete ui.sjf.mtf[c.id + ':' + (T.length - 1)];
  change(function () { pohToolsPut(c, T); touch('cases', c); });
};
ACT.pohToolDel = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10); if (!c || c.closed) return;
  var T = pohTools(c); if (!T[i]) return;
  pohFoldShift(c, i); change(function () { T.splice(i, 1); pohToolsPut(c, T); touch('cases', c); }, 'Main Tool 하나를 뺐어 (Ctrl+Z로 되돌리기)');
};
var POH_CUT = [['end', 'End-user', '최종 사용자'], ['agent', 'Agent', '대리점 · 에이전트']];
ACT.pohCuT = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!c || c.closed || !/^(end|agent)$/.test(v)) return;
  var n = c.pjCuT === v ? '' : v;   // 또 누르면 비움
  change(function () { c.pjCuT = n; touch('cases', c); });
};
/* ── 몇 항차? + 항차 표 ── */
function pohLotBusy(l) {
  return itemsOf(l.id).some(function (x) { return !x.del; }) || sjBg(l).length > 0 || ['pjShip', 'date', 'pjEta', 'pjAcc', 'dest', 'pjPay1', 'pjPay2'].some(function (f) { return String(l[f] || '').trim(); }) || (l.pjSets || []).some(function (x) { return x && (x.to || x.nt); });
}
CHG.pohLotN = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed || isLot(c)) return false;
  var lots = pohLots(c), n0 = lots.length, cur = Math.max(1, n0), raw = String(el.value || '').replace(/[^\d]/g, ''), N = raw ? Math.min(30, Math.max(1, parseInt(raw, 10) || 1)) : cur, sel = '[data-fk="pohn-' + c.id + '"]';
  if (ui.pohMsg && ui.pohMsg.id === c.id) ui.pohMsg = null;
  if (N === cur) { showSaved(sel, String(cur)); return false; }
  if (N < cur) {
    var cut = lots.slice(N);   // 사용자 12/19 "실수로 지워도 삭제한 것 일주일 보관되잖아": 적힌 게 있어도 뒤에서부터 그냥 빼고 삭제한 것에 7일 보관
    change(function () { var t = now(); cut.forEach(function (l) { trashMark('cases', l, l.id, t); if (ui.sel === l.id) ui.sel = ''; if (ui.only === l.id) ui.only = ''; }); ui.trashHot = Date.now(); }, (cur - N) + '개 \ud56d\ucc28를 뺐어 (Ctrl+Z로 되돌리기 · 7일 보관)');
    return true;
  }
  var M = pohMods(c, lots).filter(function (x) { return x.m || x.q; }), kind = pohKindCur(c, lots), one = M.length === 1 ? M[0] : null;
  change(function () {
    if (!n0 && M.length && !Array.isArray(c.pjMods)) pohModsPut(c, [c], M);   // 처음 나눌 때: 지금 모델 · 대수를 P\u004f 것으로 남김(항차 합과 맞춰 봄)
    var top = 0; lots.forEach(function (l) { top = Math.max(top, +l.order || 0); });
    for (var i = n0; i < N; i++) {
      var x = addLotCase(c, i, '', '', '', '', 0);
      x.order = top + (i - n0) + 1;   // 늘 맨 뒤 (옛 항차 order가 1 · 2 …가 아니어도)
      x.model = one ? one.m : '';
      if (!n0 && i === 0) {   // 1차 = 지금까지 P\u004f에 적은 날짜 · 도착지 · 대금을 그대로 가져감
        ['date', 'pjShip', 'pjEta', 'pjAcc', 'pjPay1', 'pjPay2', 'dest'].forEach(function (f) { if (c[f]) { x[f] = c[f]; c[f] = ''; } });
        if (c.pjDh) { x.pjDh = c.pjDh; delete c.pjDh; }
        if (c.pjDq) TRK_F.forEach(function (f) { if (c.pjDq[f]) { x.pjDq = Object.assign({}, x.pjDq || {}); x.pjDq[f] = c.pjDq[f]; c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq[f]; } });
      }
      if (kind && kind !== 'mix') x.pjKind = kind;
      x.name = pohLotAuto(i, x.model);
      touch('cases', x);
    }
    c.closed = false; touch('cases', c);
  }, (N - cur) + '개 \ud56d\ucc28를 더했어 (Ctrl+Z로 되돌리기)');
  return true;
};
/* 항차 이름이 자동 모양(1차 · 1차 모델 n대)이면 모델 · 대수를 따라 바꿈. 사람이 따로 붙인 이름은 그대로 */
function pohLotRename(l, i, old) {
  var nm = String(l.name || '').trim(), m = /^(\d+)\s*차/.exec(nm), k = m ? +m[1] - 1 : i;
  if (!nm || /^\d+\s*차$/.test(nm) || pohLotWasAuto(nm, k, old)) l.name = pohLotAuto(k, String(l.model || '').trim());
}
CHG.pohLotSet = function (el) {
  var l = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!l || l.closed || !/^(model|qty|dest|destFab|destCity)$/.test(f) || (!/^dest/.test(f) && !isLot(l))) return false;
  var v = keepLine(el.value).trim(); if (f === 'qty') v = qtyBare(v);
  var sel = '[data-fk="trk-' + l.id + '-' + f + '"]', E0 = (pohLotEff(IX.cs[l.parent])[l.id]) || {}, cur = f === 'qty' ? (E0.q != null ? E0.q : qtyBare(l.qty)) : f === 'model' && E0.m != null ? E0.m : String(l[f] || '').trim();
  if (cur === v) { showSaved(sel, v); return false; }
  var o = IX.cs[l.parent], L = o ? lotsOfOrder(o) : [l], old = { model: String(l.model || '').trim(), qty: qtyBare(l.qty) };
  change(function () { l[f] = v; if (f === 'qty') { if (v) l.pjQm = 1; else delete l.pjQm; } if (!/^dest/.test(f)) pohLotRename(l, L.indexOf(l), old); touch('cases', l); });   // 수량을 직접 고친 항차 = 그 값 그대로(pjQm), 비우면 다시 자동
  showSaved(sel, v); return true;
};
/* 대별 도착지 중 하나를 다른 항차로 떼기: 같은 도착지인 대를 모두 모아 바로 아래 새 항차(같은 날짜들, 도착지 그 값), 원래 항차는 그만큼 대수가 줄어듦. 뒤 항차 번호는 하나씩 밀림 */
ACT.pohLotCut = function (el, e) {
  if (e) e.stopPropagation();
  var l = IX.cs[el.getAttribute('data-id')], k = parseInt(el.getAttribute('data-k'), 10), o = l && IX.cs[l.parent]; if (!l || !o || l.closed || !isLot(l)) return;
  var q = pjN(qtyBare(l.qty)), S = (l.pjSets || []).slice(0, q), to = ((S[k] || {}).to || '').trim(); if (!to || q < 2) return;
  var keep = [], move = []; for (var i = 0; i < q; i++) { var x = S[i] || { to: '', nt: '' }; (String(x.to || '').trim() === to ? move : keep).push(x); }
  if (!keep.length) return;   // 다 같은 도착지면 뗄 것 없음
  var L = lotsOfOrder(o), at = L.indexOf(l);
  change(function () {
    var old = { model: String(l.model || '').trim(), qty: qtyBare(l.qty) };
    l.qty = String(keep.length); l.pjSets = keep.map(function (x) { return Object.assign({}, x); }); if (keep.length < 2) { l.pjSplit = ''; if (keep[0] && keep[0].to) l.dest = keep[0].to; }
    pohLotRename(l, at, old);
    var x = addLotCase(o, at + 1, '', '', '', '', 0);
    ['date', 'pjShip', 'pjEta', 'pjAcc', 'model', 'pjKind'].forEach(function (f) { if (l[f]) x[f] = l[f]; });
    x.qty = String(move.length); x.dest = to; if (move.length >= 2) { x.pjSets = move.map(function (y) { return Object.assign({}, y); }); }
    L.splice(at + 1, 0, x);
    L.forEach(function (y, j) {   // 번호 다시: 순서 · 자동 이름(1차 · 2차 …)
      var od = { model: String(y.model || '').trim(), qty: qtyBare(y.qty) }, nm = String(y.name || '').trim(), m = /^(\d+)\s*차(.*)$/.exec(nm);
      y.order = j + 1; if (y === x) y.name = pohLotAuto(j, y.model); else if (m && +m[1] - 1 !== j) y.name = (j + 1) + '차' + m[2]; else if (!nm) y.name = pohLotAuto(j, od.model);
      touch('cases', y);
    });
  }, to + ' ' + move.length + '대를 다른 \ud56d\ucc28로 뗐어 (Ctrl+Z로 되돌리기)');
};
/* 항차 줄 밑 경고(사용자 12/19: 출하일은 월 · 화만 → 빨강. 희망 도착일엔 없음) + 날짜 순서 */
function pohRowWarn(l, i, prevShip) {   // 짧게(사용자 12/19 "무슨 말이 많냐"), 자세한 건 올리면(title). [짧은 글, 자세한 글]
  var sb = false, R = [], Y = [], s = trkLoose(l.pjShip), d = trkLoose(l.date), e = null;   // 도착 예정 칸은 화면에서 뺌(사용자 12/19 "빼") → 그 값으로 경고도 안 띄움
  if (s && !s.ap) {
    var wd = new Date(s.t).getDay(), off = dayOff(ymd(s.t));
    if (wd !== 1 && wd !== 2) { R.push([POH_SHIPW, '출하일은 월 · 화만 (배가 수 · 목에 떠남)']); sb = true; }   // 사용자 12/19: 배는 수 · 목에만 떠나서 공장 출하는 월 · 화(문구는 사용자가 정한 그대로)
    else if (off) Y.push([off + '?', '출하일이 ' + off + ' · ' + POH_SHIPW]);
    if (d && !d.ap && s.t > d.t) R.push(['희망일 뒤 출하', '출하일이 희망 도착일 ' + pohWd(d.t) + '보다 늦음']);
    if (e && !e.ap && e.t < s.t) Y.push(['출하 전 도착?', '도착 예정 ' + pohWd(e.t) + '이 출하일보다 빠름']);
    if (prevShip && s.t < prevShip.t) Y.push(['앞 \ud56d\ucc28보다 빠름', '출하일이 앞 \ud56d\ucc28(' + pohWd(prevShip.t) + ')보다 빠름: 순서 확인']);
  }
  if (e && d && !d.ap && e.t > d.t) { var n = dayDiff(e.t, d.t); R.push([n + '일' + (e.ap ? '+' : '') + ' 늦음', '도착 예정이 희망 도착일보다 ' + (e.ap ? '적어도 ' : '') + n + '일 늦음']); }
  return { R: R, Y: Y, sb: sb, s: s && !s.ap ? s : prevShip };
}
function pohShipWarn(W) {   // 출하일 칸 바로 밑 한 줄: 빨강 · 노랑 이유 글(자세한 건 올리면)
  if (!W.R.length && !W.Y.length) return '';
  var pill = function (t, k) { return '<span class="pown ' + k + '" title="' + esc(t[1]) + '">' + esc(t[0]) + '</span>'; };
  return '<span class="powu" role="note">' + W.R.map(function (t) { return pill(t, 'r'); }).join('') + W.Y.map(function (t) { return pill(t, 'y'); }).join('') + '</span>';
}
function pohWarnCell(W) {   // 경고 = 그 줄 맨 끝에 짧게(줄 밑에 길게 늘어놓지 않음)
  var pill = function (t, k) { return '<span class="pown ' + k + '" title="' + esc(t[1]) + '">' + esc(t[0]) + '</span>'; };
  return '<span class="powc">' + W.R.map(function (t) { return pill(t, 'r'); }).join('') + W.Y.map(function (t) { return pill(t, 'y'); }).join('') + '</span>';
}
/* ───── 그리기: 세 띠(사용자 12/19 "보자마자 뭔지": 기본 · 선적 · Main Tool). 값은 칩 · 한 줄, 빈 칸은 흐리게, 색은 경고만 ───── */
function pohIn(c, i, f, v, ph, cls, lab, dc, pre, live) {
  return '<input class="pgi' + (cls ? ' ' + cls : '') + (v ? '' : ' z') + '" data-fk="' + pre + '-' + c.id + '-' + i + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-f="' + f + '" data-c="' + dc + '" value="' + esc(v || '') + '" size="' + Math.max(2, String(v || ph).replace(/[\u2e80-\uffff]/g, 'xx').length + 1) + '" placeholder="' + esc(ph) + '" aria-label="' + esc(lab) + '" spellcheck="false" autocomplete="off"' + pohRO(live) + '>';
}
/* 글을 쓰는 칸(비고): 칸 폭(최대 320px)에서 줄을 바꿔 다 보이고 높이가 늘어남(12/20 사용자 그림 "…구성 확"에서 잘림 "???", 상시 규칙 "어떤 폭에서도 칸 안 잘리게").
 * 키(Enter · Tab = 저장하고 다음 칸, Esc, F2, 방향키) · 느낌표 · 엑셀 칸 고르기는 input.pgi와 같음. cols = field-sizing을 모르는 브라우저에서 처음 폭 */
function pohTa(c, i, f, v, ph, cls, lab, dc, pre, live) {
  var n = Math.max(6, Math.min(40, String(v || ph).replace(/[\u2e80-\uffff]/g, 'xx').length + 1));
  return '<textarea rows="1" cols="' + n + '" class="pgi pota autoh' + (cls ? ' ' + cls : '') + (v ? '' : ' z') + '" data-fk="' + pre + '-' + c.id + '-' + i + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-f="' + f + '" data-c="' + dc + '" placeholder="' + esc(ph) + '" aria-label="' + esc(lab) + '" spellcheck="false" autocomplete="off"' + pohRO(live) + '>' + esc(v || '') + '</textarea>';
}
/* 고르는 칸(사용자 12/19 "Main Tool Process는 드롭다운, CVD · Etch" · "공정도 드롭다운, 고른 Process에 따라 가스 목록"):
 * 목록 밖 값이 이미 적혀 있으면 그 값도 목록에 넣어 그대로 보여 줌(바꾸지 않음). 비었을 땐 이름(흐리게), 골라 둔 뒤엔 맨 위가 "비우기".
 * 공정 목록 = Process에 따라(CVD · Etch, 비었거나 다른 Process면 둘 다 묶어서), 맨 끝 "직접 입력" = 그 자리 글 칸으로 바뀌어 적음.
 * 엑셀 목록 칸처럼 ↑↓ = 위 · 아래 줄, Enter · Tab = 다음 칸, 펼치기 = 누르기 · Space · Alt+↓ */
var POH_PROC = ['CVD', 'Etch'], POH_GAS = { CVD: ['TEOS', 'SiH4', 'DCS', 'WF6', 'TiCl4', 'TMA', 'NH3'], Etch: ['CF4', 'C4F8', 'NF3', 'SF6', 'CHF3', 'Cl2', 'HBr', 'BCl3'] }, POH_OWN = '\u0001own';
/* Process 순서 = 제품 따라(사용자 12/19): 칠러는 Etch 맨 위(주로 식각), 스크러버는 CVD 맨 위. 미리 골라 두지는 않음.
 * Process 다음 = 칠러는 채널 수(1~4 + 직접 입력) → 2개 이상이면 연결(같은 챔버 / 같은 장비 다른 챔버 / 다른 장비, 비워 둬도 됨) → 바로 옆에 "채널 1" "채널 2" … 줄이 위아래로, 줄마다 [ ] ~ [ ] ℃ (사용자가 적음).
 *   채널 수 = pjTools[i].ch, 온도 = pjTools[i].chT ['20~70', …](펼친 카드 칠러 채널 온도와 같은 꼴). 첫 장비 줄은 P\u004f의 pjCh · pjChT(예전 '스펙' 칸)와 같은 자료.
 * 스크러버는 가스(위 목록 + 직접 입력, Process CVD면 옆에 "세정 가스(NF3) 포함" 체크) → 인렛 수(1~6, 처음 4 = pjTools[i].inl, 안 적은 줄은 4로 보고 그 P\u004f Main Tool을 고칠 때 같이 저장, 비우면 ''), 그 밖(장비만 · 파츠 · 안 고름)은 공정 글 칸. 가스 · 공정 = pjTools[i].s — 제품을 바꿔도 적힌 값은 그대로(목록 밖 값으로 보임, 칠러에선 적힌 값이 있을 때만 글 칸) */
var POH_CN = ['같은 챔버', '같은 장비 다른 챔버', '다른 장비'];   // 칠러 채널 2개 이상일 때만 "연결"(비워 둬도 됨, 사용자 12/19) = pjTools[i].cn
var POH_CHN = ['1', '2', '3', '4'], POH_INL = ['1', '2', '3', '4', '5', '6'], POH_INL0 = '4';   // 스크러버 인렛 수: 처음 값 4(우리 스크러버 기본, 사용자 12/19)
function pohChTxt(v) { return /^\d+$/.test(v) ? v + '채널' : v; }
/* 칠러 채널 · 스크러버 인렛 = 숫자만(모양 그림은 12/19 밤 사용자 "케이크 같아"로 없앰). 인렛은 스크러버(우리 제품) 말, Main Tool 쪽엔 안 씀 */
function pohInlTxt(v) { return /^\d+$/.test(v) ? v + '인렛' : v; }
function pohChSplit(v) { v = String(v || ''); var k = v.indexOf('~'); return k < 0 ? { lo: v.trim(), hi: '' } : { lo: v.slice(0, k).trim(), hi: v.slice(k + 1).trim() }; }
function pohKindOf(c) { return c ? pohKindCur(c, pohLots(c)) : ''; }
function pohProcOrd(c) { return pohKindOf(c) === 'chi' ? ['Etch', 'CVD'] : POH_PROC.slice(); }
function pohGasEx(p, c) { return (POH_GAS[p] || POH_GAS[pohProcOrd(c)[0]])[0]; }
/* 공정(사용자 12/19 "가장 많이 쓰이는 거 몇 개 추천해서 드롭다운"): Process별 흔한 공정 + 맨 끝 직접 입력. Process 비면 둘 다(그 P\u004f 제품 쪽 Process 먼저) */
/* 공정 설명(수주 105 → 112). 12/20 사용자 "설명 안에 참고 실제 사진들 몇 장 넣으면서 설명 붙여 주면 훨씬 좋고. 지금은 이해가 아예 안 되네":
 * 처음 보는 사람 기준 쉬운 말 = [한 줄로] [어디에 쓰나] [배기 · 우리 장비] + 웨이퍼 단면 그림(전 → 후, 직접 그림) + 실제 사진 2장(위키미디어 공용, 공개 라이선스, 출처 · 라이선스 글).
 * 일반적인 반도체 공정 지식만(회사 · 고객 자료 아님). 사진 파일 = suju/prc/*.jpg (원본에서 줄임). 처리 가스 = 그 공정에서 스크러버가 받는 대표 원료 가스(POH_PRC_GAS) */
var POH_PRC_FAM = {
  CVD: { t: 'CVD (증착) = 막을 "쌓는" 공정', d: '가스를 밀폐된 방(챔버)에 넣으면 가스끼리 반응해 생긴 고체가 웨이퍼 위에 눈처럼 얇게 내려앉음. 반응하고 남은 가스 · 가루는 배기관으로 나감.' },
  Etch: { t: 'Etch (식각) = 막을 "깎는" 공정', d: '남길 곳은 감광막(마스크)으로 가리고, 플라즈마(전기로 쪼갠 가스)로 드러난 곳만 깎아 원하는 모양을 만듦. 깎는 데 쓴 가스와 깎여 나온 찌꺼기는 배기관으로 나감.' }
};
var POH_PRC_PIC = {
  'cvd-tube': { f: 'cvd-tube.jpg', c: '열 CVD 장비(연구용 예): 유리관(챔버)을 뜨겁게 달구고 원료 가스를 흘려 막을 쌓음. TEOS 산화막을 이런 관(로)에서 열로 쌓는 방식(LPCVD)도 있음', s: 'NASA, 퍼블릭 도메인', u: 'https://commons.wikimedia.org/wiki/File:CVD_Reaction_Chamber_-_GPN-2000-001466.jpg' },
  'cvd-plasma': { f: 'cvd-plasma.jpg', c: '플라즈마 CVD 챔버 안(연구용): 오른쪽 = 실레인(SiH4)을 플라즈마로 쪼개 막을 쌓는 중. SiN도 같은 방식으로 SiH4 + NH3를 플라즈마로 반응시켜 쌓음 (사진 속 막은 실리콘)', s: 'Barzandr, CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:LEPECVD_plasma.png' },
  'etch-tool': { f: 'etch-tool.jpg', c: '반응성 이온 식각(RIE) 장비(연구실 예): 가운데 둥근 통이 챔버. 산화막 식각이 이런 장비에서 불소 가스(CF4 등) 플라즈마로 깎는 대표 공정', s: 'AlabamaUSA, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Reactive_Ion_Etcher.JPG' }
};
/* 사진 = 공정마다 그 공정을 보여 주는 것 하나(12/20 사용자 "사진이 지금 다 똑같아도 되는 거야? 공정마다?"). 같은 사진을 두 공정에 쓰지 않음, 맞는 공개 사진이 없으면 그림만(검사 "수주 113: 공정 사진") */
var POH_PRC_PICOF = { 'TEOS Oxide': 'cvd-tube', SiN: 'cvd-plasma', Oxide: 'etch-tool' };
/* g = 그림 종류(웨이퍼 단면 전 → 후), one = 한 줄로, use = 어디에 쓰나, ex = 배기에 나오는 것(우리 스크러버가 처리할 것) */
var POH_PRC_INFO = {
  'TEOS Oxide': { f: 'CVD', g: 'gap', one: 'TEOS라는 액체 원료를 기체로 바꿔 넣고 산소 · 오존과 반응시켜, 유리 같은 산화막(SiO2)을 쌓음', use: '배선과 배선 사이에 넣어 전기가 새지 않게 막는 절연막, 좁은 틈을 메울 때', ex: '남은 TEOS와 흰 SiO2 가루가 나옴 → 가루가 배관에 쌓이기 쉬움' },
  'SiN': { f: 'CVD', g: 'film', one: '실레인(SiH4)과 암모니아(NH3)를 반응시켜 단단한 질화막(SiN)을 쌓음', use: '칩을 덮는 보호막, 식각할 때 그 아래는 안 깎이게 막는 "멈춤막"', ex: 'SiH4는 공기에 닿으면 불이 붙을 수 있는 가스 → 태워서 처리' },
  'W': { f: 'CVD', g: 'plug', one: 'WF6(텅스텐 원료 가스)를 수소 등으로 반응시켜 텅스텐 금속을 쌓음', use: '위아래 층을 잇는 작은 구멍(콘택 · 비아)을 금속으로 꽉 채울 때 ("W 플러그")', ex: '불소가 들어 있어 HF 같은 독한 산성 가스가 나옴 → 물로 씻어 처리' },
  'TiN': { f: 'CVD', g: 'liner', one: 'TiCl4(또는 유기 원료)와 NH3를 반응시켜 아주 얇은 질화티타늄 막을 쌓음', use: '금속을 채우기 전에 구멍 안쪽에 바르는 얇은 막. 금속이 옆으로 번지지 않게 막고 잘 붙게 함', ex: '염소가 들어 있어 HCl 같은 산성 가스가 나옴' },
  'ALD': { f: 'CVD', g: 'ald', one: '원료 가스와 반응 가스를 번갈아 넣어 원자 한 겹씩 쌓는, 아주 정밀한 증착', use: '아주 얇고 고르게 덮어야 할 때 (최신 트랜지스터 · 메모리)', ex: '막 종류마다 원료가 달라 처리 가스는 고객에게 확인 (예: Al2O3 = TMA + H2O)' },
  'Poly': { f: 'Etch', g: 'line', one: '폴리실리콘(실리콘 막)을 깎아 트랜지스터의 "게이트"(전기를 켜고 끄는 손잡이) 모양을 만듦', use: '트랜지스터 만들 때 가장 먼저 하는 정밀한 식각', ex: 'Cl2 · HBr 같은 염소 · 브롬 가스 → 독성 · 부식성이라 처리 필요' },
  'Oxide': { f: 'Etch', g: 'hole', one: '산화막(SiO2)을 깎음', use: '절연막에 구멍이나 홈을 낼 때', ex: 'CF4 · C4F8 · CHF3 같은 불화탄소 가스 → 온실 효과가 아주 커서 태워 분해함' },
  'Nitride': { f: 'Etch', g: 'line', one: '질화막(SiN)을 깎음', use: '보호막 · 멈춤막을 원하는 모양으로 남길 때', ex: 'CF4 · CHF3 같은 불화탄소 가스 → 태워 분해함' },
  'Metal': { f: 'Etch', g: 'metal', one: '알루미늄 같은 금속 막을 깎아 전선(배선) 모양을 만듦', use: '칩 안 금속 배선을 만들 때', ex: 'Cl2 · BCl3 같은 염소 가스 → 부식성이 강해 처리 필요' },
  'Contact/Via': { f: 'Etch', g: 'hole', one: '절연막에 위아래 층을 잇는 작은 구멍을 뚫음 (콘택 = 트랜지스터 ↔ 금속선, 비아 = 금속선 ↔ 금속선)', use: '뚫은 구멍은 다음에 W(텅스텐) CVD로 채움', ex: 'C4F8 · CF4 같은 불화탄소 가스 → 태워 분해함' },
  'HARC': { f: 'Etch', g: 'deep', one: 'High Aspect Ratio Contact = 폭보다 깊이가 수십 배인 아주 깊고 좁은 구멍을 뚫음', use: '메모리 칩(D램 · 낸드)처럼 층이 높게 쌓인 칩', ex: 'C4F8 · C4F6를 세게 · 오래 씀 → 배기 가스 양이 많음' }
};
var POH_PRC_GAS = { 'TEOS Oxide': 'TEOS', 'SiN': 'SiH4 · NH3', 'W': 'WF6', 'TiN': 'TiCl4 · NH3', 'Poly': 'Cl2 · HBr', 'Oxide': 'CF4 · C4F8 · CHF3', 'Nitride': 'CF4 · CHF3', 'Metal': 'Cl2 · BCl3', 'Contact/Via': 'C4F8 · CF4', 'HARC': 'C4F8' };
/* 웨이퍼 단면 그림(전 → 후). 회색 = 실리콘 웨이퍼, 연파랑 = 산화막, 연초록 = 질화막, 주황 = 금속, 노랑 = 감광막(가림막), 빗금 없음 · 글 없음(아래 범례) */
function pohPrcSvg(g) {
  var W = 120, H = 64, base = function (x) { return '<rect x="' + x + '" y="50" width="' + W + '" height="14" fill="#c4c9d4"/>'; }, r = function (x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>'; };
  var OX = '#bcd8f5', NI = '#bfe5c8', ME = '#f2b37a', MK = '#f6d66b', a = '', b = '';
  var trench = function (x, c) { return r(x, 30, 40, 20, c) + r(x + 80, 30, 40, 20, c); };   // 가운데 홈이 있는 막
  if (g === 'gap') { a = trench(0, OX) + r(40, 30, 40, 20, '#fff'); b = r(W + 40, 22, W, 28, OX) + trench(W + 40, '#9cc4ee'); }
  else if (g === 'film') { a = trench(0, OX); b = trench(W + 40, OX) + '<path d="M' + (W + 40) + ' 30h40v20h40v-20h40" fill="none" stroke="#5fae75" stroke-width="5"/>'; }
  else if (g === 'plug') { a = trench(0, OX); b = trench(W + 40, OX) + r(W + 80, 30, 40, 20, ME); }
  else if (g === 'liner') { a = trench(0, OX); b = trench(W + 40, OX) + '<path d="M' + (W + 80) + ' 30v19h40v-19" fill="none" stroke="#8a6d4f" stroke-width="3"/>'; }
  else if (g === 'ald') { a = r(0, 40, W, 10, OX); b = r(W + 40, 40, W, 10, OX) + r(W + 40, 36, W, 4, '#7fa7d6') + r(W + 40, 32, W, 4, '#a9c6e6') + r(W + 40, 28, W, 4, '#7fa7d6'); }
  else if (g === 'line' || g === 'metal') { var c = g === 'metal' ? ME : NI; a = r(0, 34, W, 16, c) + r(44, 26, 32, 8, MK); b = r(W + 84, 34, 32, 16, c) + r(W + 84, 26, 32, 8, MK); }
  else if (g === 'hole') { a = r(0, 30, W, 20, OX) + r(0, 22, 46, 8, MK) + r(74, 22, 46, 8, MK); b = r(W + 40, 30, 46, 20, OX) + r(W + 114, 30, 46, 20, OX) + r(W + 40, 22, 46, 8, MK) + r(W + 114, 22, 46, 8, MK); }
  else if (g === 'deep') { a = r(0, 4, W, 46, OX) + r(0, 0, 52, 4, MK) + r(68, 0, 52, 4, MK); b = r(W + 40, 4, 52, 46, OX) + r(W + 108, 4, 52, 46, OX) + r(W + 40, 0, 52, 4, MK) + r(W + 108, 0, 52, 4, MK); }
  return '<svg class="prcsvg" viewBox="0 0 ' + (W * 2 + 40) + ' ' + H + '" width="' + (W * 2 + 40) + '" height="' + H + '" aria-hidden="true">' + base(0) + a + '<path d="M' + (W + 8) + ' 40h22m-6-5 6 5-6 5" fill="none" stroke="#687080" stroke-width="1.6"/>' + base(W + 40) + b + '</svg>';
}
var POH_PRC_LEG = { gap: [['#bcd8f5', '산화막']], film: [['#bcd8f5', '산화막'], ['#5fae75', '새로 쌓인 질화막']], plug: [['#bcd8f5', '산화막'], ['#f2b37a', '텅스텐(금속)']], liner: [['#bcd8f5', '산화막'], ['#8a6d4f', '얇은 TiN 막']], ald: [['#7fa7d6', '한 겹씩 쌓인 막']], line: [['#bfe5c8', '깎을 막'], ['#f6d66b', '가림막(감광막)']], metal: [['#f2b37a', '금속 막'], ['#f6d66b', '가림막(감광막)']], hole: [['#bcd8f5', '산화막'], ['#f6d66b', '가림막(감광막)']], deep: [['#bcd8f5', '두꺼운 막'], ['#f6d66b', '가림막(감광막)']] };
function pohPrcQ(v) { v = String(v || '').trim(); return POH_PRC_INFO[v] ? '<button type="button" class="poprcq" data-a="prcInfo" data-v="' + esc(v) + '" tabindex="-1" title="' + esc(v) + ' 공정 설명 보기 (그림 · 사진)">' + esc(v) + ' 공정이란?</button>' : ''; }
ACT.prcInfo = function (el, e) {
  if (e) e.stopPropagation(); var v = el.getAttribute('data-v'); if (ui.pop && ui.pop.type === 'prc' && ui.pop.v === v) { closeFloat(); render(); return; }
  closeFloat(); var r = el.getBoundingClientRect(), z = window.ZM || 1, ph = Math.min(window.innerHeight - 16, 620 * z);
  ui.menu = false; ui.pop = { type: 'prc', v: v, x: Math.max(8, Math.min(r.left, window.innerWidth - 470 * z)), y: Math.max(8, Math.min(r.bottom + 4, window.innerHeight - ph - 8)) }; render();
};
function pohPrcPopHtml(p) {
  var I = POH_PRC_INFO[p.v]; if (!I) return ''; var F = POH_PRC_FAM[I.f] || {};
  var row = function (n, k, t) { return '<li><b class="prcn">' + n + '</b><span class="prck">' + k + '</span><span class="prct">' + esc(t) + '</span></li>'; };
  var leg = (POH_PRC_LEG[I.g] || []).map(function (x) { return '<span><i style="background:' + x[0] + '"></i>' + esc(x[1]) + '</span>'; }).join('');
  var pics = (POH_PRC_PICOF[p.v] ? [POH_PRC_PICOF[p.v]] : []).map(function (k, i) { var P = POH_PRC_PIC[k]; return '<figure class="prcfig"><img src="prc/' + P.f + '" alt="' + esc(P.c) + '" loading="lazy" decoding="async"><figcaption><b>사진 ' + (i + 1) + '.</b> ' + esc(P.c) + '<small>출처: <a href="' + P.u + '" target="_blank" rel="noopener">위키미디어 공용</a> · ' + esc(P.s) + '</small></figcaption></figure>'; }).join('');
  return '<div class="pop prcpop" role="dialog" aria-label="' + esc(p.v) + ' 공정이란?"' + winAttr('prc', p.x, p.y) + '>' +   // 옮기기 · 최대화 · 크기 = 33-win.js
    '<div class="prch"><b>' + esc(p.v) + ' 공정이란?</b><span class="winbs">' + winBtns('prc') + '<button type="button" class="prcx" data-a="prcClose" aria-label="닫기">' + ICO.x + '</button></span></div>' +
    '<div class="prcb"><p class="prcfam"><b>' + esc(F.t || I.f) + '</b>' + esc(F.d || '') + '</p>' +
    '<ol class="prcl">' + row(1, '한 줄로', I.one) + row(2, '어디에 쓰나', I.use) + row(3, '배기 (스크러버)', I.ex + (POH_PRC_GAS[p.v] ? ' · 대표 가스 ' + POH_PRC_GAS[p.v] : '')) + '</ol>' +
    '<figure class="prcfig prcdg">' + pohPrcSvg(I.g) + '<figcaption><b>그림.</b> 웨이퍼 단면 (자른 면) — 왼쪽 = 공정 전, 오른쪽 = 공정 후<span class="prcleg"><span><i style="background:#c4c9d4"></i>실리콘 웨이퍼</span>' + leg + '</span></figcaption></figure>' +
    pics + '</div></div>';
}
ACT.prcClose = function (el, e) { if (e) e.stopPropagation(); closeFloat(); render(); };
var POH_PRC = { Etch: ['Poly', 'Oxide', 'Nitride', 'Metal', 'Contact/Via', 'HARC'], CVD: ['TEOS Oxide', 'SiN', 'W', 'TiN', 'ALD'] };
function pohPrcOpts(p, c) { return POH_PRC[p] ? POH_PRC[p].slice() : []; }   // 12/19 밤 사용자 "CVD 에칭 고르고 그다음 선택하게": Process 안 고르면 목록 없음(섞어 보여 주지 않음)
/* Process(CVD | Etch)에 따라 거르는 칸(공정 · 처리 가스) = Process 안 골랐고 값도 없으면 흐린 "Process 먼저"(고를 수 없음). 이미 적힌 값은 그대로 보여 줌 */
function pohWaitP(v) { return !v; }
function pohWaitHtml(lab) { return '<span class="powaitp" role="note" title="Process (CVD | Etch)를 먼저 고르세요" aria-label="' + esc(lab + ': Process 먼저') + '">Process 먼저</span>'; }
/* 기본 띠 [물리는 Main Tool] 테두리 안 = 장비명 뒤 Process · 공정(그 장비 카드 자료 pjTools[k].p · s/sp 그대로). 같은 장비를 두 모델이 물면 첫 줄에서만 고름 */
function pohToolIdx(T, tool) { if (!tool) return -1; var n = String(tool.t || '').trim(), k = T.indexOf(tool); if (k < 0) for (var j = 0; j < T.length; j++) if (String(T[j].t || '').trim() === n) { k = j; break; } return k; }   // pohTools가 새 배열을 줘서 이름으로 찾음
function pohPair(cls, lab, tip, vcls, vattr, body) { return '<span class="pomdp' + (cls ? ' ' + cls : '') + '"><span class="pomck"' + (tip ? ' title="' + tip + '"' : '') + '>' + lab + '</span><span class="pomcv' + (vcls ? ' ' + vcls : '') + '"' + (vattr || '') + '>' + body + '</span></span>'; }   // 아래 줄 한 짝 = 이름표 + 값(옆으로 흐르다 좁으면 다음 줄)
function pohCell(cls, lab, body, tip) { return '<span class="poc' + (cls ? ' ' + cls : '') + '"><span class="pok"' + (tip ? ' title="' + tip + '"' : '') + '>' + lab + '</span><span class="pocv">' + body + '</span></span>'; }   // 상자 첫 줄 칸 = 이름표(위) + 값(아래)
function pohMtPrc(c, M, i, live, seen) {
  var x = M[i] || {}, mt = String(x.mt || '').trim(), T = pohTools(c), tool = pohMTool(c, M, i), k = pohToolIdx(T, tool), kd = pohKindOf(c);
  if (!tool && !mt) return '';
  if (k < 0) k = T.length;
  var t = tool || { t: mt, p: '', s: '', sp: '' }, L = function (n) { return 'Main Tool ' + (mt || k + 1) + ' ' + n; }, own = function (f) { return live && ui.pohOwn === 'poht-' + c.id + '-' + k + '-' + f; };
  if (seen[k]) { var ro = [t.p, kd === 'scr' ? t.sp : t.s].filter(Boolean).join(' · '); return ro ? pohCell('pomtq', 'Process · 공정', '<span class="pomtp ro" title="같은 Main Tool = 위 줄에서 고침">' + esc(ro) + '</span>') : ''; }
  seen[k] = 1;
  var tag = function (h) { return h.replace(/ data-c="pohToolSet"/g, ' data-mt="' + esc(mt) + '" data-c="pohToolSet"'); };
  var prc = kd === 'scr' ? (own('sp') ? pohIn(c, k, 'sp', t.sp, '공정 이름', 'pots', L('공정'), 'pohToolSet', 'poht', live) : !t.p && !t.sp ? pohWaitHtml(L('공정')) : pohSel(c, k, 'sp', t.sp || '', pohPrcOpts(t.p, c), '', 'pots', L('공정'), 'pohToolSet', 'poht', live, true)) : pohPrcCell(c, k, t, L, own, live);
  /* 수주 105 사용자 "스크러버 골랐을 때 우리 장비가 4 인렛이잖아. 메인툴에서 사용 챔버 수도 하나 선택할 수 있으면 좋겠다. 장비명 다음에" = 스크러버일 때만, 1~6 + 직접 입력, 자동으로 안 채움(빈 칸 = 빨간 느낌표). 저장 pjTools[k].chm(새 칸) */
  var chm = kd === 'scr' ? pohCell('pomtq pochm', '사용 챔버 수', own('chm') ? pohIn(c, k, 'chm', t.chm, '예: 4', 'pochmi', L('사용 챔버 수'), 'pohToolSet', 'poht', live) : pohSel(c, k, 'chm', t.chm || '', ['1', '2', '3', '4', '5', '6'], '', 'pochms', L('사용 챔버 수'), 'pohToolSet', 'poht', live, true, function (x) { return x + '챔버'; }), 'Main Tool에서 우리 스크러버에 물리는 챔버 수') : '';
  return tag('<span class="pomtp">' + chm + pohCell('pomtq', 'Process', pohSel(c, k, 'p', t.p, pohProcOrd(c), '예: ' + pohProcOrd(c)[0], 'potp', L('Process'), 'pohToolSet', 'poht', live)) + pohCell('pomtq pomtqs', '공정', prc + pohPrcQ(kd === 'scr' ? t.sp : t.s)) + '</span>');   // "○○ 공정이란?" = 공정 드롭다운 바로 아래(12/20 사용자 "이건 아래에 띄워 줘, 좀 더 쨍한 파란색")   // Process(CVD | Etch) 한 곳 = 여기. 공정 · 처리 가스는 이 값을 따름(12/19 밤 사용자 "CVD 에칭 고르고 그다음 선택")
}
function pohPrcCell(c, i, x, L, own, live) { return own('s') ? pohIn(c, i, 's', x.s, '공정 이름', 'pots', L('공정'), 'pohToolSet', 'poht', live) : !x.p && !x.s ? pohWaitHtml(L('공정')) : pohSel(c, i, 's', x.s, pohPrcOpts(x.p, c), '', 'pots', L('공정'), 'pohToolSet', 'poht', live, true); }
function pohGasOpts(p, c) { return POH_GAS[p] ? POH_GAS[p].slice() : []; }
function pohSel(c, i, f, v, opts, ph, cls, lab, dc, pre, live, own, show) {
  var flat = [], oh = function (x) { return '<option value="' + esc(x) + '"' + (x === v ? ' selected' : '') + '>' + esc(show ? show(x) : x) + '</option>'; };
  opts.forEach(function (x) { if (x && x.g) flat = flat.concat(x.o); else flat.push(x); });
  return '<select class="pgi pgsel' + (cls ? ' ' + cls : '') + (v ? '' : ' need') + '" data-fk="' + pre + '-' + c.id + '-' + i + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-f="' + f + '" data-c="' + dc + '" aria-label="' + esc(lab) + '" title="' + esc(lab + ' 고르기') + '"' + (live ? '' : ' disabled') + '>' +
    (v ? '<option value="">확인 필요</option>' : '<option value="" selected hidden>확인 필요</option>') +   // 목록 안엔 "예:" 없음(사용자 12/19 밤 "왜 드롭다운에 예:가 있어?"), 안 골랐으면 닫힌 칸에만 잘 보이는 색 "확인 필요"("잘 보이는 색으로 확인 필요!")
    opts.map(function (x) { return x && x.g ? '<optgroup label="' + esc(x.g) + '">' + x.o.map(oh).join('') + '</optgroup>' : oh(x); }).join('') +
    pohOwnOpts(own, f, flat, v, oh) + (own ? '<option value="' + POH_OWN + '">직접 입력</option>' : '') + '</select>';
}
/* 직접 입력한 값 기억(사용자 12/19 밤 "한 번이라도 직접 입력한 툴이나 내용들은 다음번에 동일 선택지 드롭다운 누르면 보이게 해줘 밑에"):
 * 칸 종류마다 따로(업체 · PO가 달라도 같은 종류 칸이면 같은 목록) meta().own[종류] = [{v, at}], 최근 것이 위. 대소문자만 다르면 같은 값.
 * 목록 = 기본 선택지 → 가는 구분선 → 내가 적은 값. 지우기 = 그 칸 우클릭 "직접 입력한 값" 메뉴의 삭제하기(목록에서만 빠짐, 이미 저장된 자료는 그대로) */
var POH_OWNK = { t: 'suTeam', mt: 'mt', s: 'prc', sp: 'prc', gs: 'gas', 'in': 'in', ch: 'ch', p: 'proc', cn: 'cn', chL: 'chL', chM: 'chM', chW: 'chW', inl: 'in' };
var POH_OWNLAB = { suTeam: 'Set-up 지원 팀', mt: '물리는 Main Tool', prc: '공정', gas: '처리 가스', 'in': '인렛 수', ch: '채널 수', proc: 'Process', cn: '채널 연결', chL: '채널 위치', chM: '제어', chW: 'Switching' };
/* "직접 입력" 칸 열기 = 한 곳(수주 112). 12/20 사용자 그림 지원 팀 "rown"(세 번째): 고르는 칸에서 "직접 입력"을 고르면 다시 그리면서 고르는 칸이 사라지는데,
 * 브라우저(맥 · 사파리 등)가 목록을 닫으며 초점을 사라진 칸 → 화면 바닥으로 돌려 첫 글자가 허공으로 감 → "Brown" → "rown".
 * 그래서 열 때 글 칸에 초점 · 고치기 상태를 직접 주고, 아래 pohOwnKey가 초점이 글 칸 밖(바닥 · 고르는 칸)에 있을 때 친 글자를 그 칸으로 보냄 */
var pohOwnFresh = '';   // 연 뒤 아직 안 친 직접 입력 칸(초점이 바닥에 떨어져도 첫 글자 = 적힌 값 바꿈, 열 때 골라 둔 것처럼)
function pohOwnOpen(fk) {
  pohOwnFresh = fk; ui.pohOwn = fk; ui.focus = fk; render();
  var q = document.querySelector('[data-fk="' + fk + '"]'); if (!q || (q.tagName !== 'INPUT' && q.tagName !== 'TEXTAREA')) return;
  try { q.focus(); } catch (x) {} if (typeof pohEdit === 'function') pohEdit(q); try { q.select(); } catch (x) {}
}
function pohOwnKey(e) {
  if (!ui.pohOwn || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || !e.key || e.key.length !== 1 || e.isComposing || e.keyCode === 229) return;
  var q = document.querySelector('[data-fk="' + ui.pohOwn + '"]'), a = document.activeElement; if (!q || (q.tagName !== 'INPUT' && q.tagName !== 'TEXTAREA') || a === q) return;
  if (a && a !== document.body && a !== document.documentElement) return;   // 초점이 바닥에 떨어졌을 때만(다른 칸 · 창을 쓰는 중이면 그대로)
  e.preventDefault(); e.stopPropagation();
  try { q.focus(); } catch (x) {} if (typeof pohEdit === 'function') pohEdit(q);
  var fr = pohOwnFresh === ui.pohOwn, s0 = fr ? 0 : q.selectionStart != null ? q.selectionStart : q.value.length, s1 = fr ? q.value.length : q.selectionEnd != null ? q.selectionEnd : q.value.length;
  q.value = q.value.slice(0, s0) + e.key + q.value.slice(s1); try { q.setSelectionRange(s0 + 1, s0 + 1); } catch (x) {}
  q.dispatchEvent(new Event('input', { bubbles: true }));
}
if (typeof window !== 'undefined') window.addEventListener('keydown', pohOwnKey, true);
if (typeof document !== 'undefined') document.addEventListener('input', function (e) { if (e.target && e.target.getAttribute && e.target.getAttribute('data-fk') === pohOwnFresh) pohOwnFresh = ''; }, true);
function pohOwnK(f) { return POH_OWNK[f] || f; }
function pohOwnList(k) { var o = (meta().own || {})[k]; return Array.isArray(o) ? o.filter(function (x) { return x && x.v; }) : []; }
function pohOwnRec(f, v) {
  v = String(v || '').trim(); if (!v) return;
  var k = pohOwnK(f), m = meta(), L = pohOwnList(k).filter(function (x) { return String(x.v).toLowerCase() !== v.toLowerCase(); });
  L.unshift({ v: v, at: now() }); m.own = Object.assign({}, m.own || {}); m.own[k] = L.slice(0, 40); touch('meta', m);
}
function pohOwnOpts(own, f, flat, v, oh) {
  var lo = function (x) { return String(x).toLowerCase(); }, F = flat.map(lo), seen = {}, R = [];
  if (own) pohOwnList(pohOwnK(f)).forEach(function (x) { var k = lo(x.v); if (F.indexOf(k) < 0 && !seen[k]) { seen[k] = 1; R.push(x.v); } });
  if (v && F.indexOf(lo(v)) < 0 && !seen[lo(v)]) R.unshift(v);   // 지금 칸 값(목록 밖)도 그대로 보임
  return R.length ? '<option disabled class="ownsep">──────────</option>' + R.map(oh).join('') : '';
}
if (typeof document !== 'undefined') document.addEventListener('contextmenu', function (e) {
  var el = e.target && e.target.closest && e.target.closest('select.pgsel[data-f]'); if (!el || ui.modal || el.closest('.sudet') || !el.querySelector('option[value="' + POH_OWN + '"]')) return;   // 상세일정 창 안 = 창이 닫히지 않게 이 메뉴는 안 띄움
  var k = pohOwnK(el.getAttribute('data-f')); if (!pohOwnList(k).length) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var z = window.ZM || 1; ui.menu = false; ui.pop = { type: 'own', k: k, x: Math.max(8, Math.min(e.clientX, window.innerWidth - 260 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 200 * z)) };
  render();
}, true);
function pohOwnPopHtml(p) {
  var L = pohOwnList(p.k); if (!L.length) return '';
  return '<div class="pop blkpop ownpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:260px">직접 입력한 값 · ' + esc(POH_OWNLAB[p.k] || p.k) + '</div>' +
    L.map(function (x) { return '<div class="ownr"><span class="ownv">' + esc(x.v) + '</span><button class="pdel" data-a="pohOwnDel" data-v="' + esc(x.v) + '" title="목록에서만 빠짐 (이미 적힌 칸은 그대로)">삭제하기</button></div>'; }).join('') + '</div>';
}
ACT.pohOwnDel = function (el, e) {
  if (e) e.stopPropagation(); var P = ui.pop; if (!P || P.type !== 'own') return;
  var v = String(el.getAttribute('data-v') || '').toLowerCase(), m = meta();
  change(function () { m.own = Object.assign({}, m.own || {}); m.own[P.k] = pohOwnList(P.k).filter(function (x) { return String(x.v).toLowerCase() !== v; }); touch('meta', m); if (!m.own[P.k].length) ui.pop = null; }, '목록에서 뺐어 (Ctrl+Z로 되돌리기)');
};
/* "직접 입력"을 고른 칸 = 그 자리 글 칸(ui.pohOwn). 저장하거나 나가면 다시 고르는 칸(적은 값은 목록에 보임) */
if (typeof document !== 'undefined') document.addEventListener('focusout', function (e) {
  var el = e.target; if (rendering || !ui.pohOwn || !el.getAttribute || el.getAttribute('data-fk') !== ui.pohOwn || !el.isConnected) return;   // 다시 그리느라 빠진 칸(초점이 바닥으로)은 나간 게 아님 → 첫 글자는 pohOwnKey가 새 칸으로(아래 setTimeout도 같은 판단: 옛 칸이 빠지고 새 칸이 있고 초점이 바닥이면 그대로 둠)
  setTimeout(function () { var q = document.querySelector('[data-fk="' + ui.pohOwn + '"]'); var A = document.activeElement; if (!ui.pohOwn || (q && A === q) || (q && q !== el && !el.isConnected && (!A || A === document.body))) return; if (q && (q.tagName === 'INPUT' || q.tagName === 'TEXTAREA') && (CHG[q.getAttribute('data-c')] || CHG.pohToolSet)(q)) return; ui.pohOwn = ''; render(); }, 0);
});
/* GST 모델명 · 판매 수량(사용자 12/19 "위아래로 써. 헷갈리니까" · "GST 모델명" · "판매 수량" · "수량은 총 수량으로"):
 * 작은 표 = 머리 줄(이름표: GST 모델명 · 판매 수량 · 사양 이름, 사양 이름은 눌러서 바꿈) + 모델마다 한 줄(위아래, 칸 맞춤 subgrid) + 맨 아래 [+] · 총 수량
 * 사양: 기타 = 모델별 사양 메모(예: 전면 액세스) */
/* 모델 이름표 = 위에서 고른 제품 따라(사용자 12/19 "GST 칠러 모델명, GST 스크러버 모델명 이렇게") */
/* 칠러 채널 사양 = 칠러 모델 줄 밑(사용자 12/19 밤 "엄밀히 따지면 온도 제어하는 건 메인툴이 아니라 칠러 아님?"):
 * 연결 · 채널별 위치 · 온도 · 제어 · Switching · 확인 필요 = pjMods[i].cn · chT · chL · chM · chW · chQ (chs '1' = 모델 줄에 적은 적 있음).
 * 옛 자료(Main Tool 카드 pjTools[k]에 적던 것)는 그 모델이 물린 카드(없고 모델 하나면 첫 카드)에서 읽음. 옛 칸은 지우지 않음 */
var POH_MCH = ['cn', 'chT', 'chL', 'chM', 'chW', 'chQ'];
function pohMChOf(c, M, i) {
  var x = M[i] || {}; if (x.chs) return x;
  var T = pohToolOf(c, x.mt) || (M.length === 1 && !String(x.mt || '').trim() ? pohTools(c)[0] : null), o = {};
  if (T) POH_MCH.forEach(function (f) { if (T[f] != null && T[f] !== '') o[f] = Array.isArray(T[f]) ? T[f].slice() : T[f]; });
  return o;
}
function pohMChTake(c, M, i) {   // 고치기 전: 옛 자리 값을 모델 줄로 옮겨 놓음
  var x = M[i], S = pohMChOf(c, M, i); if (x.chs) return x;
  POH_MCH.forEach(function (f) { if (S[f] != null) x[f] = Array.isArray(S[f]) ? S[f].slice() : S[f]; }); x.chs = '1'; return x;
}
function pohMChSave(c, el, f, j, v) {
  var lots = pohLots(c), M = pohMods(c, lots), i = parseInt(el.getAttribute('data-k'), 10); if (!M[i]) return false;
  var S = pohMChOf(c, M, i), cur = j == null ? String(S[f] || '') : String((S[f] || [])[j] || '');
  if (f === 'chT') { var lh = pohChSplit(cur), k = el.getAttribute('data-f'); if (lh[k] === v) return false; lh[k] = v; v = lh.lo || lh.hi ? lh.lo + '~' + lh.hi : ''; }
  if (cur === v) return false;
  change(function () { var x = pohMChTake(c, M, i); if (j == null) x[f] = v; else { var A = (x[f] || []).slice(); while (A.length <= j) A.push(''); A[j] = v; x[f] = A; } pohModsPut(c, lots, M); touch('cases', c); });
  return true;
}
CHG.pohMChSet = function (el) {   // 연결(cn) · 확인 필요(chQ) · 채널 위치(chL) · 제어(chM) · Switching(chW)
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), jj = el.getAttribute('data-j'), j = jj == null ? null : parseInt(jj, 10); if (!c || c.closed || !/^(cn|chQ|chL|chM|chW)$/.test(f)) return false;
  var fk = el.getAttribute('data-fk'), sel = '[data-fk="' + fk + '"]', v = keepLine(el.value).trim();
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  if (ui.pohOwn === fk && el.tagName === 'INPUT') { ui.pohOwn = ''; pohOwnRec(f, v); }
  var ok = pohMChSave(c, el, f, j, v); if (!ok && ui.pohOwn === '' && el.tagName === 'INPUT') render(); showSaved(sel, v); return ok;
};
CHG.pohMChTSet = function (el) {   // 채널 온도 [lo] ~ [hi] ℃
  var c = IX.cs[el.getAttribute('data-id')], j = parseInt(el.getAttribute('data-j'), 10); if (!c || c.closed || !(j >= 0) || !/^(lo|hi)$/.test(el.getAttribute('data-f'))) return false;
  var v = keepLine(el.value).trim().replace(/\s*(℃|°C|°|도)$/i, ''), ok = pohMChSave(c, el, 'chT', j, v); showSaved('[data-fk="' + el.getAttribute('data-fk') + '"]', v); return ok;
};
function pohMSel(c, i, j, f, v, opts, ph, lab, live, own) {   // 모델 줄 채널 고르는 칸(비면 "확인 필요")
  var fk = 'pohq-' + c.id + '-' + i + '-' + (j == null ? '' : j) + '-' + f;
  if (own && live && ui.pohOwn === fk) return '<input class="pgi poch' + f + '" data-fk="' + fk + '" data-id="' + c.id + '" data-k="' + i + '"' + (j == null ? '' : ' data-j="' + j + '"') + ' data-f="' + f + '" data-c="pohMChSet" value="' + esc(v || '') + '" placeholder="예: Middle" aria-label="' + esc(lab) + '" spellcheck="false" autocomplete="off">';
  return pohSel(c, i, f, v, opts, ph, 'poch' + f, lab, 'pohMChSet', 'pohq', live, own).replace('data-fk="pohq-' + c.id + '-' + i + '-' + f + '"', 'data-fk="' + fk + '"' + (j == null ? '' : ' data-j="' + j + '"')).replace('>비우기</option>', '>확인 필요</option>').replace('<option value="" selected hidden>확인 필요</option>', '<option value="" selected>확인 필요</option>');
}
function pohMIn(c, i, j, f, v, live) {
  return '<input class="pgi pochi' + (v ? '' : ' z') + '" data-fk="pohq-' + c.id + '-' + i + '-' + j + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-j="' + j + '" data-f="' + f + '" data-c="pohMChTSet" value="' + esc(v || '') + '" size="2" inputmode="decimal" aria-label="GST 모델명 ' + (i + 1) + ' 채널 ' + (j + 1) + (f === 'lo' ? ' 낮은' : ' 높은') + ' 온도" spellcheck="false" autocomplete="off"' + pohRO(live) + '>';
}
/* 모델 줄 바로 밑: (2채널 이상) 연결 → 채널 줄 위아래 · 맨 아래 확인 필요. 채널 수를 안 골랐으면 안 그림 */
function pohMChHtml(c, M, i, live) {
  var x = M[i], nC = Math.min(parseInt(pohModSpecV(c, x, 'ch'), 10) || 0, 12); if (!nC) return '';
  var S = pohMChOf(c, M, i), A = S.chT || [], L = function (n) { return 'GST 모델명 ' + (i + 1) + ' ' + n; }, st = '', h = '';
  h += '<span class="pomdl pobrr">'; if (nC >= 2) h += pohPair('', '연결', '채널들이 어디에 물리는지', '', ' data-mr', pohMSel(c, i, null, 'cn', S.cn || '', POH_CN, '', L('채널 연결'), live));
  h += pohPair('w', '확인 필요', '채널 사양에서 아직 확인할 것 (메모)', '', ' data-mr', '<textarea rows="1" class="pgi potq pota autoh' + (S.chQ ? '' : ' z') + '" data-fk="pohq-' + c.id + '-' + i + '--chQ" data-id="' + c.id + '" data-k="' + i + '" data-f="chQ" data-c="pohMChSet" placeholder="예: 전환 대상(온도 설정 / 물길) 기술팀 확인" aria-label="' + esc(L('확인 필요')) + '" spellcheck="false" autocomplete="off"' + pohRO(live) + '>' + esc(S.chQ || '') + '</textarea>');   // 수주 105: 메모 = 줄바꿈 글 칸(12/20 사용자 "…기술팀 확인..." 잘림 그림 "아씨", 99 비고와 같게)
  h += '</span>';   // 12/20 사용자 "너무 세로로 길다" → 연결 · 확인 필요 메모를 한 줄에, 그 아래 채널별 표
  for (var j = 0; j < nC; j++) {
    var lh = pohChSplit(A[j]), LJ = function (n) { return L('채널 ' + (j + 1) + ' ' + n); };
    st += '<span class="pochr" data-mr><span class="pochl">채널 ' + (j + 1) + '</span>' + pohMSel(c, i, j, 'chL', (S.chL || [])[j] || '', POH_CHL, '확인 필요', LJ('위치'), live, true) +
      '<span class="pocht">' + pohMIn(c, i, j, 'lo', lh.lo, live) + '<span class="potil" aria-hidden="true">~</span>' + pohMIn(c, i, j, 'hi', lh.hi, live) + '<span class="pou">℃</span></span>' +
      pohMSel(c, i, j, 'chM', (S.chM || [])[j] || '', POH_CHM, '확인 필요', LJ('제어'), live) + pohMSel(c, i, j, 'chW', (S.chW || [])[j] || '', POH_CHW, '확인 필요', LJ('Switching'), live) + '</span>';
  }
  h += '<span class="pobrr pochw">' + '<span class="pochs" role="group" aria-label="' + esc(L('채널별 위치 · 온도 · 제어 · Switching')) + '"><span class="pochh" aria-hidden="true"><span class="pochk0">채널별</span><span>위치</span><span>온도</span><span>제어</span><span>Switching</span></span>' + st + '</span></span>';   // 12/20 사용자 "BRANCH 써서 안으로 밀어 넣고 · 밑에놈답게": "채널별"은 표 머리 첫 칸, 채널 1 · 2는 그 밑 가지로 한 단계 더
  return '<span class="pomch" role="group" aria-label="' + esc((x.m || L('')) + ' 채널 사양') + '">' + h + '</span>';
}
/* 스크러버 사양 = 스크러버 모델 줄 오른쪽 가지(사용자 12/19 밤 "인렛은 스크러버에 인렛이 있는 거 아님?", 칠러와 같은 규칙):
 * 처리 가스 pjMods[i].gs · 세정 가스(NF3) 포함 nf · 인렛 수 in(모델 줄 그 값, 하나) · 총 배기량 slm. scs '1' = 모델 줄에 적은 적 있음.
 * 옛 자료(Main Tool 카드 pjTools[k].s · nf3 · slm)는 그 모델이 물린 카드(없고 모델 하나면 첫 카드)에서 읽음. 옛 칸은 지우지 않음 */
function pohMTool(c, M, i) { var x = M[i] || {}; return pohToolOf(c, x.mt) || (M.length === 1 && !String(x.mt || '').trim() ? pohTools(c)[0] : null); }
function pohMScOf(c, M, i) {
  var x = M[i] || {}; if (x.scs) return { gs: x.gs || '', nf: x.nf || '', slm: x.slm || '' };
  var T = pohMTool(c, M, i) || {}; return { gs: T.s || '', nf: T.nf3 ? '1' : '', slm: T.slm || '' };
}
function pohMScSave(c, i, f, v) {
  var lots = pohLots(c), M = pohMods(c, lots); if (!M[i]) return false;
  var S = pohMScOf(c, M, i); if (String(S[f] || '') === v) return false;
  change(function () { var x = M[i]; if (!x.scs) { x.gs = S.gs; x.nf = S.nf; x.slm = S.slm; x.scs = '1'; } x[f] = v; pohModsPut(c, lots, M); touch('cases', c); });
  return true;
}
CHG.pohMScSet = function (el) {   // 처리 가스(gs) · 총 배기량(slm)
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), f = el.getAttribute('data-f'); if (!c || c.closed || !(i >= 0) || !/^(gs|slm)$/.test(f)) return false;
  var fk = el.getAttribute('data-fk'), sel = '[data-fk="' + fk + '"]', v = keepLine(el.value).trim();
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  if (f === 'slm') v = v.replace(/\s*slm$/i, '').replace(/[^\d.,]/g, '');   // 숫자만
  if (ui.pohOwn === fk && el.tagName === 'INPUT') { ui.pohOwn = ''; pohOwnRec(f, v); }
  var ok = pohMScSave(c, i, f, v); if (!ok && el.tagName === 'INPUT') render(); showSaved(sel, v); return ok;
};
CHG.pohMScChk = function (el) { var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10); if (!c || c.closed || !(i >= 0)) return false; return pohMScSave(c, i, 'nf', el.checked ? '1' : ''); };
/* 최대 처리 용량(SLM, pjMods[i].cap): 총 배기량이 있고 용량 < 총 배기량 × 1.2면 칸 바로 밑 빨간 글(12/19 밤 사용자, 문구는 코디가 뜻 맞게 고친 것) */
var POH_CAPW = '최대 처리 용량 여유가 총 배기량 대비 20% 미만입니다';
/* 스크러버 방식(사용자 12/19 밤 "모델명 옆 괄호 열고 작은 글씨로 burn-wet · wet · plasma 드롭다운"): pjMods[i].w, 비면 스펙 탭 값, 안 골랐으면 흐린 (방식) */
function pohWSel(c, i, x, L, live) {   // 12/20 사용자 "어떤 방식의 스크러버인지 한눈에" → 모델명 바로 옆 제 칸(이름표 "방식"), 안 골랐으면 다른 고르는 칸처럼 "확인 필요"
  var fk = 'pohm-' + c.id + '-' + i + '-w', v = String(x.w || '') || specVal(x, 'w'), lab = L + ' 스크러버 방식';
  if (live && ui.pohOwn === fk) return '<span class="pomw">' + pohIn(c, i, 'w', x.w, '방식 이름', 'pomwin', lab, 'pohModSet', 'pohm', live) + '</span>';
  return '<span class="pomw' + (v ? '' : ' z') + '"><select class="pgi pgsel pomwsel' + (v ? '' : ' need') + '" data-fk="' + fk + '" data-id="' + c.id + '" data-k="' + i + '" data-f="w" data-c="pohModSet" aria-label="' + esc(lab) + '" title="' + esc(lab + ' 고르기') + '"' + (live ? '' : ' disabled') + '><option value="" hidden' + (v ? '' : ' selected') + '>확인 필요</option>' + (v ? '<option value="">확인 필요</option>' : '') +
    specWOpts(v).map(function (o) { return '<option value="' + esc(o) + '"' + (v === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '<option value="' + POH_OWN + '">직접 입력</option></select>' + specDot(x, 'w') + '</span>';
}
function pohCapCell(c, M, i, x, L, live) {   // 아래 줄(이름표 | 값) 한 줄
  var cap = x.cap || specVal(x, 'cap'), cv = pohNum(cap), sv = pohNum(pohMScOf(c, M, i).slm), low = cv != null && sv != null && cv < sv * 1.2;
  var inp = pohIn(c, i, 'cap', cap, '예: 300', 'pomcap', L + ' 최대 처리 용량 (SLM)', 'pohModSet', 'pohm', live).replace('class="pgi', 'inputmode="decimal" class="pgi');
  if (low) inp = inp.replace('<input ', '<input aria-invalid="true" ');
  return pohPair('', '최대 처리 용량', '파는 스크러버 최대 처리 용량', 'pocap', '', '<span class="dcol"><span class="poslm">' + inp + '<span class="pou">SLM</span>' + specDot(x, 'cap') + '</span>' + (low ? '<span class="dwarn" role="note">' + POH_CAPW + '</span>' : '') + '</span>');
}
/* 총 배기량(slm) = Main Tool 쪽 값(챔버 모두 합친 배기량, 12/19 밤 사용자) → [물리는 Main Tool] 테두리 안. 저장은 예전 그대로 pjMods[i].slm. 최대 처리 용량보다 크면 칸 밑 빨간 글 */
function pohMSlm(c, M, i, live) {   // [물리는 Main Tool] 상자 아래 줄(이름표 | 값)
  var x = M[i] || {}, S = pohMScOf(c, M, i), L = function (n) { return 'GST 모델명 ' + (i + 1) + ' ' + n; };
  return pohPair('', '총 배기량', 'Main Tool 챔버를 모두 합친 배기량', 'poslmw', '', '<span class="poslm"><input class="pgi potslm' + (S.slm ? '' : ' z') + '" data-fk="pohq-' + c.id + '-' + i + '--slm" data-id="' + c.id + '" data-k="' + i + '" data-f="slm" data-c="pohMScSet" value="' + esc(S.slm) + '" size="' + Math.max(3, String(S.slm || '').length) + '" placeholder="예: 300" inputmode="decimal" aria-label="' + esc(L('Main Tool 총 배기량 (slm)')) + '" spellcheck="false" autocomplete="off"' + pohRO(live) + '><span class="pou">slm</span></span>');
}
function pohMScHtml(c, M, i, live) {
  var x = M[i], S = pohMScOf(c, M, i), tool = pohMTool(c, M, i), T = tool || {}, p = T.p || '', L = function (n) { return 'GST 모델명 ' + (i + 1) + ' ' + n; }, h = '';
  var TT = pohTools(c), k = pohToolIdx(TT, tool); if (k < 0) k = TT.length; var mt = String(x.mt || '').trim(), dup = false; for (var j = 0; j < i; j++) if (tool && pohToolIdx(TT, pohMTool(c, M, j)) === k) dup = true;
  var proc = '';   // Process(CVD | Etch)는 [물리는 Main Tool] 테두리 안 한 곳에서만 고름(12/19 밤 사용자), 처리 가스는 그 값을 따름
  var gfk = 'pohq-' + c.id + '-' + i + '--gs';
  var gas = live && ui.pohOwn === gfk ? '<input class="pgi pomgs" data-fk="' + gfk + '" data-id="' + c.id + '" data-k="' + i + '" data-f="gs" data-c="pohMScSet" value="' + esc(S.gs) + '" placeholder="예: ' + esc(pohGasEx(p, c)) + '" aria-label="' + esc(L('처리 가스')) + '" spellcheck="false" autocomplete="off">' :
    !p && !S.gs ? pohWaitHtml(L('처리 가스')) : pohSel(c, i, 'gs', S.gs, pohGasOpts(p, c), '', 'pomgs', L('처리 가스'), 'pohMScSet', 'pohq', live, true).replace('data-fk="pohq-' + c.id + '-' + i + '-gs"', 'data-fk="' + gfk + '"');
  /* 수주 105 (사용자 "처리 가스는 장비명 · 공정 입력하면 되는 거 아니야? 공정 선택하라고 하고, 공정을 — 해 버리면 얘도 — · 세정 가스 포함인지만 살려 둬"):
   * 처리 가스 = Main Tool 공정을 따라 읽기만(POH_PRC_GAS). 공정 없음 = "공정을 선택하세요 →", 공정 느낌표 없앰 = "—". 가스를 정할 수 없는 공정(ALD · 직접 입력)은 예전처럼 고르는 칸. 옛 S.gs 저장 값은 그대로 둠 */
  var spv = String(T.sp || '').trim(), gfix = POH_PRC_GAS[spv];
  if (!(live && ui.pohOwn === gfk)) {
    if (gfix) gas = '<span class="pogsro" title="Main Tool 공정(' + esc(spv) + ')에 따라 정해짐 · 공정을 바꾸면 따라 바뀜">' + esc(gfix) + '</span>';
    else if (!spv) gas = tool && k < TT.length && bangIsOff(c, 'poht-' + k + '-sp') ? '<span class="pogsro z">—</span>' : '<span class="pogswait" title="처리 가스는 Main Tool 공정에 따라 정해짐">공정을 선택하세요 →</span>';
  }
  h += pohPair('', '처리 가스', '스크러버가 처리하는 가스 (Main Tool 공정에 따라)', '', ' data-mr', proc + gas +
    (p === 'CVD' || S.nf ? '<label class="pochk' + (S.nf ? ' on' : '') + '"><input type="checkbox" class="pgchk" data-fk="pohq-' + c.id + '-' + i + '--nf" data-id="' + c.id + '" data-k="' + i + '" data-f="nf" data-c="pohMScChk"' + (S.nf ? ' checked' : '') + (live ? '' : ' disabled') + '>세정 가스(NF3) 포함</label>' : ''));
  return '<span class="pomch pomsc" role="group" aria-label="' + esc((x.m || L('')) + ' 스크러버 사양') + '">' + h + '</span>';
}
/* 가격(사용자 12/19 밤 "단가 넣을 테니까 수량이랑 같이 해서 총계는 나타나게"): 모델 줄마다 단가 pjMods[i].up(USD, 숫자만 저장) → 금액 = 단가 × 판매 수량, 맨 아래 총액 */
function pohNum(v) { var s = String(v == null ? '' : v).replace(/[^\d.]/g, ''); return s && !isNaN(+s) ? +s : null; }
function pohMoney(v) { var n = pohNum(v); return n == null ? '' : n.toLocaleString('en-US', { maximumFractionDigits: 2 }); }
function pohSub(x) { var u = pohNum(x.up), q = qtyBare(x.q); return u == null || !/^\d+$/.test(q) ? null : u * +q; }
/* P\u004f 합계(12/20 사용자 "아예 우측 넓은 데로 빼든가"): 모델 표 오른쪽 빈 곳에 요약 칸 = 머리 띠 "P\u004f 합계" + 총 수량 · 총 금액(USD).
 * 처음 보는 사람도 P\u004f 전체 합인 게 보이게 띠 작은 글 = "모델 1~n번 합". 값이 없으면 "—"(칸 자리는 그대로). 단가 · 수량이 빈 모델은 빼고 더하고 번호로 알림.
 * 자리 = 표 오른쪽 끝(카드 머리 P\u004f 종류와 같은 세로줄), 나란히 안 들어가면 "+ 모델 추가" 줄 오른쪽(52-sjap.js pohBrFit .sb)
 * 수주 97(12/20 사용자 "칸에 맞는 사이즈로 늘려 · 조금 더 구분되게 · 밑에 단가 있지 좌측에? 화살표 쭉 이어서 일로 이어진다 느낌으로"):
 *   테 두른 상자가 기본 칸 오른쪽 높이 전체(표 머리 띠 ~ "+ 모델 추가" 줄). 안 = 모델마다 한 줄(번호 · 모델명 · 수량 · 금액)을 왼쪽 그 모델 금액과 같은 높이에(엑셀 합계처럼 옆으로 읽힘).
 *   맨 아래 가는 선 밑 합계(수량 · 금액 같은 세로줄). 금액 → 줄 화살표는 사용자 "화살표만 없애자"로 수주 99에서 뺌(줄 높이 맞춤은 그대로). 좁아서 .sb면 한 줄 요약만 */
function pohSumHtml(M) {
  var tot = pohTotal(M), sum = 0, any = 0, miss = [], why = {};
  M.forEach(function (x, i) { var v = pohSub(x); if (v == null) { if (x.m || x.q) { miss.push(i + 1); why[pohNum(x.up) == null ? 'u' : 'q'] = 1; } } else { any = 1; sum += v; } });
  var n = M.length, W = why.u && why.q ? '단가 · 수량' : why.q ? '수량' : '단가';
  var it = M.map(function (x, i) {   // 모델 한 줄 = 번호 · 모델명 · 수량 · 금액. 자리(높이)는 52-sjap.js pohFlow가 왼쪽 그 모델 금액 높이에 맞춤
    var v = pohSub(x), has = !!(x.m || x.q), q = qtyBare(x.q), a = v != null ? '$' + pohMoney(v) : !has ? '—' : pohNum(x.up) == null ? '단가 없음' : '수량 없음';
    return '<i class="posgap" aria-hidden="true"></i><span class="posit' + (v != null ? '' : has ? ' miss' : ' z') + '" data-i="' + i + '"><b class="posno">' + (i + 1) + '</b><span class="posnm">' + esc(String(x.m || '').trim() || '—') + '</span>' +
      '<span class="posq">' + (q ? esc(q) + '대' : '—') + '</span><span class="posa">' + a + '</span></span>';
  }).join('');
  return '<span class="posum" role="group" aria-label="P\u004f 합계">' +
    '<span class="pobnd"><b>P\u004f 합계</b><small>' + (n > 1 ? '모델 1~' + n + '번 합' : '모델 1번') + '</small></span>' +
    '<span class="posl">' + it + '</span>' +
    '<span class="post"><span class="posr potot' + (tot ? '' : ' z') + '"><span class="posk">합계</span><b class="posv">' + (tot || '—') + '</b></span>' +
    '<span class="posr poamt' + (any ? '' : ' z') + '" title="모델마다 단가 × 판매 수량을 더한 값"><b class="posv">' + (any ? 'USD ' + pohMoney(sum) : '—') + '</b></span>' +
    (any && miss.length ? '<small class="poamtm">' + miss.join(' · ') + '번 모델 빠짐 (' + W + ' 없음)</small>' : '') + '</span></span>';
}
function pohModLab(kind) { return kind === 'chi' ? 'GST 칠러 모델명' : kind === 'scr' ? 'GST 스크러버 모델명' : kind === 'parts' ? 'GST 파츠명' : 'GST 모델명'; }
var POH_EX = { m: '예: M-10', q: '예: 4', 'in': '예: 4', ch: '예: 4', u: '예: 2', x: '예: 전면 액세스' };
/* 모델 표(12/20 사용자, 수주 73 → 74):
 * 73 "여기까지가 우리 장비, 여기까지가 Main Tool 이게 딱 안 보여 · 아무것도 모르는 사람이 봐도" → 우리 장비 ↔ Main Tool을 가름.
 * 74 "이런 식으로 할 거면 차라리 하나의 큰 박스로 묶어"(손그림: 제목 한 번, 안에 1 · 2 번호 줄 + 화살표, 줄 사이 가로 선) · "박스 안 그리고도 구분만 되면 안 쓰는 게 더 나아" ·
 *    "세상 모든 건 웬만하면 넘버링" · "Main Tool도 높이 같게" · "너무 세로로 길다, 비고는 옆으로 옮겨, 단가만 내리고":
 *   표 하나 = 머리 띠 둘(왼쪽 "우리 장비 · GST가 파는 …" / 오른쪽 "물리는 Main Tool · 우리 장비가 연결되는 공정 장비", 제목은 한 번만) + 모델마다 한 줄, 줄 사이 가는 선.
 *   한 줄 = [번호] [우리 장비 칸] ──연결──→ [Main Tool 칸]. 두 쪽은 같은 줄이라 높이가 같음. 안쪽 상자 테는 없음(머리 띠 폭 + 화살표가 경계).
 *   우리 장비 쪽: 첫 줄(크게, 이름표 위 · 값 아래) = 모델명 · 방식 · 인렛(채널) 수 × 판매 수량 · 비고 / 다음 줄 = 사양(옆으로 흐름) / 맨 아래 = 단가(= 금액)만.
 *   Main Tool 쪽: 장비명 · Process · 공정 / 총 배기량.
 * 12/19 규칙 그대로: 단가 · 금액은 우리 장비 쪽("메인툴 단가야?") · 금액은 단가 칸 바로 밑 작게 · 챔버 수 칸 없음 · 칠러 채널 사양 / 스크러버 처리 가스는 우리 장비 쪽.
 * 아주 좁아서 두 쪽이 나란히 안 들어가면 위아래로(.st = 52-sjap.js pohBrFit), 화살표는 아래로 */
function pohModsHtml(c, lots, kind, live) {
  var M = pohMods(c, lots), del = live && M.length > 1, TN = pohUniq(pohTools(c).map(function (x) { return String(x.t || '').trim(); }));   // 물리는 Main Tool 목록 = 아래 카드 장비명
  var K = pohSpecKeys(kind), thing = kind === 'parts' ? '파츠' : '장비', kn = kind === 'chi' ? '칠러' : kind === 'scr' ? '스크러버' : thing;
  var h = '<span class="pomods' + (kind === 'chi' ? ' chi' : kind === 'scr' ? ' scr' : '') + '" role="group" aria-label="GST 모델명 · 판매 수량"><span class="pombx">' +
    '<span class="pomhd"><span class="pomgt g"><b>우리 ' + thing + '</b><small>GST가 파는 ' + kn + '</small></span><span class="pomgt t"><b>물리는 Main Tool</b><small>우리 ' + thing + '가 연결되는 공정 장비</small></span></span>', seenT = {};
  M.forEach(function (x, i) {
    var L = 'GST 모델명 ' + (i + 1), mfk = 'pohm-' + c.id + '-' + i + '-mt';
    var spec = K.map(function (k) {
      var v = pohModSpecV(c, x, k), fk = 'pohm-' + c.id + '-' + i + '-' + k, lab = L + ' ' + POH_SPLAB[k];
      return pohCell('posp', POH_SPLAB[k], (live && ui.pohOwn === fk ? pohIn(c, i, k, v, k === 'ch' ? '예: 2' : '예: 4', 'posn', lab, 'pohModSet', 'pohm', live) : pohSel(c, i, k, v, k === 'ch' ? POH_CHN : POH_INL, '', 'posn', lab, 'pohModSet', 'pohm', live, true, k === 'ch' ? pohChTxt : pohInlTxt)) + specDot(x, k), '파는 장비 사양');   // 그림 없음(사용자 12/19 밤 "그림이 영 아니다, 케이크 같아"), 숫자만
    }).join('');
    var det = (kind === 'scr' ? pohCapCell(c, M, i, x, L, live) : '') + (kind === 'chi' ? pohMChHtml(c, M, i, live) : kind === 'scr' ? pohMScHtml(c, M, i, live) : '');   // 칠러 채널 사양 · 스크러버 최대 처리 용량 · 처리 가스 = 우리 장비 쪽
    var note = pohCell('pomxc', '비고', pohTa(c, i, 'x', x.x || specVal(x, 'x'), '예: 전면 Access Type', 'pomx', L + ' 비고', 'pohModSet', 'pohm', live) + specDot(x, 'x'), '모델별 메모 (예: 전면 Access Type)');   // 비고 = 예전 특이사양 칸 pjMods[i].x 그대로. 12/20 사용자 "비고는 옆으로 옮겨"
    var price = pohPair('pompr', '단가 (USD)', 'GST 모델 한 대 값 (USD)', 'popr', '', pohIn(c, i, 'up', pohMoney(x.up), TOUCH ? '단가 USD' : '예: 25,000', 'pomup', L + ' 단가 (USD)', 'pohModSet', 'pohm', live) +
      (pohSub(x) != null ? '<span class="posub" title="판매 수량 × 단가">= $' + pohMoney(pohSub(x)) + '</span>' : ''));   // 금액 = 단가 칸 한 칸 아래 작게(12/19 밤 사용자 "한 칸 아랫줄"), 수량 1이어도 늘 보임. 12/20 "단가만 내리고"
    h += '<span class="pomc' + (x.m || x.q ? '' : ' z') + '" data-pgr="m">' +
      '<span class="pomg" role="group" aria-label="우리 ' + thing + ' ' + (i + 1) + '"><b class="pomno" title="' + (i + 1) + '번 모델">' + (i + 1) + '</b><span class="pombd">' +
        '<span class="pomhl">' + pohCell('pomcl', pohModLab(kind), pohIn(c, i, 'm', x.m, POH_EX.m, 'pomm', L, 'pohModSet', 'pohm', live)) +
          (kind === 'scr' ? pohCell('pomwc', '방식', pohWSel(c, i, x, L, live), '스크러버 방식 (Burn-Wet · Plasma-Wet …)') : '') + spec +
          '<span class="pox" aria-hidden="true">×</span>' + pohCell('pomcl pomqc', '판매 수량', pohIn(c, i, 'q', x.q, POH_EX.q, 'pomq', L + ' 판매 수량', 'pohModSet', 'pohm', live)) + note + '</span>' +
        (det ? '<span class="pomdt pombr">' + (kind === 'chi' ? det : '<span class="pobrr">' + det + '</span>') + '</span>' : '') + '<span class="pomdt pomprw">' + price + '</span></span></span>' +
      '<span class="poar" aria-hidden="true"><small>연결</small><svg width="46" height="12" viewBox="0 0 46 12"><path d="M1 6h42M37 1.5 43.5 6 37 10.5"/></svg><em>물리는 Main Tool</em></span>' +
      '<span class="pomt" role="group" aria-label="' + esc(L) + ' 물리는 Main Tool">' +
        '<span class="pomhl">' + pohCell('pomtn', '장비명', live && ui.pohOwn === mfk ? pohIn(c, i, 'mt', x.mt, '예: Tool A', 'pommt', L + ' 물리는 Main Tool', 'pohModSet', 'pohm', live) : pohSel(c, i, 'mt', x.mt || '', TN, '', 'pommt', L + ' 물리는 Main Tool', 'pohModSet', 'pohm', live, true), '이 모델이 물리는 Main Tool 이름') + pohMtPrc(c, M, i, live, seenT) + '</span>' +
        (kind === 'scr' ? '<span class="pomdt pombr"><span class="pobrr">' + pohMSlm(c, M, i, live) + '</span></span>' : '') + '</span>' +
      (del ? '<button type="button" class="pohx" data-a="pohModDel" data-id="' + c.id + '" data-k="' + i + '" title="이 모델 빼기" aria-label="' + L + ' 빼기" tabindex="-1">' + ICO.x + '</button>' : '') + '</span>';
  });
  var ft = (live ? '<button type="button" class="poadd" data-a="pohModAdd" data-id="' + c.id + '" title="GST 모델 하나 더 (아래 줄에)" aria-label="GST 모델 더하기">+ 모델 추가</button>' : '') + pohChk(c, 'pjMods');   // 표 바로 밑 = "+ 모델 추가"만
  return h + '</span>' + pohSumHtml(M) + (ft ? '<span class="pomft">' + ft + '</span>' : '') + '</span>';
}
var POH_DEX = { pjShip: '예: 3/2', date: '예: 4/7', pjEta: '예: 4/20' };   // 선적 줄 날짜 칸 흐린 예시(사용자 12/19 "예: ~~~ 이런 식으로 연하게")
/* 판매 구도 · Deliver to = 선적 칸 맨 아래(12/20 사용자 "기본이 아니라 선적 제일 아랫부분에" · "딜리버랑 고객사 명확히 영역 구분 · 애매하게 붙어 있어서 가독성 떨어져" ·
 *   "GST → 고객사 이렇게 딱 판매 구도 드러나게 · 고객사가 엔드유저와 일치하지 않을 수 있으니 엔드유저는 동일 또는 직접 입력, 드롭다운 · 중요한 건 화살표로 구도가 드러나는 것").
 * 두 영역 = 머리 띠 둘(판매 구도 | Deliver to, 모델 표 머리 띠와 같은 모양) + 띠 아래 칸 한 줄.
 * 판매 구도: [GST] ─판매→ 고객사 [ ] · End-user [고객사와 동일 ▾]  →  다르면 [GST] ─판매→ 고객사 [ ] ─재판매→ End-user [이름 ▾] (머리 띠 작은 글 = 직접 판매 / 3자 무역).
 * End-user = 고객사와 동일(c.pjEuSame '1', 새 칸) | 직접 입력(c.pjEndU). 예전 자료는 그대로 읽음: End-user가 고객사와 같으면(대소문자 무시) 동일, 다르면 직접 입력. 안 고르면 확인 필요 + 느낌표.
 * Deliver to: 국가명 › 도시명 › 공장명 › 팹명(큰 곳 → 작은 곳). "고객사" 이름표 금지 · 안 적은 값 자동으로 안 채움 그대로 */
function pjEuSame(c) { var A = String(c.pjAgent || '').trim(), E = String(c.pjEndU || '').trim(); return c.pjEuSame === '1' || !!(A && E && A.toLowerCase() === E.toLowerCase()); }
function pjEuName(c) { return pjEuSame(c) ? String(c.pjAgent || '').trim() : String(c.pjEndU || '').trim(); }   // 실제 End-user 이름(동일이면 고객사)
function pjTri(c) { return !pjEuSame(c) && !!String(c.pjAgent || '').trim() && !!String(c.pjEndU || '').trim(); }   // 3자 무역 = 고객사 ≠ End-user
/* 수주 105 고객사 = 드롭다운(사용자 "고객사 이런 거 누르면 드롭다운으로 뜨게 하자. 맨 아래에 고객사 관리(톱니바퀴) 누르면 작게 팝업 떠서 더하고 빼고"):
 * 목록 = 따로 기록 meta 'ag'(L: 이름 배열, 'meta' 한 기록을 덮어쓰는 옛 기기 문제를 피해 따로). 처음엔 모든 P\u004f에 적힌 고객사로 채워 보여 줌(관리 창에서 고치는 순간 저장).
 * [확인 필요] [이름들] [직접 입력] [⚙ 고객사 관리]. 직접 입력한 새 이름은 목록에 더해짐. 지금 값이 목록에 없으면 그 값도 보임(지우지 않음) */
var POH_AGMGR = '\u0001mgr';
function pohAgRec() { return doc.meta.filter(function (r) { return r.id === 'ag'; })[0] || null; }
function pohAgList() {
  var r = pohAgRec(); if (r && Array.isArray(r.L)) return r.L.slice();
  var seen = {}, out = []; Object.keys(IX.cs).forEach(function (id) { var v = String(IX.cs[id].pjAgent || '').trim(); if (v && !seen[v.toLowerCase()]) { seen[v.toLowerCase()] = 1; out.push(v); } });
  return out.sort(function (a, b) { return a.localeCompare(b); });
}
function pohAgSave(L) { var r = pohAgRec(); if (!r) { r = { id: 'ag', u: 0, L: [] }; doc.meta.push(r); } r.L = L; touch('meta', r); }
function pohAgSel(c, live) {
  var fk = 'apf-' + c.id + '-pjAgent', v = String(c.pjAgent || '').trim();
  if (live && ui.pohOwn === fk) return apF(c, 'pjAgent', '예: P\u004f 낸 회사', 'poag').replace('data-c="apSet"', 'data-c="pohAg"');
  var L = pohAgList(); if (v && !L.some(function (x) { return x.toLowerCase() === v.toLowerCase(); })) L.unshift(v);
  return '<select class="pgi pgsel poags' + (v ? '' : ' need') + '" data-fk="' + fk + '" data-id="' + c.id + '" data-f="pjAgent" data-c="pohAg" aria-label="고객사" title="고객사 고르기"' + (live ? '' : ' disabled tabindex="-1"') + '>' +
    (v ? '<option value="">확인 필요</option>' : '<option value="" selected hidden>확인 필요</option>') +
    L.map(function (x) { return '<option value="' + esc(x) + '"' + (x.toLowerCase() === v.toLowerCase() ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') +
    '<option value="' + POH_OWN + '">직접 입력</option><option value="' + POH_AGMGR + '">⚙ 고객사 관리</option></select>';
}
CHG.pohAg = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], fk = el.getAttribute('data-fk'); if (!c || c.closed) return false;
  if (el.tagName !== 'SELECT') {   // 직접 입력 글 칸 → 저장 + 목록에 더함
    var nv = keepLine(el.value).trim(); ui.pohOwn = '';
    if (nv) { var L0 = pohAgList(); if (!L0.some(function (x) { return x.toLowerCase() === nv.toLowerCase(); })) { L0.push(nv); pohAgSave(L0); } }
    if (String(c.pjAgent || '').trim() === nv) { render(); return false; }
    return CHG.apSet(el);
  }
  var v = el.value;
  if (v === POH_OWN) { pohOwnOpen(fk); return false; }
  if (v === POH_AGMGR) { var r = el.getBoundingClientRect(), z = window.ZM || 1; closeFloat(); ui.pop = { type: 'agmgr', x: Math.max(8, Math.min(r.left, window.innerWidth - 300 * z)), y: Math.min(r.bottom + 4, window.innerHeight - 320 * z) }; render(); return false; }
  if ((c.pjAgent || '') === v) return false;
  ui.focus = fk; change(function () { c.pjAgent = v; touch('cases', c); }, v ? '고객사: ' + v : '고객사 비움'); return true;
};
function pohAgMgrHtml(p) {
  var L = pohAgList();
  return '<div class="pop agmgr" role="dialog" aria-label="고객사 관리"' + winAttr('agmgr', p.x, p.y) + '><div class="prch"><b>⚙ 고객사 관리</b><span class="winbs">' + winBtns('agmgr') + '<button type="button" class="prcx" data-a="prcClose" aria-label="닫기">' + ICO.x + '</button></span></div>' +
    '<div class="agl" role="list">' + L.map(function (x, i) { return '<div class="agr" role="listitem"><span class="agno">' + (i + 1) + '</span><span class="agn" title="' + esc(x) + '">' + esc(x) + '</span><button type="button" class="agdel" data-a="pohAgDel" data-v="' + esc(x) + '" title="목록에서만 빠짐 (이미 적힌 P\u004f는 그대로)">삭제하기</button></div>'; }).join('') + '</div>' +
    (L.length ? '' : '<p class="agz">아직 없어. 아래에 더해.</p>') +
    '<div class="agadd"><input class="agin" data-fk="agadd" data-e="pohAgAdd" placeholder="새 고객사 이름" spellcheck="false" autocomplete="off" aria-label="새 고객사 이름"><button type="button" class="btn sm" data-a="pohAgAddBtn">더하기</button></div></div>';
}
ACT.pohAgDel = function (el, e) { if (e) e.stopPropagation(); var v = String(el.getAttribute('data-v') || '').toLowerCase(); change(function () { pohAgSave(pohAgList().filter(function (x) { return x.toLowerCase() !== v; })); }, '고객사 목록에서 뺐어 (Ctrl+Z로 되돌리기)'); };
function pohAgAddDo() {
  var q = document.querySelector('.agmgr .agin'), v = q ? keepLine(q.value).trim() : ''; if (!v) { if (q) q.focus(); return; }
  var L = pohAgList(); if (L.some(function (x) { return x.toLowerCase() === v.toLowerCase(); })) { q.value = ''; q.focus(); return; }
  q.value = ''; L.push(v); change(function () { pohAgSave(L); }, '고객사 더했어: ' + v); setTimeout(function () { var n = document.querySelector('.agmgr .agin'); if (n) n.focus(); }, 0);
}
ENT.pohAgAdd = function () { pohAgAddDo(); };
ACT.pohAgAddBtn = function (el, e) { if (e) e.stopPropagation(); pohAgAddDo(); };
function pohEuSel(c, live) {
  var fk = 'apf-' + c.id + '-pjEndU', same = pjEuSame(c), E = String(c.pjEndU || '').trim(), v = same ? 'same' : E ? 'cur' : '';   // cur = 직접 적은 이름
  if (live && ui.pohOwn === fk) return apF(c, 'pjEndU', '예: 최종 사용처', 'poeuin');   // "직접 입력" = 그 자리 글 칸(예전에 적은 값 목록도 뜸)
  return '<select class="pgi pgsel poeu' + (v ? '' : ' need') + '" data-fk="' + fk + '" data-id="' + c.id + '" data-f="pjEndU" data-c="pohEu" aria-label="End-user" title="End-user 고르기"' + (live ? '' : ' disabled tabindex="-1"') + '>' +
    (v ? '<option value="">확인 필요</option>' : '<option value="" selected hidden>확인 필요</option>') +   // 드롭다운 "비우기" 대신 "확인 필요"(수주 91 사용자)
    '<option value="same"' + (same ? ' selected' : '') + '>고객사와 동일</option>' + (v === 'cur' ? '<option value="cur" selected>' + esc(E) + '</option>' : '') + '<option value="' + POH_OWN + '">직접 입력</option></select>';
}
CHG.pohEu = function (el) {
  if (el.tagName !== 'SELECT') return CHG.apSet(el);
  var c = IX.cs[el.getAttribute('data-id')], v = el.value, fk = el.getAttribute('data-fk'); if (!c || c.closed) return false;
  if (v === POH_OWN) { pohOwnOpen(fk); return false; }
  if (v === 'same') { if (c.pjEuSame === '1') return false; ui.focus = fk; change(function () { c.pjEuSame = '1'; pohDqOff(c, 'pjEndU'); touch('cases', c); }, 'End-user: 고객사와 동일'); return true; }   // 적어 둔 End-user 글은 지우지 않음(다시 직접 입력하면 그대로 보임)
  if (v === '' && (pjEuSame(c) || String(c.pjEndU || '').trim())) { ui.focus = fk; change(function () { c.pjEuSame = ''; c.pjEndU = ''; touch('cases', c); }, 'End-user 비움'); return true; }
  return false;
};
function pohArr(t) { return '<span class="poar posar" aria-hidden="true"><small>' + t + '</small><svg width="40" height="12" viewBox="0 0 40 12"><path d="M1 6h36M31 1.5 37.5 6 31 10.5"/></svg></span>'; }
function pohCust(c, live) {
  var same = pjEuSame(c), own = !same && !!String(c.pjEndU || '').trim(), kind = same ? '직접 판매' : own ? '3자 무역' : 'GST가 누구에게 파는지';
  return '<div class="popty">' +
    '<div class="pof posale' + (own ? ' tri' : '') + '" role="group" aria-label="판매 구도">' +
      '<span class="pobnd"><b>판매 구도</b><small>' + kind + '</small></span>' +
      '<span class="posrow">' + pohCell('pogstc', '우리 회사', '<b class="pogst" title="파는 쪽 = GST">GST</b>') + pohArr('판매') + pohCell('poagc', '고객사', pohAgSel(c, live), 'GST에서 사는 회사 (P\u004f 낸 회사)') +
        (own ? pohArr('재판매') : '<span class="poeusp"></span>') + pohCell('poeuc', 'End-user', pohEuSel(c, live), '장비를 실제로 쓰는 회사') + '</span></div>' +
    '<div class="pof posite" role="group" aria-label="Deliver to">' +
      '<span class="pobnd"><b>Deliver to</b><small>장비가 도착하는 곳</small></span>' +
      '<span class="posrow">' + pohSite4(c) + pohChk(c, 'pjPlace') + '</span></div>' +
  '</div>';
}
/* 사이트 · 도착지 = 팹명 → 공장명 → 도시명 세 칸(사용자 12/19 "처음에 팹명, 그다음 공장명, 그다음 도시명 이렇게 적을 수 있게").
 * P\u004f: 팹명 c.pjFab · 공장명 c.pjPlant(새) · 도시명 c.pjPlace(예전 "지역"). 항차 도착지: l.destFab(새) · l.dest(공장명, 예전 도착지 글) · l.destCity(새), 비면 P\u004f 사이트를 흐리지 않은 회색으로 물려받아 보여 줌 */
var POH_SITE = [['pjCountry', '국가명', '예: USA'], ['pjPlace', '도시명', '예: Austin'], ['pjPlant', '공장명', '예: PLNT NORTH'], ['pjFab', '팹명', '예: FAB2']];   // 12/19 밤 사용자 "국가명 · 도시명 · 공장명 · 팹명"(pjCountry 새 칸, 옛 값은 나누지 않음)   // 순서 도시 → 공장 → 팹(사용자 12/19 밤)
var POH_DEST = [['destCity', 'pjPlace', '예: Austin, TX'], ['dest', 'pjPlant', '예: PLNT NORTH'], ['destFab', 'pjFab', '예: FAB2']];
function pohSite4(c) { return POH_SITE.map(function (x, i) { return (i ? '<span class="posep" aria-hidden="true">›</span>' : '') + pohCell('posc', x[1], apF(c, x[0], x[2])); }).join(''); }
function pohTop(c, lots, open, live) {
  var showNm = !c.pjPo || String(c.name || '').indexOf(c.pjPo) < 0, kind = pohKindCur(c, lots);
  var pd = parseDateIn(c.pjPoD || '', now(), true), pod = pd && parseRdd(pd), podTxt = pod && !pod.month ? pohWd(pod.t) : c.pjPoD || '';
  /* 카드 머리(12/20 디자인 다시): P\u004f 이름 · No. · Date · 제품 · 종류 = 이 카드가 무엇인지. 그 아래 "기본"(모델 표 · P\u004f 합계) · "선적"(항차 줄 · 판매 구도 · Deliver to) */
  return '<div class="pohd">' + apFoldBtn(c, 'pc', 'P\u004f 카드') + (showNm ? '<strong class="aptn" title="이름 (왼쪽 목록에서 고침)">' + esc(c.name || '') + '</strong>' : '') +
    rfqStgPick(c, live) + (rfqIs(c) ? rfqHeadHtml(c, live) : '<span class="pof popo"><span class="pok">P\u004f No.</span>' + apF(c, 'pjPo', '예: 4500012345', 'popon') + '</span>' +
    '<span class="pof popd"><span class="pok">P\u004f Date</span><span class="dcol"><input class="pgi podin' + (podTxt ? '' : ' z') + '" data-fk="pohd-' + c.id + '" data-id="' + c.id + '" data-c="pohPoD" value="' + esc(podTxt) + '" placeholder="예: 12/15" title="' + esc(rfqPoDTitle(c, 'P\u004f Date = P\u004f 문서에 적힌 날짜 (P\u004f 이름에도 붙음)')) + '" aria-label="P\u004f Date" spellcheck="false" autocomplete="off"' + pohRO(live) + (c.pjPoD && !dateOk(c.pjPoD) ? ' aria-invalid="true" title="' + DATE_BAD + '"' : '') + '>' + dateWarnHtml(c.pjPoD && !dateOk(c.pjPoD)) + '</span></span>' + rfqHeadHtml(c, live)) +   // RFQ면 P\u004f No. · Date 대신 안내, P\u004f면 대조 안 한 RFQ 값 수
    '<span class="pof pokind"><span class="pok">제품</span>' + pohKindSeg(c, kind, live) + '</span>' +
    '<span class="pohend"><span class="pok">P\u004f 종류</span>' + pohPick(c, 'pjPoKind', pjPoKindName(c.pjPoKind) ? c.pjPoKind : '', PJ_POKIND, 'P\u004f 종류', live) + urgDot(urgOfCase(c), 'nmd', 'case', c.id, c.closed) + '</span>' +   // 펼치기 단추 없음(사용자 12/19 "없애 그냥")
    '</div><div class="pob pob1"><span class="pobl"><b class="pobn">1</b>기본<small>장비 · 금액</small></span><div class="pobc"><span class="pof pomodf">' + pohModsHtml(c, lots, kind === 'mix' ? '' : kind, live) + '</span></div></div>';   // 기본 = 모델 표 + P\u004f 합계. 고객사 · Deliver to는 선적 맨 아래(12/20 사용자)
}
CHG.pohPoD = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return false;
  var raw = keepLine(el.value).trim().replace(/(\d)\s*\(\s*[일월화수목금토]\s*\)/g, '$1'), dv = raw && parseDateIn(raw, now(), true), r = dv && parseRdd(dv), v = r && !r.month ? fmtYMD(r.t) : raw;
  if (raw && !(r && !r.month)) return dateBad(el, true);   // 날짜로 못 읽으면(21/11 등) 저장 안 함, 칸 아래 빨간 글(사용자 12/20)
  var sel = '[data-fk="pohd-' + c.id + '"]', shown = r && !r.month ? pohWd(r.t) : v;
  if ((c.pjPoD || '') === v) { showSaved(sel, shown); return false; }
  change(function () {
    c.pjPoD = v;
    sjNameFix(c);   // 옛 자동 이름(P\u004f 번호 · 날짜)이면 번호만 (12/19 밤 사용자 "제목에 날짜는 지우고 P\u004f No.만")
    touch('cases', c);
  });
  showSaved(sel, shown); return true;
};

/* 선적 항차의 모델 · 수량 = 위 모델 줄에서(12/20 사용자 "위에서 정한 값은 아래에서 다시 치게 하지 마 · 고르게만", "반드시 기억해")
 * 모델: 모델 줄 모델 중에서만 고름. 모델이 하나뿐이면 그 모델이 들어감.
 * 수량: 그 모델의 항차가 하나면 판매 수량 그대로, 여럿이면 마지막 항차 = 판매 수량 − 앞 항차 합(앞을 바꾸면 따라 바뀜).
 *       사용자가 그 칸을 직접 고치면(l.pjQm) 그 값을 그대로 둠, 합이 안 맞으면 아래 빨간 경고. 저장은 change 끝에(pohAutoFill → 되돌리기 한 번에 같이) */
function pohLotEff(o) {
  var R = {}; if (!o || isLot(o) || !Array.isArray(o.pjMods)) return R;
  var L = lotsOfOrder(o); if (!L.length) return R;
  var M = [], by = {}; o.pjMods.forEach(function (x) { var m = String(x && x.m || '').trim(), k = pohKey(m); if (!k) return; if (!by[k]) { by[k] = { m: m, q: 0, ok: true }; M.push(k); } var q = qtyBare(x.q); if (/^\d+$/.test(q)) by[k].q += +q; else by[k].ok = false; });
  L.forEach(function (l) { var k = pohKey(l.model); R[l.id] = { m: by[k] ? by[k].m : M.length === 1 ? by[M[0]].m : String(l.model || '').trim(), q: qtyBare(l.qty) }; });
  M.forEach(function (k) {
    var G = L.filter(function (l) { return pohKey(R[l.id].m) === k; }), x = by[k]; if (!G.length || !x.ok) return;
    var last = G[G.length - 1]; if (last.pjQm || last.closed) return;
    var s = 0, ok = true; G.slice(0, -1).forEach(function (l) { var q = R[l.id].q; if (/^\d+$/.test(q)) s += +q; else ok = false; });
    if (ok && x.q - s >= 0) R[last.id].q = String(x.q - s);
  });
  return R;
}
function pohAutoFill() {
  if (!SJ) return false; var any = false;
  doc.cases.forEach(function (o) {
    if (o.del || o.closed || isLot(o) || !Array.isArray(o.pjMods)) return; var R = pohLotEff(o);
    Object.keys(R).forEach(function (id) { var l = IX.cs[id]; if (!l || l.del || l.closed) return; var e = R[id], ch = false;
      if (e.m && String(l.model || '').trim() !== e.m) { l.model = e.m; ch = true; }
      if (e.q !== qtyBare(l.qty)) { l.qty = e.q; ch = true; }
      if (ch) { touch('cases', l); any = true; } });
  });
  return any;
}
/* 선적 띠: [n] 항차 ┬ 항차마다 한 줄 = 항차 · 모델 × 수량 · 운송(해운 | 항공) · D-n 출하일(요일) ─ +소요일 → 희망 도착일 · 도착지 (도착 예정은 12/19 사용자 "빼", 저장 값 pjEta 그대로) */
function pohLotCell(l, f, live, ph) {
  var v = f === 'qty' ? qtyBare(l.qty) : String(l[f] || '');
  return '<input class="trkin' + (v ? '' : ' z') + '" data-fk="trk-' + l.id + '-' + f + '" data-id="' + l.id + '" data-f="' + f + '" data-c="pohLotSet" value="' + esc(v) + '" size="' + Math.max(2, String(v || ph).replace(/[\u2e80-\uffff]/g, 'xx').length + 1) + '" placeholder="' + esc(ph) + '" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l) + ' ' + ({ model: 'GST 모델명', qty: '수량', destFab: '도착지 팹명', dest: '도착지 공장명', destCity: '도착지 도시명' })[f]) + '"' + pohRO(live) + '>';
}
function pohMtOf(M, model) { var k = pohKey(model), x = k && M.filter(function (y) { return pohKey(y.m) === k; })[0]; return x && x.mt ? String(x.mt) : ''; }
function pohMtTag(t) { return t ? '<span class="pomtt" title="물리는 Main Tool (기본 띠에서 고름)"><span class="pjarr" aria-hidden="true">→</span>' + esc(t) + '</span>' : ''; }
/* 소요일(비행기/배 +n일 + 화살표) = 출하일 글 끝 ~ 희망 도착일 사이 한가운데(12/20 사용자 "이걸 중간으로").
 * 출하일 열은 카드끼리 세로줄을 맞추려고 최소 폭이 있어 글 뒤가 비는데, 그 빈 곳까지 화살표 칸을 왼쪽으로 늘림(줄마다 잼) */
/* 수주 103 (12/20 사용자 "왜 이리 띄우는 거야? 이유 없어"): 운송 · 인코텀즈 고른 값 = 글 길이만큼만(드롭다운은 원래 가장 긴 보기 "확인 필요" 폭을 차지함) → "해운 · DAP" 한 덩어리. ▾는 마우스 올림 · 고를 때 글 바로 옆에 겹쳐 나옴(옆 글은 안 움직임, 69-chlog.css) */
var POH_MCV;
function pohModeFit() {
  var A = document.querySelectorAll('.poh .pomode select.pgsel'); if (!A.length) return;
  var x = POH_MCV || (POH_MCV = document.createElement('canvas').getContext('2d'));
  for (var i = 0; i < A.length; i++) {
    var el = A[i]; if (el.classList.contains('need')) { el.style.removeProperty('--pmw'); continue; }
    var cs = getComputedStyle(el), o = el.options[el.selectedIndex]; x.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    el.style.setProperty('--pmw', Math.ceil(x.measureText(o ? o.text : '').width + 6 + 2 + 1) + 'px');   // 좌우 여백 3 + 3(69-chlog.css) · 테 1 + 1
  }
}
/* 하위 가지 세로 선 = 바로 위 칸(그 x 자리에서 가장 아래 칸) 밑에서 시작(12/20 사용자 "BRANCH로 밑에 매달아"). 위 줄 높이가 칸마다 달라도(공정 밑 "○○ 공정이란?" 등) 선이 떠 보이지 않게 줄마다 잼 */
function pohBrLineFit() {
  var z = window.ZM || 1;
  [].forEach.call(document.querySelectorAll('.poh .pomdt.pombr'), function (b) {
    b.style.removeProperty('--brt'); var f = b.querySelector('.pobrr'), side = b.parentNode, hl = side && side.querySelector(':scope > .pomhl'); if (!f || !hl || !f.offsetWidth) return;
    var x = f.getBoundingClientRect().left + 1, top = f.getBoundingClientRect().top, bot = 0;
    [].forEach.call(hl.querySelectorAll('.poc'), function (c) { var r = c.getBoundingClientRect(), q = c.querySelector('.poprcq'), b2 = q && q.offsetWidth ? Math.max(r.bottom, q.getBoundingClientRect().bottom) : r.bottom; if (r.width && r.left <= x + 2 && r.right >= x && b2 <= top + 1) bot = Math.max(bot, b2); });   // 칸 밑 "○○ 공정이란?"까지
    if (bot) b.style.setProperty('--brt', -Math.max(4, Math.round((top - bot) / z) - 2) + 'px');
  });
}
function pohDaysFit() {
  [].forEach.call(document.querySelectorAll('.poh .poln .podays'), function (d) {
    d.style.marginLeft = ''; d.style.width = '';
    var s = d.previousElementSibling; if (!s || !s.offsetWidth) return;
    var R = 0; [].forEach.call(s.children, function (c) { if (c.matches('.dwarn,.powu') || !c.offsetWidth) return; R = Math.max(R, c.getBoundingClientRect().right); });
    var gap = s.getBoundingClientRect().right - R; if (R && gap > 1) { gap = Math.floor(gap); d.style.width = (d.getBoundingClientRect().width + gap) + 'px'; d.style.marginLeft = -gap + 'px'; }
  });
}
function pohMQ(l, live, self, M) {
  if (self) { var t = M.filter(function (x) { return x.m || x.q; }).map(function (x) { return esc(x.m || '?') + ' <span class="pox">×</span>' + esc(x.q || '?') + pohMtTag(x.mt); }).join(' + '); return '<div class="trkc pomq ro" data-f="model">' + (t || '<span class="z">—</span>') + '</div>'; }
  var o = IX.cs[l.parent], E = (pohLotEff(o)[l.id]) || { m: String(l.model || '').trim(), q: qtyBare(l.qty) }, ks = pohUniq(M.map(function (x) { return String(x.m || '').trim(); }).filter(Boolean));
  var opts = ks.map(function (m) { return [m, m]; }); if (E.m && !ks.some(function (m) { return pohKey(m) === pohKey(E.m); })) opts.push([E.m, E.m]);   // 위 목록에 없는 옛 값은 그대로 보여 줌(아래 경고)
  var mod = ks.length === 1 && pohKey(E.m) === pohKey(ks[0]) ? '<span class="trkro pomro" title="위 모델 줄의 모델 (하나뿐이라 그대로)">' + esc(E.m) + '</span>' :
    pohPick(l, 'model', E.m, opts, apLotName(l) + ' GST 모델명 (위 모델 줄에서 고르기)', live).replace('data-c="pohPick"', 'data-c="pohLotSet"').replace('data-fk="pohp-' + l.id + '-model"', 'data-fk="trk-' + l.id + '-model"');
  var lq = l.qty, qc; l.qty = E.q; qc = pohLotCell(l, 'qty', live, POH_EX.q); l.qty = lq;
  return '<div class="trkc pomq" data-f="model">' + mod + '<span class="pox" aria-hidden="true">×</span>' + qc + pohMtTag(pohMtOf(M, E.m)) + '</div>';
}
function pohDestCell(l, c, live) {   // 항차 도착지 = 위 Deliver to 값을 그대로 보여 주기만(12/19 밤 사용자 "선적 도착지는 딜리버 투에서 그대로 불러와서 출력만"). 예전 항차 도착지 값(l.dest 등) · 대별 도착지(pjSplit/pjSets)는 저장만 남김
  var P = c || {}, V = POH_SITE.map(function (x) { return String(P[x[0]] || '').trim(); }).filter(Boolean);
  return '<div class="trkc podest ro" data-f="dest" title="아래 Deliver to 값 (거기서 고침)">' + (V.length ? '<span class="trkro">' + esc(V.join(' · ')) + '</span>' : '<button type="button" class="podgo poneed" data-t="↓ 공장명 입력" data-a="pohDestGo" data-id="' + P.id + '" title="이 칸은 아래 Deliver to 값을 보여 주기만 해. 누르면 Deliver to 공장명 칸으로">↓ 공장명 입력</button>') + '</div>';   // 수주 105 사용자 "여기는 확인 필요 떠 있는데 내가 수정이 불가하잖아. 아래 공장명 입력하라고 해놔"
}
ACT.pohDestGo = function (el, e) {
  if (e) e.stopPropagation(); var id = el.getAttribute('data-id'), q = document.querySelector('[data-fk="apf-' + id + '-pjPlant"]'); if (!q) return;
  if (q.scrollIntoView) q.scrollIntoView({ block: 'nearest' }); q.focus(); if (typeof pohEdit === 'function') pohEdit(q);
};
function pohSplitRows(l, live, tail) {
  return '';   // 대별 도착지 줄 = 화면에서 뺌(도착지는 Deliver to 하나, 12/19 밤)
  var q = Math.min(pjN(qtyBare(l.qty)), PJ_CH_MAX); if (l.pjSplit !== '1' || q < 2) return '';
  var S = l.pjSets || [], h = '', ro = pohRO(live);
  for (var i = 0; i < q; i++) {
    var x = S[i] || {};
    h += '<div class="trkr poln posub' + tail + '" role="row" data-id="' + l.id + '" data-k="' + i + '"><span class="potr"><span class="posn">#' + (i + 1) + '</span></span><div class="posc">' +
      '<span class="pjarr" aria-hidden="true">→</span><input class="trkin poto' + (x.to ? '' : ' z') + '" data-fk="trk-' + l.id + '-to' + i + '" data-id="' + l.id + '" data-f="pjSets" data-k="' + i + '" data-g="to" data-c="pjSetSet" value="' + esc(x.to || '') + '" placeholder="예: Texas" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l)) + ' #' + (i + 1) + ' 도착지"' + ro + '>' +
      '<input class="trkin pont' + (x.nt ? '' : ' z') + '" data-fk="trk-' + l.id + '-nt' + i + '" data-id="' + l.id + '" data-f="pjSets" data-k="' + i + 'n" data-g="nt" data-c="pjSetSet" value="' + esc(x.nt || '') + '" placeholder="예: 이 대만 출하 1주 늦음" title="메모 (출하일 · 상태가 다르면)" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l)) + ' #' + (i + 1) + ' 메모"' + ro + '>' +
      (live && (x.to || '').trim() ? '<button type="button" class="pocut" data-a="pohLotCut" data-id="' + l.id + '" data-k="' + i + '" title="도착지가 ' + esc(x.to) + '인 대를 모두 다른 \ud56d\ucc28로 떼기 (같은 날짜를 가져감)" tabindex="-1">다른 \ud56d\ucc28로 떼기</button>' : '') + '</div></div>';
  }
  return h;
}
var POH_INCO = [['DAP', 'DAP'], ['FCA', 'FCA']];
function pohIncoOf(l, c) { var m = /^\s*(DAP|FCA)\b/i.exec(l.pjInco || (l !== c ? c.pjInco : '') || ''); return m ? m[1].toUpperCase() : ''; }   // 안 골랐으면 P\u004f에 적힌 조건(예: "DAP (South Korea)")의 앞말   // 인코텀즈(사용자 12/19 밤 "운송 옆에 인코텀즈 넣자. dap 또는 fca") = \ud56d\ucc28마다 l.pjInco, 안 고르면 주황 "확인 필요"
function pohShipHtml(c, lots, live) {
  var self = !lots.length, rows = self ? [c] : lots, prev = null, M = pohMods(c, lots), n = Math.max(1, lots.length);
  var h = '<div class="pob pob2"><span class="pobl"><b class="pobn">2</b>선적<small>항차 · 배송</small></span><div class="pobc"><div class="polots"><span class="pon"><input class="pgi ponin" data-fk="pohn-' + c.id + '" data-id="' + c.id + '" data-c="pohLotN" value="' + n + '" inputmode="numeric" maxlength="2" aria-label="몇 \ud56d\ucc28 (숫자를 바꾸면 \ud56d\ucc28 줄이 생기거나 빠짐)" title="몇 \ud56d\ucc28? 숫자를 바꾸면 아래 \ud56d\ucc28 줄이 생기거나 뒤에서부터 빠짐 (빠진 \ud56d\ucc28는 삭제한 것에 7일 보관)" spellcheck="false" autocomplete="off"' + pohRO(live) + '><span>\ud56d\ucc28</span></span>' +
    '<div class="trk polines" role="table" aria-label="\ud56d\ucc28 일정"><div class="poln poh0" role="row"><span></span><span>' + pohModLab(pohKindCur(c, lots)) + ' × 수량</span><span title="운송 해운 | 항공 · 인코텀즈(무역 조건) DAP | FCA (사용자 12/19 \ud56d\ucc28별로 고름)">운송 · 인코텀즈</span><span title="Shipping Date · 우리 공장(GST)에서 내보내는 날">공장(GST) 예상 출하일</span><span title="출하일부터 희망 도착일까지 (자동)"></span><span title="P\u004f 약속일 · Supplier Commitment Date">희망 도착일</span><span>도착지 <small>국가명 · 도시명 · 공장명 · 팹명</small></span></div>';
  rows.forEach(function (l, i) {
    var prom = pjDayOf(l.date), lv = live && !l.closed, W = pohRowWarn(l, i, prev), last = i === rows.length - 1, tail = last ? ' tl' : ''; prev = W.s;
    var cell = function (f) {
      var x = trkCell(l, f, lv, prom).replace('placeholder="미확인"', 'placeholder="' + POH_DEX[f] + '"').replace('class="trkin"', 'class="trkin' + (l[f] ? '' : ' z') + '"');
      if (f === 'pjShip') { x = x.replace(/<span class="trkb dd"[^>]*>[^<]*<\/span>/, '').replace('data-f="pjShip">', 'data-f="pjShip">' + pohShipLeft(l)); var wh = l.pjShipDone ? '' : pohShipWarn(W); if (wh) x = x.replace(/<\/div>\s*$/, wh + '</div>').replace('class="trkc', 'class="trkc haswarn'); }   // 경고 = 출하일 칸 바로 아래(12/19 밤 사용자 "왜 빨간 글씨? 경고 문구를 바로 아래에")   // 수주 110: 출하 완료면 요일 · 순서 경고는 끝난 일
      if (l[(POH_DONE[f] || [])[0]]) x = x.replace('class="trkin', 'class="trkin podn').replace(/(<input class="trkin podn[^>]*?) title="[^"]*"/, '$1').replace('<input class="trkin podn', '<input title="' + POH_DONE[f][1] + ' (우클릭 → 예상으로 되돌리기)" class="trkin podn').replace(/<\/div>\s*$/, '<span class="powu podnl" role="note">' + POH_DONE[f][1] + '</span></div>').replace(/class="trkc(?! haswarn)/, 'class="trkc haswarn');   // 완료 = 초록 칸 + ✓ (칸 폭 그대로) + 칸 바로 밑 초록 글 "출하 완료"(12/20 사용자 "출하완료 글씨도 적어줘")
      if (f === 'date' && !l.pjArrDone) { var nt = pohDateNote(l, f); if (nt) x = x.replace(/<span class="trkb late" title="약속일이 지났는데[^"]*">지남<\/span>/, '').replace(/<\/div>\s*$/, nt + '</div>').replace(/class="trkc(?! haswarn)/, 'class="trkc haswarn'); }
      return x;   // 출하일 앞 남은 날(D-n), 늘 하나만. 뒤는 소요일 화살표
    };
    var SH = l.closed || l.pjShipDone ? null : pohShipTone(l);   // 출하 완료 = 남은 날 색 없음
    h += '<div class="trkr poln' + (i === 0 ? ' f' : '') + (last ? ' l' : '') + (l.closed && !c.closed ? ' closed' : '') + (W.sb && !l.pjShipDone ? ' shipbad' : '') + (l.pjShipDone ? ' shipdone' : '') + (SH ? ' sh-' + SH.k : '') + (ui.sel === l.id ? ' cur' : '') + '" role="row" data-id="' + l.id + '"' + (SH ? ' title="' + SH.t + '"' : '') + '>' +
      '<span class="potr"><button type="button" class="trkn' + pohLotTag(self ? '단일' : pohLotLab(l, i)) + '" data-a="goCase" data-id="' + (self ? c.id : l.id) + '" title="' + (self ? '\ud56d\ucc28를 나누지 않은 P\u004f (한 번에 출하)' : '이 \ud56d\ucc28 고르기 (왼쪽 목록과 같음)') + '" tabindex="-1">' + esc(self ? '단일' : pohLotLab(l, i)) + '</button></span>' +
      pohMQ(l, lv, self, M) + '<div class="trkc pomode" data-f="mode">' + pohPick(l, 'mode', l.mode || '', SHIPMODES, (self ? '' : pohLotLab(l, i) + ' ') + '운송 방식', lv) + '<span class="pomsep" aria-hidden="true">·</span>' + pohPick(l, 'pjInco', pohIncoOf(l, c), POH_INCO, (self ? '' : pohLotLab(l, i) + ' ') + '인코텀즈', lv) + '</div>' + cell('pjShip') + pohDaysCell(l) + cell('date') + pohDestCell(l, c, lv) + '<span class="powc"></span></div>' +
      (l.pjShipDone ? pohTkRow(l, lv, self ? '' : pohLotLab(l, i) + ' ') : '') + pohSplitRows(l, lv, tail);   // 출하 완료 = 바로 밑 하위 줄 "운송장"(수주 113)
  });
  return h + '</div></div>' + pohWarnHtml(c, lots) + pohCust(c, live) + '</div></div>' + pohSetupHtml(c, lots, live);   // Set-up = 3번 판(수주 110). 맨 아래 = 판매 구도 | Deliver to (12/20 사용자 "선적 제일 아랫부분에")
}
/* 출하일 남은 날 → 항차 행 색(사용자 12/19 "90~60일 초록, 60~30일 노랑, 30일 미만 빨강, 지나면 짙은 회색" · "그 행을 전부"):
 * 행 전체 아주 옅게 + 출하일 칸 한 단계 진하게 + 행 왼쪽 막대. 90일 넘게 남았거나 날짜를 못 읽으면 색 없음 */
/* 출하일까지 남은 기간(사용자 12/19 "출하일까지 남은 기간 어떻게 나타내 보자") = 출하일 바로 앞 "D-73"(오늘 기준, 당일 D-day, 지나면 D+5). 색 = 줄 색(90 · 60 · 30일)과 같은 계열 */
function pohShipLeft(l) {
  if (l.pjShipDone) return '';   // 완료 = D-n 대신 칸 자체가 초록 ✓(수주 110)
  var t = pohDayT(l.pjShip, false); if (!t || l.closed) return ''; var d = dayDiff(t, now());
  return '<span class="podd" title="' + (d < 0 ? '예상 출하일 ' + (-d) + '일 지남 · 출하했으면 우클릭 → 출하 완료로 표시' : '출하까지 ' + d + '일') + '">' + (d > 0 ? 'D-' + d : d === 0 ? 'D-day' : 'D+' + (-d)) + '</span>';
}
function pohShipTone(l) {
  var t = pohDayT(l.pjShip, false); if (!t) return null; var d = dayDiff(t, now());
  if (d < 0) return { k: 'p', t: '출하일 지남 (' + (-d) + '일 전)' };
  if (d < 30) return { k: 'r', t: '출하까지 ' + d + '일 (30일 미만)' };
  if (d <= 60) return { k: 'y', t: '출하까지 ' + d + '일 (60~30일)' };
  if (d <= 90) return { k: 'g', t: '출하까지 ' + d + '일 (90~60일)' };
  return null;
}
/* 소요일(사용자 12/19 "총 소요일 자동으로 우측에, 저 일정이면 소요일이 얼마인지") = 희망 도착일 − 출하일. 날짜를 못 읽으면 빈칸 */
/* 희망 도착일 칸 밑 이유 글(12/19 밤 사용자 "희망일 지났네"): 이미 지난 날 = 빨간 "지난 날짜 D+n", 연도 안 쓰고 적어 다른 해로 읽었으면 노란 "연도 확인: 2027로 읽음" */
function pohDateNote(l, f) {
  var lo = trkLoose(l[f] || ''), h = '';
  if (lo && !lo.ap && !(f === 'date' && l.pjArrDone)) { var dd = dayDiff(lo.t, now()); if (dd < 0) h += '<span class="pown r" title="' + fmtYMD(lo.t) + ' = 오늘보다 ' + (-dd) + '일 전">지난 날짜 D+' + (-dd) + '</span>'; }
  var y = l.pjDy && l.pjDy[f]; if (y && lo && !lo.ap && new Date(lo.t).getFullYear() === y) h += '<span class="pown y" title="연도 없이 적어서 ' + y + '년으로 읽었어. 다르면 연도까지 적어 줘 (예: ' + (y - 1) + '.' + (new Date(lo.t).getMonth() + 1) + '.' + new Date(lo.t).getDate() + ')">연도 확인: ' + y + '로 읽음</span>';
  return h ? '<span class="powu" role="note">' + h + '</span>' : '';
}
function pohDayT(v, past) { if (!v) return 0; var dv = parseDateIn(String(v), now(), past), r = dv && parseRdd(dv); return r && !r.month ? r.t : 0; }
function pohDays(l) {
  var s = pohDayT(l.pjShip, false), e = pohDayT(l.date, false), src = 'date';   // 도착 예정 칸 뺌(사용자 12/19) → 희망 도착일 − 출하일
  if (!s || !e) return null; return { n: dayDiff(e, s), src: src };
}
/* 소요일 = 출하일 칸과 희망 도착일 칸 사이 가는 화살표 위 작은 "+42일"(사용자 12/19 "저따구로 적지 말고 예쁘게, 사이에 화살표 그어서 작게 +42일"). 날짜 없으면 화살표만 흐리게 */
var POH_MODEICO = {   // 소요일 위 작은 그림(12/20 사용자 "항공은 비행기, 해상은 배 그림, 색깔도 어울리게 슬쩍")
  air: '<svg class="poico" viewBox="0 0 16 16" aria-hidden="true"><path d="M14.2 7.1 9.4 6.6 6.9 2.2H5.6l1.2 4.3-3.2-.3L2.4 4.6H1.5l.6 3.4-.6 3.4h.9l1.2-1.6 3.2-.3-1.2 4.3h1.3l2.5-4.4 4.8-.5c.6-.1.9-.4.9-.9s-.3-.8-.9-.9z"/></svg>',
  sea: '<svg class="poico" viewBox="0 0 16 16" aria-hidden="true"><path d="M7.4 1.8h1.2v1.6h2.2l.6 3 1.9.6-1.6 4.4H4.3L2.7 7l1.9-.6.6-3h2.2zM6.3 4.6l-.3 1.5L8 5.5l2 .6-.3-1.5z"/><path d="M1.5 13.2c1 0 1.5-.6 2.2-.6s1.2.6 2.2.6 1.5-.6 2.1-.6 1.2.6 2.2.6 1.5-.6 2.1-.6 1.2.6 2.2.6" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg>'
};
function pohDaysCell(l) {
  var D = pohDays(l), md = l.mode === 'air' || l.mode === 'sea' ? l.mode : '';
  return '<div class="trkc podays' + (md ? ' m-' + md : '') + (D ? (D.n < 0 ? ' bad' : '') : ' z') + '" data-f="days" title="' + (D ? '출하일 → 희망 도착일 ' + D.n + '일' : '출하일과 희망 도착일을 날짜로 적으면 자동') + '"><span class="poarl">' + (md && D ? POH_MODEICO[md] : '') + (D ? (D.n >= 0 ? '+' : '') + D.n + '일' : '') + '</span><span class="poarw" aria-hidden="true"></span></div>';
}
/* P\u004f 전체 경고(선적 띠 아래): 모델별 항차 합 ≠ P\u004f 수량 · 항차 모델이 P\u004f에 없음(빨강), 맞으면 흐린 ✓ */
function pohWarnHtml(c, lots) {
  var R = [], ok = '';
  if (ui.pohMsg && ui.pohMsg.id === c.id) R.push(ui.pohMsg.t);
  if (lots.length && Array.isArray(c.pjMods) && c.pjMods.length) {
    var by = {}, ord = [], tp = 0, tl = 0, all = true;
    c.pjMods.forEach(function (x) { var k = pohKey(x.m), q = qtyBare(x.q); if (!k) return; if (!by[k]) { by[k] = { m: x.m, po: 0, poOk: true, lt: 0, ltOk: true, n: 0 }; ord.push(k); } if (/^\d+$/.test(q)) by[k].po += +q; else by[k].poOk = false; });
    var odd = [];   // 위 모델 목록에 없는 항차 모델
    lots.forEach(function (l, i) {
      var k = pohKey(l.model), q = qtyBare(l.qty); if (!k) return;
      if (!by[k]) { odd.push(pohLotLab(l, i) + ' ' + String(l.model).trim()); all = false; return; }
      by[k].n++; if (/^\d+$/.test(q)) by[k].lt += +q; else by[k].ltOk = false;
    });
    /* 문구(사용자 12/19 "무슨 말이야" → "워딩만 바꿔줘"): 같은 원인(이름이 다름)은 한 줄 "모델명 불일치: 3차 X ↔ 위 Y" */
    var lone = ord.filter(function (k) { return !by[k].n; });
    odd.forEach(function (t, j) { var k = lone[j]; R.push('모델명 불일치: ' + t + (k ? ' ↔ 위 ' + by[k].m : ' (위 모델 목록에 없음)')); });
    lone.slice(odd.length).forEach(function (k) { var x = by[k]; R.push(x.m + ' ×' + (x.poOk ? x.po : '?') + ': \ud56d\ucc28 줄이 없음'); all = false; });
    if (lone.length) all = false;
    ord.forEach(function (k) {
      var x = by[k];
      if (!x.n) { /* 위에서 씀 */ }
      else if (x.poOk && x.ltOk && x.po !== x.lt) { R.push(x.m + ': \ud56d\ucc28 합 ' + x.lt + '대 ≠ 판매 수량 ' + x.po + '대'); all = false; }
      else if (!x.poOk || !x.ltOk) all = false;
      tp += x.po; tl += x.lt;
    });
    if (all && ord.length) ok = '\ud56d\ucc28 합 ' + tl + '대 = 판매 수량 ' + tp + '대';
  }
  if (!R.length && !ok) return '';
  return '<div class="pow">' + R.map(function (t) { return '<span class="pown r">' + esc(t) + '</span>'; }).join('') + (ok ? '<span class="pown ok">✓ ' + esc(ok) + '</span>' : '') + '</div>';
}
/* Main Tool 띠 = 장비마다 작은 카드(사용자 12/19 "한 줄로 쭉 늘어놓으면 한눈에 안 들어와, 위아래로 섞어서 · 열 땐 열고 접을 땐 접게, 늘 접혀 있는 건 싫어 · 화면 끝까지 길게 X").
 * 카드 머리 한 줄 = [접기 ›] 장비명 · Process (접기 없음), 몸 = 이름표 | 값 두 열(가스 · 인렛 · 총 배기량 / 채널 · 연결 · 온도).
 * 기본은 펼침, 접은 카드만 이 기기에 기억(ui.sjf.mtf['P\u004f id:줄']). 카드 폭 = 내용만큼, 여러 개면 옆으로 놓다가 넘치면 다음 줄로. ↑↓ = 카드 안 위 · 아래 줄 */
var ICO_MTF = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
function pohFoldOn() { return false; }   // 접기 없음(사용자 12/19 "펼치기 접기 없애"). 내용은 늘 보임
ACT.pohToolFold = function (el, e) {
  if (e) e.stopPropagation(); var id = el.getAttribute('data-id'), k = id + ':' + el.getAttribute('data-k'); ui.sjf.mtf = ui.sjf.mtf || {};
  if (ui.sjf.mtf[k]) delete ui.sjf.mtf[k]; else ui.sjf.mtf[k] = 1; sjSaveUi(); render();
};
function pohFoldShift(c, i) {   // i번 카드를 뺐을 때 뒤 카드들의 접힘 기억을 한 칸씩 당김
  var F = ui.sjf.mtf; if (!F) return; var n = 0, k; for (k in F) { var m = k.indexOf(':'); if (k.slice(0, m) === c.id) n = Math.max(n, +k.slice(m + 1) + 1); }
  for (var j = i; j < n; j++) { if (F[c.id + ':' + (j + 1)]) F[c.id + ':' + j] = 1; else delete F[c.id + ':' + j]; }
  delete F[c.id + ':' + n]; sjSaveUi();
}
function pohToolSum(x, kd) {
  var a = [];
  if (kd === 'scr') { if (x.sp) a.push(x.sp); }   // 스크러버 사양은 모델 줄로 옮김
  else if (kd === 'chi') {
    var n = parseInt(x.ch, 10) || 0, T = (x.chT || []).slice(0, n || 12).filter(Boolean).map(function (v) { var lh = pohChSplit(v); return (lh.lo || '?') + '~' + (lh.hi || '?'); });
    if (x.s) a.push(x.s);   // 채널 사양은 칠러 모델 줄로 옮김
  } else if (x.s) a.push(x.s);
  return a.join(' · ');
}
function pohToolsHtml(c, live) {
  var T = pohTools(c), rows = T.length ? T : [{ t: '', p: '', s: '', ch: '' }], kd = pohKindOf(c), MM = pohMods(c, pohLots(c));
  var LK = rows.map(function (x) { var t = String(x.t || '').trim(); return t ? MM.filter(function (m) { return m.m && String(m.mt || '').trim() === t; }).map(function (m) { return m.m + (m.q ? ' ×' + m.q : ''); }).join(', ') : ''; });   // 물리는 GST 모델(기본 띠에서 고른 것)
  var h = '<div class="pob pob3"><span class="pobl">Main Tool</span><div class="pobc"><div class="potools" role="list" aria-label="Main Tool">';
  rows.forEach(function (x, i) {
    var L = function (n) { return 'Main Tool ' + (i + 1) + ' ' + n; }, own = function (f) { return live && ui.pohOwn === 'poht-' + c.id + '-' + i + '-' + f; };
    var fold = pohFoldOn(c, i), B = [], row = function (k, v, top) { B.push('<span class="potk' + (top ? ' top' : '') + '">' + k + '</span><span class="potv"' + (top ? '' : ' data-mr') + '>' + v + '</span>'); };
    if (kd === 'chi') {   // 칠러: Main Tool 카드 = 장비명 · Process · 공정만. 채널 수 · 연결 · 채널별 위치 · 온도 · 제어 · Switching · 확인 필요는 기본 띠 칠러 모델 줄 밑(사용자 12/19 밤 "온도 제어는 메인툴이 아니라 칠러")
      row('공정', pohPrcCell(c, i, x, L, own, live));
    } else if (kd === 'scr') {   // 스크러버 카드 = 장비명 · Process · 공정만(12/19 밤 사용자 "인렛은 스크러버에 있는 거 아님?" → 가스 · NF3 · 인렛 · 배기량은 기본 띠 스크러버 모델 줄 오른쪽). 공정 = 새 칸 sp(옛 s는 가스였음 → 모델 줄 처리 가스로 읽힘)
      row('공정', own('sp') ? pohIn(c, i, 'sp', x.sp, '공정 이름', 'pots', L('공정'), 'pohToolSet', 'poht', live) : !x.p && !x.sp ? pohWaitHtml(L('공정')) : pohSel(c, i, 'sp', x.sp || '', pohPrcOpts(x.p, c), '', 'pots', L('공정'), 'pohToolSet', 'poht', live, true));
    } else row('공정', pohPrcCell(c, i, x, L, own, live));
    var sum = fold ? pohToolSum(x, kd) : '', empty = !(x.t || x.p || (kd === 'scr' ? x.sp : x.s) || (kd === 'chi' && x.ch));
    h += '<div class="potl' + (empty ? ' z' : '') + (fold ? ' fold' : '') + '" role="listitem" aria-label="' + esc(x.t || 'Main Tool ' + (i + 1)) + '">' +
      '<div class="potch" data-mr>' +
      '<span class="pott pottro' + (String(x.t || '').trim() ? '' : ' need') + '" title="장비명은 위 기본 띠 &quot;→ 물리는 Main Tool&quot;에서만 고침" aria-label="' + esc(L('장비명')) + '">' + esc(String(x.t || '').trim() || '확인 필요') + '</span>' + pohSel(c, i, 'p', x.p, pohProcOrd(c), '예: ' + pohProcOrd(c)[0], 'potp', L('Process'), 'pohToolSet', 'poht', live) +
      (LK[i] ? '<span class="potln" title="이 장비에 물리는 GST 모델 (기본 띠에서 고름)"><span class="pjarr" aria-hidden="true">←</span>' + esc(LK[i]) + '</span>' : '') +
      (fold ? '<button type="button" class="potsum' + (sum ? '' : ' z') + '" data-a="pohToolFold" data-id="' + c.id + '" data-k="' + i + '" title="펼치기" tabindex="-1">' + esc(sum || '펼쳐서 적기') + '</button>' : '') +
      (live && T.length ? '<button type="button" class="pohx" data-a="pohToolDel" data-id="' + c.id + '" data-k="' + i + '" title="이 장비 빼기" aria-label="Main Tool ' + (i + 1) + ' 빼기" tabindex="-1">' + ICO.x + '</button>' : '') + '</div>' +
      (fold ? '' : '<div class="potcb">' + B.join('') + '</div>') + '</div>';
  });
  return h + (live ? '<button type="button" class="poadd" data-a="pohToolAdd" data-id="' + c.id + '" title="Main Tool 하나 더" aria-label="Main Tool 더하기">+</button>' : '') + pohChk(c, 'pjTools') + '</div></div></div>';
}
function pohHtml(c, open, live) {
  var lots = pohLots(c);
  return '<div class="poh" data-id="' + c.id + '">' + pohTop(c, lots, open, live) + pohShipHtml(c, lots, live) + '</div>';   // Main Tool 띠 없앰(12/19 밤 사용자 "메인툴 내용 위에 다 쓰는데 이거 밑에 왜 있는 거지?") → Process · 공정은 기본 띠 [물리는 Main Tool] 테두리 안
}

/* ── 키: 머리 안 칸(.pgi) = Enter · Tab 다음 칸, Shift = 앞 칸, ↑↓ = 같은 표 위 · 아래 줄, Esc = 원래 값. 순서 = 머리 → 줄 칸(textarea.apf)과 이어짐 ── */
function pohNavList(row) { return [].filter.call(row.querySelectorAll('textarea.apf, input.pgi, textarea.pgi, select.pgi, input.pgchk, input.fx, input.trkin'), function (x) { return x.offsetParent !== null && !x.closest('.apdet') && !x.readOnly && !x.disabled; }); }
function pohKeyOf(x) { return x.getAttribute('data-fk') ? '[data-fk="' + x.getAttribute('data-fk') + '"]' : sjFxKey(x); }
function pohVal(el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), k = parseInt(el.getAttribute('data-k'), 10), dc = el.getAttribute('data-c'); if (!c) return el.value;
  if (dc === 'pohModSet') { var mx = pohMods(c, pohLots(c))[k] || {}; return f === 'in' || f === 'ch' ? pohModSpecV(c, mx, f) : mx[f] || (/^(w|cap|x)$/.test(f) && typeof specVal === 'function' ? specVal(mx, f) : '') || ''; }   // Esc = 화면에 보이던 값(스펙 탭에서 따라온 값 포함)으로
  if (dc === 'pohToolSet') return ((pohTools(c)[k] || {})[f]) || '';
  if (dc === 'pohChSet') return ((pohTools(c)[k] || {})[f] || [])[parseInt(el.getAttribute('data-j'), 10)] || '';
  if (dc === 'pohChTSet') return pohChSplit(((pohTools(c)[k] || {}).chT || [])[parseInt(el.getAttribute('data-j'), 10)])[f] || '';
  if (dc === 'pohLotN') return String(Math.max(1, pohLots(c).length));
  if (dc === 'pohPoD') { var r = parseRdd(parseDateIn(c.pjPoD || '', now(), true) || ''); return r && !r.month ? pohWd(r.t) : c.pjPoD || ''; }
  if (dc === 'pohRfqD') { var rq = parseRdd(parseDateIn(c.pjRfqD || '', now(), true) || ''); return rq && !rq.month ? pohWd(rq.t) : c.pjRfqD || ''; }   // RFQ 접수일(64-rfq.js)
  if (el.tagName === 'SELECT') { var o0 = el.querySelector('option[selected]'); return o0 ? o0.value : ''; }   // 고르는 칸 Esc = 그린 때 고른 값(select엔 defaultValue가 없어 빈 칸으로 보이던 것)
  return el.defaultValue;
}
function pohVert(el, d) {
  var card = el.closest('.potl') || el.closest('.pomch'), f = el.getAttribute('data-f');
  if (card) {   // Main Tool 카드: 카드 안 위 · 아래 줄(같은 칸이 있으면 그 칸, 없으면 그 줄 첫 칸)
    var m = el.closest('[data-mr]'), M = [].slice.call(card.querySelectorAll('[data-mr]')), nm = m && M[M.indexOf(m) + d], qm = nm && (nm.querySelector('.pgi[data-f="' + f + '"]') || nm.querySelector('.pgi'));
    return qm ? qm.getAttribute('data-fk') : '';
  }
  var r = el.closest('[data-pgr]'); if (!r) return '';
  var R = [].slice.call((r.closest('.sudt') || r.parentNode).querySelectorAll('[data-pgr="' + r.getAttribute('data-pgr') + '"]')), n = R[R.indexOf(r) + d], q = n && n.querySelector('.pgi[data-f="' + f + '"]');
  return q ? q.getAttribute('data-fk') : '';
}
if (SJ) document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el || !el.classList || !el.classList.contains('pgi') || e.isComposing || e.keyCode === 229) return;
  var k = e.key;
  var isSel = el.tagName === 'SELECT';
  if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); escAt = Date.now(); el.value = pohVal(el); el.classList.remove('bad'); el.blur(); return; }
  if (isSel && (k === 'ArrowUp' || k === 'ArrowDown') && !e.altKey && !pohVert(el, k === 'ArrowUp' ? -1 : 1)) { e.preventDefault(); return; }   // 끝 줄에서 값이 몰래 바뀌지 않게
  if (!isSel && (k === 'ArrowUp' || k === 'ArrowDown') && !e.ctrlKey && !e.metaKey && !e.altKey) { txtArrow(el, e); e.stopPropagation(); return; }   // 고치는 중 ↑ ↓ = 글 안에서만(맨 앞 · 맨 끝, 수주 105 사용자 "HOME버튼처럼"). 칸 이동은 고른 칸 상태(위 window 처리)에서만
  if (k === 'F2') { if (isSel) return; e.preventDefault(); var n0 = el.value.length; try { el.setSelectionRange(n0, n0); } catch (x) {} return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  var row = el.closest('.apr') || el.closest('.sudet'), to = '', go = 0;   // Set-up 상세일정 창(65-sud.js) 안 = 창 안 칸 순서
  if (k === 'Enter' || k === 'Tab') go = e.shiftKey ? -1 : 1;
  else if (k === 'ArrowUp' || k === 'ArrowDown') { to = pohVert(el, k === 'ArrowUp' ? -1 : 1); if (!to) return; }
  else return;
  e.preventDefault(); e.stopPropagation();
  if (go && row) { var L = pohNavList(row), nx = L[L.indexOf(el) + go]; to = nx ? pohKeyOf(nx) : ''; } else if (to) to = '[data-fk="' + to + '"]';
  var fk = to && /^\[data-fk="([^"]+)"\]$/.exec(to), fn = CHG[el.getAttribute('data-c')];
  ui.focus = fk ? fk[1] : ''; try { if (fn) fn(el); } finally { ui.focus = ''; }
  var q = to && document.querySelector(to);
  if (q && q !== el) { focusQuiet(q); try { if (q.tagName === 'INPUT') q.select(); else { var n = q.value.length; q.setSelectionRange(n, n); } } catch (x) {} }
  else if (!q && document.activeElement === el) el.blur();
}, true);

/* 선적 띠 항차 줄 · #k 줄 우클릭 = 삭제하기(사용자 12/19 "우클릭 삭제 모르냐", 다른 곳과 같은 규칙).
 * 항차 = 삭제한 것에 7일 보관 + 뒤 번호 당김(1차 · 2차 …), #k = 그 대 하나를 빼고(대수 −1) #번호 당김. 둘 다 Ctrl+Z */
function pohRenum(L) {
  L.forEach(function (y, j) { var nm = String(y.name || '').trim(), m = /^(\d+)\s*차(.*)$/.exec(nm); y.order = j + 1; if (m && +m[1] - 1 !== j) y.name = (j + 1) + '차' + m[2]; touch('cases', y); });
}
if (SJ && typeof document !== 'undefined') document.addEventListener('contextmenu', function (e) {
  var r = e.target && e.target.closest && e.target.closest('.poh .poln[data-id]:not(.poh0)'); if (!r || ui.linkFrom || ui.modal) return;
  var l = IX.cs[r.getAttribute('data-id')], o = l && IX.cs[l.parent]; if (!l || !o || !isLot(l) || l.del || o.closed) return;   // 항차를 안 나눈 P\u004f 줄 = P\u004f 메뉴 그대로
  var t = e.target; if ((t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && t.selectionStart !== t.selectionEnd) return;   // 글을 골라 둔 칸은 브라우저 메뉴(복사 등)
  e.preventDefault(); e.stopPropagation();
  var k = r.classList.contains('posub') ? parseInt(r.getAttribute('data-k'), 10) : -1, z = window.ZM || 1;
  ui.menu = false; ui.pop = { type: 'pohlot', id: l.id, k: k >= 0 ? k : -1, x: Math.max(8, Math.min(e.clientX, window.innerWidth - 240 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 80 * z)) };
  render();
}, true);
function pohLotPop(P) {
  var l = IX.cs[P.id], o = l && IX.cs[l.parent]; if (!l || !o) return '';
  var i = lotsOfOrder(o).indexOf(l), nm = pohLotLab(l, i) + (P.k >= 0 ? ' #' + (P.k + 1) : ' ' + String(l.model || '').trim());
  return '<div class="pop blkpop" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(nm.trim()) + '</div>' +
    '<button class="pdel" data-a="pohLotDel" data-id="' + l.id + '" data-k="' + P.k + '">삭제하기 <span class="mut">(' + (P.k >= 0 ? 'Ctrl+Z' : 'Ctrl+Z · 7일 보관') + ')</span></button></div>';
}
function pohLotDelEls(id, k) {
  var q = function (sel) { return [].slice.call(document.querySelectorAll(sel)); };
  if (k >= 0) return q('.poh .posub[data-id="' + id + '"][data-k="' + k + '"]');
  return q('.poh .poln[data-id="' + id + '"]').concat(q('.rail .ri[data-id="' + id + '"]'), q('.bd .crow[data-id="' + id + '"]'));
}
ACT.pohLotDel = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var l = IX.cs[el.getAttribute('data-id')], k = parseInt(el.getAttribute('data-k'), 10), o = l && IX.cs[l.parent]; if (!l || !o || !isLot(l) || l.del) { render(); return; }
  var L = lotsOfOrder(o), i = L.indexOf(l), lab = pohLotLab(l, i);
  if (k >= 0) {
    var q = pjN(qtyBare(l.qty)); if (k >= q) { render(); return; }
    change(function () {
      var old = { model: String(l.model || '').trim(), qty: qtyBare(l.qty) }, S = (l.pjSets || []).slice(0, q); while (S.length < q) S.push({ to: '', nt: '' });
      S.splice(k, 1); l.qty = String(q - 1); l.pjSets = S.map(function (x) { return Object.assign({}, x); });
      if (q - 1 < 2) { l.pjSplit = ''; if (S[0] && String(S[0].to || '').trim()) l.dest = String(S[0].to).trim(); }
      pohLotRename(l, i, old); touch('cases', l);
    }, '지웠어: ' + lab + ' #' + (k + 1) + ' (Ctrl+Z로 되돌리기)');
    return;
  }
  change(function () {
    trashMark('cases', l, l.id, now()); pohRenum(L.filter(function (x) { return x !== l; }));
    if (ui.sel === l.id) ui.sel = ''; if (ui.only === l.id) ui.only = ''; ui.trashHot = Date.now();
  }, '지웠어: ' + lab + ' (Ctrl+Z로 되돌리기 · 7일 보관)');
};

/* ── 엑셀 칸처럼(사용자 12/19 "클릭 안 하고 내용 안 적을 때는 방향키로 이 칸 저 칸 왔다 갔다" · "다 쓰고 Enter 누르면 다시 방향키로" · "엑셀 셀들처럼") ──
 * P/O 머리 칸은 두 상태: 고르기(키로 옴 · Enter · Tab 뒤) = ←→↑↓로 옆 · 위아래 칸(화면에 보이는 자리 기준), 글을 치면 그 칸에 씀(고르기 땐 글 전체가 골라져 있어 바로 바뀜)
 * 고치기(마우스로 누름 · F2 · 글 치는 중) = 방향키는 글 안에서, Enter = 저장하고 다음 칸(고르기), Esc = 쓰던 것 버리고 그 칸 고르기. 고르기 상태 칸 = 띠 색 두꺼운 테 */
var pohEd = null;
function pohCellOf(t) { return t && t.closest && t.closest('.poh') && t.matches && t.matches('input.pgi, textarea.pgi, select.pgi, input.trkin, textarea.apf') ? t : null; }
function pohEdit(el) { pohEd = el; if (el && el.classList) el.classList.remove('pnav'); if (el && document.activeElement === el && typeof dateEditStrip === 'function') dateEditStrip(el); }   // 고치기 시작 = 날짜 칸은 요일 빼고(53-dates)
function pohGeo(el, d) {
  var box = el.closest('.poh'); if (!box) return null;
  var L = [].filter.call(box.querySelectorAll('textarea.apf, input.pgi, textarea.pgi, select.pgi, input.trkin'), function (x) { return x !== el && x.offsetParent !== null && !x.readOnly && !x.disabled; });
  var r = el.getBoundingClientRect(), best = null, bs = Infinity;
  L.forEach(function (x) {
    var b = x.getBoundingClientRect(), s;
    if (d === 'l' || d === 'r') {
      var ov = Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top); if (ov < Math.min(r.height, b.height) * 0.5) return;
      var dx = d === 'r' ? b.left - r.right : r.left - b.right; if (dx < -2) return; s = dx;
    } else {
      var dy = d === 'd' ? b.top - r.bottom : r.top - b.bottom; if (dy < -2) return;
      s = Math.round(dy / 8) * 100000 + Math.abs(b.left - r.left);   // 가장 가까운 줄 → 그 줄에서 왼쪽 끝이 가장 가까운 칸(같은 칸 줄)
    }
    if (s < bs) { bs = s; best = x; }
  });
  if (!best && (d === 'l' || d === 'r')) {   // 그 줄 끝이면 앞 · 다음 칸(다음 줄로 이어짐)
    var A = [].filter.call(box.querySelectorAll('textarea.apf, input.pgi, textarea.pgi, select.pgi, input.trkin'), function (x) { return x.offsetParent !== null && !x.readOnly && !x.disabled; });
    best = A[A.indexOf(el) + (d === 'r' ? 1 : -1)] || null;
  }
  return best;
}
function pohNavTo(q) {
  if (!q) return; focusQuiet(q); q.classList.add('pnav');
  try { if (q.tagName !== 'SELECT') q.select(); } catch (x) {}
}
if (SJ && typeof window !== 'undefined') {
  document.addEventListener('mousedown', function (e) { var t = pohCellOf(e.target); if (t) pohEdit(t); }, true);
  document.addEventListener('input', function (e) { var t = pohCellOf(e.target); if (t && t.tagName !== 'SELECT') pohEdit(t); }, true);
  document.addEventListener('focusin', function (e) {   // 키로 온 칸 = 고르기: 글 전체를 골라 둠(치면 바로 바뀜). 다른 처리가 커서를 끝으로 옮겨도 뒤에서 다시 고름
    var t = pohCellOf(e.target); if (!t || t === pohEd) return; t.classList.add('pnav');
    if (t.tagName !== 'SELECT') setTimeout(function () { if (document.activeElement === t && t !== pohEd) try { t.select(); } catch (x) {} }, 0);
  });
  document.addEventListener('focusout', function (e) { var t = pohCellOf(e.target); if (t) { t.classList.remove('pnav'); if (t === pohEd) pohEd = null; } });
  window.addEventListener('keydown', function (e) {
    var el = pohCellOf(e.target); if (!el || e.isComposing || e.keyCode === 229) return;
    if (e.key === 'F2' && el.tagName !== 'SELECT') { e.preventDefault(); e.stopPropagation(); pohEdit(el); var n = el.value.length; try { el.setSelectionRange(n, n); } catch (x) {} return; }   // F2 = 고치기(글 끝에 커서)
    if (e.key === 'Escape' && el === pohEd && el.tagName !== 'SELECT') {   // 고치다 Esc = 쓰던 것 버리고 그 칸 고르기 상태로(엑셀처럼). 고르기 상태에서 Esc = 칸에서 나감
      e.preventDefault(); e.stopPropagation(); el.value = el.defaultValue; el.classList.remove('bad'); pohEd = null; el.classList.add('pnav'); try { el.select(); } catch (x) {} return;
    }
    /* "직접 입력"이 있는 고르는 칸에서 글자를 치면 = 그 글자부터 바로 글 칸(엑셀처럼, 첫 글자가 사라지지 않게) */
    if (el.tagName === 'SELECT' && e.key && e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey && el.querySelector('option[value="' + POH_OWN + '"]')) {
      e.preventDefault(); e.stopPropagation(); var ch = e.key, fk = el.getAttribute('data-fk');
      el.value = POH_OWN; el.dispatchEvent(new Event('change', { bubbles: true }));
      var q = document.querySelector('[data-fk="' + fk + '"]');
      /* 수주 104: 글 칸이 TEXTAREA(End-user · 고객사 등 apF)인 칸도 = 첫 글자 그대로. 예전엔 INPUT만 받아서 "Brown" → "rown"(12/20 사용자 "다시 한 번만 더 보이면… 그 어떤 칸에서든") */
      if (q && (q.tagName === 'INPUT' || q.tagName === 'TEXTAREA')) { if (document.activeElement !== q) q.focus(); q.value = ch; pohEdit(q); try { q.setSelectionRange(1, 1); } catch (x) {} q.dispatchEvent(new Event('input', { bubbles: true })); }
      return;
    }
    if (el === pohEd || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var d = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' }[e.key]; if (!d) return;
    e.preventDefault(); e.stopPropagation();
    var v = (d === 'u' || d === 'd') && el.classList.contains('pgi') ? pohVert(el, d === 'u' ? -1 : 1) : '', vq = v && document.querySelector('[data-fk="' + v + '"]');   // 모델 줄 · Main Tool 카드 = 같은 칸 위 · 아래 줄(전과 같음)
    pohNavTo(vq || pohGeo(el, d));
  }, true);
}
/* 칸 폭 = 글만큼: field-sizing을 모르는 브라우저(사파리 · 파이어폭스 등)에서도 쓰는 동안 칸이 늘어 글이 안 잘림(12/19 밤 사용자 그림 "rown" 잘림) */
if (typeof document !== 'undefined' && !(window.CSS && CSS.supports && CSS.supports('field-sizing', 'content'))) document.addEventListener('input', function (e) {
  var el = e.target; if (el && el.tagName === 'INPUT' && el.classList.contains('pgi') && el.type !== 'checkbox') el.size = Math.max(2, (el.value || el.placeholder || '').length + 1);
  else if (el && el.tagName === 'TEXTAREA' && el.classList.contains('pota')) el.cols = Math.max(6, Math.min(40, (el.value || el.placeholder || '').length + 1));
}, true);
/* 쓰는 동안 글 칸이 글보다 좁아 앞 글이 잘려 보이던 것(12/19 밤 사용자 그림 "rown") = field-sizing을 못 쓰는 브라우저에서도 칸이 글만큼 늘어남 */
document.addEventListener('input', function (e) {
  var t = e.target; if (!t || t.tagName !== 'INPUT' || !t.hasAttribute('size') || !t.closest || !t.closest('.poh')) return;
  var w = 0; String(t.value || t.placeholder || '').split('').forEach(function (ch) { w += ch.charCodeAt(0) > 0x2e80 ? 2 : 1; });
  t.size = Math.max(2, w + 1);
}, true);

/* ── 출하 · 도착 = 예상 | 완료 (수주 110, 12/20 사용자 "이런 건 예상 출하일이 아니라 컨펌됐어 출하가 · 다르게 구분 · 출하일도 예상 출하일로 · 그리고 희망 도착일") ──
 * 이름표 = "공장(GST) 예상 출하일" · "희망 도착일". 칸 우클릭 "출하 완료로 표시" / "도착 완료로 표시" ↔ "예상으로 되돌리기"(저절로 완료 처리 안 함).
 * 완료 = 날짜 앞 초록 ✓ 딱지(D-n 대신), 남은 날 색 · 요일 경고 · 지난 날짜 경고 없음. 저장 = l.pjShipDone · l.pjArrDone ('1', 더하기만) */
var POH_DONE = { pjShip: ['pjShipDone', '출하 완료'], date: ['pjArrDone', '도착 완료'] };
function pohDoneChip(f) { var D = POH_DONE[f]; return '<span class="podone" title="' + D[1] + ' (우클릭 → 예상으로 되돌리기)"><i aria-hidden="true">✓</i>' + D[1] + '</span>'; }
function pohDoneCtx(t) {
  var tk = t && t.closest && t.closest('.poh .powb[data-id]'); if (tk) { var ok = IX.cs[tk.getAttribute('data-id')]; return ok && !ok.del ? { id: ok.id, f: 'trk', on: false } : null; }   // 운송장 줄 = "트래킹 안내 복사"(수주 113)
  var cell = t && t.closest && t.closest('.poh .poln[data-id]:not(.poh0) .trkc[data-f="pjShip"], .poh .poln[data-id]:not(.poh0) .trkc[data-f="date"]'); if (!cell) return null;
  var r = cell.closest('.poln[data-id]'), o = r && IX.cs[r.getAttribute('data-id')], f = cell.getAttribute('data-f'); if (!o || o.closed || o.del) return null;
  var on = !!o[POH_DONE[f][0]]; if (!on && !String(o[f] || '').trim()) return null;   // 날짜가 비면 완료 표시 안 띄움(빈 칸 = 느낌표 메뉴만)
  return { id: o.id, f: f, on: on };
}
function pohDoneBtn(D) { if (D.f === 'trk') return '<button type="button" class="pdone tkcp" data-a="pohTkCopy" data-id="' + esc(D.id) + '">트래킹 안내 복사</button>'; var L = POH_DONE[D.f]; return '<button type="button" class="pdone' + (D.on ? '' : ' on') + '" data-a="pohDone" data-id="' + esc(D.id) + '" data-f="' + D.f + '" data-v="' + (D.on ? '0' : '1') + '">' + (D.on ? '예상으로 되돌리기' : '<i aria-hidden="true">✓</i>' + L[1] + '로 표시') + '</button>'; }
function pohDoneInject(h, P) { return h ? h.replace(/^(<div class="pop[^>]*>)(<div class="ph[^>]*>[\s\S]*?<\/div>)?/, function (m) { return m + pohDoneBtn(P.done); }) : '<div class="pop blkpop donepop" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px">' + pohDoneBtn(P.done) + '</div>'; }
function pohDoneMenu(e, D) {   // 50-bang 우클릭(빈 칸 느낌표)이 먼저 봄 → 날짜가 적힌 칸은 여기로. 항차 줄이면 그 줄 삭제하기 메뉴 맨 위에 한 줄
  e.preventDefault(); e.stopImmediatePropagation();
  var o = IX.cs[D.id], po = o && IX.cs[o.parent], z = window.ZM || 1, base = o && po && isLot(o) && !po.closed ? { type: 'pohlot', id: o.id, k: -1 } : { type: 'done' };
  ui.menu = false; ui.pop = Object.assign(base, { x: Math.max(8, Math.min(e.clientX, window.innerWidth - 240 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 120 * z)), done: D });
  render();
}
ACT.pohDone = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), D = POH_DONE[f], on = el.getAttribute('data-v') === '1'; if (!o || o.closed || !D) { render(); return; }
  change(function () { if (on) o[D[0]] = '1'; else delete o[D[0]]; touch('cases', o); }, (on ? D[1] + '로 표시했어' : '예상으로 되돌렸어') + ' (Ctrl+Z로 되돌리기)');
};

/* ── 3 Set-up (수주 110, 12/20 사용자 "1월 초에 누구 출장 셋업 있다잖아. 그것도 추가해 봐") ──
 * 장비가 도착한 다음 = 현장 설치 지원. 선적 줄 끝에 칸을 더하면 1280에서 넘쳐서(이미 꽉 참) 기본 · 선적 다음 3번 판으로 따로: 항차마다 한 줄
 * [n항차] 시기(날짜든 "1월 초"든 글 그대로) · 지원 팀(글로벌CS팀 · 예전에 직접 적은 팀 · 직접 입력, 수주 112) · 인원(글) · 상태(예정 | 완료). 빈 칸 = 빨간 느낌표. 값은 사용자가 적음(자동으로 안 채움)
 * 저장 = 항차(없으면 P\u004f) l.suWhen · suTeam · suPpl · suSt (더하기만) */
var POH_SUST = [['plan', '예정'], ['done', '완료']];
function pohSuTeams() { return ['글로벌CS팀']; }   // 12/20 사용자 "지원팀은 글로벌CS팀 직접입력 넣어" → 글로벌CS팀 + 직접 입력한 팀(기억, pohOwnOpts) + 직접 입력. 업무 분장 팀은 안 씀
function pohSetupHtml(c, lots, live) {
  var self = !lots.length, rows = self ? [c] : lots, T = pohSuTeams();
  var h = '<div class="pob pobsu"><span class="pobl"><b class="pobn">3</b>Set-up<small>현장 설치 지원</small></span><div class="pobc"><div class="trk posu" role="table" aria-label="Set-up">' +
    '<div class="posur posuh" role="row"><span></span><span>시기</span><span>인원</span><span>상태</span><span></span></div>';   // 12/20 사용자 "시기 인원 상태만 띄우고 나머진 다 상세일정으로" → 지원 팀은 상세일정 창 안
  rows.forEach(function (l, i) {
    var lv = live && !l.closed, lab = self ? '단일' : pohLotLab(l, i), L = function (n) { return lab + ' Set-up ' + n; }, fk = function (f) { return 'posu-' + l.id + '-0-' + f; };
    var inp = function (f, ph, cls) { return pohTa(l, 0, f, l[f] || '', ph, cls, L(cls === 'posuw' ? '시기' : cls === 'posut' ? '지원 팀' : '인원'), 'pohSuSet', 'posu', lv); };   // 글 칸 = 줄바꿈 칸(긴 글 안 잘림, 12/20 상시)
    var st = pohSel(l, 0, 'suSt', l.suSt || '', POH_SUST.map(function (x) { return x[0]; }), '', 'posus' + (l.suSt === 'done' ? ' done' : ''), L('상태'), 'pohSuSet', 'posu', lv, false, function (v) { return (POH_SUST.filter(function (x) { return x[0] === v; })[0] || [v, v])[1]; });
    h += '<div class="posur' + (l.suSt === 'done' ? ' done' : '') + '" role="row" data-id="' + l.id + '"><span class="posun">' + esc(lab) + '</span>' +
      '<span class="posuc">' + inp('suWhen', '예: 1월 초 · 2027.1.12', 'posuw') + '</span><span class="posuc">' + sudBoardPpl(l, lv, L) + '</span><span class="posuc">' + st + '</span><span class="posuc posudc">' + sudBoardLink(l) + '</span></div>';
  });
  return h + '</div></div></div>';
}
/* ── 운송장 · 트래킹(수주 113, 12/20 사용자 "확정되면 트래킹 번호 공유해야 되나 봐 · 어디다 적지", 고객 메일 그림 = MAWB · HAWB · 추적 링크) ──
 * 출하 완료로 표시한 항차 바로 밑 하위 줄(가지 선 · 한 단계 작은 글씨). 항공 = 운송사 · MAWB · HAWB, 해운 = 선사 · B/L 번호. 운송 방식을 안 골랐으면 안내 글만.
 * 번호를 적으면 옆에 "추적 ↗"(운송사별 주소 틀 POH_TRK, 틀이 없는 운송사는 검색), "안내 복사" = 메일에 붙일 글(우클릭에도). 빈 칸 = 빨간 느낌표(50-bang 그대로).
 * 저장 = 항차(단일이면 P\u004f) l.pjCarr · pjMawb · pjHawb · pjBl (더하기만). 금주 변경사항 = 63-wk WK_CASE */
var POH_CARR = { air: ['DHL', 'FedEx', 'UPS'], sea: ['Maersk', 'MSC'] };
var POH_TRK = {   // 운송사 이름 → 추적 주소 틀({n} = 번호). 회사 · 고객 이름은 넣지 않음
  dhl: 'https://www.dhl.com/kr-ko/home/tracking.html?tracking-id={n}&submit=1',
  fedex: 'https://www.fedex.com/fedextrack/?trknbr={n}',
  ups: 'https://www.ups.com/track?tracknum={n}',
  maersk: 'https://www.maersk.com/tracking/{n}',
  msc: 'https://www.msc.com/en/track-a-shipment?trackingNumber={n}'
};
function pohTkInfo(l) {   // { mode, carr, no(추적에 쓸 번호), url, known(틀 있음), lines(안내 글) }
  var md = l.mode === 'sea' || l.mode === 'air' ? l.mode : '', carr = String(l.pjCarr || '').trim(), m = String(l.pjMawb || '').trim(), hb = String(l.pjHawb || '').trim(), bl = String(l.pjBl || '').trim();
  var no = md === 'sea' ? bl : (hb || m), t = POH_TRK[carr.toLowerCase().replace(/[^a-z]/g, '')];
  var url = !no ? '' : t ? t.replace('{n}', encodeURIComponent(no.replace(/\s+/g, ''))) : 'https://www.google.com/search?q=' + encodeURIComponent((carr ? carr + ' ' : '') + 'tracking ' + no);
  var L = [];
  if (md === 'air' && (m || hb)) L.push((m ? 'MAWB ' + m : '') + (hb ? (m ? ' (HAWB ' + hb + ')' : 'HAWB ' + hb) : ''));
  if (md === 'sea' && bl) L.push('B/L ' + bl);
  if (L.length && t) L.push('추적 - ' + carr + ': ' + url);
  return { mode: md, carr: carr, no: no, url: url, known: !!t, lines: L };
}
function pohTkRow(l, live, pre) {
  var md = l.mode === 'sea' || l.mode === 'air' ? l.mode : '', I = pohTkInfo(l), L = function (n) { return pre + n; };
  var cell = function (lab, html) { return '<span class="potkf"><span class="potkl">' + lab + '</span>' + html + '</span>'; };
  var h = '<div class="trkr poln powb" role="row" data-id="' + l.id + '"><span class="potr"></span><div class="powbc"><span class="powbt">운송장</span>';
  if (!md) h += '<span class="powbh">운송 방식(해운 | 항공)을 먼저 고르세요 ↑</span>';
  else {
    var cl = md === 'air' ? '운송사' : '선사';
    h += cell(cl, pohSel(l, 0, 'pjCarr', I.carr, POH_CARR[md], '', 'potkc', L(cl), 'pohTkSet', 'potk', live, true));
    if (md === 'air') h += cell('MAWB', pohIn(l, 0, 'pjMawb', l.pjMawb || '', '예: 000-00000000', 'potkn', L('MAWB'), 'pohTkSet', 'potk', live)) + cell('HAWB', pohIn(l, 0, 'pjHawb', l.pjHawb || '', '예: A000000', 'potkn', L('HAWB'), 'pohTkSet', 'potk', live));
    else h += cell('B/L 번호', pohIn(l, 0, 'pjBl', l.pjBl || '', '예: ABCD0000000', 'potkn', L('B/L 번호'), 'pohTkSet', 'potk', live));
    if (I.no) h += '<a class="potrk" href="' + esc(I.url) + '" target="_blank" rel="noopener noreferrer" title="' + esc(I.known ? I.carr + ' 추적 페이지 (새 창)' : '이 운송사 추적 주소는 앱에 없어서 검색으로 (새 창)') + '">추적' + (I.known ? '' : '(검색)') + ' ↗</a>' +
      '<button type="button" class="potkcp" data-a="pohTkCopy" data-id="' + l.id + '" title="메일에 붙일 글로 복사 (번호 · 추적 링크). 우클릭에도 있음" tabindex="-1">안내 복사</button>';
  }
  return h + '</div></div>';
}
CHG.pohTkSet = function (el) {
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), fk = el.getAttribute('data-fk'); if (!o || o.closed || !/^(pjCarr|pjMawb|pjHawb|pjBl)$/.test(f)) return false;
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  var v = keepLine(el.value).trim();
  var wasOwn = ui.pohOwn === fk && el.tagName !== 'SELECT'; if (wasOwn) { ui.pohOwn = ''; if (v) pohOwnRec(f, v); }
  if (String(o[f] || '') === v) { if (wasOwn) render(); showSaved('[data-fk="' + fk + '"]', v); return false; }
  change(function () { if (v) o[f] = v; else delete o[f]; touch('cases', o); });
  showSaved('[data-fk="' + fk + '"]', v); return true;
};
ACT.pohTkCopy = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var o = IX.cs[el.getAttribute('data-id')]; if (!o) { render(); return; }
  var I = pohTkInfo(o); if (!I.lines.length) { render(); toast(I.mode ? '운송장 번호를 먼저 적어 줘' : '운송 방식(해운 | 항공)을 먼저 골라 줘'); return; }
  var t = 'Tracking 은 아래 URL에서 확인하실 수 있습니다.\n' + I.lines.join('\n'), ok = function () { toast('트래킹 안내를 복사했어 (메일에 붙여 넣기)'); };
  render();
  try { navigator.clipboard.writeText(t).then(ok, function () { wkCopyOld(t); ok(); }); } catch (x) { wkCopyOld(t); ok(); }
};
CHG.pohSuSet = function (el) {
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), fk = el.getAttribute('data-fk'); if (!o || o.closed || !/^(suWhen|suTeam|suPpl|suSt)$/.test(f)) return false;
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  var v = keepLine(el.value).trim(); if (f === 'suSt' && v && !/^(plan|done)$/.test(v)) v = '';
  var wasOwn = ui.pohOwn === fk && el.tagName !== 'SELECT'; if (wasOwn) { ui.pohOwn = ''; if (v) pohOwnRec(f, v); }   // 지원 팀 직접 입력 칸 = 줄바꿈 글 칸(TEXTAREA)이라 INPUT만 보면 기억이 안 됐음
  if ((f === 'suTeam' || f === 'suPpl') && Array.isArray(o.suCrew)) {   // 상세일정 줄이 있으면 판 칸 = 상세 첫 줄(같은 자료, 65-sud.js)
    var C = sudCrewW(o), cf = f === 'suTeam' ? 't' : 'n'; if (String(C[0][cf] || '') === v) { if (wasOwn) render(); showSaved('[data-fk="' + fk + '"]', v); return false; }
    change(function () { C[0] = Object.assign({}, C[0]); if (v) C[0][cf] = v; else delete C[0][cf]; o.suCrew = C; touch('cases', o); });
    showSaved('[data-fk="' + fk + '"]', v); return true;
  }
  if (String(o[f] || '') === v) { if (wasOwn) render(); showSaved('[data-fk="' + fk + '"]', v); return false; }
  change(function () { if (v) o[f] = v; else delete o[f]; touch('cases', o); });
  showSaved('[data-fk="' + fk + '"]', v); return true;
};

/* ───────── 업무 분장 탭 (수주 12/19 밤 사용자: "탭 하나 추가해. 업무 분장 … 이것도 전부 똑같이 적고 엔터 엔터" · "팀 적는 열이랑 내용 적는 란만 구분해줘") ─────────
 * 위쪽 크롬 탭 판 | 모듈 틀 | 업무 분장 (ui.tplView 2). 표 = 두 열뿐: 왼쪽 좁은 팀 열(색 다른 바탕) · 오른쪽 넓은 내용 열.
 * 자료 = meta().duty [{t: 팀, d: 맡은 일}] (처음엔 기본 세 줄을 보여 주기만, 처음 고칠 때 저장). 덧붙이기만 하는 칸.
 * 칸 규칙은 앱 전체와 같음: Enter = 저장 + 다음 칸(팀 → 내용 → 아래 줄 팀), Shift+Enter · Alt+Enter = 칸 안 줄바꿈, 다른 곳 누르면 저장, Esc = 취소,
 * ↑ ↓ = 위아래 줄(글 맨 앞 · 맨 끝에서), 맨 아래 "여기에 입력하세요" 줄에 쓰면 새 줄, 우클릭 · Ctrl+Enter · Ctrl+Shift+Enter = 위 · 아래 행 추가, 삭제하기, Ctrl+Z */
var DUTY0 = [{ t: '개발 1팀', d: '시스템' }, { t: '개발 2팀', d: '피지컬(몸통 · 장비)' }, { t: '개발 3팀', d: '전장' }];
function dutyList() { var m = meta();   // meta 기록이 없으면 여기서(고치기 전에) 만들어 둠 → Ctrl+Z가 기본 세 줄로 제대로 돌아감
  return (Array.isArray(m.duty) ? m.duty : DUTY0).map(function (x) { return { t: String(x && x.t || ''), d: String(x && x.d || '') }; }); }
function dutyPut(L) { var m = meta(); m.duty = L.map(function (x) { return { t: x.t || '', d: x.d || '' }; }); touch('meta', m); }
function dutyTab() { return '<button type="button" role="tab" class="ctab dutytab" data-a="dtView" data-tab="duty" aria-selected="' + (ui.tplView === 2) + '" title="팀마다 맡은 일">업무 분장</button>'; }
function dutyCell(i, g, v) {
  return '<textarea class="dutyin autoh' + (g === 't' ? ' dutyk' : '') + '" rows="1" data-fk="duty-' + i + '-' + g + '" data-i="' + i + '" data-g="' + g + '" data-c="dutySet" data-e="dutyEnt" data-nl="1" spellcheck="false" aria-label="' + (i + 1) + '번 줄 ' + (g === 't' ? '팀' : '맡은 일') + '">' + esc(v) + '</textarea>';
}
function dutyBoardHtml(cos) {
  var L = dutyList();
  var rows = L.map(function (x, i) { return '<div class="dutyr" role="row" data-i="' + i + '"><div class="dutyc n" role="rowheader">' + (i + 1) + '</div><div class="dutyc k" role="cell">' + dutyCell(i, 't', x.t) + '</div><div class="dutyc" role="cell">' + dutyCell(i, 'd', x.d) + '</div></div>'; }).join('');
  var nw = function (g) { return '<textarea rows="1" class="dutyin dutynewin autoh' + (g === 't' ? ' dutyk' : '') + '" data-fk="duty-new-' + g + '" data-g="' + g + '" data-e="dutyNew" placeholder="여기에 입력하세요" spellcheck="false" autocomplete="off" aria-label="새 줄 ' + (g === 't' ? '팀' : '맡은 일') + '"></textarea>'; };   // 수주 105: 긴 글 줄바꿈
  var body = '<section class="mgw dutyw"><div class="dutyt" role="table" aria-label="업무 분장">' + rows +
    '<div class="dutyr dutynew" role="row"><div class="dutyc n z" aria-hidden="true">' + (L.length + 1) + '</div><div class="dutyc k" role="cell">' + nw('t') + '</div><div class="dutyc" role="cell">' + nw('d') + '</div></div></div></section>' + spellBoxHtml();   // 아래 = 표기 규칙(57-spell.js)
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('duty')) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv dutyv' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + body + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
ACT.dtView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 2; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0;
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
/* 칸 저장: 같은 글이면 그대로 */
function dutySave(el) {
  var i = +el.getAttribute('data-i'), g = el.getAttribute('data-g'), v = keepText(el.value), L = dutyList();
  if (!L[i] || L[i][g] === v) return false;
  if (!document.contains(el) && L[i][g] !== el.defaultValue) return false;   // 줄이 지워지거나 끼워져 자리가 바뀐 뒤 늦게 온 저장(떠난 칸)은 다른 줄에 안 씀
  change(function () { L[i][g] = v; dutyPut(L); });
  return true;
}
CHG.dutySet = function (el) { if (!dutySave(el)) showSaved('[data-fk="' + el.getAttribute('data-fk') + '"]', dutyList()[+el.getAttribute('data-i')] ? dutyList()[+el.getAttribute('data-i')][el.getAttribute('data-g')] : ''); };
function dutyGo(fk) {
  ui.focus = fk; render(); ui.focus = '';
  var q = document.querySelector('[data-fk="' + fk + '"]'); if (q && document.activeElement !== q) { focusQuiet(q); }
  if (q) try { var n = q.value.length; q.setSelectionRange(n, n); } catch (x) {}
}
ENT.dutyEnt = function (el) {
  var i = +el.getAttribute('data-i'), g = el.getAttribute('data-g'), n = dutyList().length;
  var to = g === 't' ? 'duty-' + i + '-d' : i + 1 < n ? 'duty-' + (i + 1) + '-t' : 'duty-new-t';   // 팀 → 내용 → 아래 줄 팀(맨 아래면 새 줄)
  ui.focus = window.__noFocus ? '' : to;
  if (!dutySave(el) && !window.__noFocus) dutyGo(to);
};
ENT.dutyNew = function (el) {
  var g = el.getAttribute('data-g'), v = keepText(el.value).trim(); if (!v) return;
  var L = dutyList(), x = { t: '', d: '' }; x[g] = v; L.push(x); var i = L.length - 1;
  el.value = '';
  ui.focus = window.__noFocus ? '' : g === 't' ? 'duty-' + i + '-d' : 'duty-new-t';
  change(function () { dutyPut(L); }, '업무 분장에 한 줄을 넣었어 (Ctrl+Z로 되돌리기)');
};
function dutyAdd(i, below) {
  var L = dutyList(), at = Math.max(0, Math.min(L.length, below ? i + 1 : i));
  L.splice(at, 0, { t: '', d: '' }); ui.pop = null;
  ui.focus = 'duty-' + at + '-t';
  change(function () { dutyPut(L); });
}
function dutyDel(i) {
  var L = dutyList(); if (!L[i]) return; L.splice(i, 1); ui.pop = null;
  change(function () { dutyPut(L); }, '줄을 지웠어 (Ctrl+Z로 되돌리기)');
}
ACT.dutyAbove = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'duty') dutyAdd(ui.pop.i, false); };
ACT.dutyBelow = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'duty') dutyAdd(ui.pop.i, true); };
ACT.dutyDel = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'duty') dutyDel(ui.pop.i); };
function dutyPopHtml(p) {
  var x = dutyList()[p.i]; if (!x) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(x.t || (p.i + 1) + '번 줄') + '</div>' +
    '<button data-a="dutyAbove">위에 행 추가 <span class="mut">Ctrl+Shift+Enter</span></button><button data-a="dutyBelow">아래에 행 추가 <span class="mut">Ctrl+Enter</span></button>' +
    '<button class="pdel" data-a="dutyDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button></div>';
}
document.addEventListener('contextmenu', function (e) {
  var r = e.target.closest && e.target.closest('.dutyr[data-i]'); if (!r || ui.modal) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var a = document.activeElement; if (a && a.classList && a.classList.contains('dutyin') && a.getAttribute('data-c')) dutySave(a);
  var z = window.ZM || 1;
  ui.menu = false; ui.pop = { type: 'duty', i: +r.getAttribute('data-i'), x: Math.max(8, Math.min(e.clientX, window.innerWidth - 240 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 120 * z)) };
  render();
}, true);
/* Ctrl+Enter · Ctrl+Shift+Enter = 아래 · 위 행 추가, ↑ ↓ = 위아래 줄 같은 열(글 맨 앞 · 맨 끝에서) */
document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el || !el.classList || !el.classList.contains('dutyin') || e.isComposing || e.keyCode === 229) return;
  var nw = el.classList.contains('dutynewin'), g = el.getAttribute('data-g'), n = dutyList().length, i = nw ? n : +el.getAttribute('data-i');
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault(); e.stopPropagation();
    if (nw) { if (e.shiftKey && n) { dutyAdd(n - 1, true); } return; }
    dutySave(el); dutyAdd(i, !e.shiftKey); return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  var up = e.key === 'ArrowUp', dn = e.key === 'ArrowDown'; if (!up && !dn) return;
  if (txtArrow(el, e) !== 'edge') { e.stopPropagation(); return; }   // 수주 105(사용자 "HOME버튼처럼"): 먼저 글 안 맨 앞 · 맨 끝까지(여러 줄 = 줄 사이), 이미 거기일 때만 위 · 아래 칸
  var j = up ? i - 1 : i + 1; if (j < 0) return;
  var to = j >= n ? (nw ? '' : 'duty-new-' + g) : 'duty-' + j + '-' + g; if (!to) return;
  e.preventDefault(); e.stopPropagation();
  if (!nw) dutySave(el);
  dutyGo(to);
}, true);

/* ───────── 표기 규칙 (12/19 밤 사용자: 어떤 낱말은 늘 정한 표기로만, 대소문자가 하나라도 다르면 빨간 경고) ─────────
 * 규칙 = 사용자 자료 meta().spell [{w: 바른 표기}] (코드엔 낱말을 안 넣음). 넣는 곳 = 위쪽 탭 "업무 분장" 아래 "표기 규칙" 칸.
 * 검사 = 영문자 경계로 한데 붙은 낱말만(앞뒤가 영문자면 다른 낱말이라 안 봄, 한글 · 숫자 · 기호 옆은 잡음): 대소문자를 빼면 같은데 표기가 다르면
 * 칸에 빨간 테 + (쓰는 중 · 그 칸에 있을 때) 칸 바로 아래 빨간 글 "'alpha'는 소문자입니다!"(소문자 규칙) · "'X'로 적어 주세요"(그 밖).
 * 이미 저장된 글도 같은 빨간 테(그릴 때마다 훑음). 저절로 고치지는 않음, 저장도 막지 않음 */
function spellRules() { var m = meta(); return (Array.isArray(m.spell) ? m.spell : []).map(function (x) { return String(x && x.w || '').trim(); }).filter(Boolean); }
function spellRe(w) { return new RegExp('(^|[^A-Za-z])(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![A-Za-z])', 'gi'); }
function spellHit(v, R) {
  v = String(v || ''); R = R || spellRules(); if (!v || !R.length) return '';
  for (var i = 0; i < R.length; i++) { var re = spellRe(R[i]), m; while ((m = re.exec(v))) { if (m[2] !== R[i]) return R[i]; if (re.lastIndex === m.index) re.lastIndex++; } }
  return '';
}
function spellMsg(w) { return /[a-z]/.test(w) && w === w.toLowerCase() ? "'" + w + "'는 소문자입니다!" : "'" + w + "'로 적어 주세요"; }
function spellWarnFor(el) {   // 빨간 칸 바로 밑에 이유 글, 늘 보임(12/19 밤 사용자 "경고 문구를 바로 아래에")
  var n = el.nextElementSibling; if (n && n.classList.contains('spwarn')) n.remove();
  var w = el.classList.contains('spbad') && el.getAttribute('data-spw'); if (!w || !document.contains(el)) return;
  var s = document.createElement('span'); s.className = 'spwarn'; s.setAttribute('role', 'note'); s.textContent = spellMsg(w);
  el.insertAdjacentElement('afterend', s); s.style.left = el.offsetLeft + 'px'; s.style.top = (el.offsetTop + el.offsetHeight + 2) + 'px';
}
function spellMark(el, R) {
  var v = el.tagName === 'SELECT' ? (el.options[el.selectedIndex] || {}).text : el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' ? el.value : el.textContent;
  var w = el.classList.contains('spin') ? '' : spellHit(v, R);
  if (w) { el.classList.add('spbad'); el.setAttribute('data-spw', w); if (!el.title || el.getAttribute('data-sptitle')) { el.title = spellMsg(w); el.setAttribute('data-sptitle', '1'); } }
  else if (el.classList.contains('spbad')) { el.classList.remove('spbad'); el.removeAttribute('data-spw'); if (el.getAttribute('data-sptitle')) { el.removeAttribute('title'); el.removeAttribute('data-sptitle'); } }
  return w;
}
/* 그릴 때마다: 글 칸 · 고르는 칸 · 목록 이름 */
function spellScan(root) {
  var R = spellRules(); if (!R.length && !document.querySelector('.spbad')) return;
  [].forEach.call((root || document).querySelectorAll('input:not([type]),input[type="text"],textarea,select,.rail .ri .tx,.pott'), function (el) { spellMark(el, R); });
  [].forEach.call((root || document).querySelectorAll('.spwarn'), function (x) { var p = x.previousElementSibling; if (!p || !p.classList.contains('spbad')) x.remove(); });
  [].forEach.call((root || document).querySelectorAll('.spbad'), spellWarnFor);
}
if (typeof document !== 'undefined') {
  document.addEventListener('input', function (e) { var el = e.target; if (!el || !/^(INPUT|TEXTAREA)$/.test(el.tagName) || (el.type && !/^(text|search|textarea)$/.test(el.type))) return; spellMark(el); spellWarnFor(el); }, true);   // 수주 108: 글 칸(textarea)도 치는 동안 바로(새 줄 칸을 textarea로 바꾼 뒤 빠지던 것)
}
/* 규칙 칸(업무 분장 탭 아래): 한 줄 = 바른 표기 하나. Enter = 저장 + 다음 줄, 맨 아래 "여기에 입력하세요", 우클릭 삭제하기, Ctrl+Z */
function spellBoxHtml() {
  var L = spellRules();
  return '<section class="mgw spw"><h3 class="sph">표기 규칙 <small>여기 적은 낱말은 앱 어디서든 이 표기 그대로(대소문자가 다르면 빨간 경고)</small></h3><div class="spt" role="list" aria-label="표기 규칙">' +
    L.map(function (w, i) { return '<div class="spr" role="listitem" data-i="' + i + '"><span class="spno" aria-hidden="true">' + (i + 1) + '</span><textarea rows="1" class="spin autoh" data-fk="spell-' + i + '" data-i="' + i + '" data-c="spellSet" data-e="spellEnt" spellcheck="false" autocomplete="off" aria-label="표기 규칙 ' + (i + 1) + '">' + esc(w) + '</textarea></div>'; }).join('') +
    '<div class="spr spnew"><span class="spno z" aria-hidden="true">' + (L.length + 1) + '</span><textarea rows="1" class="spin spnewin autoh" data-fk="spell-new" data-e="spellNew" placeholder="여기에 입력하세요" spellcheck="false" autocomplete="off" aria-label="새 표기 규칙 (예: alpha)"></textarea></div></div></section>';
}
function spellPut(L) { var m = meta(); m.spell = L.filter(function (w) { return String(w || '').trim(); }).map(function (w) { return { w: String(w).trim() }; }); touch('meta', m); }
function spellSave(el) {
  var i = +el.getAttribute('data-i'), v = keepLine(el.value).trim(), L = spellRules();
  if (L[i] == null || L[i] === v || (!document.contains(el) && L[i] !== el.defaultValue)) return false;
  if (v) L[i] = v; else L.splice(i, 1);
  change(function () { spellPut(L); }); return true;
}
CHG.spellSet = function (el) { spellSave(el); };
ENT.spellEnt = function (el) {
  var i = +el.getAttribute('data-i'), n = spellRules().length, to = i + 1 < n ? 'spell-' + (i + 1) : 'spell-new';
  ui.focus = window.__noFocus ? '' : to; if (!spellSave(el) && !window.__noFocus) { render(); }
};
ENT.spellNew = function (el) {
  var v = keepLine(el.value).trim(); if (!v) return; var L = spellRules(); if (L.indexOf(v) >= 0) { el.value = ''; return; }
  L.push(v); el.value = ''; ui.focus = window.__noFocus ? '' : 'spell-new';
  change(function () { spellPut(L); }, '표기 규칙: ' + v + ' (Ctrl+Z로 되돌리기)');
};
ACT.spellDel = function (el, e) {
  if (e) e.stopPropagation(); var P = ui.pop; if (!P || P.type !== 'spell') return; var L = spellRules(); if (L[P.i] == null) return;
  L.splice(P.i, 1); ui.pop = null; change(function () { spellPut(L); }, '표기 규칙을 뺐어 (Ctrl+Z로 되돌리기)');
};
function spellPopHtml(p) {
  var w = spellRules()[p.i]; if (w == null) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(w) + '</div><button class="pdel" data-a="spellDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button></div>';
}
if (typeof document !== 'undefined') document.addEventListener('contextmenu', function (e) {
  var r = e.target.closest && e.target.closest('.spr[data-i]'); if (!r || ui.modal) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var z = window.ZM || 1; ui.menu = false; ui.pop = { type: 'spell', i: +r.getAttribute('data-i'), x: Math.max(8, Math.min(e.clientX, window.innerWidth - 240 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 100 * z)) };
  render();
}, true);

/* ───────── 한 번 적은 값 기억 · 글 칸 드롭다운 (수주 12/19 밤 사용자 "End-user에 AMAT을 한번 적으면 다음부터 어디서든 새로 추가하면 드롭다운에 뜨게") ─────────
 * 대상 = 반복해서 쓰는 이름 칸(End-user · Agent사 · 사이트/도착지 도시·공장·팹 · GST 모델명 · 비고). 고르는 칸(Main Tool · 공정 등)은 "직접 입력" 기억(55-pohead pohOwn)이 따로 함.
 * 목록 = 사용자가 직접 적고 저장한 값만(meta().own[k], 가져오기 파일 · 업체 이름에서 끌어오지 않음). 칸을 자동으로 채우지 않음: 누르면 목록만 뜨고, 고를 때만 들어감.
 * 쓰는 중 글로 걸러짐 · ↓↑ 고르기 · Enter 넣고 저장 · Esc 닫기 · 마우스로 누르기 · 줄 오른쪽 "삭제하기" = 목록에서만 뺌. */
var REM_F = { pjCountry: 'country', pjEndU: 'cust', pjAgent: 'cust', pjPlace: 'city', destCity: 'city', pjPlant: 'plant', dest: 'plant', pjFab: 'fab', destFab: 'fab' };
var REM_M = { m: 'model', x: 'note' };
function remKind(el) {
  if (!SJ || !el || !el.getAttribute || el.readOnly || el.disabled || !/^(INPUT|TEXTAREA)$/.test(el.tagName)) return '';
  var fk = el.getAttribute('data-fk') || '', f = el.getAttribute('data-f') || '';
  if (/^(apf|trk)-/.test(fk)) return REM_F[f] || '';
  var m = /^pohm-.+-\d+-(m|x)$/.exec(fk); return m ? REM_M[m[1]] : '';
}
function remRec(k, v) {
  v = String(v || '').replace(/\s+/g, ' ').trim(); if (!k || !v) return;
  var m = meta(), L = pohOwnList(k); if (L[0] && String(L[0].v) === v) return;
  L = L.filter(function (x) { return String(x.v).toLowerCase() !== v.toLowerCase(); }); L.unshift({ v: v, at: now() });
  m.own = Object.assign({}, m.own || {}); m.own[k] = L.slice(0, 60); touch('meta', m);
}
var remBox = null, remEl = null, remHi = -1, remVals = [];
function remHide() { if (remBox) remBox.style.display = 'none'; remEl = null; remHi = -1; remVals = []; }
function remShow(el) {
  var k = remKind(el); if (!k || (ui && ui.pop)) return remHide();   // 우클릭 메뉴가 떠 있으면 목록은 안 띄움(창 하나만, 12/20 사용자 그림)
  var q = String(el.value || '').trim().toLowerCase();
  var src = pohOwnList(k).map(function (x) { return String(x.v); }); if (k === 'model' && typeof specList === 'function') { var seen = {}; src = specList().map(function (x) { return x.m.trim(); }).concat(src).filter(function (v) { var l = v.toLowerCase(); if (!v || seen[l]) return false; seen[l] = 1; return true; }); }   // 모델명 = 제품 스펙 탭 모델 먼저
  var L = src.filter(function (v) { var l = v.toLowerCase(); return l !== q && (!q || l.indexOf(q) >= 0); }).slice(0, 10);
  if (!L.length) return remHide();
  if (!remBox) {
    remBox = document.createElement('div'); remBox.className = 'remlist'; remBox.setAttribute('role', 'listbox'); document.body.appendChild(remBox);
    remBox.addEventListener('mousedown', function (e) {
      e.preventDefault(); var b = e.target.closest('.remdel'), r = e.target.closest('.remr'); if (!r || !remEl) return;
      var v = remVals[+r.getAttribute('data-i')]; if (v == null) return;
      if (b) { var m = meta(), kk = remKind(remEl); m.own = Object.assign({}, m.own || {}); m.own[kk] = pohOwnList(kk).filter(function (x) { return String(x.v).toLowerCase() !== v.toLowerCase(); }); touch('meta', m); remShow(remEl); return; }
      remPick(remEl, v);
    });
  }
  remEl = el; remVals = L; if (remHi >= L.length) remHi = -1;
  remBox.innerHTML = '<div class="remh">예전에 적은 값</div>' + L.map(function (v, i) { return '<div class="remr' + (i === remHi ? ' on' : '') + '" role="option" data-i="' + i + '"><span class="remv">' + esc(v) + '</span><span class="remdel" title="목록에서만 빠짐 (이미 적힌 칸은 그대로)">삭제하기</span></div>'; }).join('');
  var r = el.getBoundingClientRect(); remBox.style.display = 'block';
  remBox.style.left = Math.max(4, Math.min(r.left, window.innerWidth - 240)) + 'px';
  var below = r.bottom + 2, h = remBox.offsetHeight; remBox.style.top = (below + h > window.innerHeight && r.top - h - 2 > 0 ? r.top - h - 2 : below) + 'px';
}
function remPick(el, v) {
  el.value = v; remHide(); remRec(remKind(el), v);
  el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));   // 고른 값 = 바로 저장(칸 저장 규칙 그대로)
}
if (typeof document !== 'undefined') {
  document.addEventListener('contextmenu', function () { remHide(); }, true);   // 우클릭 = 메뉴만, 예전에 적은 값 목록은 닫음
  document.addEventListener('focusin', function (e) { if (remKind(e.target)) { remHi = -1; remShow(e.target); } else remHide(); });
  document.addEventListener('focusout', function (e) { if (e.target === remEl) setTimeout(function () { if (document.activeElement !== remEl) remHide(); }, 0); });
  document.addEventListener('input', function (e) { if (remKind(e.target)) { remHi = -1; remShow(e.target); } });
  document.addEventListener('scroll', function () { if (remEl && remBox && remBox.style.display !== 'none') remShow(remEl); }, true);
  /* 저장할 때 기억: 사용자가 바꾼 값만(칸의 처음 값과 다를 때) */
  var remSave = function (el) { var k = remKind(el); if (k && el.value !== el.defaultValue) remRec(k, el.value); };
  document.addEventListener('change', function (e) { remSave(e.target); }, true);
  window.addEventListener('keydown', function (e) {
    var el = e.target; if (!remKind(el) || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    var open = remEl === el && remBox && remBox.style.display !== 'none' && remVals.length;
    if (open && e.key === 'ArrowDown') { e.preventDefault(); e.stopImmediatePropagation(); remHi = Math.min(remVals.length - 1, remHi + 1); remShow(el); return; }
    if (open && e.key === 'ArrowUp' && remHi >= 0) { e.preventDefault(); e.stopImmediatePropagation(); remHi--; remShow(el); return; }
    if (open && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); remHide(); return; }
    if (e.key === 'Enter' && !e.shiftKey) { if (open && remHi >= 0) { el.value = remVals[remHi]; } remSave(el); remHide(); }   // 고른 값을 넣고 원래 Enter(저장 + 다음 칸)
  }, true);
}

/* ───────── Major PJT 탭 (수주 12/20 사용자: "탭 하나 만들어서 Major PJT … 그냥 엑셀처럼 만들어놔. 그 탭은") ─────────
 * 위쪽 크롬 탭 (ui.tplView 4). 엑셀 한 장: 맨 위 머리 줄(열 이름도 고쳐 씀) + 왼쪽 줄 번호 + 칸.
 * 자료 = doc.meta 안 따로 된 기록 { id: 'pjt', cols: [열 이름], rows: [[칸 글]], w: [열 폭 px] }. 칸 글의 줄(\n) 하나 = 항목 하나.
 *   따로 둔 까닭: 가져오기 파일로 이 표만 합칠 때 다른 설정(meta) 기록과 부딪히지 않게(같은 id면 나중 것 하나만 남음).
 *   기본 내용 없음(공개 저장소라 실제 내용은 사용자 자료 · 가져오기 파일로만). 처음 고칠 때 기록이 생김.
 * 12/20 사용자 "안에 세부 내용들을 한 내용마다 전부 하나의 task 내용처럼, 엔터 치고 넘기고 한 것처럼" · "앞으로도 그 방식으로 추가할 거니까 여기에 입력하세요 나타나게":
 *   칸 = 항목 줄 목록(할 일 줄처럼 줄마다 따로) + 맨 아래 "여기에 입력하세요" 새 줄 칸(칸 폭 끝까지 밑줄, 늘 보임). ":"로 시작하는 줄 = 윗 항목의 하위 줄(들여 씀, 글은 그대로).
 *   12/20 (80) 사용자 "pjt에 한해서 여기에 입력하세요 숨기자. 너무 구분 안 된다 선들이" → 줄 사이 선 없음, 새 줄 칸은 평소 숨김 → "마우스 오버할 때 입력할 수 있게 나타나는 거" = 칸에 마우스를 올리거나 칸 안을 고르면 "여기에 입력하세요" + 밑줄.
 * 12/20 사용자 "customer, product, maintool, process, item, qty 제외한 모든 열의 모든 요소에 날짜를 전부 붙여놔. 지금 있는 건 오늘 날짜로":
 *   그 6개 열(이름으로 가림) 빼고 줄마다 날짜 = 줄 글 앞에 숨은 표시 PJT_DM + YYYY-MM-DD + PJT_DM(줄과 같이 움직임: 줄 · 행 · 열 추가/삭제 · 붙여 넣기 · Ctrl+Z).
 *   화면 = 줄 앞 회색 날짜 딱지(할 일 줄 날짜 딱지 .lnd 모양, 연도까지). 새로 쓰는 줄 = 쓴 날 자동. 날짜 없던 옛 자료(dv 없음) = 2026.12.20으로 읽음(사용자가 정한 날). 글 안 날짜는 안 건드림.
 * 조작(엑셀 셀 + 할 일 줄): 누르면 고른 상태(테만, pnav) → 글자를 치면 새로 씀 · F2 · 두 번 누르기 = 이어 씀.
 *   고른 상태: ↑↓ = 위아래 줄(칸 끝이면 위아래 행), ← → · Tab = 옆 칸, Enter = 아래 줄, Delete · Backspace = 그 줄 지움, Ctrl+C · X · V(엑셀 여러 칸 붙여 넣기), Ctrl+Z
 *   쓰는 중: Enter = 저장 + 다음 줄(새 줄 칸이면 저장하고 그 자리 연달아, 빈 채 Enter = 아래 행), Tab = 저장 + 오른쪽, Esc = 취소, ↑↓ = 저장 + 옮기기
 *   Ctrl+Enter · Ctrl+Shift+Enter = 아래 · 위 행 추가. 우클릭: 줄 = 위/아래 줄 추가 · 하위 줄로 · 삭제하기, 줄 번호 = 행, 머리 = 열(지울 범위 빨간 테 미리 보기)
 *   맨 아래 빈 행에 쓰면 새 행. 머리 오른쪽 끝을 끌면 열 폭, 두 번 누르면 글에 맞춤. 머리 줄 · 줄 번호 · 첫 열은 굴려도 그 자리 */
var PJT_W0 = 120, PJT_WMIN = 36, PJT_WMAX = 900, PJT_NC0 = 8;
function pjtRec() { for (var i = 0; i < doc.meta.length; i++) if (doc.meta[i].id === 'pjt' && !doc.meta[i].del) return doc.meta[i]; return null; }
function pjtData() {
  var r = pjtRec(), cols = r && Array.isArray(r.cols) && r.cols.length ? r.cols.map(function (x) { return String(x == null ? '' : x); }) : Array.apply(null, Array(PJT_NC0)).map(function () { return ''; });
  var n = cols.length, rows = (r && Array.isArray(r.rows) ? r.rows : []).map(function (R) { R = Array.isArray(R) ? R : []; var o = []; for (var c = 0; c < n; c++) o.push(String(R[c] == null ? '' : R[c])); return o; });
  var w = cols.map(function (x, c) { var v = r && Array.isArray(r.w) ? +r.w[c] : 0; return v >= PJT_WMIN ? Math.min(PJT_WMAX, v) : PJT_W0; });
  if (!(r && r.dw)) w = w.map(function (x, c) { return pjtDated(cols, c) ? Math.min(PJT_WMAX, x + PJT_DW) : x; });   // 날짜 딱지가 붙은 열 = 딱지 폭만큼 한 번 넓힘(글 칸 폭은 그대로, 12/20 사용자 "무조건 좌측으로")
  if (!(r && r.dv)) rows.forEach(function (R) { R.forEach(function (v, c) { if (v && pjtDated(cols, c)) R[c] = pjtLines(v).map(function (x) { return x && !pjtLn(x).d ? pjtLnMk(PJT_D0, x) : x; }).join('\n'); }); });   // 날짜 붙기 전 자료 = 사용자가 정한 날(12/20)
  return { cols: cols, rows: rows, w: w };
}
/* 줄 날짜: 숨은 표시로 줄 글 앞에. 6개 열(이름)은 날짜 없음 */
var PJT_DM = '\uE000', PJT_D0 = '2026-12-20', PJT_DW = 72, PJT_NODATE = /^(customer|product|main\s*tool|process|item|qty\.?)$/i;
function pjtDated(cols, c) { return !PJT_NODATE.test(String(cols[c] || '').trim()); }
function pjtLn(x) { var m = /^\uE000(\d{4}-\d{2}-\d{2})\uE000([\s\S]*)$/.exec(String(x)); return m ? { d: m[1], t: m[2] } : { d: '', t: String(x) }; }
function pjtLnMk(d, t) { return d ? PJT_DM + d + PJT_DM + t : t; }
function pjtToday() { return ymd(now()); }
function pjtLnDate(d) { var a = d.split('-'); return fmtYMD(new Date(+a[0], +a[1] - 1, +a[2]).getTime()); }
function pjtPut(D) {   // 통째로 저장(change 안에서). u는 늘 앞으로만(가져오기 파일 시각이 지금보다 뒤여도 고친 것이 이김)
  var r = pjtRec() || { id: 'pjt', u: 0 }, u0 = r.u || 0;
  r.cols = D.cols.slice(); r.rows = D.rows.map(function (R) { return R.slice(); }); r.w = D.w.slice();
  r.dv = 1; r.dw = 1; touch('meta', r); if (r.u <= u0) r.u = u0 + 1;
}
function pjtLines(v) { return v ? String(v).split('\n') : []; }
function pjtJoin(L) { L = L.filter(function (x) { return x !== ''; }); return L.join('\n'); }
function pjtLetter(c) { var s = ''; c++; while (c > 0) { var m = (c - 1) % 26; s = String.fromCharCode(65 + m) + s; c = Math.floor((c - 1) / 26); } return s; }
function pjtTab() { return '<button type="button" role="tab" class="ctab mpjtab" data-a="pjView" data-tab="pjt" aria-selected="' + (ui.tplView === 4) + '" title="엑셀처럼 쓰는 표">Major PJT</button>'; }
function pjtFk(r, c, k) { return 'pjt-' + r + '-' + c + '-' + k; }
function pjtIn(r, c, k, v, lab, nw) {
  var fk = pjtFk(r, c, k), ed = ui.pjtEd === fk;
  var a = ' class="mpjin autoh' + (nw ? ' mpjnewin' : '') + (ed ? '' : ' pnav') + '" data-fk="' + fk + '" data-pr="' + r + '" data-pc="' + c + '" data-pk="' + k + '"' + (nw ? ' data-new="1"' : ' data-c="pjtSet"') + ' spellcheck="false" autocomplete="off" aria-label="' + esc(lab) + '"';
  return nw ? '<textarea' + a + ' rows="1" placeholder="여기에 입력하세요"></textarea>' : '<textarea' + a + ' rows="1"' + (r < 0 && !v ? ' placeholder="' + pjtLetter(c) + '"' : '') + '>' + esc(v) + '</textarea>';
}
function pjtInsHtml(r, c, k) { return '<textarea rows="1" class="mpjin mpjnewin autoh" data-fk="pjt-ins" data-pr="' + r + '" data-pc="' + c + '" data-pk="' + k + '" data-ins="1" spellcheck="false" autocomplete="off" placeholder="넣을 줄" aria-label="넣을 줄"></textarea>'; }   // 수주 105: 새 줄 · 넣을 줄 칸도 줄바꿈 글 칸(긴 글 "…" 잘림 없게)
function pjtCellHtml(r, c, v, D) {
  var name = D.cols[c] || pjtLetter(c), L = pjtLines(v);
  var I = ui.pjtIns && ui.pjtIns.r === r && ui.pjtIns.c === c ? ui.pjtIns : null;
  var ins = function (k) { return I && I.k === k ? '<div class="mpjl mpjins">' + pjtInsHtml(r, c, k) + '</div>' : ''; };
  var dt = pjtDated(D.cols, c);
  return '<div class="mpjls">' + L.map(function (x, k) { var o = pjtLn(x), t = o.t; return ins(k) + '<div class="mpjl' + (/^\s*:/.test(t) ? ' sub' : '') + '" data-pk="' + k + '">' + (dt && o.d ? '<span class="lnd mpjd" title="쓴 날">' + esc(pjtLnDate(o.d)) + '</span>' : '') + pjtIn(r, c, k, t, (r + 1) + '행 ' + name + ' ' + (k + 1) + '번째 줄') + '</div>'; }).join('') + ins(L.length) +
    '<div class="mpjl mpjnl" data-pk="' + L.length + '">' + pjtIn(r, c, L.length, '', (r + 1) + '행 ' + name + ' 새 줄', true) + '</div></div>';
}
function pjtSheetHtml() {
  var D = pjtData(), n = D.rows.length, W = 44 + D.w.reduce(function (a, b) { return a + b; }, 0);
  var cg = '<colgroup><col style="width:44px">' + D.w.map(function (w, c) { return '<col data-pc="' + c + '" style="width:' + w + 'px">'; }).join('') + '</colgroup>';
  var hr = '<tr class="mpjh">' + '<th class="mpjn mpjcorner" scope="col"></th>' + D.cols.map(function (v, c) { return '<th class="mpjc' + (c === 0 ? ' f1' : '') + '" scope="col" data-pc="' + c + '">' + pjtIn(-1, c, 0, v, pjtLetter(c) + '열 이름') + '<span class="mpjrz" data-pc="' + c + '" title="끌면 열 폭 · 두 번 누르면 글에 맞춤" aria-hidden="true"></span></th>'; }).join('') + '</tr>';
  var row = function (R, r) {
    var inner = '<td class="mpjn" data-pr="' + r + '">' + (r < n ? r + 1 : '') + '</td>' + R.map(function (v, c) { return '<td class="mpjc' + (c === 0 ? ' f1' : '') + '" data-pc="' + c + '">' + pjtCellHtml(r, c, v, D) + '</td>'; }).join('');
    return '<tr class="mpjr' + (r >= n ? ' mpjnew' : '') + '" data-pr="' + r + '" data-hh="' + strHash(inner + (ui.pjtEd || '') + JSON.stringify(ui.pjtIns || '')) + '">' + inner + '</tr>';
  };
  var blank = D.cols.map(function () { return ''; });
  return '<div class="mpjw" data-sc="pjt"><table class="mpj" style="width:' + W + 'px" aria-label="Major PJT">' + cg + '<thead data-hh="' + strHash(hr + (ui.pjtEd || '')) + '">' + hr + '</thead><tbody>' + D.rows.map(row).join('') + row(blank, n) + '</tbody></table></div>';
}
function pjtBoardHtml(cos) {
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('pjt')) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv mpjv' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd mpjsc" data-sc="board">' + head + pjtSheetHtml() + pcvBar() + '</div></section></main>';
}
ACT.pjView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 4; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0; ui.pjtEd = '';
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
/* ── 자리 · 옮기기 ── */
function pjtAt(el) { return { r: +el.getAttribute('data-pr'), c: +el.getAttribute('data-pc'), k: +el.getAttribute('data-pk') || 0, nw: el.hasAttribute('data-new'), ins: el.hasAttribute('data-ins') }; }
function pjtCellLines(D, r, c) { return r < 0 ? [D.cols[c]] : pjtLines(r < D.rows.length ? D.rows[r][c] : ''); }
function pjtEl(r, c, k) { return document.querySelector('.mpj [data-fk="' + pjtFk(r, c, k) + '"]'); }
function pjtSee(el) {   // 고른 칸이 보이게(굳은 머리 · 첫 열 밑에 숨지 않게)
  var w = el.closest('.mpjw'); if (!w) return;
  var z = window.ZM || 1, td = el.closest('.mpjl') || el.closest('td,th'), cell = el.closest('td,th'), r = td.getBoundingClientRect(), b = w.getBoundingClientRect();
  var hd = w.querySelector('thead'), hH = hd ? hd.getBoundingClientRect().height : 0, f1 = w.querySelector('thead .f1'), lW = f1 && !cell.classList.contains('f1') ? f1.getBoundingClientRect().right - b.left : 44 * z;
  if (cell.tagName === 'TD' && r.top < b.top + hH) w.scrollTop -= (b.top + hH - r.top) / z; else if (r.bottom > b.bottom - 14 * z) w.scrollTop += Math.min(r.top - b.top - hH, r.bottom - b.bottom + 14 * z) / z;
  var cr = cell.getBoundingClientRect();
  if (cr.left < b.left + lW) w.scrollLeft -= (b.left + lW - cr.left) / z; else if (cr.right > b.right - 14 * z) w.scrollLeft += Math.min(cr.left - b.left - lW, cr.right - b.right + 14 * z) / z;
}
/* 목표 자리 계산: k = -1 이면 그 칸 마지막(새 줄 칸) */
function pjtTarget(D, r, c, k) {
  var n = D.rows.length; r = Math.max(-1, Math.min(n, r)); c = Math.max(0, Math.min(D.cols.length - 1, c));
  if (r < 0) return pjtFk(-1, c, 0);
  var len = pjtCellLines(D, r, c).length; if (k < 0 || k > len) k = len;
  return pjtFk(r, c, k);
}
function pjtNext(D, a, dir) {   // dir: 'up' | 'dn' | 'lt' | 'rt'
  if (dir === 'lt' || dir === 'rt') { var c = a.c + (dir === 'lt' ? -1 : 1), r = a.r; if (c < 0) { c = D.cols.length - 1; r--; } else if (c >= D.cols.length) { c = 0; r++; } return pjtTarget(D, r, c, 0); }
  var len = a.r < 0 ? 0 : pjtCellLines(D, a.r, a.c).length;   // 줄 목록 = 0..len (len = 새 줄 칸)
  if (dir === 'up') { if (a.r >= 0 && a.k > 0) return pjtFk(a.r, a.c, a.k - 1); return a.r < 0 ? pjtFk(-1, a.c, 0) : a.r === 0 ? pjtFk(-1, a.c, 0) : pjtTarget(D, a.r - 1, a.c, -1); }
  if (a.r >= 0 && a.k < len) return pjtFk(a.r, a.c, a.k + 1);
  return pjtTarget(D, a.r + 1, a.c, 0);
}
function pjtGoFk(fk) { var q = document.querySelector('.mpj [data-fk="' + fk + '"]'); if (!q) return; focusQuiet(q); pjtSee(q); }
function pjtSel(el) { el.classList.add('pnav'); if (ui.pjtEd === el.getAttribute('data-fk')) ui.pjtEd = ''; }
function pjtEdit(el, keep) {   // 쓰기 시작: keep = 글 이어 고치기(F2 · 두 번 누르기), 아니면 새로 씀(친 글자가 들어감)
  el.classList.remove('pnav'); ui.pjtEd = el.getAttribute('data-fk');
  if (keep) { try { var n = el.value.length; el.setSelectionRange(n, n); } catch (x) {} } else el.value = '';
}
/* 한 줄 저장(새 줄 칸이면 끝에 더함). to = 저장 뒤 갈 칸 fk, toEd = 그 칸을 쓰는 중으로. 바뀐 게 없으면 false */
function pjtSave(el, to, toEd) {
  var a = pjtAt(el), D = pjtData(), n = D.rows.length, raw = String(el.value || '').replace(/\r\n?/g, '\n');
  if (a.r < 0) {
    var hv = keepLine(raw); if (D.cols[a.c] === hv) return false;
    if (!document.contains(el) && D.cols[a.c] !== el.defaultValue) return false;
    if (to) ui.focus = to; ui.pjtEd = toEd ? to : '';
    change(function () { D.cols[a.c] = hv; pjtPut(D); }); return true;
  }
  var L = pjtCellLines(D, a.r, a.c), parts = raw.split('\n').map(function (s) { return keepText(s); }).filter(function (s) { return s !== ''; });
  var td = pjtDated(D.cols, a.c) ? pjtToday() : '', mk = function (d) { return function (t) { return pjtLnMk(d, t); }; };   // 새 줄 = 쓴 날
  if (a.ins) { ui.pjtIns = null; if (!parts.length) { if (to) ui.focus = to; render(); return true; } L.splice.apply(L, [Math.min(a.k, L.length), 0].concat(parts.map(mk(td)))); }
  else if (a.nw) { if (!parts.length) return false; L = L.concat(parts.map(mk(td))); }
  else {
    if (L[a.k] == null) return false;
    var o = pjtLn(L[a.k]);
    if (!document.contains(el) && o.t !== el.defaultValue) return false;   // 자리가 바뀐 뒤 늦게 온 저장은 다른 줄에 안 씀
    if (parts.length === 1 && parts[0] === o.t) return false;
    L.splice.apply(L, [a.k, 1].concat(parts.map(function (t, i) { return pjtLnMk(i ? td : (o.d || td), t); })));   // 고친 줄 = 날짜 그대로, 빈 글 = 그 줄 지움
  }
  if (to) ui.focus = to; ui.pjtEd = toEd ? to : '';
  change(function () { if (a.r >= n) D.rows.push(D.cols.map(function () { return ''; })); D.rows[a.r][a.c] = pjtJoin(L); pjtPut(D); });
  return true;
}
CHG.pjtSet = function (el) { pjtSave(el); };
function pjtMove(el, dir, ed) {
  var a = pjtAt(el), D = pjtData(), to = pjtNext(D, a, dir);
  if (!el.classList.contains('pnav') || a.nw) {
    var v = String(el.value || '').trim();
    if (!a.nw && a.r >= 0 && dir === 'dn' && !v) { var t = pjtNext(D, a, 'dn'); to = t === pjtFk(a.r, a.c, a.k + 1) ? pjtFk(a.r, a.c, a.k) : t; }   // 비워서 지운 줄 다음 = 같은 번호 자리
    if (pjtSave(el, to, ed)) return;
  }
  pjtSel(el); pjtGoFk(to); if (ed) { var q = document.activeElement; if (q && q.getAttribute('data-fk') === to) pjtEdit(q, true); }
}
/* ── 줄 · 행 · 열 ── */
function pjtSetCell(D, r, c, L) { while (D.rows.length <= r) D.rows.push(D.cols.map(function () { return ''; })); D.rows[r][c] = pjtJoin(L); }
function pjtLnDel(r, c, k) { var D = pjtData(), L = pjtCellLines(D, r, c); if (L[k] == null) return; L.splice(k, 1); ui.pop = null; ui.focus = pjtFk(r, c, Math.min(k, L.length)); change(function () { pjtSetCell(D, r, c, L); pjtPut(D); }); }
function pjtLnAdd(r, c, k) {   // 그 자리에 빈 줄 대신 새 줄 칸으로 가서 쓰게(빈 줄을 자료에 남기지 않음): 위 = 그 줄 앞에 넣을 글을 받는 작은 칸
  ui.pop = null; ui.pjtIns = { r: r, c: c, k: k }; ui.pjtEd = 'pjt-ins'; ui.focus = 'pjt-ins'; render();
}
function pjtLnSub(r, c, k) { var D = pjtData(), L = pjtCellLines(D, r, c); if (L[k] == null) return; var o = pjtLn(L[k]); L[k] = pjtLnMk(o.d, /^\s*:/.test(o.t) ? o.t.replace(/^\s*:\s?/, '') : ': ' + o.t); ui.pop = null; ui.focus = pjtFk(r, c, k); change(function () { pjtSetCell(D, r, c, L); pjtPut(D); }); }
function pjtAddRow(at) { var D = pjtData(); at = Math.max(0, Math.min(D.rows.length, at)); D.rows.splice(at, 0, D.cols.map(function () { return ''; })); ui.pop = null; ui.focus = pjtFk(at, 0, 0); change(function () { pjtPut(D); }); }
function pjtDelRow(r) { var D = pjtData(); if (!D.rows[r]) return; D.rows.splice(r, 1); ui.pop = null; ui.focus = pjtFk(Math.min(r, D.rows.length), 0, 0); change(function () { pjtPut(D); }, '행을 지웠어 (Ctrl+Z로 되돌리기)'); }
function pjtAddCol(at) { var D = pjtData(); at = Math.max(0, Math.min(D.cols.length, at)); D.cols.splice(at, 0, ''); D.w.splice(at, 0, PJT_W0 + PJT_DW); D.rows.forEach(function (R) { R.splice(at, 0, ''); }); ui.pop = null; ui.focus = pjtFk(-1, at, 0); change(function () { pjtPut(D); }); }
function pjtDelCol(c) { var D = pjtData(); if (D.cols.length < 2 || c < 0 || c >= D.cols.length) return; D.cols.splice(c, 1); D.w.splice(c, 1); D.rows.forEach(function (R) { R.splice(c, 1); }); ui.pop = null; ui.focus = pjtFk(-1, Math.min(c, D.cols.length - 1), 0); change(function () { pjtPut(D); }, '열을 지웠어 (Ctrl+Z로 되돌리기)'); }
var PJP = function () { return ui.pop && ui.pop.type === 'pjt' ? ui.pop : null; };
ACT.pjtRowUp = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtAddRow(p.r); };
ACT.pjtRowDn = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtAddRow(p.r + 1); };
ACT.pjtColL = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtAddCol(p.c); };
ACT.pjtColR = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtAddCol(p.c + 1); };
ACT.pjtLnUp = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtLnAdd(p.r, p.c, p.l); };
ACT.pjtLnDn = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtLnAdd(p.r, p.c, p.l + 1); };
ACT.pjtLnSub = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtLnSub(p.r, p.c, p.l); };
ACT.pjtDel = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (!p) return; pjtMark(null); if (p.k === 'col') pjtDelCol(p.c); else if (p.k === 'line') pjtLnDel(p.r, p.c, p.l); else pjtDelRow(p.r); };
function pjtPopHtml(p) {
  var D = pjtData(), b, ph;
  if (p.k === 'col') { ph = D.cols[p.c] || pjtLetter(p.c) + '열'; b = '<button data-a="pjtColL">왼쪽에 열 추가</button><button data-a="pjtColR">오른쪽에 열 추가</button>' + (D.cols.length > 1 ? '<button class="pdel" data-a="pjtDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button>' : ''); }
  else if (p.k === 'line') {
    var t = pjtLn(pjtCellLines(D, p.r, p.c)[p.l] || '').t; ph = t;
    b = '<button data-a="pjtLnUp">위에 줄 추가</button><button data-a="pjtLnDn">아래에 줄 추가</button><button data-a="pjtLnSub">' + (/^\s*:/.test(t) ? '하위 풀기' : '하위 줄로') + '</button>' +
      '<button class="pdel" data-a="pjtDel">삭제하기 <span class="mut">Delete</span></button>';
  } else { ph = (p.r + 1) + '행' + (D.rows[p.r] && D.rows[p.r][0] ? ' · ' + pjtLn(D.rows[p.r][0].split('\n')[0]).t : ''); b = '<button data-a="pjtRowUp">위에 행 추가 <span class="mut">Ctrl+Shift+Enter</span></button><button data-a="pjtRowDn">아래에 행 추가 <span class="mut">Ctrl+Enter</span></button>' + (p.r < D.rows.length ? '<button class="pdel" data-a="pjtDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button>' : ''); }
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:260px">' + esc(ph) + '</div>' + b + '</div>';
}
/* 삭제하기에 올리면 지워질 줄 · 행 · 열에 빨간 테 */
function pjtMark(p) {
  [].forEach.call(document.querySelectorAll('.mpj .mpjdel'), function (x) { x.classList.remove('mpjdel'); });
  if (!p) return;
  var sel = p.k === 'col' ? '.mpj th[data-pc="' + p.c + '"], .mpj td[data-pc="' + p.c + '"]' : p.k === 'line' ? '.mpj tr[data-pr="' + p.r + '"] > td[data-pc="' + p.c + '"] .mpjl[data-pk="' + p.l + '"]' : '.mpj tr[data-pr="' + p.r + '"] > td';
  [].forEach.call(document.querySelectorAll(sel), function (x) { x.classList.add('mpjdel'); });
}
/* ── 붙여 넣기(엑셀에서 여러 칸 = 탭 · 줄로 나뉜 글) ── */
function pjtTsv(t) {
  var out = [[]], cell = '', q = false, i = 0; t = String(t).replace(/\r\n?/g, '\n'); if (/\n$/.test(t)) t = t.slice(0, -1);
  for (; i < t.length; i++) {
    var ch = t[i];
    if (q) { if (ch === '"' && t[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; continue; }
    if (ch === '"' && cell === '') { q = true; continue; }
    if (ch === '\t') { out[out.length - 1].push(cell); cell = ''; continue; }
    if (ch === '\n') { out[out.length - 1].push(cell); cell = ''; out.push([]); continue; }
    cell += ch;
  }
  out[out.length - 1].push(cell); return out;
}
function pjtPasteGrid(el, txt) {   // 탭이 든 글 = 칸 여러 개(칸 하나 = 줄 목록 통째로)
  var a = pjtAt(el), D = pjtData(), G = pjtTsv(txt);
  G.forEach(function (R, i) {
    var r = a.r + i;
    R.forEach(function (v, j) {
      var c = a.c + j; if (c >= D.cols.length) return;   // 열은 늘리지 않음(표 모양 그대로)
      if (r < 0) { D.cols[c] = keepLine(v); return; }
      var td = pjtDated(D.cols, c) ? pjtToday() : '';
      pjtSetCell(D, r, c, String(v).replace(/\r\n?/g, '\n').split('\n').map(keepText).filter(function (x) { return x !== ''; }).map(function (x) { return pjtLnMk(td, x); }));
    });
  });
  ui.focus = el.getAttribute('data-fk'); ui.pjtEd = '';
  change(function () { pjtPut(D); });
}
function pjtCopyText(v) { return /[\t\n"]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
var isPj = function (el) { return el && el.classList && el.classList.contains('mpjin'); };
if (typeof document !== 'undefined') {
  document.addEventListener('copy', function (e) { var el = e.target; if (!isPj(el) || !el.classList.contains('pnav')) return; e.preventDefault(); e.clipboardData.setData('text/plain', pjtCopyText(el.value)); }, true);
  document.addEventListener('cut', function (e) {
    var el = e.target; if (!isPj(el) || !el.classList.contains('pnav') || !el.value) return;
    e.preventDefault(); e.clipboardData.setData('text/plain', pjtCopyText(el.value)); var a = pjtAt(el); el.value = ''; pjtSave(el, pjtFk(a.r, a.c, a.k));
  }, true);
  document.addEventListener('paste', function (e) {
    var el = e.target; if (!isPj(el)) return;
    var t = e.clipboardData && e.clipboardData.getData('text/plain'); if (t == null) return;
    if (/\t/.test(t)) { e.preventDefault(); pjtPasteGrid(el, t); return; }
    if (!el.classList.contains('pnav') && !/\n/.test(t)) return;   // 쓰는 중 한 줄 글 = 보통 붙여 넣기
    e.preventDefault(); var a = pjtAt(el);   // 고른 줄에 붙여 넣기 = 그 줄을 바꿈, 여러 줄이면 줄마다 항목
    if (el.classList.contains('pnav')) el.value = t; else el.setRangeText(t, el.selectionStart, el.selectionEnd, 'end');
    pjtSave(el, a.nw ? pjtFk(a.r, a.c, -1) : pjtFk(a.r, a.c, a.k), a.nw);
    if (a.nw) ui.focus = pjtTarget(pjtData(), a.r, a.c, -1);
  }, true);
  /* 고른 상태 ↔ 쓰는 중 */
  document.addEventListener('beforeinput', function (e) { var el = e.target; if (isPj(el) && el.classList.contains('pnav') && /^insert(Text|CompositionText|ReplacementText)$/.test(e.inputType || '')) pjtEdit(el, false); }, true);
  document.addEventListener('focusin', function (e) { var el = e.target; if (isPj(el) && ui.pjtEd !== el.getAttribute('data-fk')) el.classList.add('pnav'); }, true);
  document.addEventListener('focusout', function (e) {
    var el = e.target; if (!isPj(el) || rendering) return;
    var a = pjtAt(el);
    if (a.ins) { if (String(el.value).trim()) pjtSave(el); else { ui.pjtIns = null; ui.pjtEd = ''; setTimeout(render, 0); } return; }
    if (a.nw && String(el.value).trim()) { var nx = e.relatedTarget && e.relatedTarget.getAttribute && e.relatedTarget.getAttribute('data-fk'); pjtSave(el, nx || ''); return; }   // 새 줄 칸에 쓰다 딴 데 누름 = 더함
    pjtSel(el);
  }, true);
  document.addEventListener('dblclick', function (e) {
    var el = e.target; if (el.classList && el.classList.contains('mpjrz')) { pjtFit(+el.getAttribute('data-pc')); return; }
    if (isPj(el) && el.classList.contains('pnav')) { el.classList.remove('pnav'); ui.pjtEd = el.getAttribute('data-fk'); }
  }, true);
  window.addEventListener('keydown', function (e) {
    var el = e.target; if (!isPj(el) || ui.modal) return;
    var nav = el.classList.contains('pnav'), k = e.key, a = pjtAt(el), D = pjtData();
    var stop = function () { e.preventDefault(); e.stopImmediatePropagation(); };
    if (e.isComposing || e.keyCode === 229) { if (nav) pjtEdit(el, false); return; }   // 한글: 고른 줄에서 치기 시작 = 새로 씀
    if (k === 'Enter' && (e.ctrlKey || e.metaKey)) { stop(); if (!nav) pjtSave(el); if (a.r < 0) return; pjtAddRow(e.shiftKey ? Math.min(a.r, D.rows.length) : Math.min(a.r + 1, D.rows.length)); return; }
    if (a.ins) {   // 줄 사이에 넣는 칸
      if (k === 'Enter') { stop(); pjtSave(el, pjtFk(a.r, a.c, a.k + 1)); return; }
      if (k === 'Escape') { stop(); ui.pjtIns = null; ui.pjtEd = ''; ui.focus = pjtFk(a.r, a.c, a.k); render(); return; }
      e.stopImmediatePropagation(); return;
    }
    if (nav) {
      var dir = k === 'ArrowUp' ? 'up' : k === 'ArrowDown' ? 'dn' : k === 'ArrowLeft' ? 'lt' : k === 'ArrowRight' ? 'rt' : '';
      if (dir) { if (e.altKey || e.ctrlKey || e.metaKey) return; stop(); pjtMove(el, dir); return; }
      if (k === 'Tab') { stop(); pjtMove(el, e.shiftKey ? 'lt' : 'rt'); return; }
      if (k === 'Enter') { stop(); pjtMove(el, e.shiftKey ? 'up' : 'dn'); return; }
      if (k === 'F2') { stop(); pjtEdit(el, true); return; }
      if (k === 'Delete' || k === 'Backspace') { stop(); if (a.r < 0) { if (el.value) { el.value = ''; pjtSave(el, el.getAttribute('data-fk')); } return; } if (!a.nw) pjtLnDel(a.r, a.c, a.k); return; }
      if (k === 'Escape') { stop(); return; }
      if (k === 'Home' || k === 'End') { stop(); pjtGoFk(pjtTarget(D, a.r, k === 'Home' ? 0 : D.cols.length - 1, 0)); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;   // Ctrl+Z · C · V 등은 앱 · 브라우저가
      if (k && k.length === 1) { pjtEdit(el, false); e.stopImmediatePropagation(); return; }   // 친 글자가 새 글로 들어감
      return;
    }
    /* 쓰는 중 */
    if ((e.ctrlKey || e.metaKey) && !e.altKey && /^[zy]$/i.test(k) && String(el.value) === (a.nw || a.ins ? '' : el.defaultValue)) { if (a.ins) { ui.pjtIns = null; ui.pjtEd = ''; } pjtSel(el); return; }   // 아직 안 고친 칸에서 Ctrl+Z · Y = 앱 되돌리기 · 다시 하기(방금 Enter로 더한 줄 등, 12/20 사용자 "컨트롤지 하는데 바로")
    if (k === 'Enter') {
      stop();
      if (a.r < 0) { pjtMove(el, 'dn'); return; }
      if (a.nw) { if (String(el.value).trim()) { var to = pjtFk(a.r, a.c, pjtCellLines(D, a.r, a.c).length + 1); pjtSave(el, to, true); } else pjtMove(el, 'dn'); return; }   // 새 줄 칸: 저장하고 그 자리 연달아(새 줄 칸은 한 칸 아래로), 빈 채 Enter = 아래 행
      pjtMove(el, 'dn'); return;   // 있던 줄 고침: 저장 + 다음 줄
    }
    if (k === 'Tab') { stop(); pjtMove(el, e.shiftKey ? 'lt' : 'rt'); return; }
    if (k === 'Escape') { stop(); el.value = a.nw ? '' : el.defaultValue; pjtSel(el); if (!a.nw) autoH(el); return; }
    if ((k === 'ArrowUp' || k === 'ArrowDown') && !e.ctrlKey && !e.altKey && !e.metaKey) { txtArrow(el, e); e.stopImmediatePropagation(); return; }   // 수주 105(사용자 "HOME버튼처럼"): 쓰는 중 ↑ ↓ = 글 안에서만(맨 앞 · 맨 끝). 칸 이동은 Enter · Esc 뒤 고른 칸에서
    if ((k === 'ArrowLeft' || k === 'ArrowRight') && a.nw && !el.value) { stop(); pjtMove(el, k === 'ArrowLeft' ? 'lt' : 'rt'); return; }   // 빈 새 줄 칸에선 옆 칸으로
    e.stopImmediatePropagation();   // 쓰는 중 다른 키는 앱 단축키(Ctrl+D · 목록 Delete 등)에 안 넘김
  }, true);
  /* 우클릭 = 줄(칸 안 항목) / 행(줄 번호 · 빈 자리) / 열(머리) 메뉴 */
  document.addEventListener('contextmenu', function (e) {
    var td = e.target.closest && e.target.closest('.mpj td, .mpj th'); if (!td || ui.modal) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var act = document.activeElement; if (isPj(act) && !act.classList.contains('pnav')) pjtSave(act);
    var th = td.tagName === 'TH', tr = td.parentNode, z = window.ZM || 1, ln = e.target.closest('.mpjl[data-pk]:not(.mpjnl)');
    if (th && td.classList.contains('mpjn')) return;
    var r = +tr.getAttribute('data-pr'), D = pjtData();
    var kind = th ? 'col' : ln && r < D.rows.length ? 'line' : 'row';
    ui.menu = false; ui.pop = { type: 'pjt', k: kind, r: r, c: +td.getAttribute('data-pc'), l: ln ? +ln.getAttribute('data-pk') : 0, x: Math.max(8, Math.min(e.clientX, window.innerWidth - 260 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 160 * z)) };
    if (kind === 'line') { var q = ln.querySelector('.mpjin'); if (q) { q.focus(); } }
    render();
  }, true);
  document.addEventListener('mouseover', function (e) { var b = e.target.closest && e.target.closest('.pop [data-a="pjtDel"]'); if (b && ui.pop && ui.pop.type === 'pjt') pjtMark(ui.pop); }, true);
  document.addEventListener('mouseout', function (e) { var b = e.target.closest && e.target.closest('.pop [data-a="pjtDel"]'); if (b && !(e.relatedTarget && b.contains(e.relatedTarget))) pjtMark(null); }, true);
  /* 열 폭: 머리 오른쪽 끝 끌기 */
  var pjRz = null;
  document.addEventListener('mousedown', function (e) {
    var h = e.target.closest && e.target.closest('.mpjrz'); if (!h || e.button !== 0) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var c = +h.getAttribute('data-pc'), col = document.querySelector('.mpj col[data-pc="' + c + '"]'), tb = document.querySelector('.mpj'); if (!col || !tb) return;
    pjRz = { c: c, col: col, tb: tb, x: e.clientX, w0: parseFloat(col.style.width) || PJT_W0, t0: parseFloat(tb.style.width) || 0, w: 0 };
    document.documentElement.classList.add('mpjrzing');
  }, true);
  document.addEventListener('mousemove', function (e) {
    if (!pjRz) return;
    var w = Math.round(Math.max(PJT_WMIN, Math.min(PJT_WMAX, pjRz.w0 + (e.clientX - pjRz.x) / (window.ZM || 1)))); pjRz.w = w;
    pjRz.col.style.width = w + 'px'; pjRz.tb.style.width = pjRz.t0 - pjRz.w0 + w + 'px';
  }, true);
  document.addEventListener('mouseup', function () {
    if (!pjRz) return; var R = pjRz; pjRz = null; document.documentElement.classList.remove('mpjrzing');
    if (!R.w || R.w === R.w0) return;
    pjtSetW(R.c, R.w);
  }, true);
}
function pjtSetW(c, w) {
  var D = pjtData(); if (c < 0 || c >= D.w.length || D.w[c] === w) return;
  D.w[c] = w;
  change(function () { pjtPut(D); });
  setTimeout(function () { [].forEach.call(document.querySelectorAll('.mpj textarea[data-pc="' + c + '"]'), autoH); }, 0);   // 그대로 둔 줄도 높이 다시
}
/* 머리 끝 두 번 누르기 = 그 열에서 가장 긴 글줄에 맞춤 */
function pjtFit(c) {
  var L = [].slice.call(document.querySelectorAll('.mpj [data-pc="' + c + '"].mpjin')); if (!L.length) return;
  var cv = pjtFit.cv || (pjtFit.cv = document.createElement('canvas')), g = cv.getContext('2d'), m = 0;
  L.forEach(function (el) { var cs = getComputedStyle(el); g.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; var pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight); String(el.value || (el.tagName === 'TEXTAREA' ? el.placeholder : '') || '').split('\n').forEach(function (s) { m = Math.max(m, g.measureText(s).width + pad + (el.previousElementSibling && el.previousElementSibling.classList.contains('mpjd') ? el.offsetLeft : 0)); }); });
  pjtSetW(c, Math.round(Math.max(PJT_WMIN, Math.min(PJT_WMAX, m + 6))));
}

/* ───────── 위쪽 탭 순서: 끌어서 좌우로 (12/20 사용자 "탭들도 내가 좌우로 움직일 수 있게") ─────────
 * 순서 = meta().tabs ['board', 'tpl', 'duty', 'spec', 'pjt'] (모든 기기 같이). 크롬 탭처럼 잡은 탭이 따라오고 다른 탭이 밀려남. Ctrl+Z 됨 */
var TAB_KEYS = ['board', 'tpl', 'duty', 'spec', 'pjt', 'chg', 'memo'];   // chg = 금주 변경사항 · memo = Memo(63-wk.js, 12/20). 새 탭은 기억된 순서 맨 끝에 붙음   // 업데이트 내역(62-chlog.js)은 끄는 탭 아님 = 늘 맨 오른쪽
function tabOrder() {
  var m = meta(), o = Array.isArray(m.tabs) ? m.tabs.filter(function (k, i, a) { return TAB_KEYS.indexOf(k) >= 0 && a.indexOf(k) === i; }) : [];
  TAB_KEYS.forEach(function (k) { if (o.indexOf(k) < 0) o.push(k); });
  return o;
}
var tabDg = null, tgJust = 0;
if (typeof document !== 'undefined') {
  document.addEventListener('pointerdown', function (e) {
    var t = e.target.closest && e.target.closest('.ctabs .ctab[data-tab]'); if (!t || e.button !== 0 || !SJ) return;
    var bar = t.parentNode, L = [].slice.call(bar.querySelectorAll('.ctab[data-tab]'));
    tabDg = { t: t, bar: bar, L: L, x: e.clientX, on: false, i: L.indexOf(t), to: L.indexOf(t), R: null };
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!tabDg) return;
    var z = window.ZM || 1, dx = e.clientX - tabDg.x;
    if (!tabDg.on) { if (Math.abs(dx) < 5) return; tabDg.on = true; tabDg.R = tabDg.L.map(function (x) { return x.getBoundingClientRect(); }); tabDg.t.classList.add('tdrag'); tabDg.bar.classList.add('tdragging'); }
    e.preventDefault();
    var R = tabDg.R, me = R[tabDg.i], lo = R[0].left - me.left, hi = R[R.length - 1].right - me.right;
    dx = Math.max(lo, Math.min(hi, dx));
    tabDg.t.style.transform = 'translateX(' + dx / z + 'px)';
    var cx = (me.left + me.right) / 2 + dx, to = tabDg.i;
    R.forEach(function (r, j) { var mid = (r.left + r.right) / 2; if (j < tabDg.i && cx <= mid) to = Math.min(to, j); if (j > tabDg.i && cx >= mid) to = Math.max(to, j); });
    tabDg.to = to;
    var sh = me.right - me.left + (R.length > 1 ? (tabDg.i > 0 ? me.left - R[tabDg.i - 1].right : R[1].left - me.right) : 0);
    tabDg.L.forEach(function (x, j) { if (j === tabDg.i) return; var s = 0; if (to > tabDg.i && j > tabDg.i && j <= to) s = -sh; if (to < tabDg.i && j < tabDg.i && j >= to) s = sh; x.style.transform = s ? 'translateX(' + s / z + 'px)' : ''; });
  }, true);
  var tgEnd = function () {
    if (!tabDg) return; var T = tabDg; tabDg = null;
    T.L.forEach(function (x) { x.style.transform = ''; x.classList.remove('tdrag'); }); T.bar.classList.remove('tdragging');
    if (!T.on) return;
    tgJust = Date.now();
    if (T.to === T.i) return;
    var o = T.L.map(function (x) { return x.getAttribute('data-tab'); }), k = o.splice(T.i, 1)[0]; o.splice(T.to, 0, k);
    var full = tabOrder().filter(function (x) { return o.indexOf(x) < 0; }); o = o.concat(full);
    change(function () { var m = meta(); m.tabs = o; touch('meta', m); });
  };
  document.addEventListener('pointerup', tgEnd, true);
  document.addEventListener('pointercancel', tgEnd, true);
  document.addEventListener('click', function (e) { if (Date.now() - tgJust < 300 && e.target.closest && e.target.closest('.ctabs')) { e.preventDefault(); e.stopImmediatePropagation(); tgJust = 0; } }, true);   // 끈 뒤 손 뗄 때 그 탭이 눌리지 않게
}

/* ───────── 제품 스펙 탭 (수주 12/19 밤 사용자: "별도 탭에 엑셀 백데이터 페이지처럼 … 장비명 쓰면 스펙이 쫙 나오게" · "맨 앞에는 칠러 스크러버 골라야지") ─────────
 * 위쪽 크롬 탭 판 | 모듈 틀 | 업무 분장 | 제품 스펙 (ui.tplView 3). 한 줄 = GST 모델 하나: [칠러 | 스크러버] · 모델명(키) · 방식(스크러버) · 인렛/채널 수 · 최대 처리 용량 SLM(스크러버) · 비고.
 * 자료 = meta().spec [{k, m, w, n, cap, x}] (기본 줄 없음, 사용자가 직접 넣음). 메인 모델 줄은 이 표에서 모델명으로 찾아(VLOOKUP) 비어 있는 칸에 보여 줌.
 * 칸 규칙 = 앱 전체: Enter = 저장 + 다음 칸(줄 끝이면 아래 줄), ↑ ↓ = 위아래 줄 같은 칸, Esc = 취소, 우클릭 · Ctrl+Enter · Ctrl+Shift+Enter = 위 · 아래 행 추가, 삭제하기, Ctrl+Z */
var SPEC_K = [['chi', '칠러'], ['scr', '스크러버']], SPEC_W = ['Burn-Wet', 'Plasma-Wet', 'Heat-Wet', 'Wet', 'Dry'];
var SPEC_COLS = ['k', 'm', 'w', 'n', 'cap', 'x'];
function specList() { var m = meta(); return (Array.isArray(m.spec) ? m.spec : []).map(function (x) { x = x || {}; return { k: String(x.k || ''), m: String(x.m || ''), w: String(x.w || ''), n: String(x.n || ''), cap: String(x.cap || ''), x: String(x.x || '') }; }); }
function specPut(L) { var m = meta(); m.spec = L.map(function (x) { return { k: x.k || '', m: x.m || '', w: x.w || '', n: x.n || '', cap: x.cap || '', x: x.x || '' }; }); touch('meta', m); }
function specOf(name) { var n = String(name || '').trim().toLowerCase(); if (!n) return null; var L = specList(); for (var i = 0; i < L.length; i++) if (L[i].m.trim().toLowerCase() === n) return L[i]; return null; }
function specTab() { return '<button type="button" role="tab" class="ctab spectab" data-a="spView" data-tab="spec" aria-selected="' + (ui.tplView === 3) + '" title="GST 모델별 스펙 (모델명 쓰면 메인에 불러옴)">제품 스펙</button>'; }
function specWOpts(v) {   // 방식 목록 + 직접 입력한 값(기억)
  var flat = SPEC_W.slice(), lo = flat.map(function (x) { return x.toLowerCase(); }), extra = [];
  pohOwnList('w').forEach(function (x) { if (lo.indexOf(String(x.v).toLowerCase()) < 0 && extra.indexOf(x.v) < 0) extra.push(x.v); });
  if (v && lo.indexOf(v.toLowerCase()) < 0 && extra.indexOf(v) < 0) extra.unshift(v);
  return flat.concat(extra);
}
function specCell(i, g, x) {
  var fk = 'spec-' + i + '-' + g, base = ' data-fk="' + fk + '" data-i="' + i + '" data-g="' + g + '" data-c="specSet" aria-label="' + (i + 1) + '번 줄 ' + specLab(g, x.k) + '"';
  if (g === 'k') return '<select class="specin specsel' + (x.k ? '' : ' need') + '"' + base + '><option value="" hidden' + (x.k ? '' : ' selected') + '>확인 필요</option>' + SPEC_K.map(function (o) { return '<option value="' + o[0] + '"' + (x.k === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
  if ((g === 'w' || g === 'cap') && x.k !== 'scr') return '<span class="specna" aria-hidden="true">—</span>';
  if (g === 'w') {
    if (ui.pohOwn === fk) return '<input class="specin"' + base + ' data-e="specEnt" value="' + esc(x.w) + '" placeholder="방식 이름" spellcheck="false" autocomplete="off">';
    return '<select class="specin specsel' + (x.w ? '' : ' z') + '"' + base + '><option value="" hidden' + (x.w ? '' : ' selected') + '>방식</option>' + (x.w ? '<option value="">확인 필요</option>' : '') + specWOpts(x.w).map(function (o) { return '<option value="' + esc(o) + '"' + (x.w === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '<option value="' + POH_OWN + '">직접 입력</option></select>';
  }
  if (g === 'n' || g === 'cap') return '<input class="specin"' + base + ' data-e="specEnt" value="' + esc(x[g]) + '" placeholder="' + (g === 'n' ? '예: 4' : '예: 300') + '" inputmode="decimal" spellcheck="false" autocomplete="off">';
  return '<textarea rows="1" class="specin autoh"' + base + ' data-e="specEnt" placeholder="' + (g === 'm' ? '예: SC-20' : '') + '" spellcheck="false" autocomplete="off">' + esc(x[g]) + '</textarea>';   // 수주 105: 글 칸(모델명 · 비고) = 줄바꿈(긴 글 잘림 없게)
}
function specLab(g, k) { return { k: '제품', m: '모델명', w: '방식', n: k === 'chi' ? '채널 수' : k === 'scr' ? '인렛 수' : '인렛 · 채널 수', cap: '최대 처리 용량 (SLM)', x: '비고' }[g]; }
function specBoardHtml(cos) {
  var L = specList();
  var hd = '<div class="specr spech" role="row"><div class="specc specno" role="columnheader">No.</div>' + SPEC_COLS.map(function (g) { return '<div class="specc" role="columnheader">' + (g === 'cap' ? '최대 처리 용량 <small>SLM</small>' : g === 'n' ? '인렛 · 채널 수' : specLab(g, '')) + '</div>'; }).join('') + '</div>';
  var rows = L.map(function (x, i) { return '<div class="specr" role="row" data-i="' + i + '"><div class="specc specno" role="rowheader">' + (i + 1) + '</div>' + SPEC_COLS.map(function (g) { return '<div class="specc c-' + g + '" role="cell">' + specCell(i, g, x) + '</div>'; }).join('') + '</div>'; }).join('');
  var nk = ui.specNewK || '';
  var nw = '<div class="specr specnew" role="row"><div class="specc specno z" aria-hidden="true">' + (L.length + 1) + '</div><div class="specc c-k" role="cell"><select class="specin specsel' + (nk ? '' : ' z') + '" data-fk="spec-new-k" data-c="specNewK" aria-label="새 줄 제품"><option value="" hidden' + (nk ? '' : ' selected') + '>칠러 | 스크러버</option>' + SPEC_K.map(function (o) { return '<option value="' + o[0] + '"' + (nk === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
    '<div class="specc c-m" role="cell"><textarea rows="1" class="specin specnewin autoh" data-fk="spec-new-m" data-e="specNew" placeholder="여기에 입력하세요" spellcheck="false" autocomplete="off" aria-label="새 줄 모델명"></textarea></div><div class="specc specrest" role="cell"></div></div>';
  var body = '<section class="mgw specw"><p class="spechint">모델 하나에 한 줄. 메인에서 이 모델명을 쓰면 빈 칸에 이 값이 들어가 보여 (그 PO에서 고치면 그 PO만 바뀜).</p><div class="spect" role="table" aria-label="제품 스펙">' + hd + rows + nw + '</div></section>';
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('spec')) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv specv' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + body + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
ACT.spView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 3; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0;
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
function specNum(v) { return String(v || '').replace(/\s*(slm|ch|채널|인렛|inlet|개)$/i, '').replace(/[^\d.,]/g, ''); }
function specSave(el) {
  var i = +el.getAttribute('data-i'), g = el.getAttribute('data-g'), L = specList(); if (!L[i]) return false;
  var v = keepLine(el.value).trim(); if (g === 'n' || g === 'cap') v = specNum(v);
  if (!document.contains(el) && L[i][g] !== el.defaultValue && el.tagName !== 'SELECT') return false;
  if (L[i][g] === v) return false;
  change(function () { L[i][g] = v; specPut(L); });
  return true;
}
CHG.specSet = function (el) {
  var g = el.getAttribute('data-g'), fk = el.getAttribute('data-fk');
  if (el.value === POH_OWN) { pohOwnOpen(fk); return; }   // 방식 직접 입력 → 그 자리 글 칸
  if (ui.pohOwn === fk && el.tagName === 'INPUT') { ui.pohOwn = ''; pohOwnRec('w', el.value); }
  if (!specSave(el)) { if (ui.pohOwn === '' && g === 'w') render(); else showSaved('[data-fk="' + fk + '"]', (specList()[+el.getAttribute('data-i')] || {})[g] || ''); }
};
CHG.specNewK = function (el) { ui.specNewK = el.value; ui.focus = 'spec-new-m'; render(); };
function specNext(i, g, L0) {   // 줄 안 다음 칸(줄 끝 → 아래 줄 첫 칸, 맨 아래 → 새 줄)
  var L = L0 || specList(), x = L[i] || {}, cols = SPEC_COLS.filter(function (c) { return x.k === 'scr' || (c !== 'w' && c !== 'cap'); }), j = cols.indexOf(g);
  if (j >= 0 && j + 1 < cols.length) return 'spec-' + i + '-' + cols[j + 1];
  return i + 1 < L.length ? 'spec-' + (i + 1) + '-k' : 'spec-new-m';
}
function specGo(fk) { ui.focus = fk; render(); ui.focus = ''; var q = document.querySelector('[data-fk="' + fk + '"]'); if (q && document.activeElement !== q) focusQuiet(q); }
ENT.specEnt = function (el) {
  var i = +el.getAttribute('data-i'), g = el.getAttribute('data-g'), to = specNext(i, g), fk = el.getAttribute('data-fk');
  if (ui.pohOwn === fk) { ui.pohOwn = ''; pohOwnRec('w', el.value); }
  ui.focus = window.__noFocus ? '' : to;
  if (!specSave(el) && !window.__noFocus) specGo(to);
};
ENT.specNew = function (el) {
  var v = keepLine(el.value).trim(); if (!v) return;
  var L = specList(), k = ui.specNewK || ''; L.push({ k: k, m: v, w: '', n: '', cap: '', x: '' }); var i = L.length - 1;
  el.value = ''; ui.focus = window.__noFocus ? '' : k ? specNext(i, 'm', L) : 'spec-' + i + '-k';
  change(function () { specPut(L); }, '제품 스펙에 한 줄을 넣었어 (Ctrl+Z로 되돌리기)');
};
function specAdd(i, below) { var L = specList(), at = Math.max(0, Math.min(L.length, below ? i + 1 : i)); L.splice(at, 0, { k: '', m: '', w: '', n: '', cap: '', x: '' }); ui.pop = null; ui.focus = 'spec-' + at + '-k'; change(function () { specPut(L); }); }
function specDel(i) { var L = specList(); if (!L[i]) return; L.splice(i, 1); ui.pop = null; change(function () { specPut(L); }, '줄을 지웠어 (Ctrl+Z로 되돌리기)'); }
ACT.specAbove = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'spec') specAdd(ui.pop.i, false); };
ACT.specBelow = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'spec') specAdd(ui.pop.i, true); };
ACT.specDel = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'spec') specDel(ui.pop.i); };
function specPopHtml(p) {
  var x = specList()[p.i]; if (!x) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(x.m || (p.i + 1) + '번 줄') + '</div>' +
    '<button data-a="specAbove">위에 행 추가 <span class="mut">Ctrl+Shift+Enter</span></button><button data-a="specBelow">아래에 행 추가 <span class="mut">Ctrl+Enter</span></button>' +
    '<button class="pdel" data-a="specDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button></div>';
}
if (typeof document !== 'undefined') {
  document.addEventListener('contextmenu', function (e) {
    var r = e.target.closest && e.target.closest('.specr[data-i]'); if (!r || ui.modal) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var a = document.activeElement; if (a && a.classList && a.classList.contains('specin') && a.getAttribute('data-g') && a.tagName !== 'SELECT') specSave(a);
    var z = window.ZM || 1; ui.menu = false; ui.pop = { type: 'spec', i: +r.getAttribute('data-i'), x: Math.max(8, Math.min(e.clientX, window.innerWidth - 240 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 120 * z)) };
    render();
  }, true);
  document.addEventListener('keydown', function (e) {
    var el = e.target; if (!el || !el.classList || !el.classList.contains('specin') || e.isComposing || e.keyCode === 229) return;
    var nw = !el.hasAttribute('data-i'), g = el.getAttribute('data-g') || 'm', n = specList().length, i = nw ? n : +el.getAttribute('data-i');
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); e.stopPropagation(); if (nw) { if (e.shiftKey && n) specAdd(n - 1, true); return; } if (el.tagName !== 'SELECT') specSave(el); specAdd(i, !e.shiftKey); return; }
    if (el.tagName === 'SELECT' && e.key === 'Enter' && !nw) { e.preventDefault(); e.stopPropagation(); specGo(specNext(i, g)); return; }   // 고르는 칸 Enter = 다음 칸
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var up = e.key === 'ArrowUp', dn = e.key === 'ArrowDown'; if (!up && !dn || el.tagName === 'SELECT') return;
    if (txtArrow(el, e) !== 'edge') { e.stopPropagation(); return; }   // 수주 105(사용자 "HOME버튼처럼"): 먼저 글 맨 앞 · 맨 끝, 이미 거기일 때만 위 · 아래 칸
    var j = up ? i - 1 : i + 1; if (j < 0) return;
    var to = j >= n ? (nw ? '' : 'spec-new-m') : 'spec-' + j + '-' + (nw ? 'm' : g); if (!to || !document.querySelector('[data-fk="' + to + '"]')) to = j < n ? 'spec-' + j + '-m' : to; if (!to) return;
    e.preventDefault(); e.stopPropagation(); if (!nw && el.tagName !== 'SELECT') specSave(el); specGo(to);
  }, true);
}
/* 메인 모델 줄 → 스펙 탭 값(VLOOKUP): 모델 줄 칸이 비어 있으면 스펙 값을 보여 줌(따라감), 그 PO에서 고치면 그 값(작은 점) */
function specFor(x) { return x && x.m ? specOf(x.m) : null; }
function specVal(x, f) { var s = specFor(x); if (!s) return ''; return f === 'in' || f === 'ch' ? s.n : f === 'w' ? s.w : f === 'cap' ? s.cap : f === 'x' ? s.x : ''; }
function specDot(x, f) { var s = specFor(x), v = String((x || {})[f] || '').trim(), sv = specVal(x, f); return s && v && sv && v !== sv ? '<i class="specdot" title="이 PO에서 고친 값 (스펙 탭: ' + esc(sv) + ')" aria-label="스펙과 다르게 고침"></i>' : ''; }
ACT.specAddFrom = function (el, e) {   // 스펙 탭에 없는 모델 → 한 줄 더하기(이 모델 줄에 적은 값으로)
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], i = +el.getAttribute('data-k'); if (!c) return;
  var M = pohMods(c, pohLots(c)), x = M[i]; if (!x || !x.m || specOf(x.m)) return;
  var k = pohKindOf(c), L = specList();
  L.push({ k: k === 'chi' || k === 'scr' ? k : '', m: String(x.m).trim(), w: x.w || '', n: String((k === 'chi' ? x.ch : x['in']) || ''), cap: x.cap || '', x: x.x || '' });
  change(function () { specPut(L); }, '제품 스펙 탭에 ' + x.m + '을 넣었어 (Ctrl+Z로 되돌리기)');
};

/* ───────── 창 ───────── */
function dlg(title, body, foot, cls) {
  return '<div class="ov" data-a="ovClick"><div class="dlg ' + (cls || '') + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="dlg-h"><h2>' + esc(title) + '</h2><button class="btn txt sm sp" data-a="closeModal" aria-label="닫기">닫기</button></div><div class="dlg-b" data-sc="dlg">' + body + '</div><div class="dlg-f">' + foot + '</div></div></div>';
}
function fld(label, inner, hint) { return '<label class="fld"><span>' + label + '</span>' + inner + (hint ? '<small>' + hint + '</small>' : '') + '</label>'; }
function modalHtml() {
  var m = ui.modal;
  if (m.type === 'confirm') return dlg(m.title, '<p>' + esc(m.body) + '</p>', '<button class="btn sp" data-a="closeModal">취소</button><button class="btn pri" data-a="' + m.act + '">' + esc(m.ok) + '</button>');
  if (m.type === 'adopt') return dlg('이 PC에 있던 자료를 합칠까?', '<p>로그인하기 전에 이 PC에만 저장해 둔 PO가 ' + m.n + '개 있어. 지금 로그인한 계정 자료에 합치면 다른 기기에서도 보여.</p>', '<button class="btn sp" data-a="closeModal">그냥 두기</button><button class="btn pri" data-a="adopt">합치기</button>');
  if (m.type === 'case') return caseDlgHtml(m);
  if (m.type === 'cos') return cosDlgHtml(m);
  if (m.type === 'coNew') return coDlgHtml(m);
  if (m.type === 'coNew_old') return '<div class="ov" data-a="ovClick"><div class="dlg" role="dialog" aria-modal="true" aria-label="업체 추가"><div class="dlg-h"><h2>업체 추가</h2><button class="btn txt sp" data-a="closeModal">닫기</button></div><div class="dlg-b">' + fld('업체 이름', '<input type="text" class="inp lg" data-fk="coNewName" data-m="modal.name" data-e="coNewSave" value="' + esc(m.name || '') + '" placeholder="예: 업체 C">') + (m.err ? '<span class="chip red">' + esc(m.err) + '</span>' : '') + '<span class="mut s14">만들면 전체 판 맨 아래에 생겨. 그 옆 + PO 추가로 PO를 넣으면 돼.</span></div><div class="dlg-f"><button class="btn sp" data-a="closeModal">취소</button><button class="btn pri" data-a="coNewSave">만들기</button></div></div></div>';
  if (m.type === 'settings') return dlg('설정', '<div class="cdl2">' + fld('항공은 며칠 걸려?', '<input type="number" min="0" inputmode="numeric" class="inp lg" data-m="modal.air" value="' + esc(m.air) + '" placeholder="예: 5">') + fld('해운은 며칠 걸려?', '<input type="number" min="0" inputmode="numeric" class="inp lg" data-m="modal.sea" value="' + esc(m.sea) + '" placeholder="예: 35">') + '</div><small class="mut">출하해서 고객사 반입까지 걸리는 날. 넣어 두면 반입일과 운송 방식만 골라도 출하일이 자동으로 채워져. 출하일을 직접 고치면 그 값을 지켜.</small>' + fld('우리 회사 메일 주소의 @ 뒷부분', '<input type="text" class="inp lg" data-fk="own" data-m="modal.own" data-e="settingsSave" value="' + esc(m.own) + '" placeholder="예: mycompany.com">', '메일 붙이기에서 내부 메일과 고객 메일을 가를 때 써. 여러 개면 쉼표로 나눠.'), '<button class="btn sp" data-a="closeModal">취소</button><button class="btn pri" data-a="settingsSave">저장</button>');
  if (m.type === 'import') return dlg('파일에서 가져오기', '<p>파일 안에 업체 ' + m.n.co + '곳, PO ' + m.n.cs + '개, ' + (SJ ? '줄 ' + m.n.it + '개, 소식 · 이력 ' + m.n.hs + '줄' + (m.n.pj >= 0 ? ', Major PJT 표 ' + m.n.pj + '행' : '') : '안건 ' + m.n.it + '개, 기록 ' + m.n.lg + '줄') + '이 있어.</p><p class="mut">합치기는 지금 자료를 그대로 두고 파일 내용을 더해. 같은 줄은 더 나중에 고친 쪽이 남아.</p><p class="mut">통째로 바꾸기는 지금 자료를 지우고 파일 내용만 남겨. 바로 되돌리기로 취소할 수 있어.' + (SJ ? ' 바꾸기 전 자료는 이 PC에 한 벌 따로 남겨 둬.' : '') + '</p>', '<button class="btn danger" data-a="importDo" data-v="replace">통째로 바꾸기</button><button class="btn sp" data-a="closeModal">취소</button><button class="btn pri" data-a="importDo" data-v="merge">합치기</button>');
  if (m.type === 'log') return logDlgHtml(m);
  if (m.type === 'tpl') return tplDlgHtml(m);
  if (m.type === 'mail') return mailDlgHtml(m);
  if (m.type === 'people') return peopleDlgHtml();
  return '';
}
ACT.adopt = function () { ui.modal = null; adoptLocal(); };

/* ── 건 추가 · 고치기 ── */
ACT.caseNew = function (el) {
  closeFloat();
  var cur = IX.cs[ui.sel], cos = companies();
  var co = (el && el.getAttribute('data-co')) || (cur && cur.companyId) || (cos[0] && cos[0].id) || '__new';
  ui.modal = { type: 'case', id: '', companyId: co, newCo: '', kind: 'voy', tplId: '', name: '', date: '', desc: '', ref: '', qty: '', cnt: '1', ship: '', lots: [{ qty: '', rdd: '', ship: '' }] };
  ui.focus = co === '__new' ? 'newCo' : 'cname'; render();
};
ACT.caseEdit = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c) return;
  ui.modal = { type: 'case', id: c.id, companyId: c.companyId, newCo: '', kind: c.kind || 'voy', tplId: c.tplId || '', name: c.name, date: c.date || '', ship: c.ship || '', mode: c.mode || '', shipAuto: c.shipAuto || 0, desc: c.desc || '', ref: c.ref || '', qty: c.qty || '', cnt: '', lots: [] };
  ui.focus = 'cname'; render();
};
function caseDlgHtml(m) {
  var cos = companies(), edit = !!m.id, c = IX.cs[m.id];
  var b = fld('업체', '<select class="inp lg" data-m="modal.companyId" data-c="rerender">' + cos.map(function (co) { return '<option value="' + co.id + '"' + (m.companyId === co.id ? ' selected' : '') + '>' + esc(co.name) + '</option>'; }).join('') + '<option value="__new"' + (m.companyId === '__new' ? ' selected' : '') + '>+ 새 업체</option></select>');
  if (m.companyId === '__new') b += fld('새 업체 이름', '<input type="text" class="inp lg" data-fk="newCo" data-m="modal.newCo" data-e="caseSave" value="' + esc(m.newCo) + '">');
  if (!edit) {   // 새 건은 업체와 이름만. 나머지는 판에서 그 자리에서
    b += fld('PO 이름', '<input type="text" class="inp lg" data-fk="cname" data-m="modal.name" data-e="caseSave" value="' + esc(m.name) + '" placeholder="' + (SJ ? '예: 스크러버 신규' : '예: PO 2412') + '">') + (m.err ? '<span class="chip red" style="align-self:flex-start">' + esc(m.err) + '</span>' : '');
    return dlg('PO 추가', b, '<button class="btn sp" data-a="closeModal">취소</button><button class="btn pri" data-a="caseSave">저장</button>');
  }
  if (m.kind !== 'lot') b += '<div class="fld"><span>종류</span><div class="row wrap">' + KINDS.filter(function (k) { return !k.hide; }).map(function (k) { return '<button type="button" class="flt' + (m.kind === k.k ? ' on' : '') + '" data-a="caseKind" data-v="' + k.k + '">' + k.name + '</button>'; }).join('') + '</div><small>' + esc((KINDS.filter(function (k) { return k.k === m.kind; })[0] || {}).hint || '') + '' + '</small></div>';
  b += fld('단계 틀', '<select class="inp lg" data-m="modal.tplId"><option value=""' + (!m.tplId ? ' selected' : '') + '>단계 없음 (안건만으로 굴림)</option>' + templates().map(function (t) { return '<option value="' + t.id + '"' + (m.tplId === t.id ? ' selected' : '') + '>' + esc(t.name) + ' · ' + (t.steps.length ? t.steps[0].no + '번 – ' + t.steps[t.steps.length - 1].no + '번' : '단계 없음') + '</option>'; }).join('') + '</select>', edit && c && c.tplId !== m.tplId ? '틀을 바꾸면 단계가 새 틀로 바뀌어. 같은 단계의 완료 표시는 남아.' : '나중에 바꿀 수 있어.');
  var voy = m.kind === 'voy', lot = m.kind === 'lot';
  var subc = lot && c && isSubCase(c);
  b += fld(subc || lot ? '항차 이름' : 'PO 이름', '<input type="text" class="inp lg" data-fk="cname" data-m="modal.name" data-e="caseSave" value="' + esc(m.name) + '" placeholder="' + (voy ? '예: PO 4500123, 12월 스팟 PO' : m.kind === 'past' ? '예: 유상 부품 PO, 전원 장치 고장' : m.kind === 'misc' ? '예: 종합' : '예: 첫 거래 준비') + '">');
  if (voy && !edit) b += lotsDlgHtml(m);
  var twoDates = '<div class="fld"><span>운송</span>' + modeBtns(m.mode, 'data-mp="modal"') + leadHint(m.mode) + '</div><div class="fld"><span>출하일 (우리)' + (m.shipAuto ? ' · 자동' : '') + '</span>' + dateSelHtml(m.ship, 'data-mp="modal.ship"', 1) + '</div><div class="fld"><span>반입일 (고객사)</span>' + dateSelHtml(m.date, 'data-mp="modal.date"', 1) + '</div>' + (dateClash(m) ? '<span class="chip red" style="align-self:flex-start">반입일이 출하일보다 빠르거나 같아</span>' : '');
  if (voy && edit && c && !lotsOfOrder(c).length) b += twoDates;
  if (voy && edit) b += fld('총 대수', '<input type="number" min="0" inputmode="numeric" class="inp lg" style="max-width:160px" data-m="modal.qty" value="' + esc(m.qty) + '">', '항차는 오른쪽 항차 목록의 + 항차로 더하고, 항차마다 수정에서 대수 · 희망 도착일을 고쳐.');
  if (lot) b += fld('대수', '<input type="number" min="0" inputmode="numeric" class="inp lg" style="max-width:160px" data-m="modal.qty" value="' + esc(m.qty) + '">') + twoDates;
  b += '<div class="col" style="gap:12px">' + (voy || lot ? '' : '<div class="fld"><span>기준 날짜</span>' + dateSelHtml(m.date, 'data-mp="modal.date"', 1) + '</div>') + fld('한 줄 설명', '<input type="text" class="inp lg" data-m="modal.desc" data-e="caseSave" value="' + esc(m.desc) + '" placeholder="' + (voy ? '예: 모델 · 도착지' : '예: 모델 · 수량 · 도착지') + '">') + '</div>';
  if (m.kind === 'past') b += fld('어느 장비 · 어느 PO 것인지 (안 써도 돼)', '<input type="text" class="inp lg" data-m="modal.ref" data-e="caseSave" value="' + esc(m.ref) + '">');
  if (m.err) b += '<span class="chip red" style="align-self:flex-start">' + esc(m.err) + '</span>';
  var f = (edit ? '<button class="btn danger" data-a="caseDelete">삭제하기</button><button class="btn" data-a="caseToggleClosed">' + (c && c.closed ? '다시 열기' : '끝난 PO로 접기') + '</button>' : '') + '<button class="btn sp" data-a="closeModal">취소</button><button class="btn pri" data-a="caseSave">저장</button>';
  return dlg(edit ? (subc || lot ? '항차 수정' : 'PO 수정') : 'PO 추가', b, f);
}
CHG.rerender = function () { render(); };
function lotsDlgHtml(m) {
  var lots = m.lots || [], sum = 0; lots.forEach(function (l) { sum += parseInt(l.qty, 10) || 0; });
  var tot = parseInt(m.qty, 10) || 0;
  var h = '<div class="lotq"><label class="fld"><span>총 대수</span><input type="number" min="0" inputmode="numeric" class="inp lg" data-fk="lotQty" data-m="modal.qty" data-c="lotQty" value="' + esc(m.qty) + '" placeholder="예: 15"></label>' +
    '<label class="fld"><span>몇 번에 나눠 보내?</span><input type="number" min="1" max="20" inputmode="numeric" class="inp lg" data-fk="lotCnt" data-m="modal.cnt" data-c="lotCnt" value="' + esc(m.cnt) + '"></label></div>';
  h += '<div class="fld"><span>항차마다 대수 · 출하일(우리) · 반입일(고객사)</span><div class="lotrows">' + lots.map(function (l, i) {
    return '<div class="lotrow"><b>' + lotNo(i) + '</b><input type="number" min="0" inputmode="numeric" class="inp" style="width:84px" data-m="modal.lots.' + i + '.qty" value="' + esc(l.qty) + '" aria-label="' + (i + 1) + '항차 대수"><span class="mut s14">대</span>' +
      modeBtns(l.mode, 'data-mp="modal.lots.' + i + '" data-dk="rdd"') +
      '<span class="lds"><span class="dl in">출하' + (l.shipAuto ? ' 자동' : '') + '</span>' + dateSelHtml(l.ship, 'data-mp="modal.lots.' + i + '.ship"') + '</span><span class="lds"><span class="dl cu">반입</span>' + dateSelHtml(l.rdd, 'data-mp="modal.lots.' + i + '.rdd"') + '</span>' + (dateClash({ ship: l.ship, date: l.rdd }) ? '<span class="chip red">반입이 출하보다 빠름</span>' : '') +
      '<button type="button" class="btn sm" data-a="lotDlgDel" data-i="' + i + '" aria-label="' + (i + 1) + '항차 빼기"' + (lots.length < 2 ? ' disabled' : '') + '>빼기</button></div>';
  }).join('') + '<button type="button" class="btn sm" style="align-self:flex-start" data-a="lotDlgAdd">+ 항차 추가</button></div>' +
    '<small>' + (tot && sum !== tot ? '<span class="chip amber">항차 합계 ' + sum + '대 · 총 ' + tot + '대</span> ' : '') + (lots.length > 1 ? '항차마다 전체 판에 따로 줄이 생겨. ' : '한 번에 보내면 이 PO 한 줄로 끝까지 가. ') + '날짜를 모르면 일정 확인 필요로 둬.</small>' + (function () { var x = lots.filter(function (l) { return l.mode && leadDays(l.mode) == null; })[0]; return x ? leadHint(x.mode) : ''; })() + '</div>';
  return h;
}
CHG.lotQty = function () { var m = ui.modal; var q = splitQty(m.qty, (m.lots || []).length || 1); (m.lots || []).forEach(function (l, i) { l.qty = q[i] === '' ? l.qty : q[i]; }); render(); };
CHG.lotCnt = function () {
  var m = ui.modal, n = Math.max(1, Math.min(20, parseInt(m.cnt, 10) || 1)), q = splitQty(m.qty, n), old = m.lots || [];
  m.lots = []; for (var i = 0; i < n; i++) { var o = old[i] || { rdd: '', ship: '', mode: (old[old.length - 1] || {}).mode || '' }; o.qty = m.qty ? q[i] : (o.qty || ''); m.lots.push(o); }
  m.cnt = String(n); render();
};
ACT.lotDlgAdd = function () { var m = ui.modal; m.lots = (m.lots || []).concat([{ qty: '', rdd: '', ship: '', mode: ((m.lots || [])[(m.lots || []).length - 1] || {}).mode || '' }]); m.cnt = String(m.lots.length); render(); };
ACT.lotDlgDel = function (el) { var m = ui.modal; if (m.lots.length < 2) return; m.lots.splice(+el.getAttribute('data-i'), 1); m.cnt = String(m.lots.length); render(); };
CHG.dsel = function (el) {
  var box = el.closest('.dsel'); if (!box) return;
  if (el.getAttribute('data-part') === 'm' && el.value) { var ye = box.querySelector('.ds-y'); if (ye && ye.disabled && +el.value < new Date().getMonth() + 1) ye.value = String(new Date().getFullYear() + 1); }
  var v = dselValue(box), mp = box.getAttribute('data-mp'), cid = box.getAttribute('data-case');
  if (mp) {
    setPath(mp, v);
    var parts = mp.split('.'), key = parts.pop(), o = ui; parts.forEach(function (p) { o = o && o[p]; });
    if (o) { if (key === 'ship') o.shipAuto = 0; else autoShip(o, key); }
    render(); return;
  }
  var k = box.getAttribute('data-k') === 'ship' ? 'ship' : 'date';
  var c = IX.cs[cid]; if (c) change(function () { c[k] = v; if (k === 'ship') c.shipAuto = 0; else autoShip(c, 'date'); touch('cases', c); }, (k === 'ship' ? '출하일' : '반입일') + '을 바꿨어');
};
function modeBtns(cur, attrs) {
  return '<span class="mdb" data-a="noop">' + MODES.map(function (x) { return '<button type="button" class="fl' + (cur === x[0] ? ' on' : '') + '" data-a="shipMode" data-v="' + x[0] + '" ' + attrs + '>' + x[1] + '</button>'; }).join('') + '</span>';
}
ACT.shipMode = function (el, e) {
  if (e) e.stopPropagation();
  var v = el.getAttribute('data-v'), mp = el.getAttribute('data-mp'), cid = el.getAttribute('data-case');
  var set = function (o, dk) { o.mode = o.mode === v ? '' : v; if (o.shipAuto) o.ship = ''; autoShip(o, dk); };
  if (mp) { var o = ui; mp.split('.').forEach(function (p) { o = o && o[p]; }); if (o) set(o, el.getAttribute('data-dk') || 'date'); render(); return; }
  var c = IX.cs[cid]; if (c) change(function () { set(c, 'date'); touch('cases', c); }, '운송 방식을 바꿨어');
};
function leadHint(mode) { return mode && leadDays(mode) == null ? '<small class="mut">더보기 &gt; 설정에서 ' + modeName(mode) + '이 며칠 걸리는지 넣으면 출하일을 반입일에서 거꾸로 채워줘.</small>' : ''; }
function addLotCase(o, i, qty, date, ship, mode, shipAuto) {
  return put('cases', { id: uid(), companyId: o.companyId, kind: 'lot', parent: o.id, tplId: 'tpl-lot', name: lotNo(i), qty: String(qty == null ? '' : qty).replace(/[^\d]/g, ''), date: date || '', ship: ship || '', mode: mode || '', shipAuto: shipAuto ? 1 : 0, desc: '', ref: '', order: i + 1, closed: false, steps: stepsFromTpl(IX.tpl['tpl-lot']), c: now() + i });
}
ACT.caseKind = function (el) { var m = ui.modal, k = el.getAttribute('data-v'); m.kind = k; if (!m.id) m.tplId = (KINDS.filter(function (x) { return x.k === k; })[0] || {}).tpl || ''; render(); };
function retemplate(c, tplId) {
  var old = c.steps || [], by = {}; old.forEach(function (s) { if (s.tid) by[s.tid] = s; });
  var out = stepsFromTpl(IX.tpl[tplId]).map(function (s) { var o = by[s.tid]; if (o) { s.id = o.id; s.st = o.st; s.seeded = o.seeded; delete by[s.tid]; } return s; });
  old.forEach(function (s) { if ((!s.tid || by[s.tid]) && (usedRecords(c, s.id) || s.st === 'done' || s.st === 'doing')) { s.orphan = 1; out.push(s); } });
  c.steps = out; c.tplId = tplId;
}
ACT.caseSave = ENT.caseSave = function () {
  var m = ui.modal; if (!m || m.type !== 'case') return;
  var name = (m.name || '').trim(), newCo = (m.newCo || '').trim();
  if (m.companyId === '__new' && !newCo) { m.err = '업체 이름을 써줘.'; ui.focus = 'newCo'; render(); return; }
  if (!name) { m.err = 'PO 이름을 써줘.'; ui.focus = 'cname'; render(); return; }
  ui.modal = null;
  change(function () {
    var coId = m.companyId;
    if (coId === '__new') {
      var ex = companies().filter(function (x) { return x.name.toLowerCase() === newCo.toLowerCase(); })[0];
      coId = ex ? ex.id : put('companies', { id: uid(), name: newCo, order: companies().length + 1, domains: '' }).id;
    }
    var c = IX.cs[m.id];
    if (c) {
      c.companyId = coId; c.kind = m.kind; c.name = name; c.date = m.date || ''; if (m.kind === 'voy' || m.kind === 'lot') { c.ship = m.ship || ''; c.mode = m.mode || ''; c.shipAuto = m.shipAuto ? 1 : 0; } c.desc = (m.desc || '').trim(); c.ref = (m.ref || '').trim();
      if (m.kind === 'voy' || m.kind === 'lot') c.qty = String(m.qty || '').replace(/[^\d]/g, '');
      if ((c.tplId || '') !== (m.tplId || '')) retemplate(c, m.tplId || '');
      touch('cases', c);
    } else {
      var max = 0; doc.cases.forEach(function (x) { if (x.companyId === coId && (x.order || 0) > max) max = x.order; });
      c = put('cases', { id: uid(), companyId: coId, kind: m.kind, tplId: m.tplId || '', name: name, po: '', date: m.date || '', desc: (m.desc || '').trim(), ref: (m.ref || '').trim(), order: max + 1, closed: false, steps: stepsFromTpl(IX.tpl[m.tplId]), c: now() });
      if (m.kind === 'voy') {
        c.qty = String(m.qty || '').replace(/[^\d]/g, '');
        var ls = m.lots || [];
        if (ls.length > 1) ls.forEach(function (l, i) { addLotCase(c, i, l.qty, l.rdd, l.ship, l.mode, l.shipAuto); });
        else {   // 한 번에 다 나가면 항차 줄 없이 이 한 줄로 끝까지 (3–18번)
          c.date = (ls[0] && ls[0].rdd) || ''; c.ship = (ls[0] && ls[0].ship) || ''; c.mode = (ls[0] && ls[0].mode) || ''; c.shipAuto = ls[0] && ls[0].shipAuto ? 1 : 0; if (!c.qty && ls[0]) c.qty = String(ls[0].qty || '');
          if (c.tplId === 'tpl-order' && IX.tpl['tpl-voyage']) { c.tplId = 'tpl-voyage'; c.steps = stepsFromTpl(IX.tpl['tpl-voyage']); }
        }
      }
    }
    ui.sel = c.id; saveUi();
  }, m.id ? '' : 'PO를 만들었어: ' + name);
};
ACT.caseDelete = function () {
  var c = IX.cs[ui.modal.id]; if (!c) return;
  var n = itemsOf(c.id).length + logsOf(c.id).length;
  var kids = !isLot(c) ? lotsOfOrder(c) : [];
  kids.forEach(function (x) { n += itemsOf(x.id).length + logsOf(x.id).length; });
  ui.modal = { type: 'confirm', title: caseTitle(c) + ' 지울까?', body: (kids.length ? '항차 ' + kids.length + '줄도 같이 지워져. ' : '') + '안건과 기록 ' + n + '줄도 같이 안 보이게 돼. 지운 직후에는 되돌리기로 살릴 수 있어.', ok: '삭제하기', act: 'caseDeleteDo', id: c.id }; render();
};
ACT.caseDelQuick = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var c = IX.cs[el.getAttribute('data-id')]; if (!c) return;
  change(function () { blkDelCase(c); }, '지웠어: ' + c.name + ' (Ctrl+Z로 되돌리기)');
};
ACT.caseDeleteDo = function () { var c = IX.cs[ui.modal.id]; ui.modal = null; if (c) change(function () { blkDelCase(c); }, '지웠어: ' + c.name); else render(); };
ACT.caseToggleClosed = function () { var c = IX.cs[ui.modal.id]; ui.modal = null; if (c) change(function () { c.closed = !c.closed; touch('cases', c); if (!isLot(c)) lotsOfOrder(c).forEach(function (x) { x.closed = c.closed; touch('cases', x); }); if (c.closed && ui.sel === c.id) ui.sel = ''; }, c.closed ? '다시 열었어: ' + c.name : '끝난 PO로 접었어: ' + c.name); };

/* ── 업체 관리 ── */
ACT.companies = function () { closeFloat(); ui.modal = { type: 'cos', rows: companies().map(function (c) { return { id: c.id, name: c.name, domains: c.domains || '', n: casesOf(c.id, false).length + casesOf(c.id, true).length }; }), add: '' }; render(); };
function cosDlgHtml(m) {
  var b = '';
  b += m.rows.map(function (r, i) {
    if (r.del) return '';
    return '<div class="row"><input type="text" class="inp" style="flex:1" data-m="modal.rows.' + i + '.name" value="' + esc(r.name) + '" aria-label="업체 이름">' +
      '<button class="btn sm" data-a="coMove" data-i="' + i + '" data-v="-1" aria-label="위로"' + (i === 0 ? ' disabled' : '') + '>위로</button><button class="btn sm" data-a="coMove" data-i="' + i + '" data-v="1" aria-label="아래로"' + (i === m.rows.length - 1 ? ' disabled' : '') + '>아래로</button>' +
      '<button class="btn sm danger" data-a="coDel" data-i="' + i + '"' + (r.n ? ' disabled title="PO가 ' + r.n + '개 있어서 못 지워"' : '') + '>삭제하기</button></div>';
  }).join('');
  b += '<div class="row"><input type="text" class="inp" style="flex:1" data-fk="coAdd" data-m="modal.add" data-e="coAdd" value="' + esc(m.add) + '" placeholder="+ 새 업체 이름 쓰고 Enter"></div>';
  return dlg('업체 관리', b, '<button class="btn sp" data-a="closeModal">취소</button><button class="btn pri" data-a="cosSave">저장</button>', 'mid');
}
ACT.coMove = function (el) { var m = ui.modal, i = +el.getAttribute('data-i'), j = i + (+el.getAttribute('data-v')); if (j < 0 || j >= m.rows.length) return; var t = m.rows[i]; m.rows[i] = m.rows[j]; m.rows[j] = t; render(); };
ACT.coDel = function (el) { ui.modal.rows[+el.getAttribute('data-i')].del = 1; render(); };
ENT.coAdd = function () { var m = ui.modal, v = (m.add || '').trim(); if (!v) return; m.rows.push({ id: '', name: v, domains: '', n: 0 }); m.add = ''; ui.focus = 'coAdd'; render(); };
ACT.cosSave = function () {
  var m = ui.modal; if ((m.add || '').trim()) m.rows.push({ id: '', name: m.add.trim(), domains: '', n: 0 });
  ui.modal = null;
  change(function () {
    var ord = 0;
    m.rows.forEach(function (r) {
      var co = r.id && IX.company[r.id], name = (r.name || '').trim();
      if (r.del) { if (co) { co.del = 1; touch('companies', co); } return; }
      ord++;
      if (co) { if (name) co.name = name; co.domains = (r.domains || '').trim(); co.order = ord; touch('companies', co); }
      else if (name) put('companies', { id: uid(), name: name, order: ord, domains: (r.domains || '').trim() });
    });
  });
};
ACT.settings = function () { closeFloat(); var mt = meta(); ui.modal = { type: 'settings', own: mt.ownDomains || '', air: mt.leadAir || '', sea: mt.leadSea || '' }; render(); };
ACT.settingsSave = ENT.settingsSave = function () {
  var md = ui.modal, v = (md.own || '').trim(), num = function (x) { x = String(x == null ? '' : x).replace(/[^\d]/g, ''); return x; };
  ui.modal = null;
  change(function () {
    var m = meta(); m.ownDomains = v; m.leadAir = num(md.air); m.leadSea = num(md.sea); touch('meta', m);
    Object.keys(IX.cs).forEach(function (k) { var c = IX.cs[k]; if (c.mode && (c.shipAuto || !c.ship) && autoShip(c, 'date')) touch('cases', c); });   // 자동 출하일 다시 계산
  });
};

/* ── 가져오기 ── */
var importDoc = null;
ACT.import = function () {
  closeFloat(); render();
  var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
  inp.onchange = function () {
    readImport(inp.files[0], function (err, d) {
      if (err) { toast(err); return; }
      importDoc = d;
      var L = function (a) { return a.filter(function (r) { return !r.del; }).length; };
      var pj = (d.meta || []).filter(function (r) { return r.id === 'pjt' && !r.del; })[0];
      ui.modal = { type: 'import', n: { co: L(d.companies), cs: L(d.cases), it: L(d.items), lg: L(d.logs), hs: L(d.hist || []), pj: pj && Array.isArray(pj.rows) ? pj.rows.length : -1 } }; render();
    });
  };
  inp.click();
};
ACT.importDo = function (el) { var d = importDoc; importDoc = null; ui.modal = null; if (!d) { render(); return; } if (el.getAttribute('data-v') === 'replace') importReplace(d); else importMerge(d); };

/* ── 기록 한 줄 고치기 ── */
function logDlgHtml(m) {
  var l = doc.logs.filter(function (x) { return x.id === m.id; })[0], c = l && IX.cs[l.caseId]; if (!c) return '';
  var b = '<div style="display:grid;grid-template-columns:230px minmax(0,1fr);gap:12px">' + fld('날짜 · 시간', '<input type="datetime-local" class="inp lg" data-m="modal.t" value="' + esc(m.t) + '">') +
    fld('보낸 쪽', '<select class="inp lg" data-m="modal.from" data-c="rerender">' + LOG_FROM.map(function (o) { return '<option value="' + o[0] + '"' + (m.from === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>') + '</div>' +
    fld('제목 · 한 줄', '<input type="text" class="inp lg" data-fk="ltext" data-m="modal.text" data-e="logDlgSave" value="' + esc(m.text) + '">') +
    fld('한 줄 요약 (안 써도 돼)', '<input type="text" class="inp lg" data-m="modal.sum" data-e="logDlgSave" value="' + esc(m.sum) + '">') +
    fld('본문', '<textarea class="inp" rows="8" data-m="modal.body" placeholder="메일 본문 (안 써도 돼)">' + esc(m.body || '') + '</textarea>') +
    '<div style="display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:12px">' + fld('단계', '<select class="inp lg" data-m="modal.stepId"><option value="">단계 없음</option>' + (c.steps || []).map(function (s) { return '<option value="' + s.id + '"' + (m.stepId === s.id ? ' selected' : '') + '>' + esc(s.no + ' ' + s.name) + '</option>'; }).join('') + '</select>') +
    (m.from === 'cu' || m.from === 'in' ? fld(m.from === 'cu' ? '내부 공유' : '고객 회신', '<select class="inp lg" data-m="modal.shared"><option value=""' + (!m.shared ? ' selected' : '') + '>표시 안 함</option><option value="n"' + (m.shared === 'n' ? ' selected' : '') + '>아직 안 함</option><option value="y"' + (m.shared === 'y' ? ' selected' : '') + '>함</option></select>') : '') + '</div>';
  return dlg('기록 수정', b, '<button class="btn danger" data-a="logDelete">삭제하기</button><button class="btn sp" data-a="closeModal">취소</button><button class="btn pri" data-a="logDlgSave">저장</button>');
}
ACT.logDlgSave = ENT.logDlgSave = function () {
  var m = ui.modal, l = doc.logs.filter(function (x) { return x.id === m.id; })[0]; ui.modal = null; if (!l) { render(); return; }
  var t = new Date(m.t).getTime(), text = (m.text || '').trim();
  change(function () { if (!isNaN(t)) l.t = t; l.from = m.from; if (text) l.text = text; l.sum = (m.sum || '').trim(); if (m.body != null) l.body = m.body; l.stepId = m.stepId || ''; l.shared = (m.from === 'cu' || m.from === 'in') ? m.shared || '' : ''; touch('logs', l); });
};
ACT.logDelete = function () { var m = ui.modal, l = doc.logs.filter(function (x) { return x.id === m.id; })[0]; ui.modal = null; if (l) change(function () { l.del = 1; touch('logs', l); }, '기록을 지웠어'); else render(); };

/* ── 단계 고치기 (틀 / 이 건만) ── */
function draftOf(steps) { return clone(steps || []).map(function (s) { s.defs = s.defs || []; return s; }); }
ACT.tplEdit = function () {
  closeFloat();
  var cur = IX.cs[ui.sel], first = (cur && IX.tpl[cur.tplId]) || templates()[0];
  var m = ui.modal = { type: 'tpl', scope: 'tpl', drafts: {}, tplId: first ? first.id : '', open: '', gone: [] };
  templates().forEach(function (t) { m.drafts[t.id] = { name: t.name, steps: draftOf(t.steps), order: t.order }; });
  m.cur = m.drafts[m.tplId] || null; render();
};
ACT.caseSteps = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c) return;
  ui.modal = { type: 'tpl', scope: 'case', caseId: c.id, cur: { name: c.name, steps: draftOf(c.steps) }, open: '' }; render();
};
function tplDlgHtml(m) {
  var isCase = m.scope === 'case', cur = m.cur;
  var left = '';
  if (!isCase) {
    left = '<div class="col tpl-l" style="width:250px;flex:none;gap:4px"><span class="se-ph" style="padding:0 10px 4px">틀</span>' + Object.keys(m.drafts).map(function (id) {
      var d = m.drafts[id], n = allCases(false).concat(allCases(true)).filter(function (c) { return c.tplId === id; }).length;
      return '<button class="tl' + (m.tplId === id ? ' on' : '') + '" data-a="tplPick" data-id="' + id + '"><b>' + esc(d.name) + '</b><span class="mut s14">' + (d.steps.length ? esc(d.steps[0].no) + '번 – ' + esc(d.steps[d.steps.length - 1].no) + '번' : '단계 없음') + ' · 쓰는 PO ' + n + '</span></button>';
    }).join('') + '<button class="tl" data-a="tplAdd"><b>+ 틀 추가</b></button>' +
      '<div class="col" style="gap:6px;margin-top:12px;padding:10px;border-radius:8px;background:#F5F6F8"><strong class="s14">고치는 곳은 두 군데</strong><span class="s14 mut">이 화면은 틀을 고쳐. 앞으로 만드는 PO의 기본값이야. PO 하나만 다르게 하려면 그 PO의 "단계 수정"으로 고쳐.</span></div></div>';
  }
  var mid = '<div class="col" style="flex:1;min-width:0;gap:2px">';
  if (cur) {
    mid += isCase ? '<span class="mut s14" style="padding:0 8px 6px">이 PO에만 적용돼. 틀은 그대로야.</span>' :
      '<div class="row" style="padding:0 8px 8px"><input type="text" class="inp lg" style="font-weight:700;max-width:340px" data-m="modal.cur.name" value="' + esc(cur.name) + '" aria-label="틀 이름"><span class="mut s14">끌어서 순서 바꾸기 · 줄을 펼치면 쪼개기, 추가, 기본 안건</span>' + (Object.keys(m.drafts).length > 1 ? '<button class="btn sm danger sp" data-a="tplDelete">삭제하기</button>' : '') + '</div>';
    var lastPh = null;
    cur.steps.forEach(function (s, i) {
      if ((s.phase || '') !== lastPh) { lastPh = s.phase || ''; if (lastPh) mid += '<div class="se-ph">' + esc(lastPh) + '</div>'; }
      var open = m.open === s.id, P = 'modal.cur.steps.' + i + '.';
      mid += '<div class="se-row' + (open ? ' open' : '') + '" data-se="' + i + '" draggable="true"><span class="se-grip" title="끌어서 순서 바꾸기">⋮⋮</span>' +
        '<input type="text" class="inp" data-m="' + P + 'no" value="' + esc(s.no) + '" aria-label="단계 번호" style="text-align:center;font-weight:700">' +
        '<input type="text" class="inp" data-m="' + P + 'name" data-fk="se-' + s.id + '" value="' + esc(s.name) + '" aria-label="단계 이름">' +
        '<span class="row">' + (s.star ? '<span class="chip amber">★ ' + esc(s.star) + '</span>' : '') + (!isCase && s.defs.length ? '<span class="chip">기본 안건 ' + s.defs.length + '</span>' : '') + (s.orphan ? '<span class="chip line">틀에서 빠짐</span>' : '') +
        (isCase ? '<select class="inp" style="width:104px" data-m="' + P + 'st" aria-label="상태">' + [['todo', '안 함'], ['doing', '진행 중'], ['done', '완료'], ['skip', '건너뜀']].map(function (o) { return '<option value="' + o[0] + '"' + (s.st === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' : '') +
        '<button class="btn sm" data-a="seOpen" data-id="' + s.id + '">' + (open ? '접기' : '펼치기') + '</button></span></div>';
      if (open) {
        mid += '<div class="se-x"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' + fld('구간 이름', '<input type="text" class="inp" data-m="' + P + 'phase" data-c="rerender" value="' + esc(s.phase || '') + '" placeholder="예: 보내기">') + fld('★ 기준일 이름 (없으면 비워 둬)', '<input type="text" class="inp" data-m="' + P + 'star" data-c="rerender" value="' + esc(s.star || '') + '" placeholder="예: B/L 선적일">') + '</div>' +
          fld('덧붙이는 말', '<input type="text" class="inp" data-m="' + P + 'note" value="' + esc(s.note || '') + '" placeholder="예: 기존 모델이면 건너뜀">');
        if (!isCase) {
          mid += '<div class="fld"><span>기본 안건</span><small>이 단계가 진행 중이 되면 이 안건이 미리 들어가.</small>' + s.defs.map(function (d, j) {
            return '<div class="row"><input type="text" class="inp" style="flex:1" data-m="' + P + 'defs.' + j + '.text" value="' + esc(d.text) + '" aria-label="기본 안건"><select class="inp" style="width:120px" data-m="' + P + 'defs.' + j + '.side" aria-label="자리"><option value="me"' + (d.side !== 'wait' ? ' selected' : '') + '>내 차례</option><option value="wait"' + (d.side === 'wait' ? ' selected' : '') + '>답 기다림</option></select><button class="btn sm" data-a="seDefDel" data-i="' + i + '" data-j="' + j + '">삭제하기</button></div>';
          }).join('') + '<input type="text" class="inp" data-fk="def-' + s.id + '" data-e="seDefAdd" data-i="' + i + '" placeholder="+ 기본 안건 쓰고 Enter"></div>';
        }
        mid += '<div class="row wrap"><button class="btn sm" data-a="seSplit" data-i="' + i + '">둘로 쪼개기</button><button class="btn sm" data-a="seAdd" data-i="' + i + '" data-v="0">위에 단계 추가</button><button class="btn sm" data-a="seAdd" data-i="' + i + '" data-v="1">아래에 단계 추가</button><button class="btn sm" data-a="seMove" data-i="' + i + '" data-v="-1">위로</button><button class="btn sm" data-a="seMove" data-i="' + i + '" data-v="1">아래로</button><button class="btn sm danger sp" data-a="seDel" data-i="' + i + '">삭제하기</button></div></div>';
      }
    });
    mid += '<button class="btn txt" style="align-self:flex-start;margin-top:6px" data-a="seAdd" data-i="' + (cur.steps.length - 1) + '" data-v="1">+ 맨 아래에 단계 추가</button>';
  }
  mid += '</div>';
  var right = '<div class="col tpl-r" style="width:300px;flex:none;gap:10px"><strong>바꿀 때 규칙</strong>' +
    [['이름 바꾸기', isCase ? '이 PO에만 바뀌어.' : '모든 PO에 바로 반영돼.'], ['단계 추가', isCase ? '안 함 상태로 들어가.' : '그 자리를 이미 지나간 PO에는 건너뜀으로 들어가. 놓친 일로 안 잡혀.'], ['삭제하기', isCase ? '붙어 있던 안건과 기록은 단계 없음으로 남아.' : '메일 · 메모 · 안건이 붙은 PO에서는 안 지워져. 틀에서 빠짐이라고만 표시돼.'], ['순서 바꾸기', '완료 · 진행 중 같은 상태는 그대로 따라가.'], ['둘로 쪼개기', '붙어 있던 기록은 앞 단계에 남아.'], ['새 단계 번호', '9 다음에 넣으면 9-1 처럼 가지 번호가 붙어. 번호 칸에서 바로 고칠 수 있어.']].map(function (r) { return '<div class="col"><span class="s14" style="font-weight:600">' + r[0] + '</span><span class="s14 mut">' + r[1] + '</span></div>'; }).join('') + '</div>';
  return '<div class="ov"><div class="dlg wide" role="dialog" aria-modal="true" aria-label="단계 수정"><div class="dlg-h"><h2>' + (isCase ? esc(cur.name) + ' · 이 PO만 단계 수정' : '단계 수정 (틀)') + '</h2></div><div class="dlg-b tpl-b" data-sc="tpl" style="flex-direction:row;gap:20px;align-items:flex-start">' + left + mid + right + '</div><div class="dlg-f"><span class="mut s14">저장한 뒤에도 되돌리기로 취소할 수 있어.</span><button class="btn sp" data-a="closeModal">취소</button><button class="btn pri" data-a="tplSave">저장</button></div></div></div>';
}
ACT.tplPick = function (el) { var m = ui.modal; m.tplId = el.getAttribute('data-id'); m.cur = m.drafts[m.tplId]; m.open = ''; render(); };
ACT.tplAdd = function () { var m = ui.modal, id = 'tpl-' + uid(); m.drafts[id] = { name: '새 틀', steps: [], order: Object.keys(m.drafts).length + 1, isNew: 1 }; m.tplId = id; m.cur = m.drafts[id]; m.open = ''; render(); };
ACT.tplDelete = function () {
  var m = ui.modal, n = allCases(false).concat(allCases(true)).filter(function (c) { return c.tplId === m.tplId; }).length;
  if (n) { toast('이 틀을 쓰는 PO가 ' + n + '개 있어서 못 지워'); return; }
  m.gone.push(m.tplId); delete m.drafts[m.tplId]; m.tplId = Object.keys(m.drafts)[0] || ''; m.cur = m.drafts[m.tplId] || null; render();
};
ACT.seOpen = function (el) { var m = ui.modal, id = el.getAttribute('data-id'); m.open = m.open === id ? '' : id; render(); };
function branchNo(steps, i) {
  var above = steps[i]; if (!above) return steps.length ? '0' : '1';
  var base = String(above.no).split('-')[0], n = 0;
  steps.forEach(function (s) { var p = String(s.no).split('-'); if (p[0] === base && p[1] && +p[1] > n) n = +p[1]; });
  return base + '-' + (n + 1);
}
ACT.seAdd = function (el) {
  var m = ui.modal, st = m.cur.steps, i = +el.getAttribute('data-i'), below = el.getAttribute('data-v') === '1';
  var at = below ? i + 1 : i, ref = st[i] || {};
  var s = { id: 's' + uid(), no: branchNo(st, below ? i : i - 1), name: '', phase: ref.phase || '', star: '', note: '', defs: [] };
  if (m.scope === 'case') { s.id = uid(); s.tid = ''; s.st = 'todo'; s.own = 1; }
  st.splice(Math.max(0, at), 0, s); m.open = s.id; ui.focus = 'se-' + s.id; render();
};
ACT.seSplit = function (el) {
  var m = ui.modal, st = m.cur.steps, i = +el.getAttribute('data-i'), o = st[i];
  var s = { id: 's' + uid(), no: branchNo(st, i), name: o.name + ' (뒤)', phase: o.phase || '', star: '', note: '', defs: [], splitFrom: o.id };
  if (m.scope === 'case') { s.id = uid(); s.tid = ''; s.own = 1; s.st = (o.st === 'done' || o.st === 'skip') ? o.st : 'todo'; delete s.splitFrom; }
  st.splice(i + 1, 0, s); m.open = s.id; ui.focus = 'se-' + s.id; render();
};
ACT.seDel = function (el) { var m = ui.modal; m.cur.steps.splice(+el.getAttribute('data-i'), 1); m.open = ''; render(); };
ACT.seMove = function (el) { var st = ui.modal.cur.steps, i = +el.getAttribute('data-i'), j = i + (+el.getAttribute('data-v')); if (j < 0 || j >= st.length) return; var t = st[i]; st[i] = st[j]; st[j] = t; render(); };
ACT.seDefDel = function (el) { ui.modal.cur.steps[+el.getAttribute('data-i')].defs.splice(+el.getAttribute('data-j'), 1); render(); };
ENT.seDefAdd = function (el) { var v = el.value.trim(); if (!v) return; var s = ui.modal.cur.steps[+el.getAttribute('data-i')]; s.defs.push({ text: v, side: 'me' }); el.value = ''; ui.focus = 'def-' + s.id; render(); };
var seDrag = -1;
document.addEventListener('dragstart', function (e) { var r = e.target.closest && e.target.closest('.se-row'); if (!r) return; if (/^(INPUT|SELECT)$/.test(document.activeElement && document.activeElement.tagName)) { e.preventDefault(); return; } seDrag = +r.getAttribute('data-se'); try { e.dataTransfer.setData('text/plain', 'step'); e.dataTransfer.effectAllowed = 'move'; } catch (x) {} });
document.addEventListener('dragover', function (e) { if (seDrag < 0) return; var r = e.target.closest && e.target.closest('.se-row'); if (!r) return; e.preventDefault(); [].forEach.call(document.querySelectorAll('.se-row.over'), function (x) { x.classList.remove('over'); }); r.classList.add('over'); });
document.addEventListener('drop', function (e) {
  if (seDrag < 0) return; var r = e.target.closest && e.target.closest('.se-row'), from = seDrag; seDrag = -1; if (!r || !ui.modal || !ui.modal.cur) return; e.preventDefault();
  var to = +r.getAttribute('data-se'), st = ui.modal.cur.steps; if (to === from) { render(); return; }
  var s = st.splice(from, 1)[0]; st.splice(to, 0, s); var nb = st[to - 1] || st[to + 1]; if (nb) s.phase = nb.phase || ''; render();
});
document.addEventListener('dragend', function () { seDrag = -1; });
function cleanSteps(steps) { return steps.filter(function (s) { return (s.name || '').trim(); }).map(function (s) { s.no = String(s.no || '').trim() || '?'; s.name = s.name.trim(); s.phase = (s.phase || '').trim(); s.star = (s.star || '').trim(); s.note = (s.note || '').trim(); s.defs = (s.defs || []).filter(function (d) { return (d.text || '').trim(); }); return s; }); }
ACT.tplSave = function () {
  var m = ui.modal; ui.modal = null;
  if (m.scope === 'case') {
    var c = IX.cs[m.caseId]; if (!c) { render(); return; }
    change(function () {
      var before = {}; c.steps.forEach(function (s) { before[s.id] = s; });
      c.steps = cleanSteps(m.cur.steps).map(function (s) { var o = before[s.id]; if (o && (o.name !== s.name || o.no !== s.no)) s.own = 1; delete s.defs; if (s.st === 'doing' && (!o || o.st !== 'doing')) seedDefaults(c, s); return s; });
      touch('cases', c);
    }, '이 PO의 단계를 고쳤어');
    return;
  }
  change(function () {
    m.gone.forEach(function (id) { var t = IX.tpl[id]; if (t) { t.del = 1; touch('templates', t); } });
    Object.keys(m.drafts).forEach(function (id) {
      var d = m.drafts[id], t = IX.tpl[id], steps = cleanSteps(d.steps), old = t ? t.steps : [];
      var same = t && t.name === d.name && JSON.stringify(old) === JSON.stringify(steps);
      if (same) return;
      if (!t) t = { id: id, order: d.order, steps: [] };
      t.name = (d.name || '').trim() || '이름 없는 틀'; t.steps = steps;
      put('templates', t); reindex();
      applyTemplate(t, old);
      t.steps.forEach(function (s) { delete s.splitFrom; });
    });
  }, '단계 틀을 고쳤어');
};

/* ── 메일 붙이기 ── */
ACT.mailOpen = function (el) {
  closeFloat();
  ui.modal = { type: 'mail', raw: '', rows: [], caseId: (el && el.getAttribute('data-id')) || '' };
  ui.focus = 'mraw'; render();
};
var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
function parseMailDate(s) {
  s = (s || '').trim(); var m, h, mi;
  m = /(\d{4})\s*[-.\/년]\s*(\d{1,2})\s*[-.\/월]\s*(\d{1,2})\s*일?/.exec(s);
  var tm = /(오전|오후|AM|PM)?\s*(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?/i.exec(m ? s.slice(m.index + m[0].length) : s);
  h = tm ? +tm[2] : 9; mi = tm ? +tm[3] : 0;
  if (tm) { var ap = (tm[1] || tm[4] || '').toUpperCase(); if ((ap === 'PM' || ap === '오후') && h < 12) h += 12; if ((ap === 'AM' || ap === '오전') && h === 12) h = 0; }
  if (m) return new Date(+m[1], +m[2] - 1, +m[3], h, mi).getTime();
  m = /([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})/.exec(s);
  if (m && MONTHS[m[1].toLowerCase()] != null) return new Date(+m[3], MONTHS[m[1].toLowerCase()], +m[2], h, mi).getTime();
  m = /(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?,?\s+(\d{4})/.exec(s);
  if (m && MONTHS[m[2].toLowerCase()] != null) return new Date(+m[3], MONTHS[m[2].toLowerCase()], +m[1], h, mi).getTime();
  return 0;
}
function doms(s) { return String(s || '').toLowerCase().split(/[\s,;]+/).map(function (x) { return x.replace(/^@/, ''); }).filter(Boolean); }
function hasDom(text, list) { text = String(text || '').toLowerCase(); return list.some(function (d) { return text.indexOf(d) >= 0; }); }
function parseMails(raw, presetCase) {
  var H = [['from', /^\s*(?:보낸\s?사람|보낸이|발신|From)\s*[:：]\s*(.*)$/i], ['date', /^\s*(?:보낸\s?날짜|보낸\s?시간|날짜|Sent|Date)\s*[:：]\s*(.*)$/i], ['subj', /^\s*(?:제목|Subject)\s*[:：]\s*(.*)$/i], ['to', /^\s*(?:받는\s?사람|수신|To)\s*[:：]\s*(.*)$/i]];
  var mails = [], cur = null;
  String(raw || '').split(/\r?\n/).forEach(function (line) {
    for (var i = 0; i < H.length; i++) {
      var m = H[i][1].exec(line);
      if (m) { var k = H[i][0]; if (!cur || cur[k] != null || (k === 'from' && (cur.subj != null || cur.date != null))) { cur = { body: '' }; mails.push(cur); } cur[k] = m[1].trim(); return; }
    }
    if (cur) cur.body += line + '\n';
  });
  var own = doms(meta().ownDomains), cos = companies(), pc = IX.cs[presetCase];
  return mails.filter(function (x) { return x.subj || x.from; }).map(function (x) {
    var all = [x.from, x.to, x.subj, x.body].join(' ').toLowerCase(), from = 'in', co = null, unsure = {};
    var fromCo = cos.filter(function (c) { return doms(c.domains).length && hasDom(x.from, doms(c.domains)); })[0];
    var toCo = cos.filter(function (c) { return doms(c.domains).length && hasDom(x.to, doms(c.domains)); })[0];
    var isOwn = own.length && hasDom(x.from, own);
    if (fromCo) { from = 'cu'; co = fromCo; }
    else if (isOwn && toCo) { from = 'us'; co = toCo; }
    else if (isOwn) { from = 'in'; }
    else { unsure.from = 1; from = /@/.test(x.from || '') && own.length ? 'cu' : 'in'; }
    if (!co) { co = cos.filter(function (c) { return all.indexOf(c.name.toLowerCase()) >= 0; })[0] || null; if (co && !pc) unsure.co = 1; }
    if (!co && pc) co = IX.company[pc.companyId];
    var cs = null;
    /* 메일에 이름이 적힌 PO를 고름. 항차(PO 2412 같은 줄)가 적혀 있으면 윗 PO보다 그쪽이 먼저 */
    var byName = function (l) { var hit = l.filter(function (c) { return c.name.length > 1 && all.indexOf(c.name.toLowerCase()) >= 0; }); return hit.filter(isSubCase).sort(function (a, b) { return b.name.length - a.name.length; })[0] || hit[0] || null; };
    if (pc && (!co || co.id === pc.companyId)) cs = (pc.kind !== 'voy' && hasKids(pc) && byName(lotsOfOrder(pc).filter(function (c) { return !c.closed; }))) || pc;
    else if (co) {
      var list = casesOf(co.id, false);
      cs = byName(list);
      if (!cs) { cs = list.filter(function (c) { return stageState(c) === 'doing'; })[0] || list[0] || null; if (list.length > 1) unsure.cs = 1; }
    }
    var st = cs && curStep(cs);
    var t = parseMailDate(x.date); if (!t) { t = now(); unsure.t = 1; }
    return { on: !!cs, t: toLocalInput(t), from: from, title: x.subj || '(제목 없음)', coId: co ? co.id : '', caseId: cs ? cs.id : '', stepId: st ? st.id : '', addItem: false, unsure: unsure, body: (x.body || '').trim() };
  });
}
function mailRowsHtml(m) {
  if (!m.rows.length) return '<span class="none" style="padding:0">' + ((m.raw || '').trim() ? '메일 머리 줄(보낸 사람 · 보낸 날짜 · 제목 / From · Sent · Subject)을 못 찾았어. 머리 줄까지 같이 복사해서 붙여줘.' : '왼쪽에 붙이면 여기에 메일별로 나와.') + '</span>';
  var cos = companies();
  return '<div class="mp-row s14 mut" style="border-top:0;font-weight:600;padding:0 0 4px"><span></span><span>날짜</span><span>보낸 쪽</span><span>제목</span><span>업체</span><span>PO</span><span>단계</span></div>' + m.rows.map(function (r, i) {
    var P = 'modal.rows.' + i + '.', cs = IX.cs[r.caseId], list = r.coId ? casesOf(r.coId, false) : [];
    return '<div class="mp-row"><input type="checkbox" data-m="' + P + 'on" data-c="mailCount"' + (r.on ? ' checked' : '') + ' aria-label="이 메일 저장" style="width:18px;height:18px">' +
      '<input type="datetime-local" class="inp' + (r.unsure.t ? ' unsure' : '') + '" data-m="' + P + 't" value="' + esc(r.t) + '" aria-label="날짜" style="padding:0 4px;font-size:13px">' +
      '<select class="inp' + (r.unsure.from ? ' unsure' : '') + '" data-m="' + P + 'from" aria-label="보낸 쪽">' + LOG_FROM.slice(1).map(function (o) { return '<option value="' + o[0] + '"' + (r.from === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
      '<input type="text" class="inp" data-m="' + P + 'title" value="' + esc(r.title) + '" aria-label="제목">' +
      '<select class="inp' + (r.unsure.co || !r.coId ? ' unsure' : '') + '" data-m="' + P + 'coId" data-c="mailCo" data-i="' + i + '" aria-label="업체"><option value="">업체 고르기</option>' + cos.map(function (c) { return '<option value="' + c.id + '"' + (r.coId === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select>' +
      '<select class="inp' + (r.unsure.cs || !r.caseId ? ' unsure' : '') + '" data-m="' + P + 'caseId" data-c="mailCase" data-i="' + i + '" aria-label="PO"><option value="">PO 고르기</option>' + list.map(function (c) { return '<option value="' + c.id + '"' + (r.caseId === c.id ? ' selected' : '') + '>' + esc(caseTitle(c)) + '</option>'; }).join('') + '</select>' +
      '<select class="inp" data-m="' + P + 'stepId" aria-label="단계"><option value="">단계 없음</option>' + (cs ? cs.steps : []).map(function (s) { return '<option value="' + s.id + '"' + (r.stepId === s.id ? ' selected' : '') + '>' + esc(s.no + ' ' + s.name) + '</option>'; }).join('') + '</select>' +
      '<span></span><label class="row s14" style="grid-column:2 / -1;gap:6px;color:#3F4753"><input type="checkbox" data-m="' + P + 'addItem"' + (r.addItem ? ' checked' : '') + ' style="width:16px;height:16px">내 차례 안건으로도 넣기 (고객 메일이면 "내부 공유", 그 밖에는 "회신")</label></div>';
  }).join('');
}
function mailDlgHtml(m) {
  var n = m.rows.filter(function (r) { return r.on && r.caseId; }).length;
  var body = '<div class="col" style="width:330px;flex:none;gap:8px"><strong>1. 붙여넣기 <span class="mut s14" style="font-weight:400">Ctrl + V</span></strong>' +
    '<textarea class="inp" data-fk="mraw" data-m="modal.raw" data-i="mailParse" rows="18" placeholder="메일 여러 통을 머리 줄째로 복사해서 여기에 붙여줘.&#10;&#10;보낸 사람: …&#10;보낸 날짜: …&#10;제목: …" aria-label="메일 붙여넣기">' + esc(m.raw) + '</textarea>' +
    '<span class="s14 mut">보낸 사람 · 보낸 날짜 · 제목 줄이 나오는 곳에서 잘라. 저장하는 것은 날짜 · 보낸 쪽 · 제목뿐이야. 원문은 저장 안 해.</span>' +
    (meta().ownDomains ? '' : '<span class="s14" style="color:#7A4700">더보기의 "우리 회사 메일 주소 설정"과 업체 관리의 메일 주소를 적어 두면 내부 · 고객을 알아서 갈라.</span>') + '</div>' +
    '<div class="col" style="flex:1;min-width:0;gap:6px"><strong>2. 메일별 확인 <span class="mut s14" style="font-weight:400">추정이 틀리면 칸을 눌러 고쳐. 노란 칸은 자신 없는 추정이야.</span></strong><div id="mpRows">' + mailRowsHtml(m) + '</div></div>';
  return '<div class="ov"><div class="dlg wide" role="dialog" aria-modal="true" aria-label="메일 붙이기"><div class="dlg-h"><h2>메일 붙이기</h2></div><div class="dlg-b" data-sc="mail" style="flex-direction:row;gap:20px;align-items:flex-start">' + body + '</div><div class="dlg-f"><span class="mut s14">저장한 뒤에도 되돌리기를 누르면 방금 붙인 메일이 한 번에 취소돼.</span><button class="btn sp" data-a="closeModal">취소</button><button class="btn pri" id="mpSave" data-a="mailSave"' + (n ? '' : ' disabled') + '>체크한 ' + n + '통 저장</button></div></div></div>';
}
function mailCount() { var m = ui.modal, n = m.rows.filter(function (r) { return r.on && r.caseId; }).length, b = document.getElementById('mpSave'); if (b) { b.textContent = '체크한 ' + n + '통 저장'; b.disabled = !n; } }
ACT.mailParse = function () { var m = ui.modal; m.rows = parseMails(m.raw, m.caseId); var el = document.getElementById('mpRows'); if (el) el.innerHTML = mailRowsHtml(m); mailCount(); };
CHG.mailCount = function () { mailCount(); };
CHG.mailCo = function (el) { var r = ui.modal.rows[+el.getAttribute('data-i')]; r.coId = el.value; var list = r.coId ? casesOf(r.coId, false) : []; var cs = list.filter(function (c) { return stageState(c) === 'doing'; })[0] || list[0]; r.caseId = cs ? cs.id : ''; r.stepId = cs && curStep(cs) ? curStep(cs).id : ''; r.unsure.co = 0; r.unsure.cs = list.length > 1 ? 1 : 0; r.on = !!cs; render(); };
CHG.mailCase = function (el) { var r = ui.modal.rows[+el.getAttribute('data-i')]; r.caseId = el.value; var cs = IX.cs[r.caseId]; r.stepId = cs && curStep(cs) ? curStep(cs).id : ''; r.unsure.cs = 0; r.on = !!cs; render(); };
ACT.mailSave = function () {
  var m = ui.modal, rows = m.rows.filter(function (r) { return r.on && IX.cs[r.caseId]; }); if (!rows.length) return;
  ui.modal = null;
  change(function () {
    rows.forEach(function (r) {
      var t = new Date(r.t).getTime(); if (isNaN(t)) t = now();
      var title = (r.title || '').trim() || '(제목 없음)';
      put('logs', { id: uid(), caseId: r.caseId, stepId: r.stepId || '', itemId: '', t: t, from: r.from, text: title, body: r.body || '', sum: '', shared: r.from === 'cu' ? 'n' : '' });
      if (r.addItem) newItem(r.caseId, 'me', (r.from === 'cu' ? '내부 공유: ' : '회신: ') + title, { stepId: r.stepId || '', noParse: true });
    });
  }, '메일 ' + rows.length + '통을 붙였어');
};

/* 업체 추가: 이름 하나만 쓰면 끝 */
/* 업체 추가 · 정보: 짧은 이름(판에 크게) + 정식 이름 · 담당자 연락처(판에 작고 연하게) */
ACT.coNew = function () { closeFloat(); ui.modal = { type: 'coNew', id: '', name: '', full: '', contact: '', domains: '' }; ui.focus = 'coNewName'; render(); };
ACT.coEdit = function (el, e) {
  if (e) e.stopPropagation();
  var co = IX.company[el.getAttribute('data-id')]; if (!co) return; closeFloat();
  ui.modal = { type: 'coNew', id: co.id, name: co.name, full: co.full || '', contact: co.contact || '', domains: co.domains || '' }; ui.focus = 'coNewName'; render();
};
function coDlgHtml(m) {
  var b = fld('짧은 이름 (판에 크게 보여)', '<input type="text" class="inp lg" data-fk="coNewName" data-m="modal.name" data-e="coNewSave" value="' + esc(m.name || '') + '" placeholder="예: 업체 A">') +
    fld('정식 이름 (작고 연하게)', '<input type="text" class="inp lg" data-m="modal.full" data-e="coNewSave" value="' + esc(m.full || '') + '" placeholder="예: Alpha Industries Co., Ltd.">') +
    fld('담당자 · 연락처', '<textarea class="inp" rows="3" data-m="modal.contact" placeholder="한 줄에 한 사람씩&#10;예: John Kim (구매) +49 123 4567 · john@alpha.example">' + esc(m.contact || '') + '</textarea>', '업체 줄에 작게 늘 보여. 여러 명이면 줄을 나눠.') +
    (m.err ? '<span class="chip red" style="align-self:flex-start">' + esc(m.err) + '</span>' : '');
  return dlg(m.id ? '업체 정보' : '업체 추가', b, '<button class="btn sp" data-a="closeModal">취소</button><button class="btn pri" data-a="coNewSave">' + (m.id ? '저장' : '만들기') + '</button>');
}
ACT.coNewSave = ENT.coNewSave = function () {
  var m = ui.modal; if (!m || m.type !== 'coNew') return;
  var name = (m.name || '').trim(); if (!name) { m.err = '업체 이름을 써줘.'; ui.focus = 'coNewName'; render(); return; }
  var ex = companies().filter(function (x) { return x.id !== m.id && x.name.toLowerCase() === name.toLowerCase(); })[0];
  if (ex) { m.err = '이미 있는 업체야.'; ui.focus = 'coNewName'; render(); return; }
  ui.modal = null;
  var full = (m.full || '').trim(), contact = (m.contact || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).join('\n'), domains = (m.domains || '').trim(), co = m.id && IX.company[m.id];
  if (co) { change(function () { co.name = name; co.full = full; co.contact = contact; co.domains = domains; touch('companies', co); }, '업체 정보를 바꿨어'); return; }
  change(function () { put('companies', { id: uid(), name: name, full: full, contact: contact, order: companies().length + 1, domains: domains }); }, '업체를 만들었어: ' + name);
  setTimeout(function () { var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = b.scrollHeight; }, 50);
};

/* ───────── 프레젠테이션 (수주 78, 12/20 사용자) ─────────
 * "발표할 때는 딱 한눈에 컴팩트하게 · 수정 불가하게 · 딱 수정 불가입니다 다른 창입니다 느낌 나게 커버를" · "탭 제일 우측에" · "프레젠테이션이라고"
 * 탭 줄 맨 오른쪽(끌어서 옮기는 탭 아님) "프레젠테이션" → 판(Dashboard)을 화면 전체를 덮는 어두운 틀 안 흰 종이로 띄움.
 * 위 띠 = "프레젠테이션 · 읽기 전용" + 닫기(Esc). 안에서는 아무것도 못 고침: 누르기 · 쓰기 · 우클릭 · 끌기 · 붙여 넣기 막음(굴리기는 됨).
 * 적는 칸 테 · 회색 면 · 느낌표 · 고르는 칸 화살표 · "여기에 입력하세요" 줄 · + 단추 · ✕ 숨김, 빈 칸 = 흐린 "—". 자료는 그대로(화면만). */
/* 12/20 사용자 "프레젠테이션 너무 작아서 누르기 힘들어, 잘 안 보이고" · "이런 데(업체 제목 줄) 어딘가" → 탭 줄에서 빼서 Dashboard 제목 줄 맨 오른쪽 또렷한 단추(화면 바꾸기가 아니라 '하는 일'이라 탭이 아님). 전체 · 어느 업체든 같은 자리 */
function presTab() { return ''; }
function presHeadBtn() { return SJ ? '<button type="button" class="ctpres bpres" data-a="presOn" title="발표용: 한눈에 보는 읽기 전용 화면 (Esc로 닫기)"><span class="bpresi" aria-hidden="true"></span>프레젠테이션</button>' : ''; }
function presBar() {
  return '<div class="presbar" role="banner"><span class="presttl">프레젠테이션</span><span class="presro">읽기 전용 · 고칠 수 없음</span>' +
    presRailBtn() + '<button type="button" class="presx" data-a="presOff" title="닫고 판으로 돌아가기">닫기 <kbd>Esc</kbd></button></div>' + presNoteHtml();
}
ACT.presOn = function (el, e) {
  if (e) e.stopPropagation(); closeFloat(); tplLeave(); ui.pop = null; ui.menu = false; ui.editCase = ''; ui.editItem = ''; ui.add = null; ui.linkFrom = ''; ui.cur = null; ui.pres = 1;
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); if (typeof remHide === 'function') remHide();
  render(); var b = document.querySelector('.bscroll'); if (b) b.scrollTop = 0;
};
/* 왼쪽 목록 접기 · 펴기(12/20 사용자 "좌측 리스트도 프레젠테이션 화면에서 접었다 폈다 할 수 있게"): 띠 단추 · Ctrl+\\, 평소 접기와 같은 기억(hc_railoff) */
function presRailBtn() { var off = typeof railOff === 'function' && railOff(); return '<button type="button" class="presrl' + (off ? ' off' : '') + '" data-a="presRail" aria-pressed="' + off + '" title="왼쪽 목록 ' + (off ? '펴기' : '접기') + ' (Ctrl+\\)">' + (typeof ICO_RAIL === 'string' ? ICO_RAIL : '') + '<span>' + (off ? '목록 펴기' : '목록 접기') + '</span></button>'; }
ACT.presRail = function (el, e) { if (e) e.stopPropagation(); ACT.railTog(); var b = document.querySelector('.presbar .presrl'); if (b) b.outerHTML = presRailBtn(); };
ACT.presOff = function (el, e) { if (e) e.stopPropagation(); ui.pres = 0; presZoom(1); render(); };
function presOn() { return !!(SJ && ui.pres && !ui.tplView); }
/* 그린 뒤(30-core render): 칸 모양만 바꿈. 끄면 다음 그리기에서 원래대로 */
function presPaint(root) {
  var on = presOn(); document.documentElement.classList.toggle('pres', on);
  [].forEach.call((root || document).querySelectorAll('.bscroll input, .bscroll textarea, .bscroll select'), function (x) {
    if (on) {
      if (x.tagName === 'SELECT') { if (!x.value) { var op = x.querySelector('option[value=""]'); if (op) { if (!op.hasAttribute('data-t')) op.setAttribute('data-t', op.textContent); op.textContent = '—'; } } }
      else { if (!x.hasAttribute('data-ph0')) x.setAttribute('data-ph0', x.getAttribute('placeholder') || ''); x.setAttribute('placeholder', '—'); }
      x.setAttribute('tabindex', '-1'); x.readOnly = true;
    } else if (x.hasAttribute('data-ph0')) { x.setAttribute('placeholder', x.getAttribute('data-ph0')); x.removeAttribute('data-ph0'); x.removeAttribute('tabindex'); x.readOnly = false; }
  });
  if (on) presTrim(root || document);
  if (!on) [].forEach.call((root || document).querySelectorAll('.bscroll option[data-t]'), function (op) { if (op.textContent === '—' && !(op.parentNode.classList.contains('nb'))) op.textContent = op.getAttribute('data-t'); });
}
/* 막기: 띠(닫기) 밖은 누르기 · 쓰기 · 우클릭 · 끌기 · 붙여 넣기 모두 무시. 굴리기(휠 · 스크롤 막대 · 방향키 · PgUp/PgDn · Space)는 됨 */
/* 앱 밖 창(업데이트 창 등, #app 바깥)은 막지 않음 — 12/20 사용자 "업데이트 버튼 눌러도 안 넘어가" */
function presFree(t) { return !!(t && t.closest && (t.closest('.presbar, .presnote') || (document.getElementById('app') && !t.closest('#app')))); }
if (typeof document !== 'undefined') {
  var presBlock = function (e) {
    if (!presOn() || presFree(e.target)) return;
    if (e.type === 'click' && e.target.closest && e.target.closest('.rail') && !e.target.closest('.radd, .rcoadd, .rmini, .rfold .ud, button.pm')) return;   // 왼쪽 목록 = 고르기 · 업체 접기/펴기(▸) · 구역 접기/펴기만(사용자 "프레젠테이션 리스트는 선택 가능하게" · "접었다 폈다"). 누름(mousedown)은 막아 끌기 · 이름 고치기 · 우클릭은 안 됨
    if (e.type === 'mousedown' || e.type === 'pointerdown') { var sc = e.target && e.target.closest && e.target.closest('.bscroll'); if (sc && e.target === sc && e.offsetX > sc.clientWidth) return; }   // 스크롤 막대 잡기
    e.preventDefault(); e.stopImmediatePropagation();
  };
  ['mousedown', 'pointerdown', 'click', 'dblclick', 'contextmenu', 'dragstart', 'drop', 'paste', 'cut', 'beforeinput', 'input', 'change'].forEach(function (t) { document.addEventListener(t, presBlock, { capture: true, passive: false }); });   // touchstart는 안 막음: 아이패드 · 폰에서 두 손가락 확대 · 축소 · 밀기 되게(사용자 12/20). 손가락 누름은 click에서 막힘
  document.addEventListener('focusin', function (e) { if (presOn() && !presFree(e.target) && e.target.blur) e.target.blur(); }, true);
  window.addEventListener('keydown', function (e) {
    if (!presOn() || window.__hcLocked) return;   // 업데이트 창이 떠 있으면 그 창 규칙대로
    if (e.target && e.target.closest && e.target.closest('.presnote')) return;   // 슬라이드 노트 = 그냥 쓰기(Esc = 노트에서 나오기, 아래)
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); ACT.presOff(); return; }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.code === 'Backslash' || e.key === '\\' || e.key === '\u20a9')) { e.preventDefault(); e.stopImmediatePropagation(); ACT.presRail(); return; }   // 목록 접기 · 펴기
    var nav = /^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key) && !e.ctrlKey && !e.altKey && !e.metaKey;
    if (nav) { var b = document.querySelector('.bscroll'); if (b) { e.preventDefault(); var h = b.clientHeight * .9, d = { ArrowUp: -60, ArrowDown: 60, PageUp: -h, PageDown: h, ' ': e.shiftKey ? -h : h }[e.key]; if (e.key === 'Home') b.scrollTop = 0; else if (e.key === 'End') b.scrollTop = b.scrollHeight; else b.scrollTop += d; } }
    else if ((e.ctrlKey || e.metaKey) && /^[-+=0]$/.test(e.key)) { /* 브라우저 확대 · 축소(Ctrl + / -)는 그대로 */ }
    else if (!(e.target.closest && e.target.closest('.presbar') && (e.key === 'Enter' || e.key === 'Tab'))) { e.preventDefault(); }
    e.stopImmediatePropagation();
  }, true);
}
/* 빈 칸 빼기(사용자 "정보 없는 불필요한 칸들은 다 빼고" · "컴팩트하고 불필요한 건 제외"): 값이 없는 칸은 이름표까지 통째로 숨김.
 * 선적 줄 칸은 열을 맞추려고 자리만 비움. 칸이 다 빈 묶음 · 줄 · Task 칸도 숨김 */
var PRES_F = 'input, textarea, select', PRES_CELL = '.poc, .pomdp, .pof, .pomhl, .pomdt, .pobrr, .pomc, .pob, .apgr, .aptk';
function presLn(g) { return [].some.call(g.querySelectorAll('.ln[data-id]'), function (l) { return l.offsetHeight > 0 && !l.querySelector('.qline') && String(l.innerText || '').trim(); }); }   // 보이는 할 일 줄이 있나
function presEmpty(x) { return x.type === 'checkbox' ? !x.checked : x.tagName === 'SELECT' ? !x.value : !String(x.value || '').trim(); }   // 안 고른 체크 칸 = 빈 칸
function presTrim(root) {
  var sc = root.querySelector ? (root.querySelector('.bscroll') || root) : root; if (!sc || !sc.querySelectorAll) return;
  var hide = function (e) { if (e) e.classList.add('presh'); };
  /* Set-up 표: 줄이 다 비면 그 줄째, 일부만 비면 자리만 비움(격자 열이 안 어긋나게) */
  [].forEach.call(sc.querySelectorAll('.posu .posur[data-id]'), function (r) { var F = r.querySelectorAll(PRES_F), on = [].some.call(F, function (y) { return !presEmpty(y); });
    [].forEach.call(r.children, function (c) { if (!on) hide(c); else if (c.matches('.posuc') && ![].some.call(c.querySelectorAll(PRES_F), function (y) { return !presEmpty(y); })) c.classList.add('presv'); });
  });
  [].forEach.call(sc.querySelectorAll(PRES_F), function (x) {
    if (!presEmpty(x) || x.closest('.apg') || x.closest('.posu')) return;   // Task 카드 안은 줄 단위로만(아래)
    if (x.closest('.trkc')) { var tc = x.closest('.trkc'); if (![].some.call(tc.querySelectorAll(PRES_F), function (y) { return !presEmpty(y); }) && !tc.querySelector('.trkro')) tc.classList.add('presv'); else x.classList.add('presv'); return; }   // 선적 줄 = 열 자리는 둠(같은 칸 안 빈 것 하나만이면 그것만 자리 두고 안 보임)
    var u = x; while (u.parentNode && !u.parentNode.matches(PRES_CELL + ', .pobc, .pocv, .posrow, .pohd') && u.parentNode.querySelectorAll(PRES_F).length === 1) u = u.parentNode;
    hide(u); var k = u.previousElementSibling; if (k && k.classList.contains('pok')) hide(k);
  });
  /* 안에 칸이 있는데 보이는 값이 하나도 없는 묶음 = 통째로 */
  [].slice.call(sc.querySelectorAll(PRES_CELL + ', .posale, .posite')).reverse().forEach(function (g) {
    var F = g.querySelectorAll(PRES_F); if (!F.length || g.matches('.posuc')) return;
    if (![].some.call(F, function (y) { return !presEmpty(y); }) && !g.querySelector('.trkro, .ln, .pomno')) hide(g);
  });
  /* 판매 구도: 고객사가 비면 구도째 뺌(GST → 빈 칸이 남지 않게). Deliver to: 숨은 칸 옆 › 뺌 */
  [].forEach.call(sc.querySelectorAll('.posale'), function (g) { var a = g.querySelector('.poagc'); if (a && a.classList.contains('presh')) hide(g); });
  [].forEach.call(sc.querySelectorAll('.posite .posep'), function (x) { var pv = false, n = x.previousElementSibling, nx = x.nextElementSibling; for (; n; n = n.previousElementSibling) if (n.classList.contains('poc') && !n.classList.contains('presh')) pv = true; if (!pv || !nx || nx.classList.contains('presh')) hide(x); });
  /* 글이 하나도 안 남은 줄 · 묶음(모델 표 아래 "+ 모델 추가" 줄 등) */
  [].forEach.call(sc.querySelectorAll('.pomft, .pof, .pob'), function (g) { if (!g.classList.contains('presh') && !String(g.innerText || '').trim()) hide(g); });
  /* Task: 할 일 줄도 해결할 문제도 없는 칸은 뺌 */
  [].forEach.call(sc.querySelectorAll('.aplot'), function (g) { if (!presLn(g)) hide(g); });   // 할 일 없는 항차 묶음 머리("단일 할 일" 등)
  [].forEach.call(sc.querySelectorAll('.aptk'), function (t) { var ln = presLn(t), pr = [].some.call(t.querySelectorAll('textarea'), function (y) { return !presEmpty(y); }); if (!ln && !pr) hide(t); });
  [].forEach.call(sc.querySelectorAll('.apg textarea[data-f^="pjProb"]'), function (x) { if (presEmpty(x) && x.parentNode.querySelectorAll(PRES_F).length === 1) hide(x.parentNode); });   // 빈 해결할 문제
  /* Main Tool 쪽이 다 비면: 그 줄 화살표 · (모든 줄이 비면) 머리 띠도 뺌 */
  var mtAny = false; [].forEach.call(sc.querySelectorAll('.pombx'), function (bx) { var any = false; [].forEach.call(bx.querySelectorAll('.pomc'), function (r) { var t = r.querySelector(':scope > .pomt'), on = t && String(t.innerText || '').trim() || (t && [].some.call(t.querySelectorAll(PRES_F), function (y) { return !presEmpty(y); })); if (on) any = true; else hide(r.querySelector(':scope > .poar')); }); if (!any) hide(bx.querySelector('.pomgt.t')); });
  [].forEach.call(sc.querySelectorAll('.apg'), function (g) { if (!g.querySelector('.aptk:not(.presh)')) hide(g); });   // Task 칸이 다 비면 Task 카드째
}
/* 슬라이드 노트(12/20 사용자 "프레젠테이션에서만 슬라이드 노트 하나 넣어 줘 · 아래에다가"): 종이 아래 칸 하나, 여기만 쓸 수 있음.
 * 슬라이드 = 지금 보는 화면(전체 / 업체 / PO)마다 따로 기억 → meta().presNote[열쇠] (새 칸, 더하기만). 쓰는 대로 저장(화면은 안 다시 그림) */
function presKey() { return ui.only ? 'po:' + ui.only : ui.co ? 'co:' + ui.co : 'all'; }
function presSlideName() { var c = ui.only && IX.cs[ui.only], co = ui.co && IX.company[ui.co]; return c ? caseTitle(c) : co ? co.name : '전체'; }
function presNoteHtml() {
  var v = presNoteGet(presKey());
  var nh = presNoteH();
  return '<div class="presnote"' + (nh ? ' style="height:' + nh + 'px"' : '') + '><div class="presng" role="separator" aria-orientation="horizontal" title="끌어서 노트 높이 바꾸기 (두 번 누르면 처음 높이)"></div><div class="presnh"><b>슬라이드 노트</b><span>' + esc(presSlideName()) + '</span><small>여기만 쓸 수 있어 · 이 화면에만 붙음</small></div>' +
    '<textarea class="presnin" data-fk="presnote-' + esc(presKey()) + '" data-k="' + esc(presKey()) + '" spellcheck="false" placeholder="발표할 때 볼 메모를 쓰세요">' + esc(v) + '</textarea></div>';
}
/* 노트 높이(12/20 사용자 "슬라이드 노트는 위아래로 크기 줄일 수 있어야지"): 노트 맨 위 손잡이를 위아래로 끌기(마우스 · 손가락), 두 번 누르면 처음 높이. 이 기기에 기억(hc_presnh) */
var PRES_NH0 = 128;
function presNoteMax() { return Math.max(80, Math.round((window.innerHeight || 800) * .7)); }
function presNoteH() { var v = +lsGet('sj_presnh', 0) || 0; return v ? Math.min(Math.max(v, 56), presNoteMax()) : 0; }
var presDrag = null;
function presDragMove(e) { if (!presDrag) return; e.preventDefault(); var h = Math.min(Math.max(presDrag.h0 + (presDrag.y0 - e.clientY), 56), presNoteMax()); presDrag.el.style.height = h + 'px'; presDrag.h = h; }
function presDragEnd() { if (!presDrag) return; var d = presDrag; presDrag = null; document.documentElement.classList.remove('presdrag'); if (d.h != null) lsSet('sj_presnh', Math.round(d.h)); window.removeEventListener('pointermove', presDragMove, true); window.removeEventListener('pointerup', presDragEnd, true); window.removeEventListener('pointercancel', presDragEnd, true); }
var presNoteT = 0;
/* 노트는 화면마다 따로 된 기록(doc.meta 안 id 'pn:<열쇠>')에 둠. 여러 기기 동기화는 기록 하나씩 '나중에 고친 쪽'이 이겨서,
 * 공용 meta 기록에 두면 다른 기기(옛 화면)에서 노트를 쓰는 순간 제품 스펙 · 업무 분장 · 탭 순서까지 그 기기 값으로 되돌아감 → 떼어 냄(12/20). 옛 meta().presNote는 읽기만 */
function presNoteRec(k) { for (var i = 0; i < doc.meta.length; i++) if (doc.meta[i].id === 'pn:' + k) return doc.meta[i]; return null; }
function presNoteGet(k) { var r = presNoteRec(k); return r ? (r.del ? '' : r.t || '') : ((meta().presNote || {})[k] || ''); }
function presNoteSave(el) {
  var k = el.getAttribute('data-k'); if (presNoteGet(k) === el.value) return;
  var r = presNoteRec(k) || { id: 'pn:' + k }; r = Object.assign({}, r, { t: el.value }); if (el.value) delete r.del; else r.del = 1;
  touch('meta', r); persist();   // 저장만(화면 다시 그리기 · 되돌리기 칸 없음). 공용 meta 기록은 안 건드림
}
if (typeof document !== 'undefined') {
  ['input', 'change', 'keydown', 'paste', 'cut', 'beforeinput', 'mousedown', 'pointerdown', 'click', 'dblclick', 'contextmenu', 'drop'].forEach(function (t) {
    document.addEventListener(t, function (e) {
      var n = e.target && e.target.closest && e.target.closest('.presnote'); if (!n || !presOn()) return;
      e.stopImmediatePropagation();   // 앱의 다른 단축키 · 칸 규칙은 안 탐(브라우저 기본 쓰기는 그대로)
      if (t === 'keydown' && e.key === 'Escape') { e.preventDefault(); e.target.blur(); }
      if (t === 'pointerdown' && e.target.classList.contains('presng') && (e.button === 0 || e.pointerType !== 'mouse')) {
        e.preventDefault(); presDrag = { el: n, y0: e.clientY, h0: n.getBoundingClientRect().height, h: null }; document.documentElement.classList.add('presdrag');
        window.addEventListener('pointermove', presDragMove, true); window.addEventListener('pointerup', presDragEnd, true); window.addEventListener('pointercancel', presDragEnd, true);
      }
      if (t === 'mousedown' && e.target.classList.contains('presng')) e.preventDefault();   // 끄는 동안 글 고르기 안 됨
      if (t === 'dblclick' && e.target.classList.contains('presng')) { lsDel('sj_presnh'); n.style.height = ''; }
      if (t === 'input' && e.target.classList.contains('presnin')) { clearTimeout(presNoteT); var el = e.target; presNoteT = setTimeout(function () { presNoteSave(el); }, 400); }
      if (t === 'change' && e.target.classList.contains('presnin')) presNoteSave(e.target);
    }, true);
  });
  document.addEventListener('focusout', function (e) { if (e.target && e.target.classList && e.target.classList.contains('presnin')) { clearTimeout(presNoteT); presNoteSave(e.target); } }, true);
}

/* 두 손가락 확대 · 축소 = 종이 안만(12/20 사용자 "아이패드 줌인하면 슬라이드 노트가 아예 사라져"). 화면 전체 확대는 막고(touch-action · iOS gesture),
 * 종이 내용만 1~4배로 키움, 두 손가락 가운데가 그 자리에 머물게. 밀기는 종이 안 굴리기. 위 띠 · 노트 · 목록은 늘 그대로 보임. 닫으면 1배 */
function presZoom(z) {
  var de = document.documentElement;
  if (z > 1 && !de.classList.contains('preszm')) { var c = document.querySelector('.bscroll > *'); if (c) de.style.setProperty('--presw', c.getBoundingClientRect().width + 'px'); de.classList.add('preszm'); }   // 1배 때 폭을 재 둠
  if (z === 1) { de.style.removeProperty('--presz'); de.style.removeProperty('--presw'); de.classList.remove('preszm'); } else de.style.setProperty('--presz', String(z));
  presZoom.z = z;
}
presZoom.z = 1;
if (typeof document !== 'undefined') {
  var presPinch = null;
  var pDist = function (t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) || 1; };
  document.addEventListener('touchstart', function (e) {
    if (!presOn() || !e.touches || e.touches.length !== 2 || (e.target.closest && e.target.closest('.presnote, .presbar')) || !(e.target.closest && e.target.closest('.main'))) return;
    var b = document.querySelector('.bscroll'); if (!b) return; var r = b.getBoundingClientRect(), z = presZoom.z || 1;
    var mx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left, my = (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top;
    presPinch = { b: b, d0: pDist(e.touches), z0: z, cx: (b.scrollLeft + mx) / z, cy: (b.scrollTop + my) / z, r: r };
    e.preventDefault();
  }, { capture: true, passive: false });
  document.addEventListener('touchmove', function (e) {
    if (!presPinch || !e.touches || e.touches.length !== 2) return; e.preventDefault();
    var P = presPinch, z = Math.min(4, Math.max(1, P.z0 * pDist(e.touches) / P.d0)); z = Math.round(z * 100) / 100; if (z < 1.03) z = 1; presZoom(z);
    var mx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - P.r.left, my = (e.touches[0].clientY + e.touches[1].clientY) / 2 - P.r.top;
    P.b.scrollLeft = P.cx * z - mx; P.b.scrollTop = P.cy * z - my;
  }, { capture: true, passive: false });
  var pEnd = function (e) { if (presPinch && (!e.touches || e.touches.length < 2)) presPinch = null; };
  document.addEventListener('touchend', pEnd, true); document.addEventListener('touchcancel', pEnd, true);
  ['gesturestart', 'gesturechange'].forEach(function (t) { document.addEventListener(t, function (e) { if (presOn()) e.preventDefault(); }, { capture: true, passive: false }); });   // 아이패드 사파리: 화면 전체 확대 막기
}

/* ───────── 업데이트 내역 탭 (수주 12/20 사용자: "탭 하나 만들어서 업데이트 내역 좀 텍스트로 내놔라") ─────────
 * 위쪽 크롬 탭(ui.tplView 5). 늘 맨 오른쪽 고정 · 끌어 옮기는 탭 아님 · 다른 탭과 다른 색(12/20 사용자 "항상 제일 오른쪽 탭으로 고정하고 색깔은 다른 색으로"). 자료 = 빌드 때 dev/changes.json 에서 이 앱 몫을 그대로 묶어 넣은 HC_CHANGES(읽기만, 저장 X).
 * 최신 버전부터, 버전마다 바뀐 것을 번호 줄로(사용자 "웬만하면 넘버링"). 지금 쓰는 버전엔 작은 "지금 버전" 딱지. */
function chlogTab() { return '<button type="button" role="tab" class="ctab chlogtab" data-a="clView" aria-selected="' + (ui.tplView === 5) + '" title="버전마다 바뀐 것">업데이트 내역</button>'; }
/* 버전 배포 날짜 · 시간(KST) "2026.12.20 13:23" → "2026.12.20(일) 13:23" (12/20 사용자 "업데이트 내역에 시간도 써, 날짜랑") */
function chlogAtTx(v) {
  var m = /^(\d{4})\.(\d{1,2})\.(\d{1,2}) (\d{1,2}:\d{2})$/.exec(String(v || '')); if (!m) return '';
  return m[1] + '.' + (+m[2]) + '.' + (+m[3]) + '(' + WD[new Date(+m[1], +m[2] - 1, +m[3]).getDay()] + ') ' + m[4];
}
function chlogList() {
  var C = (typeof HC_CHANGES === 'object' && HC_CHANGES) || {}, cur = (window.HC_CONFIG && HC_CONFIG.build) || 0;
  return Object.keys(C).map(Number).filter(function (n) { return n && n <= cur && Array.isArray(C[n]); }).sort(function (a, b) { return b - a; }).map(function (n) { return { n: n, L: C[n].map(String), at: chlogAtTx(typeof HC_CHANGES_AT === 'object' && HC_CHANGES_AT ? HC_CHANGES_AT[n] : '') }; });
}
function chlogBoardHtml(cos) {
  var V = chlogList(), cur = (window.HC_CONFIG && HC_CONFIG.build) || 0;
  var body = '<section class="mgw chlogw">' + (V.length ? V.map(function (v) {
    return '<div class="chlogv"><div class="chlogn">버전 ' + v.n + (v.at ? '<time class="chlogat">' + esc(v.at) + '</time>' : '') + (v.n === cur ? '<span class="chlogcur">지금 버전</span>' : '') + '</div><ol class="chlogl">' +
      v.L.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol></div>';
  }).join('') : '<p class="chlogz">아직 적힌 내역이 없어요.</p>') + '</section>';
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('chlog')) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv chlogv0' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + body + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
ACT.clView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 5; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0;
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};

/* ───────── 금주 변경사항 탭 (수주 12/20 사용자: "금주 변경사항 탭을 하나 만들어서, 내가 이번주에 대시보드에서 내용 바꾼걸 업체별, PO별, 항차별 다 기입해놔 …
 *   접었다 폈다 이런거 말고 … 단가를 36600에서 40000불 이런식으로. 값이 바뀐 것들. 바뀐 히스토리도 보이게 다 히스토리 남겨놔줘 …
 *   매주 목요일에 … 주요한 내용들을 골라내서 이번주 MAJOR PJT 시트를 새로 업데이트할거야") ─────────
 * 위쪽 크롬 탭(ui.tplView 6). 한 주 = 목요일 0시 ~ 수요일 끝(사용자 12/20 "ㅇㅇ" = 목~수, 목요일에 정리하니까). ‹ › 로 지난 주.
 * 기록 = 자료를 바꾸는 모든 일(change · quietChange, 20-store.js)이 끝날 때 바뀌기 전 자료(되돌리기 칸에 쌓인 것)와 견줘서
 *   업체 · P\u004f · 항차 · 할 일 줄의 칸마다 "옛 값 → 새 값 + 날짜 · 시간"을 한 줄씩. 자료 = doc.meta 안 따로 된 기록 { id: 'wk:…' } 한 줄 = 바뀐 것 하나
 *   (기록마다 따로라 여러 기기에서 써도 안 섞이고 안 덮임). Ctrl+Z로 되돌리면 그 기록도 같이 빠짐(같은 되돌리기 한 번).
 * 같은 칸을 30초 안에 또 고치면(오타 고침) 한 줄로 합침. 칸마다 이번 주 흐름 전부: 36,600 → 40,000 (12.18 14:20) → 42,000 (12.19 09:10).
 * 보이는 것: 업체 > P\u004f > 항차(> 할 일 줄) 묶음, 늘 펼쳐 둔 글(접기 없음), 위에서부터 번호. 가져오기 · 모듈 틀은 기록 안 함. 12주 지난 기록은 치움 */
var WK_KEEP = 12, WK_MERGE = 30000, WK_SKIP = 0, WK_HINT = null, WK_NOTE = null;
/* 지금 고친 칸(바꿈 이벤트가 난 칸): 모델 줄 · Main Tool 카드를 처음 저장할 때 화면에만 보이던 값(기본 인렛 4, 스펙 탭 값, 옛 자리 값)이 같이 저장되는데, 그건 사람이 바꾼 게 아니라서 뺄 때 씀 */
if (typeof window !== 'undefined') window.addEventListener('change', function (e) {
  var el = e.target && e.target.closest && e.target.closest('[data-c]'); if (!el) return;
  wkHintSet(el);
}, true);
function wkHintSet(el) { WK_HINT = { id: el.getAttribute('data-id') || '', k: el.getAttribute('data-k'), f: el.getAttribute('data-f') || '', j: el.getAttribute('data-j'), t: Date.now(), el: el }; }
if (typeof window !== 'undefined') window.addEventListener('keydown', function (e) {   // Enter · Tab으로 저장하는 칸(바꿈 이벤트보다 저장이 먼저, 저장 처리보다 먼저 듣게 window)
  if ((e.key !== 'Enter' && e.key !== 'Tab') || e.isComposing) return;
  var el = e.target && e.target.closest && e.target.closest('[data-c]'); if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) wkHintSet(el);
}, true);
function wkHintAt(id, i, f, j) {   // 이 칸이 지금 고친 칸인가(힌트 없으면 모름 = 참)
  var h = WK_HINT; if (!h || h.id !== id || Date.now() - h.t > 3000) return null;
  var hf = h.f === 'lo' || h.f === 'hi' ? 'chT' : h.f;
  return String(h.k) === String(i) && hf === f && (j == null || h.j == null || String(h.j) === String(j));
}
var WK_CASE = {
  name: '이름', pjStg: 'RFQ / P\u004f 단계', pjRfqD: 'RFQ 접수일', pjPo: 'P\u004f No.', pjPoD: 'P\u004f 날짜', pjPoKind: 'P\u004f 종류', pjKind: '제품', qty: '수량', model: '모델',
  date: '희망 도착일', pjShip: '공장(GST) 예상 출하일', pjEta: '도착 예정', pjMail: '메일 일정', pjAcc: '30% 승인', pjPay1: '70% 대금', pjPay2: '30% 대금',
  mode: '운송', pjInco: '인코텀즈', pjSplit: '도착지', pjSets: '항차 수', pjAgent: '고객사', pjEndU: 'End-user', pjEuSame: 'End-user', pjCuT: '고객 구분',
  pjCountry: '국가명', pjPlace: '도시명', pjPlant: '공장명', pjFab: '팹명', pjTool: 'Main Tool', pjProc: 'Process', pjCh: '채널 수', pjInlet: '인렛 수',
  pjGoal: '궁극 목표', pjWhy: '배경 (Goal)', pjProb: '해결할 문제', pjProb2: 'Task2 해결할 문제', pjProb3: 'Task3 해결할 문제', pjProb4: 'Task4 해결할 문제',
  pjPoNt: 'P\u004f 메모', pjRmk: 'Remarks', pjEval: 'Eval. Period', pjPpl: '담당자', pjPay: '결제 조건', pjShipTo: '배송지', pjItem: '모델 · 수량', pjHl: '상황',
  stage: '단계', closed: '닫기', desc: '설명', ref: '참고', urg: '급한 정도', memo: '메모',
  pjShipDone: '출하 상태', pjArrDone: '도착 상태', suWhen: 'Set-up 시기', suTeam: 'Set-up 지원 팀', suPpl: 'Set-up 인원', suSt: 'Set-up 상태',   // 수주 110
  suRep: 'Set-up 고객사 일정 회신', suRepAt: 'Set-up 회신 받은 날짜', suBook: 'Set-up 항공권 · 호텔 예약',   // 수주 114 상세일정(65-sud.js)
  pjCarr: '운송사(선사)', pjMawb: 'MAWB', pjHawb: 'HAWB', pjBl: 'B/L 번호'   // 수주 113 운송장
};
var WK_ITEM = { text: '내용', side: '상태', who: '누구 답', due: '날짜', pids: '담당', urg: '급한 정도', fail: '안 됨', kind: '종류', dept: '부서', when: '언제', at: '일어난 날', par: '윗줄과 동시에', ended: '끝냄' };
var WK_CO = { name: '업체 이름', memo: '업체 메모' };
var WK_MOD = { m: '모델명', q: '판매 수량', up: '단가', mt: '물리는 Main Tool', w: '방식', cap: '최대 처리 용량', gs: '처리 가스', nf: '세정 가스(NF3)', slm: '총 배기량', 'in': '인렛 수', ch: '채널 수', x: '비고', u: '기타 수', cn: '칠러 연결', chQ: '확인 필요', chT: '온도', chL: '위치', chM: '제어', chW: 'Switching' };
var WK_SUC = { t: '팀', n: '인원', nm: '이름', lv: '세부' };   // Set-up 출장 인원 줄(65-sud.js suCrew)
var WK_SUP = { t: '내용', ok: '체크', lv: '하위' };   // Set-up 현장 대응 계획 줄(suPlan)
var WK_TOOL = { t: '장비명', chm: '사용 챔버 수', p: 'Process', s: '공정', sp: '공정', ch: '채널 수', inl: '인렛 수', cn: '연결', slm: '총 배기량', chQ: '확인 필요', chT: '온도', chL: '위치', chM: '제어', chW: 'Switching' };
var WK_VAL = {
  side: { me: '내 차례', wait: '기다림', done: '끝냄' }, who: { 'in': '내부', cu: '고객' }, urg: { r: '빨강', y: '노랑', g: '초록' },
  mode: { sea: '해운', air: '항공' }, pjSplit: { '1': '상이' }, pjEuSame: { '1': '고객사와 동일' }, pjCuT: { end: 'End-user', agent: 'Agent' }, nf: { '1': '포함' },
  pjShipDone: { '1': '출하 완료' }, pjArrDone: { '1': '도착 완료' }, suSt: { plan: '예정', done: '완료' },
  suRep: { wait: '대기', got: '받음' }, suBook: { '1': '예약 끝' }, ok: { '1': '끝냄' }
};
function wkWeek0(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() - 4 + 7) % 7); return d.getTime(); }   // 그 주 목요일 0시
function wkAdd(t, n) { var d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); }
function wkDay(t) { var d = new Date(t); return d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate() + '(' + WD[d.getDay()] + ')'; }
function wkWhen(t) { return wkDay(t) + ' ' + fmtHM(t); }
function wkEsc(v) { return v === '' ? '<span class="wkz">(빈 칸)</span>' : esc(v); }
/* 값 → 보이는 글 */
function wkFmt(k, v, cn) {
  if (k === 'pjStg' && cn === 'cases') return v === 'rfq' ? 'RFQ' : 'P\u004f';   // 없으면 P\u004f
  if (v == null || v === '' || v === false) return '';
  if (Array.isArray(v)) return cn === 'items' && k === 'pids' ? v.map(function (id) { var p = IX.person && IX.person[id]; return p ? p.name : ''; }).filter(Boolean).join(', ') : v.filter(function (x) { return x !== '' && x != null && typeof x !== 'object'; }).join(', ');
  if (typeof v === 'object') return '';
  var s = String(v), M = WK_VAL[k];
  if (cn === 'items' && k === 'kind') return s === 'ev' ? '일어난 일' : s === 'if' ? '만약' : '할 일';
  if (M && M[s]) return M[s];
  if (k === 'pjKind' && typeof pjKindName === 'function') return pjKindName(s) || s;
  if (k === 'pjPoKind' && typeof PJ_POKIND !== 'undefined') { var o = PJ_POKIND.filter(function (x) { return x[0] === s; })[0]; if (o) return o[1]; }
  if ((k === 'pjPay1' || k === 'pjPay2') && typeof PJ_PAY_O !== 'undefined') { var q = PJ_PAY_O.filter(function (x) { return x[0] === s; })[0]; if (q) return q[1]; }
  if (k === 'stage' && typeof sjStageName === 'function') return sjStageName(s) || s;
  if (k === 'pjHl' && typeof pjHlName === 'function') return pjHlName(s) || s;
  if (k === 'up') { var n = typeof pohNum === 'function' ? pohNum(s) : +s; return n == null || isNaN(n) ? s : '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 }); }
  if (k === 'due' || k === 'ended' || (typeof v === 'number' && v > 1e12)) return wkDay(+v);
  if (/^\d{4}[-.]\d{1,2}[-.]\d{1,2}$/.test(s)) { var a = s.split(/[-.]/); return wkDay(new Date(+a[0], +a[1] - 1, +a[2]).getTime()); }   // 날짜 = 연도 · 요일까지
  if (v === true || s === '1' && /^(fail|par|closed)$/.test(k)) return '예';
  return s.replace(/\s*\n\s*/g, ' / ');
}
/* 한 기록(업체 · P\u004f/항차 · 할 일 줄)의 칸들 견주기 → [{p, l, a, b}] */
function wkFields(cn, o, r) {
  var out = [], D = cn === 'cases' ? WK_CASE : cn === 'items' ? WK_ITEM : WK_CO;
  var keys = Object.keys(Object.assign({}, o, r));
  keys.forEach(function (k) {
    var lab = D[k] || (cn === 'cases' && /^dest\d*$/.test(k) ? '도착지' + (k === 'dest' ? '' : ' #' + (+k.slice(4) + 1)) : '');
    if (cn === 'cases' && (k === 'pjMods' || k === 'pjTools' || k === 'pjChT')) return;
    if (!lab) return;
    var a = wkFmt(k, o[k], cn), b = wkFmt(k, r[k], cn); if (a !== b) out.push({ p: k, l: lab, a: a, b: b });
  });
  if (cn === 'cases') {
    wkList(wkTake(o.pjMods, r.pjMods, o.pjTools), r.pjMods, 'pjMods', '모델', WK_MOD, out, !Array.isArray(o.pjMods), r.id);
    wkList(o.pjTools, r.pjTools, 'pjTools', 'Main Tool', WK_TOOL, out, false, r.id);
    if (o.suCrew || r.suCrew) wkList(Array.isArray(o.suCrew) ? o.suCrew : o.suTeam || o.suPpl ? [{ t: String(o.suTeam || ''), n: String(o.suPpl || '') }] : [], r.suCrew, 'suCrew', 'Set-up 출장 인원', WK_SUC, out, false, r.id);   // 옛 판 값(지원 팀 · 인원) = 첫 줄로 견줌(옮겨진 것은 바뀐 게 아님)
    if (o.suPlan || r.suPlan) wkList(o.suPlan, r.suPlan, 'suPlan', 'Set-up 현장 대응 계획', WK_SUP, out, false, r.id);
    var A = o.pjChT || [], B = r.pjChT || [];
    for (var j = 0; j < Math.max(A.length, B.length); j++) { var a = wkFmt('chT', A[j]), b = wkFmt('chT', B[j]); if (a !== b) out.push({ p: 'pjChT.' + j, l: 'Ch' + (j + 1) + ' 온도', a: a, b: b }); }
  }
  return out;
}
/* 모델 줄 칠러 채널 · 스크러버 사양을 처음 고칠 때 옛 자리(Main Tool 카드) 값이 모델 줄로 옮겨짐(55-pohead pohMChTake · pohMScSave) → 옮겨진 값은 바뀐 게 아님: 옛 자리 값을 '전'으로 */
function wkTake(A, B, T) {
  if (!Array.isArray(A) || !Array.isArray(B)) return A;
  T = Array.isArray(T) ? T : [];
  return A.map(function (x, i) {
    var y = B[i]; if (!x || !y) return x;
    var t = T.filter(function (z) { return String(z.t || '').trim() && String(z.t || '').trim() === String(x.mt || '').trim(); })[0] || (A.length === 1 && !String(x.mt || '').trim() ? T[0] : null) || {}, o = Object.assign({}, x);
    if (!x.chs && y.chs) ['cn', 'chT', 'chL', 'chM', 'chW', 'chQ'].forEach(function (f) { if (t[f] != null && t[f] !== '') o[f] = t[f]; });
    if (!x.scs && y.scs) { o.gs = t.s || ''; o.nf = t.nf3 ? '1' : ''; o.slm = t.slm || ''; }
    return o;
  });
}
/* 모델 줄 · Main Tool 카드: 줄 하나 더함 / 뺌은 한 줄로, 나머지는 줄마다 칸마다. first = 처음 저장(그 전엔 화면에서 모아 보여 주던 모델 · 수량)이면 모델명 · 수량은 안 셈 */
function wkList(A, B, key, nm, D, out, first, rid) {
  A = Array.isArray(A) ? A : []; B = Array.isArray(B) ? B : [];
  var J = function (x) { return JSON.stringify(x || {}); }, name = function (x) { return String((x && (x.m || x.t)) || '').trim(); };
  if (B.length === A.length + 1 && A.every(function (x, i) { return J(x) === J(B[i]); }) && !first) { var n = B[B.length - 1]; out.push({ p: key + '.' + A.length, l: nm + ' ' + B.length + ' 추가', a: '', b: name(n) || '추가됨', ev: 'add' }); return; }
  if (A.length === B.length + 1) for (var j = 0; j < A.length; j++) { var R = A.slice(0, j).concat(A.slice(j + 1)); if (R.every(function (x, i) { return J(x) === J(B[i]); })) { out.push({ p: key + '.' + j, l: nm + ' ' + (j + 1) + ' 삭제함', a: name(A[j]) || '(이름 없음)', b: '', ev: 'del' }); return; } }
  for (var i = 0; i < Math.max(A.length, B.length); i++) {
    var x = A[i] || {}, y = B[i] || {}, who = nm + ' ' + (i + 1) + (name(y) || name(x) ? ' ' + (name(y) || name(x)) : '');
    Object.keys(Object.assign({}, x, y)).forEach(function (k) {
      if (!D[k] || (first && (k === 'm' || k === 'q'))) return;
      if (Array.isArray(x[k]) || Array.isArray(y[k])) {
        var P = x[k] || [], Q = y[k] || [];
        for (var c = 0; c < Math.max(P.length, Q.length); c++) { var a1 = wkFmt(k, P[c]), b1 = wkFmt(k, Q[c]); if (a1 !== b1 && !(a1 === '' && wkHintAt(rid, i, k, c) === false)) out.push({ p: key + '.' + i + '.' + k + '.' + c, l: who + ' · Ch' + (c + 1) + ' ' + D[k], a: a1, b: b1 }); }
        return;
      }
      var a = wkFmt(k, x[k]), b = wkFmt(k, y[k]); if (a !== b && !(a === '' && wkHintAt(rid, i, k) === false)) out.push({ p: key + '.' + i + '.' + k, l: who + ' · ' + D[k], a: a, b: b });
    });
  }
}
/* 이 기록이 어디 것인지(업체 · P\u004f · 항차) + 그때 이름 */
function wkWhere(cn, r) {
  var o = { co: '', po: '', lot: '', coN: '', poN: '', lotN: '', it: '' }, c = null;
  if (cn === 'companies') { o.co = r.id; o.coN = r.name || ''; return o; }
  if (cn === 'items') { c = IX.cs[r.caseId] || (doc.cases.filter(function (x) { return x.id === r.caseId; })[0]); o.it = r.id; o.itN = oneLine(r.text || ''); if (!c) return null; }
  else c = r;
  var lot = isLot(c) ? c : null, po = lot ? (IX.cs[c.parent] || doc.cases.filter(function (x) { return x.id === c.parent; })[0]) : c;
  if (!po) return null;
  o.co = po.companyId || c.companyId || ''; o.po = po.id; o.poN = wkPoName(po);
  if (lot) { o.lot = lot.id; o.lotN = wkLotName(lot); }
  var co = IX.company[o.co]; o.coN = co ? co.name : '';
  return o;
}
function wkPoName(c) { var n = typeof sjPoNum === 'function' ? sjPoNum(c) : ''; return n ? 'P\u004f No. ' + n : (c.name || 'P\u004f'); }
function wkLotName(l) { var p = IX.cs[l.parent]; if (p && typeof pohLotLab === 'function') { var L = lotsOfOrder(p), i = L.indexOf(l); if (i >= 0) return pohLotLab(l, i); } return l.name || '항차'; }
function wkSkipCase(c) { return !c || c.companyId === (typeof TPL_CO !== 'undefined' ? TPL_CO : '') || (IX.company[c.companyId] && IX.company[c.companyId].hid); }
/* change() 끝에서: before = 바꾸기 전 자료(JSON 글) */
function wkLogAfter(before) {
  if (!SJ || WK_SKIP || !before) return;
  try { if (typeof rfqAfterEdit === 'function') rfqAfterEdit(WK_HINT); } catch (e) {}   // RFQ 값 표시 · 대조 풀기(64-rfq.js)
  try { wkDiff(JSON.parse(before)); } catch (e) {}
  if (WK_NOTE) { var c = IX.cs[WK_NOTE.r], w = c && !wkSkipCase(isLot(c) ? IX.cs[c.parent] : c) && wkWhere('cases', c); if (w) { var t = now(); wkPut(Object.assign({ k: 'cases', r: c.id, p: '', l: WK_NOTE.l + ' · P\u004f와 같음 확인', a: WK_NOTE.v, b: WK_NOTE.v, ev: 'ok' }, w), t); } WK_NOTE = null; }   // 우클릭 "P\u004f와 같음 확인"(값은 그대로라 견줘서는 안 나옴)
  WK_HINT = null;
}
function wkDiff(P) {
  var t = now(), E = [], poMod = {}, hidCo = {}, PC = {};
  doc.companies.forEach(function (x) { if (x.hid) hidCo[x.id] = 1; });
  (P.cases || []).forEach(function (x) { PC[x.id] = x; });
  var caseOk = function (c) { return c && !hidCo[c.companyId] && c.companyId !== (typeof TPL_CO !== 'undefined' ? TPL_CO : ''); };
  var added = { cases: 0, items: 0 }, addIt = [];
  ['companies', 'cases', 'items'].forEach(function (cn) {
    var pm = {}; (P[cn] || []).forEach(function (r) { pm[r.id] = r; });
    doc[cn].forEach(function (r) {
      var o = pm[r.id];
      if (cn === 'companies' && r.hid) return;
      if (cn === 'cases' && !caseOk(r)) return;
      if (cn === 'items') { var ic = IX.cs[r.caseId] || PC[r.caseId]; if (!caseOk(ic)) return; }
      if (o && JSON.stringify(o) === JSON.stringify(r)) return;
      var w = wkWhere(cn, r); if (!w) return;
      var nmOf = cn === 'companies' ? '업체' : cn === 'items' ? '줄' : isLot(r) ? '항차' : 'P\u004f';
      if (!o || (o.del && !r.del)) { if (r.del) return; if (cn === 'items') { addIt.push([r, w]); return; } added[cn] = (added[cn] || 0) + 1; E.push(Object.assign({ k: cn, r: r.id, p: '', l: nmOf + (o ? ' 되살림' : ' 추가'), a: '', b: cn === 'companies' ? r.name || '' : cn === 'cases' ? (isLot(r) ? w.lotN : w.poN) : '', ev: o ? 'res' : 'add' }, w)); return; }
      if (r.del && !o.del) { if (cn === 'items' && !IX.cs[r.caseId] || cn === 'cases' && isLot(r) && !IX.cs[r.parent]) return; E.push(Object.assign({ k: cn, r: r.id, p: '', l: nmOf + ' 삭제함', a: cn === 'items' ? oneLine(r.text || '') : cn === 'companies' ? r.name || '' : isLot(r) ? w.lotN : w.poN, b: '', ev: 'del' }, w)); return; }
      if (r.del) return;
      var F = wkFields(cn, o, r);
      if (cn === 'cases' && !isLot(r) && F.some(function (f) { return /^pjMods/.test(f.p); })) poMod[r.id] = 1;
      F.forEach(function (f) { E.push(Object.assign({ k: cn, r: r.id, p: f.p, l: f.l, a: f.a, b: f.b, ev: f.ev || '' }, w)); });
    });
  });
  /* 따라 바뀐 값(모델 줄을 고치면 P\u004f 모델 · 수량 · 항차 모델 · 수량 · 이름이 저절로) · 이름표에서 고친 P\u004f No.에 따라 바뀐 이름은 빼고 사람이 고친 것만 */
  var poNo = {}; E.forEach(function (e) { if (e.k === 'cases' && e.p === 'pjPo') poNo[e.r] = 1; });
  E = E.filter(function (e) {
    if (e.k !== 'cases' || e.ev) return true;
    var c = IX.cs[e.r]; if (!c) return true;
    if (!isLot(c) && poMod[c.id] && /^(model|qty|pjItem|pjTool|pjProc|pjCh|pjInlet)$/.test(e.p)) return false;
    if (!isLot(c) && /^(pjTool|pjProc)$/.test(e.p) && Array.isArray(c.pjTools)) return false;
    if (e.p === 'name' && (poNo[e.r] || isLot(c) && E.some(function (x) { return x.r === e.r && x.p !== 'name'; }) || isLot(c) && poMod[c.parent])) return false;
    if (isLot(c) && poMod[c.parent] && /^(model|qty|pjCh|pjInlet|pjKind|name)$/.test(e.p)) return false;
    if (isLot(c) && E.some(function (x) { return x.r === c.parent && x.p === e.p && x.b === e.b; })) return false;   // PO에서 고른 값이 항차로 따라감(제품 등) = PO 한 줄만
    return true;
  });
  /* 줄 추가: 한 번에 여럿(복제 · 틀 깔기)이면 묶어서 한 줄 */
  if (addIt.length > 4) { var g = {}; addIt.forEach(function (x) { var k = x[1].lot || x[1].po; (g[k] = g[k] || []).push(x); }); Object.keys(g).forEach(function (k) { var L = g[k], w = L[0][1]; E.push(Object.assign({ k: 'items', r: 'n:' + k + ':' + t, p: '', l: '줄 ' + L.length + '개 추가', a: '', b: L.slice(0, 3).map(function (x) { return oneLine(x[0].text || ''); }).filter(Boolean).join(', ') + (L.length > 3 ? ' …' : ''), ev: 'add' }, w, { it: '', itN: '' })); }); }
  else addIt.forEach(function (x) { E.push(Object.assign({ k: 'items', r: x[0].id, p: '', l: '줄 추가', a: '', b: oneLine(x[0].text || ''), ev: 'add' }, x[1])); });
  if (!E.length) return;
  E.forEach(function (e) { wkPut(e, t); });
  wkTrim(t);
}
function wkRecs() { return doc.meta.filter(function (r) { return !r.del && typeof r.id === 'string' && r.id.indexOf('wk:') === 0 && r.at; }); }
function wkPut(e, t) {
  if (!e.ev && e.p) {   // 같은 칸을 30초 안에 또 고침(오타 고침) = 한 줄로
    for (var i = doc.meta.length - 1; i >= 0; i--) {
      var x = doc.meta[i]; if (!x || x.del || typeof x.id !== 'string' || x.id.indexOf('wk:') !== 0) continue;
      if (t - x.at > WK_MERGE) break;
      if (x.r === e.r && x.p === e.p && !x.ev && x.b === e.a) {
        x.b = e.b; x.at = t; x.l = e.l;
        if (x.a === x.b) x.del = 1;
        touch('meta', x); return;
      }
    }
  }
  var r = Object.assign({ id: 'wk:' + uid(), at: t }, e); delete r.u;
  put('meta', r);
}
function wkTrim(t) { var lim = wkAdd(wkWeek0(t), -7 * WK_KEEP); doc.meta.forEach(function (x) { if (!x.del && typeof x.id === 'string' && x.id.indexOf('wk:') === 0 && (x.at || 0) < lim) { x.del = 1; touch('meta', x); } }); }

/* ───── 화면 ───── */
function wkTab() { return '<button type="button" role="tab" class="ctab wktab" data-a="wkView" data-tab="chg" aria-selected="' + (ui.tplView === 6) + '" title="이번 주(목~수)에 Dashboard에서 바꾼 값 · 흐름">' + esc(tabLab('chg', '금주 변경사항')) + '</button>'; }
/* 한 주 기록 → 업체 > P\u004f > 항차 묶음 [{co, coN, P:[{po, poN, rows, L:[{lot, lotN, rows}]}]}], 칸마다 흐름 */
function wkTree(w0) {
  var w1 = wkAdd(w0, 7), R = wkRecs().filter(function (x) { return x.at >= w0 && x.at < w1; }).sort(function (a, b) { return a.at - b.at; });
  var C = {}, co = [], cos = companies(), cOrd = {}; cos.forEach(function (x, i) { cOrd[x.id] = i; });
  var row = function (arr, x) {
    var k = x.ev ? x.id : x.r + '|' + x.p, f = arr.filter(function (y) { return y.k === k; })[0];
    if (!f) { f = { k: k, l: x.l, it: x.it ? x.itN : '', itId: x.it || '', ev: x.ev, v0: x.a, S: [], at: x.at }; arr.push(f); }
    f.S.push({ v: x.b, at: x.at, a: x.a }); f.l = x.l; if (x.it) f.it = x.itN;
  };
  R.forEach(function (x) {
    var cid = x.co || '?';
    var g = C[cid]; if (!g) { g = C[cid] = { co: cid, coN: (IX.company[cid] || {}).name || x.coN || '(업체 없음)', rows: [], P: {}, PL: [] }; co.push(g); }
    if (!x.po) { row(g.rows, x); return; }
    var p = g.P[x.po]; if (!p) { var pc = IX.cs[x.po]; p = g.P[x.po] = { po: x.po, poN: pc ? wkPoName(pc) : x.poN, gone: !pc, rows: [], L: {}, LL: [], ord: pc ? pc.order || 0 : 1e9 }; g.PL.push(p); }
    if (!x.lot) { row(p.rows, x); return; }
    var l = p.L[x.lot]; if (!l) { var lc = IX.cs[x.lot]; l = p.L[x.lot] = { lot: x.lot, lotN: lc ? wkLotName(lc) : x.lotN, gone: !lc, rows: [], ord: lc && IX.cs[x.po] ? lotsOfOrder(IX.cs[x.po]).indexOf(lc) : 1e9 }; p.LL.push(l); }
    row(l.rows, x);
  });
  co.sort(function (a, b) { return (a.co in cOrd ? cOrd[a.co] : 1e9) - (b.co in cOrd ? cOrd[b.co] : 1e9); });
  co.forEach(function (g) { g.PL.sort(function (a, b) { return a.ord - b.ord; }); g.PL.forEach(function (p) { p.LL.sort(function (a, b) { return a.ord - b.ord; }); }); });
  var nr = 0; co.forEach(function (g) { nr += g.rows.length; g.PL.forEach(function (p) { nr += p.rows.length; p.LL.forEach(function (l) { nr += l.rows.length; }); }); });
  return { G: co, n: R.length, nr: nr };
}
/* 칸 하나의 이번 주 흐름: 처음 값 → 값 (날짜 · 시간) → … 마지막 값이 진하게 */
function wkFlowHtml(f) {
  if (f.ev) { var s = f.S[f.S.length - 1]; return '<span class="wkev wk-' + f.ev + '">' + (f.ev === 'del' ? wkEsc(s.a) : wkEsc(s.v)) + '</span> <time class="wkt">' + wkWhen(s.at) + '</time>'; }
  var h = '<span class="wkv0">' + wkEsc(f.v0) + '</span>', n = f.S.length;
  f.S.forEach(function (s, i) {
    if (i && s.a !== f.S[i - 1].v) h += ' <span class="wkar">·</span> <span class="wkv0" title="다른 기기에서 바뀐 값">' + wkEsc(s.a) + '</span>';
    h += ' <span class="wkar">→</span> <span class="' + (i === n - 1 ? 'wkv1' : 'wkv0') + '">' + wkEsc(s.v) + '</span> <time class="wkt">' + wkWhen(s.at) + '</time>';   // 글 사이 띄어쓰기 = 끌어서 복사해도 읽히게
  });
  return h;
}
function wkRowsHtml(rows, no) {
  return rows.map(function (f) {
    var lab = (f.it ? '<span class="wkit" title="할 일 줄">「' + esc(f.it.length > 40 ? f.it.slice(0, 40) + '…' : f.it) + '」</span> ' : '') + esc(f.l);
    return '<li class="wkr"><span class="wkn">' + (++no.n) + '</span><span class="wkl">' + lab + '</span><span class="wkf">' + wkFlowHtml(f) + '</span></li>';
  }).join('');
}
function wkBoardHtml(cos) {
  var off = Math.max(0, ui.wkOff || 0), w0 = wkAdd(wkWeek0(now()), -7 * off), w1 = wkAdd(w0, 6), T = wkTree(w0), no = { n: 0 };
  var nav = '<div class="wknav"><button type="button" class="wkb" data-a="wkPrev"' + (off >= WK_KEEP ? ' disabled' : '') + ' title="지난 주">‹</button>' +
    '<span class="wkrng">' + wkDay(w0) + ' ~ ' + wkDay(w1) + (off ? '' : '<span class="wknow">이번 주</span>') + '</span>' +
    '<button type="button" class="wkb" data-a="wkNext"' + (off ? '' : ' disabled') + ' title="다음 주">›</button>' + (off ? '<button type="button" class="wkb wkthis" data-a="wkThis">이번 주로</button>' : '') +
    '<span class="wkcnt">' + (T.n ? T.nr + '줄 · 바꾼 횟수 ' + T.n + '번' : '') + '</span>' + (T.n ? '<button type="button" class="wkb wkcopy" data-a="wkCopy" title="이 주 내용을 글로 복사 (Major PJT에 붙여 넣기)">글로 복사</button>' : '') + '</div>';
  var body = T.G.length ? T.G.map(function (g, gi) {
    var h = '<section class="wkco"><h3 class="wkcoh"><span class="wkcon">' + (gi + 1) + '.</span>' + esc(g.coN) + '</h3>';
    if (g.rows.length) h += '<ol class="wkl0">' + wkRowsHtml(g.rows, no) + '</ol>';
    g.PL.forEach(function (p) {
      h += '<div class="wkpo"><h4 class="wkpoh">' + esc(p.poN) + (p.gone ? '<span class="wkgone">삭제됨</span>' : '') + '</h4>';
      if (p.rows.length) h += '<ol class="wkl0">' + wkRowsHtml(p.rows, no) + '</ol>';
      p.LL.forEach(function (l) { h += '<div class="wklot"><h5 class="wkloth">' + esc(l.lotN) + (l.gone ? '<span class="wkgone">삭제됨</span>' : '') + '</h5><ol class="wkl0">' + wkRowsHtml(l.rows, no) + '</ol></div>'; });
      h += '</div>';
    });
    return h + '</section>';
  }).join('') : '<p class="wkzero">' + (off ? '이 주에 바뀐 값이 없어요.' : '이번 주에 바뀐 값이 아직 없어요. Dashboard에서 값을 바꾸면 여기에 날짜 · 시간과 함께 쌓여요.') + '</p>';
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('chg', '금주 변경사항')) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv wkv' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + '<section class="mgw wkw">' + nav + '<div class="wkbody">' + body + '</div></section>' + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
function wkGo(el, e, v) { if (e) e.stopPropagation(); closeFloat(); ui.tplView = 6; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0; if (v != null) ui.wkOff = v; render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0; }
ACT.wkView = function (el, e) { wkGo(el, e, ui.tplView === 6 ? ui.wkOff : 0); };
ACT.wkPrev = function (el, e) { wkGo(el, e, Math.min(WK_KEEP, (ui.wkOff || 0) + 1)); };
ACT.wkNext = function (el, e) { wkGo(el, e, Math.max(0, (ui.wkOff || 0) - 1)); };
ACT.wkThis = function (el, e) { wkGo(el, e, 0); };
/* 글로 복사: 번호 · 업체 > P\u004f > 항차 · 칸: 처음 → 끝 (날짜 · 시간) */
function wkText() {
  var off = Math.max(0, ui.wkOff || 0), w0 = wkAdd(wkWeek0(now()), -7 * off), T = wkTree(w0), n = 0, L = ['금주 변경사항 ' + wkDay(w0) + ' ~ ' + wkDay(wkAdd(w0, 6))];
  var rows = function (R, ind) { R.forEach(function (f) { var s = f.S[f.S.length - 1], v = f.ev ? (f.ev === 'del' ? s.a : s.v) : [f.v0 || '(빈 칸)'].concat(f.S.map(function (x) { return (x.v || '(빈 칸)') + ' (' + wkWhen(x.at) + ')'; })).join(' → '); L.push(ind + (++n) + '. ' + (f.it ? '「' + f.it + '」 ' : '') + f.l + ': ' + v + (f.ev ? ' (' + wkWhen(s.at) + ')' : '')); }); };
  T.G.forEach(function (g, gi) { L.push(''); L.push((gi + 1) + '. ' + g.coN); rows(g.rows, '  '); g.PL.forEach(function (p) { L.push('  ' + p.poN); rows(p.rows, '    '); p.LL.forEach(function (l) { L.push('    ' + l.lotN); rows(l.rows, '      '); }); }); });
  return L.join('\n');
}
ACT.wkCopy = function (el, e) {
  if (e) e.stopPropagation();
  var t = wkText(), ok = function () { toast('이 주 내용을 글로 복사했어 (' + t.split('\n').length + '줄)'); };
  try { navigator.clipboard.writeText(t).then(ok, function () { wkCopyOld(t); ok(); }); } catch (x) { wkCopyOld(t); ok(); }
};
function wkCopyOld(t) { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (x) {} a.remove(); }

/* ───────── Memo 탭 (수주 12/20 사용자: "아무거나 적을 수 있게 한줄한줄 하는 방식으로 Memo 탭 하나 만들어줘") ─────────
 * 위쪽 크롬 탭(ui.tplView 7). 줄마다 번호 · 쓴 날짜 · 시간(상시 "일잘러는 웬만한 건 시간 · 날짜, 넘버링은 기본") · 글.
 * 맨 아래 "여기에 입력하세요"에 쓰고 Enter = 한 줄 더하고 그 칸에 그대로(연달아 씀). 줄을 누르면 고침(Enter 저장, Shift+Enter · Alt+Enter 줄바꿈, Esc 취소), 고쳐도 쓴 날짜 그대로.
 * 우클릭 = 삭제하기(올리면 지울 줄 빨간 테), Ctrl+Z. 자료 = doc.meta 안 따로 된 기록 { id: 'memo', L: [{id, t, at}] }(공용 meta 기록과 안 섞이게) */
function memoRec() { for (var i = 0; i < doc.meta.length; i++) if (doc.meta[i].id === 'memo' && !doc.meta[i].del) return doc.meta[i]; return null; }
function memoList() { var r = memoRec(); return (r && Array.isArray(r.L) ? r.L : []).map(function (x) { return { id: String(x.id || ''), t: String(x.t || ''), at: +x.at || 0, ed: +x.ed || 0 }; }); }
function memoPut(L) { var r = memoRec() || { id: 'memo', u: 0 }, u0 = r.u || 0; r.L = L.map(function (x) { var o = { id: x.id, t: x.t, at: x.at }; if (x.ed) o.ed = x.ed; return o; });   /* ed = 마지막 업데이트 시각(12/20 사용자 "수정하면 최근 수정시각으로 떠야지") */ touch('meta', r); if (r.u <= u0) r.u = u0 + 1; }
function memoTab() { return '<button type="button" role="tab" class="ctab memotab" data-a="memoView" data-tab="memo" aria-selected="' + (ui.tplView === 7) + '" title="아무거나 한 줄씩 적는 곳">' + esc(tabLab('memo', 'Memo')) + '</button>'; }
function memoBoardHtml(cos) {
  var L = memoList();
  var rows = L.map(function (x, i) {
    return '<div class="memor" role="row" data-i="' + i + '"><div class="memoc n" role="rowheader">' + (i + 1) + '</div>' +
      '<div class="memoc" role="cell"><textarea class="memoin autoh" rows="1" data-fk="memo-' + i + '" data-i="' + i + '" data-c="memoSet" data-e="memoEnt" data-nl="1" spellcheck="false" aria-label="' + (i + 1) + '번 메모">' + esc(x.t) + '</textarea></div>' +
      '<div class="memoc memodc" role="cell">' + memoWhenHtml(x) + '</div></div>';   // 쓴 시각 = 맨 뒤 작은 회색 글(12/20 사용자 "헷갈리자나 날짜 열 뭔데 · 뒤로 보내")
  }).join('');
  var body = '<section class="mgw memow"><div class="memot" role="table" aria-label="' + esc(tabLab('memo', 'Memo')) + '">' +
    '<div class="memor memoh" role="row"><div class="memoc n" role="columnheader">No.</div><div class="memoc memohc" role="columnheader">메모</div><div class="memoc memodc memohc" role="columnheader">마지막 업데이트 시각</div></div>' + rows +
    '<div class="memor memonew" role="row"><div class="memoc n z" aria-hidden="true">' + (L.length + 1) + '</div><div class="memoc memonc" role="cell"><textarea rows="1" class="memoin memonewin autoh" data-fk="memo-new" data-e="memoNew" data-c="memoNewC" placeholder="여기에 입력하세요" spellcheck="false" autocomplete="off" aria-label="새 메모 줄"></textarea></div></div></div></section>';
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('memo', 'Memo')) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv memov' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + body + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
/* 시각 칸 = 최근 수정 시각. 고친 줄은 앞에 작게 "수정", 처음 쓴 시각은 마우스를 올리면 */
function memoWhenHtml(x) {
  var t = x.ed || x.at; if (!t) return '';
  return '<time class="memod" title="' + (x.at ? '처음 쓴 시각 ' + wkWhen(x.at) : '') + (x.ed ? (x.at ? ' · ' : '') + '마지막 업데이트 ' + wkWhen(x.ed) : '') + '">' + (x.ed ? '<span class="memoed">수정</span>' : '') + wkWhen(t) + '</time>';
}
ACT.memoView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 7; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0;
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
function memoSave(el) {
  var i = +el.getAttribute('data-i'), v = keepText(el.value), L = memoList();
  if (!L[i] || L[i].t === v) return false;
  if (!document.contains(el) && L[i].t !== el.defaultValue) return false;   // 자리가 바뀐 뒤 늦게 온 저장은 다른 줄에 안 씀
  if (!v) { L.splice(i, 1); change(function () { memoPut(L); }, '빈 줄은 지웠어 (Ctrl+Z로 되돌리기)'); return true; }
  change(function () { L[i].t = v; L[i].ed = now(); if (!L[i].at) L[i].at = L[i].ed; memoPut(L); });
  return true;
}
CHG.memoSet = function (el) { if (!memoSave(el)) { var x = memoList()[+el.getAttribute('data-i')]; showSaved('[data-fk="' + el.getAttribute('data-fk') + '"]', x ? x.t : ''); } };
function memoGo(fk) {
  ui.focus = fk; render(); ui.focus = '';
  var q = document.querySelector('[data-fk="' + fk + '"]'); if (q && document.activeElement !== q) focusQuiet(q);
  if (q) try { var n = q.value.length; q.setSelectionRange(n, n); } catch (x) {}
}
ENT.memoEnt = function (el) {
  var i = +el.getAttribute('data-i'), n = memoList().length, to = i + 1 < n ? 'memo-' + (i + 1) : 'memo-new';
  ui.focus = window.__noFocus ? '' : to;
  if (!memoSave(el) && !window.__noFocus) memoGo(to);
};
CHG.memoNewC = function (el) { if (keepText(el.value)) { window.__noFocus = 1; try { ENT.memoNew(el); } finally { window.__noFocus = 0; } } };   // 새 줄 칸에 쓰고 Enter 없이 다른 데 눌러도 줄로 남김(글 안 잃게)
ENT.memoNew = function (el) {
  var v = keepText(el.value); if (!v) return;
  var L = memoList(); L.push({ id: uid(), t: v, at: now() });
  el.value = ''; ui.focus = window.__noFocus ? '' : 'memo-new';
  change(function () { memoPut(L); });
};
function memoPopHtml(p) {
  var x = memoList()[p.i]; if (!x) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><button class="pdel" data-a="memoDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button></div>';
}
ACT.memoDel = function (el, e) {
  if (e) e.stopPropagation(); if (!ui.pop || ui.pop.type !== 'memo') return;
  var L = memoList(), i = ui.pop.i; ui.pop = null; if (!L[i]) { render(); return; }
  L.splice(i, 1); change(function () { memoPut(L); });
};
if (typeof document !== 'undefined') {
  document.addEventListener('contextmenu', function (e) {
    var r = e.target.closest && e.target.closest('.memor[data-i]'); if (!r || ui.modal) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var a = document.activeElement; if (a && a.classList && a.classList.contains('memoin') && a.getAttribute('data-c')) memoSave(a);
    var z = window.ZM || 1;
    ui.menu = false; ui.pop = { type: 'memo', i: +r.getAttribute('data-i'), x: Math.max(8, Math.min(e.clientX, window.innerWidth - 200 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 60 * z)) };
    render();
  }, true);
  document.addEventListener('mouseover', function (e) {   // 삭제하기에 올리면 지울 줄 빨간 테
    var b = e.target.closest && e.target.closest('[data-a="memoDel"]');
    [].forEach.call(document.querySelectorAll('.memor.delhint'), function (x) { x.classList.remove('delhint'); });
    if (b && ui.pop && ui.pop.type === 'memo') { var r = document.querySelector('.memor[data-i="' + ui.pop.i + '"]'); if (r) r.classList.add('delhint'); }
  });
  /* ↑ ↓ = 위아래 줄(글 맨 앞 · 맨 끝에서) */
  document.addEventListener('keydown', function (e) {
    var el = e.target; if (!el || !el.classList || !el.classList.contains('memoin') || e.isComposing || e.keyCode === 229 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var up = e.key === 'ArrowUp', dn = e.key === 'ArrowDown'; if (!up && !dn) return;
    var nw = el.classList.contains('memonewin'), n = memoList().length, i = nw ? n : +el.getAttribute('data-i');
    if (txtArrow(el, e) !== 'edge') { e.stopPropagation(); return; }   // 수주 107(사용자 "HOME버튼처럼"): 먼저 글 맨 앞 · 맨 끝(여러 줄 = 줄 사이), 이미 거기일 때만 위 · 아래 줄
    var j = up ? i - 1 : i + 1; if (j < 0 || j > n) return;
    e.preventDefault(); e.stopPropagation();
    if (!nw) memoSave(el);
    memoGo(j >= n ? 'memo-new' : 'memo-' + j);
  }, true);
}

/* ───────── 위쪽 탭 이름 바꾸기 (수주 12/20 사용자: "탭명은 내가 바꾸게 · 우클릭해서 이름바꾸기") ─────────
 * 모든 탭(업데이트 내역 포함) 우클릭 → "이름 바꾸기"(바꾼 탭은 "원래 이름으로"도). 그 자리 탭이 글 칸이 됨: Enter · 다른 곳 누름 = 저장, Esc = 취소, 비우면 원래 이름.
 * 저장 = meta().tabN { 열쇠: 이름 } (안의 열쇠 · 순서 · 고정 자리는 그대로). Ctrl+Z 됨 */
var TAB_DEF = { board: 'Dashboard', tpl: '모듈 틀', duty: '업무 분장', spec: '제품 스펙', pjt: 'Major PJT', chg: '금주 변경사항', memo: 'Memo', chlog: '업데이트 내역' };
function tabLab(k, def) { var m = meta(), N = m.tabN && typeof m.tabN === 'object' ? m.tabN : {}, v = String(N[k] || '').trim(); return v || def || TAB_DEF[k] || k; }
/* 탭 단추 글을 바꾼 이름으로(글 뒤 작은 숫자 등은 그대로) + 우클릭 열쇠 data-tn. 고치는 중이면 그 자리 글 칸 */
function tabWrap(k, h) {
  if (!h) return h;
  if (ui.tabEd === k) {
    var sel = /aria-selected="true"/.test(h), cls = (/class="([^"]*)"/.exec(h) || [0, 'ctab'])[1];
    return '<div class="' + cls + ' ctabed" role="tab" aria-selected="' + sel + '" data-tn="' + k + '"><input class="ctabin" data-fk="tabname" data-tn="' + k + '" value="' + esc(tabLab(k)) + '" placeholder="' + esc(TAB_DEF[k] || '') + '" spellcheck="false" autocomplete="off" aria-label="탭 이름 (Enter 저장 · Esc 취소 · 비우면 원래 이름)"></div>';
  }
  h = h.replace(/^<button /, '<button data-tn="' + k + '" ');
  return h.replace(/^(<button[^>]*>)([^<]*)/, function (m, a) { return a + esc(tabLab(k)); });
}
function tabPopHtml(p) {
  var k = p.k, m = meta(), on = m.tabN && m.tabN[k];
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><button data-a="tabRename">이름 바꾸기</button>' + (on ? '<button data-a="tabReset">원래 이름으로 <span class="mut">' + esc(TAB_DEF[k] || '') + '</span></button>' : '') + '</div>';
}
function tabSetName(k, v) {
  var def = TAB_DEF[k] || k; v = String(v || '').replace(/\s+/g, ' ').trim(); if (v === def) v = '';
  var m = meta(), cur = m.tabN && m.tabN[k] || '';
  ui.tabEd = '';
  if (cur === v) { render(); return; }
  change(function () { var mm = meta(), N = Object.assign({}, mm.tabN || {}); if (v) N[k] = v; else delete N[k]; mm.tabN = N; touch('meta', mm); });
}
ACT.tabRename = function (el, e) {
  if (e) e.stopPropagation(); if (!ui.pop || ui.pop.type !== 'tabn') return;
  ui.tabEd = ui.pop.k; ui.pop = null; ui.focus = 'tabname'; render();
  var q = document.querySelector('[data-fk="tabname"]'); if (q) { focusQuiet(q); try { q.select(); } catch (x) {} }
};
ACT.tabReset = function (el, e) { if (e) e.stopPropagation(); if (!ui.pop || ui.pop.type !== 'tabn') return; var k = ui.pop.k; ui.pop = null; tabSetName(k, ''); };
if (typeof document !== 'undefined') {
  document.addEventListener('contextmenu', function (e) {
    var t = e.target.closest && e.target.closest('.ctabs [data-tn]'); if (!t || !SJ || ui.modal || (typeof presOn === 'function' && presOn())) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var z = window.ZM || 1, r = t.getBoundingClientRect();
    ui.menu = false; ui.pop = { type: 'tabn', k: t.getAttribute('data-tn'), x: Math.max(8, Math.min(e.clientX, window.innerWidth - 220 * z)), y: Math.max(8, Math.min(Math.max(e.clientY, r.bottom + 2), window.innerHeight - 90 * z)) };
    render();
  }, true);
  document.addEventListener('keydown', function (e) {
    var el = e.target; if (!el || !el.classList || !el.classList.contains('ctabin') || e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); tabSetName(el.getAttribute('data-tn'), el.value); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); ui.tabEd = ''; render(); }
    else e.stopPropagation();   // 탭 이름 칸에선 앱 단축키(Ctrl+Z 등) 대신 글 칸 그대로
  }, true);
  document.addEventListener('focusout', function (e) {
    var el = e.target; if (!el || !el.classList || !el.classList.contains('ctabin')) return;
    var k = el.getAttribute('data-tn'), v = el.value;
    setTimeout(function () { if (ui.tabEd === k) tabSetName(k, v); }, 0);
  }, true);
}

/* ───────── RFQ 단계 (수주 12/20 사용자) ─────────
 * "이건 어떡해 . P\u004f가 없대"(견적 요청만 온 건) · "R=FQ때 내가 임시로 적은게 실제 P\u004f에서 바뀔 수 있잖아. 그런데 내가 실수로 적어놓고 나중에 안바꾸면 어떻게 하지" → "해줘"
 * P\u004f 카드 머리 맨 앞 [RFQ | P\u004f] 고르기(c.pjStg 'rfq' · 'po', 없으면 P\u004f). RFQ면 P\u004f No. · P\u004f Date 칸 대신 안내 글, 목록엔 번호 대신 RFQ 딱지(빈 번호 느낌표 없음).
 * P\u004f를 받으면 같은 카드에서 단계만 P\u004f로 바꾸고 번호를 적음(이력 그대로).
 * RFQ 단계에서 적은 값 = 기록만(그 P\u004f · 항차 자료 pjRfq {느낌표 열쇠: 1}), 칸엔 표시 없음(12/20 사용자 "RFQ 왜 겹치냐" → 딱지 뺌). RFQ로 바꾸는 순간 이미 적혀 있던 값도 RFQ 값.
 * P\u004f로 바꾸면 RFQ 값 전부 = 빨간 느낌표 "P\u004f와 대조 필요"(pjRfq 열쇠: 2) + 카드 머리 "RFQ 때 적은 값 n개 P\u004f와 대조 안 함" + 목록 P\u004f 줄 느낌표(0개 될 때까지).
 * 풀림 = 그 칸 값을 고침 · 우클릭 "P\u004f와 같음 확인"(금주 변경사항에 한 줄). 열쇠 = 느낌표와 같은 열쇠(bangKey, 모델을 빼면 bangShift가 같이 당김). 저장 칸 더하기만 */
var RFQ_MARK = { 1: 'RFQ 때 적은 값 · P\u004f를 받으면 대조', 2: 'RFQ 때 적은 값 · P\u004f와 대조 필요 (값을 고치거나 우클릭 → P\u004f와 같음 확인)' };
function rfqIs(c) { return !!(c && !isLot(c) && c.pjStg === 'rfq'); }
function rfqPoOf(o) { return o ? (isLot(o) ? IX.cs[o.parent] : o) : null; }
function rfqOwners(c) { return [c].concat(pohLots(c).filter(function (l) { return !l.del; })); }
function rfqLeft(c) {   // P\u004f와 아직 대조 안 한 RFQ 값 수(P\u004f + 항차)
  if (!c || isLot(c) || rfqIs(c)) return 0;
  return rfqOwners(c).reduce(function (n, o) { var m = o.pjRfq || {}; return n + Object.keys(m).filter(function (k) { return m[k] === 2; }).length; }, 0);
}
function rfqSkip(el, k, o) { return !k || k === 'trk-model' || (k === 'trk-qty' && !(o && o.pjQm)) ||   /* 항차 모델 · 자동 수량 = 위 모델 줄에서 따라온 값(모델 줄 쪽에서 셈) */  k === 'pohp-pjStg' || k === 'apf-pjPo' || k === 'pohd' || k === 'pohr' ||   /* 단계 · P\u004f No. · Date = RFQ 값 아님 */  el.readOnly || el.disabled || el.classList.contains('ponin') || !!el.closest('.sudet'); }
function rfqVal(el, live) { if (el.tagName === 'SELECT' && !live) {   /* 그린 직후엔 selected 표시가 맞고, 막 고른 칸(live)은 지금 값 */ var o = el.querySelector('option[selected]'); return o ? o.value : el.value; } return String(el.value || '').trim(); }
/* 지금 이 P\u004f 카드에 적혀 있는 칸들 = [{o, k}] (접힌 카드도 그려서 셈) */
function rfqFilled(c) {
  var box = document.createElement('div'), out = [];
  try { box.innerHTML = pohHtml(c, true, true); } catch (e) { return out; }
  [].forEach.call(box.querySelectorAll(BANG_SEL), function (el) {
    var k = bangKey(el), id = el.getAttribute('data-id'), o = id && IX.cs[id]; if (!o || rfqSkip(el, k, o) || !rfqVal(el)) return;
    out.push({ o: o, k: k });
  });
  return out;
}
function rfqSet(o, k, v) { var m = Object.assign({}, o.pjRfq || {}); if (v) m[k] = v; else delete m[k]; o.pjRfq = m; touch('cases', o); }
/* 단계 고르기(머리 [RFQ | P\u004f]) */
function rfqStgSet(el) {
  var c = IX.cs[el.getAttribute('data-id')], v = el.value === 'rfq' ? 'rfq' : 'po'; if (!c || c.closed || isLot(c)) return false;
  if ((c.pjStg === 'rfq' ? 'rfq' : 'po') === v) return false;
  var F = v === 'rfq' ? rfqFilled(c) : null, n = 0;
  ui.focus = el.getAttribute('data-fk');
  change(function () {
    c.pjStg = v; touch('cases', c);
    if (v === 'rfq') F.forEach(function (x) { rfqSet(x.o, x.k, 1); });
    else rfqOwners(c).forEach(function (o) { var m = o.pjRfq || {}, ks = Object.keys(m).filter(function (k) { return m[k] === 1; }); if (!ks.length) return; var q = Object.assign({}, m); ks.forEach(function (k) { q[k] = 2; n++; }); o.pjRfq = q; touch('cases', o); });
  }, v === 'rfq' ? 'RFQ 단계로: 지금 적힌 값' + (F.length ? ' ' + F.length + '개' : '') + '을 RFQ 값으로 기록 (Ctrl+Z로 되돌리기)' : 'P\u004f 단계로' + (n ? ': RFQ 때 적은 값 ' + n + '개 P\u004f와 대조 필요 (빨간 느낌표)' : '') + ' (Ctrl+Z로 되돌리기)');
  return true;
}
if (typeof CHG !== 'undefined') (function () {
  var base = CHG.pohPick;
  CHG.pohPick = function (el) { return el.getAttribute('data-f') === 'pjStg' ? rfqStgSet(el) : base(el); };
})();
/* 칸을 고친 change() 끝에서(63-wk.js wkLogAfter): RFQ 단계면 RFQ 값으로 표시(비우면 뺌), P\u004f 단계면 대조 필요 표시를 풂 */
function rfqAfterEdit(h) {
  if (!SJ || !h || !h.el || Date.now() - h.t > 3000) return;
  var el = h.el; if (!el.matches || !el.matches(BANG_SEL)) return;
  var o = bangOwner(el), k = bangKey(el), c = rfqPoOf(o); if (!o || !c || o.closed || rfqSkip(el, k, o)) return;
  var m = o.pjRfq || {}, has = !!rfqVal(el, true);
  if (rfqIs(c)) { if (has && m[k] !== 1) rfqSet(o, k, 1); else if (!has && m[k]) rfqSet(o, k, 0); }
  else if (m[k] === 2) rfqSet(o, k, 0);
}
/* 칠하기(30-core render → 50-bang bangScan 끝) */
function rfqPaint(el) {
  var k = bangKey(el), o = k && bangOwner(el), st = o && !o.closed && !rfqSkip(el, k, o) && rfqVal(el) && !el.classList.contains('bang') ? (o.pjRfq || {})[k] || 0 : 0, c = st && rfqPoOf(o);
  if (st && /-hi$/.test(el.getAttribute('data-fk') || '')) { var lo = el.parentNode && el.parentNode.querySelector('input[data-f="lo"]'); if (lo && String(lo.value || '').trim()) st = 0; }   /* 온도 [낮은] ~ [높은] = 한 짝, 느낌표는 앞 칸 하나(빈 칸 느낌표와 같게) */
  if (st && rfqIs(c)) st = 0;   /* RFQ 단계 = 칸엔 표시 없음(12/20 사용자 "겹치냐?" → 딱지 뺌, 카드 머리 단계 RFQ로 앎) */
  else if (st === 1) st = 2;
  el.classList.remove('rfqv'); el.classList.toggle('rfqchk', st === 2);
  if (st) { if (!el.hasAttribute('data-rt0')) el.setAttribute('data-rt0', el.getAttribute('title') || ''); el.setAttribute('title', RFQ_MARK[st]); }
  else if (el.hasAttribute('data-rt0')) { var t = el.getAttribute('data-rt0'); if (t) el.setAttribute('title', t); else el.removeAttribute('title'); el.removeAttribute('data-rt0'); }
}
function rfqScan(root) { if (!SJ) return; if (typeof presOn === 'function' && presOn()) { [].forEach.call((root || document).querySelectorAll('.rfqv, .rfqchk'), function (el) { el.classList.remove('rfqv', 'rfqchk'); }); return; }   /* 프레젠테이션 = 값만 */ [].forEach.call((root || document).querySelectorAll(BANG_SEL), rfqPaint); }
/* RFQ 접수일(12/20 사용자 "rfq도 날짜 적을까 po 전환되면 리셋" → 코디 역제안: P\u004f로 바꾸면 화면에서만 숨고 자료는 남김, P\u004f Date에 마우스 올리면 RFQ → P\u004f 날수) = c.pjRfqD(연도까지, P\u004f Date와 같은 규칙 = 지난 일) */
function rfqDT(c) { var r = parseRdd(parseDateIn(c.pjRfqD || '', now(), true) || ''); return r && !r.month ? r.t : null; }
function rfqDays(a, b) { var x = new Date(a), y = new Date(b); x.setHours(0, 0, 0, 0); y.setHours(0, 0, 0, 0); return Math.round((y - x) / 864e5); }
function rfqDHtml(c, live) {
  var t = rfqDT(c), txt = t != null ? pohWd(t) : c.pjRfqD || '', n = t != null ? rfqDays(t, now()) : null, bad = c.pjRfqD && t == null;
  return '<span class="pof popd porfqd"><span class="pok">RFQ 접수일</span><span class="dcol"><input class="pgi podin' + (txt ? '' : ' z') + '" data-fk="pohr-' + c.id + '" data-id="' + c.id + '" data-c="pohRfqD" value="' + esc(txt) + '" placeholder="예: 12/10" title="RFQ 접수일 = 견적 요청(RFQ)을 받은 날 (P\u004f로 바꾸면 숨고 기록으로 남음)" aria-label="RFQ 접수일" spellcheck="false" autocomplete="off"' + pohRO(live) + (bad ? ' aria-invalid="true"' : '') + '>' + dateWarnHtml(bad) + '</span>' +
    (n != null ? '<span class="porfqdn" title="RFQ 받은 지 ' + Math.abs(n) + '일' + (n < 0 ? ' 남음' : '') + '">' + (n < 0 ? 'D' + n : 'D+' + n) + '</span>' : '') + '</span>';
}
CHG.pohRfqD = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return false;
  var raw = keepLine(el.value).trim().replace(/(\d)\s*\(\s*[일월화수목금토]\s*\)/g, '$1'), dv = raw && parseDateIn(raw, now(), true), r = dv && parseRdd(dv), v = r && !r.month ? fmtYMD(r.t) : raw;
  if (raw && !(r && !r.month)) return dateBad(el, true);   /* 날짜로 못 읽으면 저장 안 함(P\u004f Date와 같게) */
  var sel = '[data-fk="pohr-' + c.id + '"]', shown = r && !r.month ? pohWd(r.t) : v;
  if ((c.pjRfqD || '') === v) { showSaved(sel, shown); return false; }
  change(function () { c.pjRfqD = v; touch('cases', c); });
  showSaved(sel, shown); return true;
};
/* P\u004f Date에 마우스: "RFQ 2026.12.10(목) → P\u004f 2026.12.20(일) (10일)" */
function rfqPoDTitle(c, def) {
  if (!c.pjRfqD) return def;
  var t = rfqDT(c), p = parseRdd(parseDateIn(c.pjPoD || '', now(), true) || ''), pt = p && !p.month ? p.t : null;
  return 'RFQ ' + (t != null ? pohWd(t) : c.pjRfqD) + ' → P\u004f ' + (pt != null ? pohWd(pt) + (t != null ? ' (' + rfqDays(t, pt) + '일)' : '') : '아직') + '\n' + def;
}
/* 카드 머리 안내(55-pohead pohTop) */
function rfqHeadHtml(c, live) {
  if (rfqIs(c)) return rfqDHtml(c, live) + '<span class="pof porfqn" title="견적 요청(RFQ)만 온 단계. 여기 적는 값은 RFQ 값으로 기록되고, P\u004f를 받아 단계를 P\u004f로 바꾸면 그 칸들에 P\u004f와 대조하라는 빨간 느낌표가 뜸">P\u004f 받으면 단계를 P\u004f로</span>';
  var n = rfqLeft(c); return n ? '<span class="pof porfqc" title="빨간 느낌표 칸 = RFQ 때 적은 값. P\u004f와 다르면 고치고, 같으면 우클릭 → P\u004f와 같음 확인">RFQ 때 적은 값 ' + n + '개 P\u004f와 대조 안 함</span>' : '';
}
function rfqStgPick(c, live) { return '<span class="pof postg"><span class="pok">단계</span>' + pohPick(c, 'pjStg', rfqIs(c) ? 'rfq' : 'po', [['rfq', 'RFQ'], ['po', 'P\u004f']], 'RFQ / P\u004f 단계', live, true) + '</span>'; }
/* 왼쪽 목록 P\u004f 줄(55-pohead sjRailPo) */
function rfqRailHtml(c) { var n = rfqLeft(c); return n ? '<span class="rlrfqc" title="RFQ 때 적은 값 ' + n + '개 P\u004f와 대조 안 함">대조 ' + n + '</span>' : ''; }
/* 우클릭 "P\u004f와 같음 확인": 빨간 느낌표(대조 필요) 칸에서만. 그 자리 원래 메뉴(항차 · 직접 입력한 값)가 뜨면 그 맨 위에 한 줄, 없으면 이 한 줄만 */
var RFQ_CTX = null;
ACT.rfqOk = function (el, e) {
  if (e) e.stopPropagation();
  var o = IX.cs[el.getAttribute('data-id')], k = el.getAttribute('data-k'), v = el.getAttribute('data-v') || ''; ui.pop = null; if (!o || o.closed || !k || (o.pjRfq || {})[k] !== 2) { render(); return; }
  WK_NOTE = { r: o.id, l: el.getAttribute('data-l') || '값', v: v };
  change(function () { rfqSet(o, k, 0); }, 'P\u004f와 같음 확인 (Ctrl+Z로 되돌리기)');
  WK_NOTE = null;
};
function rfqLab(el) { return (el.getAttribute('aria-label') || el.getAttribute('data-rt0') || '').replace(/ 고르기$/, '').trim(); }
function rfqBtn(R) { return '<button type="button" class="pbang prfq" data-a="rfqOk" data-id="' + esc(R.id) + '" data-k="' + esc(R.k) + '" data-l="' + esc(R.l) + '" data-v="' + esc(R.v) + '"><i class="pbangi" aria-hidden="true"></i>P\u004f와 같음 확인</button>'; }
function rfqPopHtml(P) { return '<div class="pop blkpop bangpop" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px">' + rfqBtn(P.rfq) + '</div>'; }
function rfqInject(h, P) { return h ? h.replace(/^(<div class="pop[^>]*>)(<div class="ph[^>]*>[\s\S]*?<\/div>)?/, function (m) { return m + rfqBtn(P.rfq); }) : rfqPopHtml(P); }
if (SJ && typeof window !== 'undefined') window.addEventListener('contextmenu', function (e) {
  RFQ_CTX = null;
  var t = e.target, el = t && t.closest && t.closest(BANG_SEL); if (!el || !el.classList.contains('rfqchk') || ui.modal || ui.linkFrom) return;
  var o = bangOwner(el), k = bangKey(el); if (!o || !k || o.closed) return;
  var sel = el.tagName === 'SELECT' && el.selectedOptions && el.selectedOptions[0], ctx = RFQ_CTX = { id: o.id, k: k, l: rfqLab(el), v: sel ? sel.textContent : String(el.value || '').trim() }, p0 = ui.pop, z = window.ZM || 1, x = e.clientX, y = e.clientY;
  e.preventDefault();
  setTimeout(function () {   // 다른 우클릭 처리가 다 끝난 뒤(이 이벤트가 끝난 다음): 메뉴가 새로 떴으면 그 맨 위에, 아니면 이 한 줄 메뉴
    if (RFQ_CTX !== ctx) return; RFQ_CTX = null;
    if (ui.pop && ui.pop !== p0) ui.pop.rfq = ctx;
    else { ui.menu = false; ui.pop = { type: 'rfq', x: Math.max(8, Math.min(x, window.innerWidth - 240 * z)), y: Math.max(8, Math.min(y, window.innerHeight - 80 * z)), rfq: ctx }; }
    render();
  }, 0);
}, true);

/* ───────── Set-up 상세일정 창 (수주 114, 12/20 사용자 "이 내용 다 적어야 하는데" + 실제 메일 '설치 대응 인력 준비' 그림 → "너무 복잡해지니까. 저기에 작은 글씨로 '상세일정'으로 넣자") ─────────
 * Set-up 판(55-pohead pohSetupHtml)은 항차마다 한 줄 그대로, 줄 끝 작은 글씨 "상세일정" → 떠 있는 창(33-win.js 공통: 옮기기 · 최대화 · 크기 · 기억 · Esc).
 * 창 = 세 덩어리(번호):
 *   1 출장 일정 = 시기(판과 같은 칸 suWhen) · 고객사 일정 회신 [대기 | 받음 + 받은 날짜] · 받음이면 하위 줄 "항공권 · 호텔 예약" 체크.
 *     회신 대기(또는 안 고름)인데 시기가 2주 안 · 지났으면 빨간 "회신 대기 · D-n".
 *   2 출장 인원 = 팀 줄 여러 개(번호 · 팀 = 글로벌CS팀 · 직접 적은 팀(기억) · 직접 입력 · 인원 · 이름(선택, 쉼표 · "외 n명")) + 팀 밑 세부 줄(예: 시스템 2 · 전장 1).
 *     세부 인원을 적으면 팀 인원 칸이 비어도 세부 합으로 셈, 직접 적은 팀 인원과 세부 합이 다르면 빨간 "세부 합 n". 맨 아래 합계 = 굵은 선 + 굵은 숫자(상시 "합계는 굵게").
 *   3 현장 대응 계획 = 번호 붙은 할 일 줄(체크 · 하위 줄). 처음엔 빈 목록, "틀 깔기" = 저장한 틀(없으면 기본 4줄, 일반 문구만)을 한 번에. "지금 목록을 틀로 저장" = 다음부터 이 목록.
 *   맨 아래 "Set-up 안내 복사" = 세 덩어리를 메일 글로(판 Set-up 줄 우클릭에도).
 * 판 줄: 팀이 하나 · 세부 없음 · 이름 없음이면 판의 지원 팀 · 인원 칸 = 창 첫 줄과 같은 자료(고치면 같이). 그보다 많으면 판엔 "글로벌CS팀 외 1팀" · "5명"(읽기만, 누르면 창).
 * 저장 = 항차(단일이면 P\u004f) 칸 더하기만: suRep('wait' | 'got') · suRepAt · suBook('1') · suCrew [{t, n, nm, lv}] · suPlan [{t, ok, lv}]. 옛 suTeam · suPpl = 상세 첫 줄로 보여 줌(지우지 않음).
 * 틀 = meta().suPlanTpl [{t, lv}]. 금주 변경사항 = 63-wk WK_SUC · WK_SUP · WK_CASE */
var SUD_DEF = ['설비 설치 상태 및 Hook-up 점검', '초기 Turn-On 및 정상 가동 확인', 'Main Tool Interface 연동 및 운전 상태 확인', '초기 가동 중 특이사항 대응 및 설비 안정화'];   // 기본 틀(일반 설치 문구, 회사 · 고객 이름 없음)
var SUD_REP = [['wait', '대기'], ['got', '받음']];
function sudN(v) { var m = /\d+/.exec(String(v == null ? '' : v)); return m ? +m[0] : null; }
function sudCrew(l) {   // 보이는 인원 줄(읽기): 저장한 줄 → 없으면 옛 판 값(지원 팀 · 인원) 한 줄 → 그것도 없으면 빈 줄 하나
  if (Array.isArray(l.suCrew)) return l.suCrew.length ? l.suCrew : [{ t: '', n: '' }];
  return [{ t: String(l.suTeam || ''), n: String(l.suPpl || '') }];
}
function sudCrewW(l) { return sudCrew(l).map(function (x) { return Object.assign({}, x); }); }   // 고칠 사본(처음 고칠 때 옛 값이 첫 줄로 들어감)
function sudGroups(C) { var G = []; C.forEach(function (x, i) { if (x.lv && G.length) G[G.length - 1].subs.push({ r: x, i: i }); else G.push({ r: x, i: i, subs: [] }); }); return G; }
function sudGN(g) {   // 팀 인원 = 적은 값, 없으면 세부 합
  var typed = sudN(g.r.n), sum = 0, any = false; g.subs.forEach(function (s) { var n = sudN(s.r.n); if (n != null) { sum += n; any = true; } });
  return { typed: typed, sum: sum, anySub: any, eff: typed != null ? typed : any ? sum : 0, has: typed != null || any };
}
function sudTotal(l) { var t = 0, has = false; sudGroups(sudCrew(l)).forEach(function (g) { var n = sudGN(g); if (n.has) { t += n.eff; has = true; } }); return has ? t : null; }
function sudPlan(l) { return Array.isArray(l.suPlan) ? l.suPlan : []; }
function sudSimple(l) { var C = sudCrew(l); return C.length <= 1 && !C.some(function (x) { return x.lv || String(x.nm || '').trim(); }); }
/* 시기 글 → 날짜(대략): "2027.1.12" · "1/12" = 그날, "1월 초" = 1일 · "1월 중순" = 11일 · "1월 말" = 21일 · "1월" = 1일. 연도 없으면 앞으로 올 날(석 달보다 더 지났으면 내년) */
function sudWhenT(v) {
  v = String(v || '').trim(); if (!v) return null;
  var d = typeof parseDateIn === 'function' ? parseDateIn(v.replace(/\([^)]*\)/g, ''), now()) : null, r = d && parseRdd(d);
  if (r && !r.month) return r.t;
  var m = /(?:(\d{4})\s*[.\-\/년]\s*)?(\d{1,2})\s*월\s*(초|상순|중순|중|하순|말)?/.exec(v); if (!m) return null;
  var mo = +m[2], day = !m[3] || /초|상순/.test(m[3]) ? 1 : /중/.test(m[3]) ? 11 : 21; if (mo < 1 || mo > 12) return null;
  var t0 = new Date(now()); t0.setHours(0, 0, 0, 0); var y = m[1] ? +m[1] : t0.getFullYear(), t = new Date(y, mo - 1, day).getTime();
  if (!m[1] && t < t0.getTime() - 90 * 864e5) t = new Date(y + 1, mo - 1, day).getTime();
  return t;
}
function sudDays(t) { var a = new Date(now()); a.setHours(0, 0, 0, 0); return Math.round((t - a.getTime()) / 864e5); }
function sudLate(l) {   // 회신 대기(안 고른 것 포함)인데 시기가 2주 안 · 이미 지남 → 남은 날, 아니면 null
  if (l.suRep === 'got' || l.suSt === 'done') return null;
  var t = sudWhenT(l.suWhen); if (t == null) return null; var n = sudDays(t); return n <= 14 ? n : null;
}
function sudDn(n) { return n > 0 ? 'D-' + n : n === 0 ? 'D-day' : 'D+' + -n; }
function sudRepAtShow(v) { var r = /^\d{4}-\d{2}-\d{2}$/.test(v || '') && parseRdd(v); return r ? pohWd(r.t) : String(v || ''); }

/* ── 판 줄(55-pohead pohSetupHtml이 부름) ── */
function sudBoardPpl(l, lv, L) {
  if (!sudSimple(l)) { var t = sudTotal(l); return sudRoCell(l, t == null ? '' : t + '명', L('인원')); }
  return pohTa(l, 0, 'suPpl', String(sudCrew(l)[0].n || ''), '예: 2명', 'posup', L('인원'), 'pohSuSet', 'posu', lv);
}
function sudRoCell(l, v, lab) {   // 상세에서 모은 값 = 읽기만(누르면 창). 프레젠테이션에도 값으로 보이게 칸 모양
  return '<input class="pgi sudro nobang" readonly value="' + esc(v) + '" size="' + Math.max(2, String(v).replace(/[\u2e80-\uffff]/g, 'xx').length + 1) + '" data-a="suOpen" data-id="' + l.id + '" aria-label="' + esc(lab + ' (상세일정에서 고침)') + '" title="상세일정에서 고침 (누르면 열림)" tabindex="-1">';
}
function sudBoardLink(l) {
  var t = sudTotal(l), P = sudPlan(l).filter(function (x) { return String(x.t || '').trim(); }), late = sudLate(l), S = [];
  if (t != null) S.push(t + '명'); if (P.length) S.push('계획 ' + P.length + '개');
  return '<button type="button" class="posud" data-a="suOpen" data-id="' + l.id + '" title="지원 팀 · 출장 일정 · 출장 인원 · 현장 대응 계획 (우클릭 = Set-up 안내 복사)">상세일정</button>' +   // 12/20 사용자 "설치 상세일정은 느낌표 없어도 돼" → 링크에 빨간 ! 안 붙임
    (S.length ? '<small class="posuds">' + esc(S.join(' · ')) + '</small>' : '');
}
ACT.suOpen = function (el, e) {
  if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); if (!IX.cs[id]) return;
  if (ui.pop && ui.pop.type === 'sud' && ui.pop.id === id && !el.closest('.pop')) { closeFloat(); render(); return; }
  closeFloat(); var r = el.getBoundingClientRect(), z = window.ZM || 1, w = 640 * z, h = Math.min(window.innerHeight - 16, 680 * z);
  ui.menu = false; ui.pop = { type: 'sud', id: id, x: Math.max(8, Math.min(r.left, window.innerWidth - w - 8)), y: Math.max(8, Math.min(r.bottom + 4, window.innerHeight - h - 8)) }; render();
};

/* ── 창 ── */
function sudOwner(l) { return isLot(l) ? IX.cs[l.parent] : l; }
function sudLab(l) { var po = sudOwner(l); if (!po || po === l) return '단일'; return pohLotLab(l, lotsOfOrder(po).indexOf(l)); }
function sudPopHtml(p) {
  var l = IX.cs[p.id]; if (!l || l.del) return '';
  var po = sudOwner(l), live = !l.closed && !(po && po.closed) && !(typeof presOn === 'function' && presOn()), lab = sudLab(l), pono = po ? String(po.pjPo || po.name || '').trim() : '';
  var L = function (n) { return lab + ' Set-up ' + n; };
  return '<div class="pop sudpop" role="dialog" aria-label="Set-up 상세일정"' + winAttr('sud', p.x, p.y) + '>' +
    '<div class="prch"><b>Set-up 상세일정<small>' + esc((po && po.pjPo ? 'P\u004f ' + String(po.pjPo).trim() + ' · ' : pono ? pono + ' · ' : '') + lab) + '</small></b><span class="winbs">' + winBtns('sud') + '<button type="button" class="prcx" data-a="prcClose" aria-label="닫기">' + ICO.x + '</button></span></div>' +
    '<div class="prcb poh sudet" data-id="' + l.id + '">' + (sudSec1(l, live, L) + sudSec2(l, live, L) + sudSec3(l, live, L)).replace(/>확인 필요<\/option>/g, '>선택</option>') + '</div>' +   // 창 안 = 느낌표 · "확인 필요" 없이(사용자 "상세일정은 느낌표 없어도 돼", 50-bang 이 .sudet 건너뜀)
    '<div class="sudft"><button type="button" class="btn sm" data-a="sudCopy" data-id="' + l.id + '" title="출장 일정 · 출장 인원 · 현장 대응 계획을 메일에 붙일 글로 복사">Set-up 안내 복사</button><small>메일에 붙일 글 (1 · 2 · 3 그대로)</small></div>' +
  '</div>' + (p.menu ? bangPopHtml(p.menu) : '');
}
function sudHead(n, t, sub) { return '<h4 class="sudh"><b class="sudn">' + n + '</b>' + t + (sub ? '<small>' + sub + '</small>' : '') + '</h4>'; }
function sudSec1(l, live, L) {
  var rep = l.suRep === 'got' || l.suRep === 'wait' ? l.suRep : '', late = sudLate(l), t = sudWhenT(l.suWhen);
  var hint = t != null ? '<small class="sudhint">' + (/^\d/.test(String(l.suWhen || '').trim()) && !/월/.test(l.suWhen) ? '' : '≈ ' + pohWd(t) + ' · ') + sudDn(sudDays(t)) + '</small>' : '';
  var repSel = pohSel(l, 0, 'suRep', rep, SUD_REP.map(function (x) { return x[0]; }), '', 'sudrep' + (rep === 'got' ? ' got' : ''), L('고객사 일정 회신'), 'sudSet', 'sud', live, false, function (v) { return (SUD_REP.filter(function (x) { return x[0] === v; })[0] || [v, v])[1]; });
  var h = '<section class="sudsec">' + sudHead(1, '출장 일정') + '<div class="sudkv">' +
    '<div class="sudr1"><span class="sudk">Set-up 시기</span><span class="sudv">' + pohTa(l, 0, 'suWhen', l.suWhen || '', '예: 1월 초 · 2027.1.12', 'sudwhen', L('시기'), 'sudSet', 'sud', live) + hint + '</span></div>' +
    '<div class="sudr1"><span class="sudk">고객사 일정 회신</span><span class="sudv">' + repSel +
      (rep === 'got' ? pohIn(l, 0, 'suRepAt', sudRepAtShow(l.suRepAt), '받은 날짜 예: 12/22', 'sudrepat', L('회신 받은 날짜'), 'sudSet', 'sud', live) : '') +
      (late != null ? '<span class="sudwarn" title="고객사 일정 회신이 아직 없는데 Set-up 시기가 2주 안이야">회신 대기 · Set-up ' + sudDn(late) + '</span>' : '') + '</span></div>';   // 회색 글만(빨간 느낌표 X, 사용자 "상세일정은 느낌표 없어도 돼")
  if (rep === 'got') h += '<div class="sudr1 sub"><span class="sudk"><i class="sudbr" aria-hidden="true"></i>항공권 · 호텔 예약</span><span class="sudv"><label class="pochk' + (l.suBook ? ' on' : '') + '"><input type="checkbox" class="pgchk" data-fk="sud-' + l.id + '-0-suBook" data-id="' + l.id + '" data-k="0" data-f="suBook" data-c="sudSet"' + (l.suBook ? ' checked' : '') + (live ? '' : ' disabled') + '>예약 끝</label></span></div>';
  return h + '</div></section>';
}
function sudSec2(l, live, L) {
  var C = sudCrew(l), G = sudGroups(C), T = pohSuTeams(), tot = sudTotal(l);
  var h = '<section class="sudsec">' + sudHead(2, '출장 인원') + '<div class="sudt sudcrew" role="table" aria-label="출장 인원">' +
    '<div class="sudr sudhd" role="row"><span>No.</span><span>팀</span><span>인원</span><span>이름 <small>(선택)</small></span><span></span></div>';
  G.forEach(function (g, gi) {
    var i = g.i, x = g.r, N = sudGN(g), fk = 'suc-' + l.id + '-' + i + '-t', LL = function (n) { return L((gi + 1) + '번 팀 ' + n); };
    var team = live && ui.pohOwn === fk ? pohTa(l, i, 't', x.t || '', '팀 이름', 'sudteam', LL('팀'), 'sudCrewSet', 'suc', live) : pohSel(l, i, 't', x.t || '', T, '', 'sudteam', LL('팀'), 'sudCrewSet', 'suc', live, true);
    var nIn = pohIn(l, i, 'n', x.n || '', N.anySub ? String(N.sum) : '예: 2', 'sudnum' + (N.anySub && N.typed == null ? ' nobang' : ''), LL('인원'), 'sudCrewSet', 'suc', live);
    var mis = N.anySub && N.typed != null && N.typed !== N.sum ? '<span class="sudmis" title="팀 인원(' + N.typed + ')과 세부 인원 합(' + N.sum + ')이 달라">세부 합 ' + N.sum + '</span>' : '';
    h += '<div class="sudgrp"><div class="sudr" role="row" data-k="' + i + '" data-pgr="sudc"><span class="sudno">' + (gi + 1) + '</span><span class="sudc">' + team + '</span><span class="sudc">' + nIn + mis + '</span>' +
      '<span class="sudc">' + pohTa(l, i, 'nm', x.nm || '', '예: 홍길동 외 1명', 'sudnm nobang', LL('이름'), 'sudCrewSet', 'suc', live) + '</span>' +
      sudActs(l, 'crew', i, live, true) + '</div>';
    g.subs.forEach(function (s, si) {
      var LS = function (n) { return L((gi + 1) + '-' + (si + 1) + ' 세부 ' + n); };
      h += '<div class="sudr sub" role="row" data-k="' + s.i + '" data-pgr="sudc"><span class="sudno">' + (gi + 1) + '-' + (si + 1) + '</span>' +
        '<span class="sudc"><i class="sudbr" aria-hidden="true"></i>' + pohIn(l, s.i, 't', s.r.t || '', '예: 시스템', 'sudsubt', LS('이름'), 'sudCrewSet', 'suc', live) + '</span>' +
        '<span class="sudc">' + pohIn(l, s.i, 'n', s.r.n || '', '예: 2', 'sudnum', LS('인원'), 'sudCrewSet', 'suc', live) + '</span><span class="sudc"></span>' + sudActs(l, 'crew', s.i, live, false) + '</div>';
    });
    h += '</div>';
  });
  if (live) h += '<div class="sudadd"><button type="button" class="sudab" data-a="sudAdd" data-id="' + l.id + '" data-g="crew">+ 팀 추가</button></div>';
  h += '<div class="sudr sudtot" role="row"><span></span><span class="sudtk">합계</span><span class="sudtv">' + (tot == null ? '—' : tot + '명') + '</span><span></span><span></span></div>';
  return h + '</div></section>';
}
function sudActs(l, g, i, live, top) {
  if (!live) return '<span class="sudact"></span>';
  return '<span class="sudact">' + (top ? '<button type="button" class="sudsb" data-a="sudSub" data-id="' + l.id + '" data-g="' + g + '" data-k="' + i + '" title="이 줄 밑에 하위 줄 더하기" tabindex="-1">+ ' + (g === 'crew' ? '세부' : '하위') + '</button>' : '') +
    '<button type="button" class="sudx" data-a="sudDel" data-id="' + l.id + '" data-g="' + g + '" data-k="' + i + '" title="' + (top ? '이 줄(딸린 하위 줄까지) 삭제하기' : '이 줄 삭제하기') + ' (Ctrl+Z로 되돌리기)" aria-label="삭제하기" tabindex="-1">' + ICO.x + '</button></span>';
}
function sudTpl() { var T = meta().suPlanTpl; return Array.isArray(T) && T.length ? T : SUD_DEF.map(function (t) { return { t: t }; }); }
function sudSec3(l, live, L) {
  var P = sudPlan(l), n = 0, sn = 0;
  var h = '<section class="sudsec">' + sudHead(3, '현장 대응 계획') + '<div class="sudt sudplan" role="table" aria-label="현장 대응 계획">';
  P.forEach(function (x, i) {
    var sub = !!x.lv && i > 0; if (sub) sn++; else { if (n) h += '</div>'; n++; sn = 0; h += '<div class="sudgrp">'; }
    var no = sub ? n + '-' + sn : String(n), LL = function (k) { return L('계획 ' + no + ' ' + k); };
    h += '<div class="sudr' + (sub ? ' sub' : '') + (x.ok ? ' ok' : '') + '" role="row" data-k="' + i + '" data-pgr="sudp"><span class="sudno">' + no + '</span>' +
      '<span class="sudc sudck">' + (sub ? '<i class="sudbr" aria-hidden="true"></i>' : '') + '<input type="checkbox" class="pgchk" data-fk="sup-' + l.id + '-' + i + '-ok" data-id="' + l.id + '" data-k="' + i + '" data-f="ok" data-c="sudPlanSet" aria-label="' + esc(LL('끝냄')) + '" title="끝내면 체크"' + (x.ok ? ' checked' : '') + (live ? '' : ' disabled') + '></span>' +
      '<span class="sudc">' + pohTa(l, i, 't', x.t || '', '할 일', 'sudpt', LL('내용'), 'sudPlanSet', 'sup', live) + '</span>' + sudActs(l, 'plan', i, live, !sub) + '</div>';
  });
  if (n) h += '</div>';
  if (!P.length) h += '<p class="sudz">아직 없어. 아래 "틀 깔기"로 기본 줄을 한 번에 넣거나 줄을 하나씩 더해.</p>';
  if (live) {
    var T = sudTpl();
    h += '<div class="sudadd"><button type="button" class="sudab" data-a="sudAdd" data-id="' + l.id + '" data-g="plan">+ 줄 추가</button>' +
      (P.length ? '<button type="button" class="sudab sudtb" data-a="sudTplSave" data-id="' + l.id + '" title="다음부터 \'틀 깔기\'로 이 목록이 들어감 (다른 항차 · P\u004f에도)">지금 목록을 틀로 저장</button>'
        : '<button type="button" class="sudab sudtb" data-a="sudTpl" data-id="' + l.id + '" title="' + esc(T.map(function (x, i) { return (x.lv ? '   └ ' : (i + 1) + '. ') + x.t; }).join('\n')) + '">틀 깔기 (' + T.length + '줄)</button>') + '</div>';
  }
  return h + '</div></section>';
}

/* ── 저장 ── */
CHG.sudSet = function (el) {
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), fk = el.getAttribute('data-fk'); if (!o || o.closed || !/^(suWhen|suRep|suRepAt|suBook)$/.test(f)) return false;
  var v = f === 'suBook' ? (el.checked ? '1' : '') : keepLine(el.value).trim();
  if (f === 'suRep' && v && !/^(wait|got)$/.test(v)) v = '';
  if (f === 'suRepAt' && v) { var d = parseDateIn(v.replace(/\([^)]*\)/g, ''), now(), true); if (d) v = d; }   // 받은 날 = 지난 일(연도 규칙 past)
  if (String(o[f] || '') === v) { if (f === 'suRepAt') el.value = sudRepAtShow(v); showSaved('[data-fk="' + fk + '"]', v); return false; }
  if (f !== 'suBook') ui.focus = ui.focus || fk;
  change(function () { if (v) o[f] = v; else delete o[f]; touch('cases', o); });
  showSaved('[data-fk="' + fk + '"]', v); return true;
};
CHG.sudCrewSet = function (el) {
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), k = parseInt(el.getAttribute('data-k'), 10), fk = el.getAttribute('data-fk'); if (!o || o.closed || !/^(t|n|nm)$/.test(f) || isNaN(k)) return false;
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  var v = keepLine(el.value).trim(), wasOwn = ui.pohOwn === fk && el.tagName !== 'SELECT'; if (wasOwn) { ui.pohOwn = ''; if (v) pohOwnRec('suTeam', v); }   // 직접 적은 팀 = 판의 지원 팀과 같은 기억 목록
  var C = sudCrewW(o); if (!C[k]) { if (wasOwn) render(); return false; }
  if (String(C[k][f] || '') === v) { if (wasOwn) render(); showSaved('[data-fk="' + fk + '"]', v); return false; }
  ui.focus = ui.focus || fk;
  change(function () { C[k] = Object.assign({}, C[k]); if (v) C[k][f] = v; else delete C[k][f]; o.suCrew = C; touch('cases', o); });
  showSaved('[data-fk="' + fk + '"]', v); return true;
};
CHG.sudPlanSet = function (el) {
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), k = parseInt(el.getAttribute('data-k'), 10), fk = el.getAttribute('data-fk'); if (!o || o.closed || !/^(t|ok)$/.test(f) || isNaN(k)) return false;
  var P = sudPlan(o).map(function (x) { return Object.assign({}, x); }); if (!P[k]) return false;
  var v = f === 'ok' ? (el.checked ? '1' : '') : keepText(String(el.value || '')).trim();
  if (String(P[k][f] || '') === v) { showSaved('[data-fk="' + fk + '"]', v); return false; }
  if (f !== 'ok') ui.focus = ui.focus || fk;
  change(function () { if (v) P[k][f] = v; else delete P[k][f]; o.suPlan = P; touch('cases', o); });
  showSaved('[data-fk="' + fk + '"]', v); return true;
};
function sudArr(o, g) { return g === 'crew' ? sudCrewW(o) : sudPlan(o).map(function (x) { return Object.assign({}, x); }); }
function sudPut(o, g, A) { if (g === 'crew') o.suCrew = A; else o.suPlan = A; touch('cases', o); }
function sudFocusNew(o, g, k) { ui.focus = (g === 'crew' ? 'suc-' : 'sup-') + o.id + '-' + k + '-t'; }
ACT.sudAdd = function (el, e) {
  if (e) e.stopPropagation(); var o = IX.cs[el.getAttribute('data-id')], g = el.getAttribute('data-g'); if (!o || o.closed) return;
  var A = sudArr(o, g); A.push(g === 'crew' ? { t: '', n: '' } : { t: '' }); sudFocusNew(o, g, A.length - 1);
  change(function () { sudPut(o, g, A); }); sudEditFocus();
};
ACT.sudSub = function (el, e) {
  if (e) e.stopPropagation(); var o = IX.cs[el.getAttribute('data-id')], g = el.getAttribute('data-g'), k = parseInt(el.getAttribute('data-k'), 10); if (!o || o.closed) return;
  var A = sudArr(o, g); if (!A[k]) return; var at = k + 1; while (A[at] && A[at].lv) at++;
  A.splice(at, 0, g === 'crew' ? { t: '', n: '', lv: 1 } : { t: '', lv: 1 }); sudFocusNew(o, g, at);
  change(function () { sudPut(o, g, A); }); sudEditFocus();
};
ACT.sudDel = function (el, e) {
  if (e) e.stopPropagation(); var o = IX.cs[el.getAttribute('data-id')], g = el.getAttribute('data-g'), k = parseInt(el.getAttribute('data-k'), 10); if (!o || o.closed) return;
  var A = sudArr(o, g); if (!A[k]) return; var n = 1; if (!A[k].lv) while (A[k + n] && A[k + n].lv) n++;
  A.splice(k, n); if (A[0] && A[0].lv) delete A[0].lv;
  change(function () { sudPut(o, g, A); }, '삭제했어' + (n > 1 ? ' (하위 ' + (n - 1) + '줄 포함)' : '') + ' (Ctrl+Z로 되돌리기)');
};
function sudEditFocus() { setTimeout(function () { var q = ui.focus && document.querySelector('[data-fk="' + ui.focus + '"]'); if (q && document.activeElement !== q) { try { q.focus(); } catch (x) {} } if (q && typeof pohEdit === 'function') pohEdit(q); }, 0); }
ACT.sudTpl = function (el, e) {
  if (e) e.stopPropagation(); var o = IX.cs[el.getAttribute('data-id')]; if (!o || o.closed) return;
  var T = sudTpl().map(function (x) { var y = { t: String(x.t || '') }; if (x.lv) y.lv = 1; return y; });
  change(function () { o.suPlan = sudPlan(o).map(function (x) { return Object.assign({}, x); }).concat(T); touch('cases', o); }, '틀을 깔았어: ' + T.length + '줄 (Ctrl+Z로 되돌리기)');
};
ACT.sudTplSave = function (el, e) {
  if (e) e.stopPropagation(); var o = IX.cs[el.getAttribute('data-id')]; if (!o) return;
  var T = sudPlan(o).filter(function (x) { return String(x.t || '').trim(); }).map(function (x) { var y = { t: String(x.t).trim() }; if (x.lv) y.lv = 1; return y; }); if (!T.length) { toast('적힌 줄이 없어'); return; }
  change(function () { var m = meta(); m.suPlanTpl = T; touch('meta', m); }, '틀로 저장했어: ' + T.length + '줄 (다음부터 "틀 깔기"로 이 목록)');
};

/* ── Set-up 안내 복사 (메일 '설치 대응 인력 준비' 꼴: 덩어리 = ". 제목", 줄 = "•", 하위 = "-") ── */
function sudCrewText(l) {
  return sudGroups(sudCrew(l)).map(function (g) {
    var N = sudGN(g), nm = String(g.r.t || '').trim(), who = String(g.r.nm || '').trim(), subs = g.subs.map(function (s) { var t = String(s.r.t || '').trim(), n = sudN(s.r.n); return t || n != null ? (t + (n != null ? ' ' + n + '인' : '')).trim() : ''; }).filter(Boolean);
    if (!nm && !N.has && !who && !subs.length) return '';
    var inner = [who, subs.join(', ')].filter(Boolean).join('; ');
    return ((nm || '팀 미정') + (N.has ? ' ' + N.eff + '인' : '')) + (inner ? '(' + inner + ')' : '');
  }).filter(Boolean).join(', ');
}
function sudMail(l) {
  var B = '    •  ', S = '         - ', when = String(l.suWhen || '').trim(), crew = sudCrewText(l), tot = sudTotal(l), L = ['설치 대응 인력 준비'];
  var one = [];
  if (when) one.push(B + '출장 일정 : ' + when + ' Set-up 일정에 맞춰 대응 예정' + (l.suRep === 'got' ? '' : ' (고객사 요구 일정을 미리 회신해 주시면, 사전에 항공권 및 호텔 예약을 준비할 수 있도록 하겠습니다.)'));
  if (crew) one.push(B + '예상 출장 인원 : ' + crew + (tot != null && sudGroups(sudCrew(l)).length > 1 ? ' — 총 ' + tot + '인' : ''));
  if (one.length) L.push(' . 출장 일정 및 인원'), L.push.apply(L, one);
  var P = sudPlan(l).filter(function (x) { return String(x.t || '').trim(); });
  if (P.length) { L.push(' . 현장 대응 계획'); P.forEach(function (x) { L.push((x.lv ? S : B) + String(x.t).trim().replace(/\s*\n\s*/g, ' ')); }); }
  if (L.length === 1) return '';
  L.push('', '위 내용으로 확인 해주시기 바랍니다.');
  return L.join('\n');
}
ACT.sudCopy = function (el, e) {
  if (e) e.stopPropagation(); var o = IX.cs[el.getAttribute('data-id')]; if (!o) return;
  if (ui.pop && ui.pop.type === 'sudctx') { ui.pop = null; render(); }
  var t = sudMail(o); if (!t) { toast('적힌 게 없어 (시기 · 인원 · 계획 중 하나는 적어 줘)'); return; }
  var ok = function () { toast('Set-up 안내를 복사했어 (메일에 붙여 넣기)'); };
  try { navigator.clipboard.writeText(t).then(ok, function () { wkCopyOld(t); ok(); }); } catch (x) { wkCopyOld(t); ok(); }
};
/* 판 Set-up 줄 우클릭 = 상세일정 열기 · Set-up 안내 복사 (빈 칸 우클릭 = 느낌표 메뉴가 먼저) */
if (SJ && typeof document !== 'undefined') document.addEventListener('contextmenu', function (e) {
  var r = e.target && e.target.closest && e.target.closest('.poh .posur[data-id]'); if (!r || ui.modal || ui.linkFrom || e.defaultPrevented) return;
  var t = e.target; if ((t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && t.selectionStart !== t.selectionEnd && !t.readOnly) return;   // 글을 골라 둔 칸 = 브라우저 메뉴(복사)
  var o = IX.cs[r.getAttribute('data-id')]; if (!o || o.del) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var z = window.ZM || 1; ui.menu = false; ui.pop = { type: 'sudctx', id: o.id, x: Math.max(8, Math.min(e.clientX, window.innerWidth - 220 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 100 * z)) }; render();
}, true);
function sudCtxHtml(p) {
  var o = IX.cs[p.id]; if (!o) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx">' + esc(sudLab(o)) + ' Set-up</div>' +
    '<button type="button" data-a="suOpen" data-id="' + o.id + '">상세일정 열기</button><button type="button" data-a="sudCopy" data-id="' + o.id + '">Set-up 안내 복사</button></div>';
}
/* 창 안 빈 칸 우클릭 = 느낌표 메뉴를 창 위에 따로(창은 그대로). 다른 데를 누르면 그 메뉴만 닫힘 */
if (typeof document !== 'undefined') document.addEventListener('click', function (e) {
  if (!ui.pop || ui.pop.type !== 'sud' || !ui.pop.menu || (e.target.closest && e.target.closest('.bangpop'))) return;
  delete ui.pop.menu; if (!(e.target.closest && e.target.closest('[data-a]'))) render();
}, true);

/* ───────── 시작 ───────── */
function finishLogin(interactive) {
  return userinfo().then(function (u) {
    var changed = auth.sub && auth.sub !== u.sub;
    auth.sub = u.sub; auth.email = u.email || ''; saveAuth();
    var from = lsGet('sj_mode_from', ''); lsDel('sj_mode_from');
    if (interactive && from === 'local') lsSet('sj_adopt', 1);
    mode = 'google'; lsSet('sj_mode', mode);
    if (changed) { undoStack = []; redoStack = []; ui.sel = ''; ui.openItem = ''; }
    loadLocal(); ui.busy = ''; render(); syncNow();
  });
}
/* 옛 주소(dankanlab.github.io/hangcha/)에서 넘어올 때: 그쪽 브라우저에만 있던 자료를 주소 뒤 #hcmove= 로 받아 옴.
 * 여기 이미 자료가 있으면 덮지 않음. 받은 뒤 주소에서 바로 지움 */
function takeMoved() {
  var h = location.hash; if (h.indexOf('#hcmove=') !== 0) return;
  history.replaceState(null, '', location.pathname + location.search);
  try {
    var got = JSON.parse(decodeURIComponent(h.slice(8))), mine = lsGet('sj_doc:local', null);
    var has = function (d) { return d && ((d.cases || []).some(function (c) { return !c.del; }) || (d.items || []).some(function (x) { return !x.del; })); };
    if (!has(got)) return;
    if (has(mine)) { toast('옛 주소 자료는 이미 여기 있는 자료가 있어서 안 가져왔어. 옛 주소 더보기 > 파일로 내보내기로 옮겨 줘.'); return; }
    lsSet('sj_doc:local', got); if (!lsGet('sj_mode', '')) { lsSet('sj_mode', 'local'); mode = 'local'; }
    setTimeout(function () { toast('옛 주소에서 쓰던 자료를 옮겨 왔어'); }, 600);
  } catch (e) {}
}
/* 구글 로그인 결과 (팝업 창에서 · 예전 주소 이동에서 같은 처리) */
function authOk(back) {
  var silent = back.mark === 'none';
  auth.token = back.access_token; auth.exp = Date.now() + (Number(back.expires_in) || 3600) * 1000; auth.scope = back.scope || '';
  auth.fail = (' ' + auth.scope + ' ').indexOf(NEED_SCOPE + ' ') < 0 ? 'scope' : '';
  saveAuth();
  if (silent && auth.sub && mode === 'google') { loadLocal(); render(); finishLogin(false).catch(function () { syncNow(); }); }
  else {
    document.getElementById('app').innerHTML = '<div class="login"><div class="bx"><h1>' + esc(document.title) + '</h1><p class="mut">로그인 확인 중…</p></div></div>';
    finishLogin(true).catch(function () { auth.token = ''; saveAuth(); ui.loginErr = '구글 계정을 확인하지 못했어. 인터넷을 확인하고 다시 눌러줘.'; if (mode !== 'google') mode = lsGet('sj_mode', ''); loadLocal(); render(); });
  }
}
function authErr(back) {
  if (back.mark === 'none') { auth.fail = back.error || 'fail'; auth.token = ''; saveAuth(); return; }
  ui.loginErr = back.error === 'state' ? '로그인 확인 값이 안 맞았어. 다시 눌러줘.' : back.error === 'access_denied' ? '로그인을 취소했어.' : back.error === 'popup' ? '로그인 창이 막혔어. 다시 눌러줘.' : back.error === 'network' ? '구글에 연결하지 못했어. 인터넷을 확인하고 다시 눌러줘.' : '로그인이 안 됐어 (' + back.error + ')';
  if (mode === 'google' && !auth.sub) { mode = ''; lsSet('sj_mode', ''); }
  if (ui.loginErr && mode) toast(ui.loginErr);
}
function authBack(back) {   // 앱이 열린 채 팝업에서 돌아옴
  if (back.access_token) { authOk(back); return; }
  authErr(back);
  if (back.mark === 'none') { if (mode === 'google') setSY('auth'); }
  render();
}
function init() {
  if (window.top !== window.self) { document.getElementById('app').textContent = '이 화면은 다른 사이트 안에서는 열리지 않아.'; return; }
  takeMoved();
  var back = authReturn();
  if (CFG.clientId) gisLoad();   // 로그인 창을 누르자마자 열 수 있게 미리 받음
  if (back && back.access_token) authOk(back);
  else {
    if (back) authErr(back);
    if (mode === 'google' && !auth.sub) { mode = ''; lsSet('sj_mode', ''); }
    loadLocal(); render();
    if (mode === 'google') syncNow();
  }
  setInterval(function () {
    if (!mode) return;
    if (!ui.modal) later();
    if (mode === 'google' && !document.hidden && (syncInfo.dirty || now() - lastPull > 3 * MIN) && !syncBusy && SY.state !== 'noapi' && SY.state !== 'err') syncNow();
  }, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && mode) { later(); if (mode === 'google' && now() - lastPull > MIN) syncNow(); } });
  window.addEventListener('online', function () { if (mode === 'google') { backoff = 0; syncNow(); } });
  window.addEventListener('storage', function (e) {
    if (e.key === 'sj_auth' || e.key === 'sj_mode') { location.reload(); return; }
    if (e.key === docKey() && e.newValue) { try { doc = normDoc(JSON.parse(e.newValue)); reindex(); undoStack = []; redoStack = []; later(); } catch (x) {} }
  });
  if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js'); } catch (e) {} }
  // 새 빌드 확인: 깃허브가 옛 index.html 을 몇 분 붙잡아 두므로, 주소 뒤에 ?v=빌드 를 붙여 새 파일로 다시 엶
  if (/[?&]v=\d+/.test(location.search) && !location.hash) history.replaceState(null, '', location.pathname);
  // 새 빌드가 있으면 화면 전체를 막고 '업데이트' 버튼만 보여줌. 눌러야 넘어감
  function verNotes(N, b, A) {   // 건너뛴 버전까지 버전별로(새 것 위)
    var K = Object.keys(N || {}).map(Number).filter(function (n) { return n > CFG.build && n <= b; }).sort(function (x, y) { return y - x; });
    if (!K.length) return '';
    return '<div class="updn" aria-label="바뀐 내역">' + K.map(function (n) { var L = Array.isArray(N[n]) ? N[n] : []; return '<div class="updv"><b>' + n + (A && A[n] ? '<small class="updat">' + esc(chlogAtTx(A[n])) + '</small>' : '') + '</b><ol>' + L.map(function (t) { return '<li>' + esc(String(t)) + '</li>'; }).join('') + '</ol></div>'; }).join('') + '</div>';
  }
  function verGate(b, N, A) {
    if (document.getElementById('upd')) return;
    var d = document.createElement('div'); d.id = 'upd'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="bx"><strong>새 버전이 나왔어</strong><span>업데이트해야 계속 쓸 수 있어. 써 둔 내용은 그대로 남아.</span>' + verNotes(N, b, A) + '<button class="btn pri" type="button">업데이트</button><span class="mut s14">지금 ' + CFG.build + ' → 새 ' + b + '</span></div>';
    document.body.appendChild(d);
    // 손가락으로 확대해 둔 화면(아이패드 · 폰 PC 버전)에서도 지금 보이는 곳 한가운데에 뜨게: 보이는 영역(visualViewport)에 맞춤 (12/20 사용자 "아이패드에서는 업데이트 창도 안 뜨고")
    var vv = window.visualViewport;
    if (vv) { var fit = function () { if (vv.scale > 1.01 || vv.offsetLeft || vv.offsetTop) { d.style.inset = 'auto'; d.style.left = vv.offsetLeft + 'px'; d.style.top = vv.offsetTop + 'px'; d.style.width = vv.width + 'px'; d.style.height = vv.height + 'px'; } else { d.style.inset = ''; d.style.left = d.style.top = d.style.width = d.style.height = ''; } }; fit(); vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
    // 뒤 화면은 클릭·키보드·포커스 모두 잠금 (업데이트 말고는 아무것도 못 함)
    var app = document.getElementById('app'); try { persist(); } catch (e) {} if (app) { app.setAttribute('inert', ''); app.setAttribute('aria-hidden', 'true'); }
    window.__hcLocked = true;
    document.addEventListener('keydown', function (e) { if (!d.contains(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); btn.focus(); } }, true);
    var btn = d.querySelector('button'); btn.focus();
    btn.onclick = function () { btn.disabled = true; btn.textContent = '여는 중…'; try { persist(); } catch (e) {} setTimeout(function () { location.replace(location.pathname + '?v=' + b); }, 300); };
  }
  function checkVer() {
    if (location.protocol !== 'https:' && location.hostname !== '127.0.0.1') return;
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
      if (v && v.build > CFG.build) verGate(v.build, v.notes, v.notesAt);
    }).catch(function () {});
  }
  checkVer(); setInterval(checkVer, 2 * MIN); window.addEventListener('focus', checkVer); window.addEventListener('pageshow', checkVer);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) checkVer(); });
}
init();

})();
