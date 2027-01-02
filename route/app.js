{
const ST=[['RFQ','사양(ERS) 받고 견적 요청'],['사양 검토·견적','사양서·비교표·견적서'],['PO','주문서 → 수주보고서'],['설계·제작','도면·FDS, 공장 제작'],['출하 검사·출하','출하 전 검사·운송장'],['운송·도착','통관, 수령 확인(POD)'],['설치 준비','날짜·인원·출입·매뉴얼'],['설치·시운전','반입·배관·전기·첫 운전'],['검수 완료','고객사 확인, 대금']];
const N=i=>(i+1)+'.';
const BUILD=53;   /* 올릴 때마다 +1, route/ver.json 의 build 도 같이. NOTES 에 그 버전 바뀐 것 */
const NOTES={1:['노선도 웹앱 첫 판: 구글 로그인 · 내 드라이브에 저장 · 전체 노선도 / 건 화면 탭','기한을 누르면 달력','글씨 전체 1px 키움'],
 2:['맨 위 입력창을 눈에 띄게','설정은 오른쪽 위 톱니 하나로(로그인 · 로그아웃 · 저장 상태 · 가져오기 · 내보내기)'],
 3:['기한 달력이 누른 버튼 바로 아래 작게 뜸'],
 4:['1~5 / 6~9 버튼이 눌러도 · 건을 바꿔도 제자리. 숨은 쪽 숫자는 버튼 오른쪽 칸에'],
 5:['카드마다 오른쪽 아래 구석에 작성일(처음 적은 날). 고쳐도 안 바뀜, 누르면 기준일 바꾸기','새 버전 알림: 쓰는 중엔 창 없이 톱니에 작은 점, 다음에 열 때 저절로 바뀜, 바뀐 내역은 하루 한 번만','톱니 맨 아래에 버전 번호 · 업데이트 내역'],
 6:['앱 안의 안내 · 알림 · 업데이트 창 문구를 모두 존댓말로'],
 7:['작성일을 카드 오른쪽 위로(제목 첫 줄과 나란히), 글씨도 읽히게','카드 지우기 ✕ 는 카드 모서리에 떠서 작성일을 안 가림'],
 8:['작성일을 조금 더 위로: 글자 윗선을 체크 칸 윗선에 맞춤'],
 9:['왼쪽 목록을 수주 보드 왼쪽 목록 모양으로'],
 10:['왼쪽 목록에서 수주 보드 업체를 모두 뺐습니다. 노선도에 직접 만든 것만 업체 > PO 형식으로 보입니다','굵은 제목은 PO 번호 대신 모델 (n대), PO 번호는 아랫줄입니다','+ 업체 추가하기 · + PO 로 목록에서 바로 추가하고, 두 번 누르면 이름을 고칩니다','"간단 버전 목록"과 "PO에 안 이은 노선도"를 없앴습니다'],
 11:['접어 둔 왼쪽 목록은 손잡이를 눌러야만 펼쳐집니다. 마우스를 올려도 저절로 나타나지 않습니다'],
 12:['브라우저의 뒤로 가기를 누르면 바로 전 화면으로 돌아갑니다. 열어 둔 창(달력 · 설정 · 업데이트 내역)은 뒤로 가기로 닫힙니다'],
 13:['1~5 / 6~9 버튼과 맨 위 탭에서 지금 보고 있는 쪽은 검게 채워지고, 다른 쪽은 누를 수 있는 버튼으로 또렷하게 보입니다','카드 글이나 기록을 눌러 고칠 때 글자 자리 · 크기 · 줄바꿈이 누르기 전과 똑같습니다. 누른 글자 자리에 커서가 놓입니다'],
 14:['왼쪽 목록에서 지금 단계와 남은 일 수를 적은 줄을 없앴습니다'],
 15:['기한 앞의 다이아몬드 표시를 없앴습니다. 날짜만 보입니다','내 차례는 빨간 테두리로 표시됩니다. 빨갛게 채워진 날짜는 내 차례 중 다음 근무일까지 끝낼 일입니다'],
 16:['할 일 적는 칸이 역마다 맨 위에 있습니다. 새로 적은 할 일은 그 칸 바로 아래에 들어갑니다','체크해서 끝낸 할 일은 역 칸 맨 아래로 내려갑니다. 체크를 풀면 다시 위쪽으로 돌아옵니다'],
 17:['회색으로 보이는 지난 기록을 역 칸 맨 아래로 내렸습니다. 지금 할 일이 먼저 보입니다'],
 18:['할 일 적는 칸의 높이를 모든 역에서 똑같이 맞췄습니다'],
 19:['할 일, 끝난 일, 지난 기록 모두 최근에 쓴 것이 위로 올라옵니다'],
 20:['노선도 창을 여러 개 열어 두어도 다른 창에서 작성한 내용이 지워지지 않고 바로 함께 보입니다'],
 21:['할 일을 마우스 오른쪽 버튼으로 누르면 딸린 질문을 달 수 있습니다. 딸린 질문은 그 할 일 바로 아래에 들여 써서 보입니다','딸린 질문을 다시 따로 빼거나, 있던 할 일을 바로 위 할 일 안으로 넣을 수도 있습니다','맨 위 줄 · 역 이름 줄 · 왼쪽 목록 머리를 얇은 한 줄로 줄여 할 일이 더 많이 보입니다'],
 22:['PO 화면이 역마다 가로 한 줄로 바뀌었습니다. 왼쪽에 역 이름, 오른쪽에 제목 · 내용 · 할 일이 나옵니다','첫 화면에는 지금 할 일이 걸린 역만 나옵니다. 나머지 역은 1~3, 4~6, 7~9 버튼을 눌러 보실 수 있습니다','할 일을 끌어 쪽 버튼 위에 잠시 두시면 그 쪽이 열려 다른 역으로 옮기실 수 있습니다'],
 23:['열마다 머리글(번호 · 제목 · 내용 · 할 일 · 차례 · 기한 · 작성일)이 생겼고, 아래로 내려도 위에 고정됩니다','할 일에 번호가 붙습니다. 큰 할 일은 1, 2, 3이고 딸린 것은 1-1, 1-2입니다','위쪽 버튼이 할 일이 걸린 역을 기준으로 앞, 현재, 뒤로 나뉩니다. 예: 1 / 2~3(현재) / 4~9','할 일을 체크해도 그 자리에 그대로 있습니다','순서를 바꾸는 손잡이는 위쪽 [편집]을 누르시면 나오고, [저장]을 누르시면 사라집니다','되돌린 것을 Ctrl+Y로 다시 하실 수 있습니다'],
 24:['PO 화면 왼쪽의 역 이름이 공책 구분 탭처럼 바뀌었습니다. 탭을 누르시면 그 역의 할 일만 바로 보입니다','아래로 내려도 탭은 제자리에 있습니다. [편집]을 누르고 할 일을 탭 위에 끌어다 놓으시면 그 역으로 옮겨집니다'],
 25:['PO 화면의 역 탭과 종이 색을 흰색 · 회색 · 검은색으로 맞췄습니다. 모양과 쓰는 방법은 그대로입니다'],
 26:['달력에서 [오늘]을 누르시면 오늘 날짜가 바로 들어가고 달력이 닫힙니다'],
 27:['왼쪽 목록 맨 위에 [오늘 일정] 칸이 생겼습니다. 업체와 상관없이 적고 Enter를 누르시면 쌓이고, ✕를 누르시면 바로 지워집니다','목록을 내려도 늘 맨 위에 있고, 지우기 전까지는 다음 날에도 남아 있습니다. 잘못 지우셨으면 Ctrl+Z로 되돌리시면 됩니다'],
 28:['[오늘 일정]에 체크 칸이 생겼습니다','[오늘 일정]의 줄을 마우스 오른쪽 버튼으로 누르시면 업체 → PO → 역 순서로 골라 그 일을 넣으실 수 있습니다. PO를 바로 누르시면 그 PO의 지금 역에 들어갑니다. 체크한 일도 넣으실 수 있습니다'],
 29:['톱니에 [지워진 할 일 찾기]가 생겼습니다. 지워진 할 일을 최근 것부터 보시고 [되살리기]로 되돌리실 수 있습니다','[오늘 일정]에 적다가 Enter를 누르지 않은 글도 새로 고침하거나 새 버전으로 바뀔 때 남아 있습니다','PC 두 대에서 거의 동시에 저장할 때 한쪽에서 쓴 글이 사라질 수 있던 문제를 고쳤습니다'],
 30:['[오늘 일정] 오른쪽 위의 [편집]을 누르시면 줄마다 손잡이가 나와 끌어서 순서를 바꾸실 수 있습니다. 다 바꾸시면 [저장]을 눌러 주세요','[PO 화면] 탭이 맨 앞으로 왔고, 앱을 열거나 업체 이름을 누르셔도 PO 화면이 먼저 나옵니다. 전체 노선도는 [전체 노선도] 탭을 누르셨을 때만 나옵니다'],
 31:['[오늘 일정]의 적는 칸을 따로 한 줄로 크게 바꾸어 눈에 잘 띄게 했습니다'],
 32:['왼쪽 목록이 길 때 화면 전체가 아래로 밀리던 것을 고쳤습니다. 목록 안에서만 내려갑니다'],
 33:['자료를 요청해서 받는 일을 한 줄로 표시하실 수 있습니다. 차례 칸의 [내 차례]를 누르시면 [쪼으기]가 되고, 요청을 보내신 뒤 한 번 더 누르시면 [대기]로 바뀌면서 오늘 날짜가 들어갑니다. 이름은 그때 뜨는 작은 창에 적으시면 됩니다. 받으시면 체크해 주세요','역 안의 할 일, 딸린 할 일, [오늘 일정]에서 모두 됩니다. [오늘 일정]는 줄에 마우스를 올리시면 [쪼으기]가 나옵니다','[대기]를 누르시면 이름 · 보낸 날을 고치시거나 [쪼으기] · [내 차례]로 되돌리실 수 있습니다','날짜를 모두 12월 29일처럼 표시합니다'],
 34:['[쪼으기]와 [대기]는 누르실 때마다 서로 바뀝니다. 창은 뜨지 않고, [대기]로 바뀌면 오늘 날짜가 들어갑니다','이름 · 보낸 날은 제목 아래 작은 줄(12월 29일 · 이름 적기)을 누르시면 적으실 수 있습니다. [내 차례]로 되돌리는 것도 그 창에 있습니다'],
 35:['[대기]로 바꾼 할 일 아래에 [보낸 날 12월 29일]과 [회신 대기 3일]이 색 있는 네모로 나옵니다. 회신 대기 날수는 보낸 날부터 저절로 셉니다','상대가 [고객사]인지 [내부]인지도 색 네모로 나옵니다. 네모를 누르시면 바로 바뀝니다. 아직 고르지 않은 줄은 점선으로 보입니다'],
 36:['[대기] 아래의 네모들을 SENT 12/29 BY 12/30 한 줄로 줄였습니다. SENT는 보낸 날, BY는 회신 받을 날(기한)입니다. 날짜를 누르시면 바로 바꾸실 수 있고, BY가 지나면 빨갛게 보입니다','앱의 날짜 표시를 다시 12/29로 되돌렸습니다'],
 37:['[대기] 아래의 SENT와 BY를 서로 다른 네모로 나누고 더 작게 줄였습니다','[대기]로 바꾸실 때 이미 지나 있던 기한은 BY로 보이지 않고 [기한] 칸에 그대로 남습니다'],
 38:['내부 · 고객사와 이름을 한 네모 안에 넣고 가는 선으로 나누었습니다','네모의 색을 없앴습니다. 기한이 지난 BY만 빨간 글자로 보입니다'],
 39:['왼쪽 목록 폭을 조절하신 것도 Ctrl+Z로 되돌리고 Ctrl+Y로 다시 하실 수 있습니다'],
 40:['위쪽에 [오늘 일정] 탭을 만들었습니다. 왼쪽의 [오늘 일정]와 같은 목록을 화면 전체로 크게 쓰실 수 있습니다','[오늘 일정] 탭은 [내가 할 일]과 [지켜보는 중]으로 나뉩니다. [대기]로 바꾸신 줄은 아래 [지켜보는 중]으로 내려가고, 답 받을 날(BY)이 지나면 [쪼을 차례]로 다시 올라옵니다'],
 41:['[오늘 일정]를 맨 앞 탭으로 옮겼습니다. 앱을 여시면 이 화면이 먼저 나옵니다','[오늘 일정] 화면에서도 왼쪽에 업체 목록이 보입니다'],
 42:['[오늘 일정] 화면은 줄 맨 왼쪽의 손잡이를 끌어 바로 순서를 바꾸실 수 있습니다. 번호는 끄는 동안 저절로 다시 매겨집니다','번호를 점 없이 1, 2, 3으로 보이게 했습니다','[오늘 일정] 화면의 [대기] · SENT · BY · 이름을 오른쪽으로 옮겨 제목 자리를 넓혔습니다'],
 43:['[오늘 일정]에 적으신 글에서 업체 이름을 알아보고 제목 앞에 보여 드립니다. 왼쪽 목록에 있는 업체이면 영어로 쓰셔도, 소리 나는 대로 한글로 쓰셔도 알아봅니다','사람 이름처럼 다르게 부르시는 말은 오른쪽 위 톱니 > [업체 이름 알아보기]에 한 번만 적어 주세요','[내가 처리할 차례]가 생겼습니다. 누르실 때마다 [쪼으기] → [대기] → [내가 처리할 차례]로 바뀝니다. PO 화면에서는 [내 차례]로 보입니다','[오늘 일정] 화면의 [쪼으기] · [대기] · [내가 처리할 차례]를 글이 끝나는 바로 뒤로 옮겼습니다'],
 44:['[오늘 일정]에 적으시다가 F2를 누르시면 하위(1-1), F3을 누르시면 하하위(1-1-1) 칸이 열립니다. Enter는 같은 단계의 다음 칸이고, F1은 지금까지 적으신 것을 목록에 넣고 새 할 일로 돌아갑니다','이미 적으신 줄도 누르시고 F2, F3을 누르시면 그 아래에 이어서 적으실 수 있습니다','Alt+Enter는 같은 할 일 안에서 줄만 바꿉니다','하위 할 일은 하나씩 체크하실 수 있고, 모두 체크하시면 위의 할 일도 끝난 것으로 바뀝니다. 지금 하실 순서는 굵게 보입니다'],
 45:['[오늘 일정]에 업체 이름의 첫 글자만 치시면 바로 아래에 업체가 나옵니다. 그때 Enter를 누르시면 앞에 업체 명패가 붙고, 이어서 내용을 적으시면 됩니다. 후보가 여럿이면 위아래 화살표로 고르실 수 있습니다','업체를 고르지 않고 계속 적으시면 명패 없이 적으신 글만 들어갑니다. 글에서 업체를 저절로 찾아 붙이지 않습니다','명패를 잘못 붙이셨으면 내용이 빈 상태에서 Backspace를 누르시면 떨어집니다. 이미 넣으신 줄은 명패를 누르시면 바꾸거나 떼실 수 있습니다'],
 46:['[오늘 일정]에서 업체 이름이나 부르는 말을 끝까지 적고 스페이스바를 누르시면 앞에 명패가 붙습니다. 앞 글자만 적으셨을 때는 붙지 않습니다','Enter를 누르시면 적으신 글이 바로 확정됩니다. 아래에 나온 업체는 아래 화살표로 고르고 Enter를 누르시거나 마우스로 누르시면 붙습니다','명패가 필요 없으시면 붙은 직후 Backspace를 누르시면 됩니다. 명패가 떨어지고 적으신 글자가 돌아옵니다'],
 47:['[오늘 일정] 목록 오른쪽 위에 [정렬]을 만들었습니다. 업체별로 모으거나 완료한 것을 위로 올리실 수 있습니다','정렬하셔도 직접 놓으신 순서는 그대로 남습니다. [정렬]에서 [내가 놓은 순서]를 누르시면 돌아옵니다'],
 48:['[오늘 일정]를 정렬해 두셔도 새로 적으신 할 일은 맨 위에 쌓입니다. 같은 정렬을 다시 누르시면 새 할 일도 제자리로 들어갑니다'],
 49:['[오늘 일정]에 이미 적어 두신 할 일도, 글 맨 앞에 업체 이름이나 부르는 말을 적고 스페이스바를 누르시면 명패가 붙습니다. 이미 다른 명패가 있으면 바뀝니다. 바로 Backspace를 누르시면 되돌아갑니다'],
 50:['[오늘 일정] 화면의 모양을 새로 정리했습니다. 적으시는 방법과 글쇠는 그대로입니다','목록 맨 위에 열 머리글(번호 · 업체 · 할 일 · SENT 보낸 날 · BY 받을 날 · 상대)이 생겼고, 목록을 내리셔도 위에 붙어 있습니다. [정렬]은 이 줄의 오른쪽 끝에 있습니다','하위 할 일은 가지 선과 조금 작은 글씨로 위 할 일 아래에 묶어 보여 드립니다','대기 정보가 없는 줄은 글이 줄 끝까지 이어져 화면이 좁아도 덜 꺾입니다','제목 줄 오른쪽에 글쇠 안내(Enter, F1 ~ F3, 스페이스바 명패, 오른쪽 클릭, Ctrl + Z)가 늘 보입니다','묶음 이름 옆에 완료한 개수가 보이고, 제목 옆에 오늘 날짜가 보입니다','새로 넣으신 할 일은 잠깐 옅게 표시됩니다. 체크 칸은 누르는 자리를 넓혔습니다','업체가 없는 줄에 마우스를 올리시면 [+ 업체]가 보이고, 누르시면 업체를 고르실 수 있습니다'],
 51:['[오늘 일정] 화면을 새 모양으로 바꿨습니다. 적어 두신 할 일과 글쇠, 기능은 그대로입니다','맨 위 검은 띠의 흰 칸에 할 일을 적으시면 됩니다. 띠 왼쪽에 오늘 날짜가 보입니다','[내가 할 일]과 [지켜보는 중]을 흰 판 두 장으로 나누고, 줄 사이 선을 없앴습니다. 마우스를 올린 줄만 옅게 표시됩니다','쪼을 차례가 있으면 [내가 할 일] 옆에 빨간 점으로 알려 드립니다','[정렬]은 맨 위 판의 오른쪽 위에 있습니다','글쇠 안내(Enter, F1 ~ F3 등)는 화면 맨 아래 한 줄로 옮겼습니다','줄 글씨를 한 단계 줄였습니다. 다른 탭은 그대로입니다'],
 52:['[오늘 임시]의 이름을 [오늘 일정 To Do]로 바꿨습니다. 맨 위 탭, 화면 제목, 안내 글에 모두 같은 이름으로 나옵니다','이름만 바뀌었습니다. 쓰시는 방법과 적어 두신 할 일은 그대로입니다'],
 53:['맨 위에 [출하 달력] 탭을 만들었습니다. 확정된 출하만 적는 곳입니다. 달력에서 날짜를 누르시고 업체를 고르시면 됩니다','출하를 넣으시면 언제 누구에게 무엇을 물어볼지 출하일에서 거꾸로 세어 채워 드립니다. 날짜, 사람, 내용은 모두 누르면 바꾸실 수 있습니다','출하일을 바꾸시면 물어볼 날도 함께 옮겨집니다. 달력에서 출하를 끌어 다른 날짜에 놓으셔도 됩니다','물어볼 날이 되면 [오늘 일정] 맨 위 [출하 쪼기]에 사람별로 모아 보여 드립니다. 물어보셨으면 [물어봤음], 확인되셨으면 출하일 앞 네모를 누르세요','출하마다 제작과 검사, 운송사, 서류, 실제 출하, CRM 출하 요청서까지 어디까지 확인됐는지 볼 수 있습니다','적어 두신 할 일과 다른 화면은 그대로입니다']};
const LAB={me:'내 차례',in:'대기',cu:'대기'};
/* 상대가 어느 쪽인지 (12/29 08:48 승훈 "고객사인지 내부인지도 해 줘야지"): 화면 말은 내부 · 고객사. wu=1 = 아직 안 고름(w 는 예전 버전용으로 cu) */
const ORG={me:'나',un:'안 고름',in:'내부',cu:'고객사'},wOrg=t=>t.w!=='me'&&t.wu?'un':t.w;
/* 요청해서 받는 일 (12/29 승훈 "자료 받기가 결국 메일로 쪼으기, 그리고 받기 두 단계"): 줄을 나누지 않고 차례 딱지 하나로.
   쪼으기(w=me, q=1) → 대기(w=in|cu, ws=보낸 날, wn=상대) → 내가 처리할 차례(w=me, mn=1. 12/29 20:07 승훈) → 다시 쪼으기. 누르면 바뀌기만(12/29 08:38 승훈), 창은 아래 줄을 눌렀을 때만. wk = 쪼으기인 동안 기억하는 내부 · 고객사. 예전 자료의 사내 · 고객 대기는 ws · wn 이 없을 뿐 그대로 */
const wLab=t=>t.w==='me'&&t.q?'쪼으기':LAB[t.w];
/* 제목 아래 작은 한 줄 = 네모 셋 + 이름 (12/29 승훈 "SENT 12/29 BY 12/30, SENT · BY 는 더 작게" → 09:10 "다른 박스로 구성하라고. 더 작게"):
   SENT = 보낸 날(ws), BY = 회신 받을 날(= 기한 due, 비어 있으면 저절로 안 채움). 날짜를 누르면 바로 달력. 지난 BY 만 빨강
   bo=1 = 내 차례일 때 적은, 대기로 바꾼 날 이미 지나 있던 기한 → BY 로 안 보이고 [기한] 칸에 그대로. 다시 쪼은 일의 지난 BY 도 마찬가지(새로 보냈으니 BY 는 다시 고름) */
const past=s=>{const d=dv(s);return !!d&&d<new Date().setHours(0,0,0,0)};
const wBack=t=>{delete t.bo;delete t.by};
const wSub=(t,B)=>{const me=t.w==='me',L=[],by=t.bo?'':t.due,late=!t.dn&&!me&&past(by);if(me&&!t.q)return '';   // B = [오늘 임시] 큰 화면: 빈 날짜 칸에 .e
 if(!me&&!(t.dn&&!t.ws)){L.push(`<span class="bx s${B&&!t.ws?' e':''}"${t.dn?'':` data-ds="${t.id}" title="보낸 날 · 누르면 바꾸기"`}><small>SENT</small>${t.ws?esc(cdTxt(t.ws)):'+'}</span>`);
  if(by||!t.dn)L.push(`<span class="bx b${late?' late':''}${B&&!by?' e':''}"${t.dn?'':` data-du="${t.id}" title="회신 받을 날(기한)${late?' · 지남':''} · 누르면 바꾸기"`}><small>BY</small>${by?esc(cdTxt(by)||by):'+'}</span>`)}
 /* 12/29 09:21 승훈 "같은 칸 안에 넣어, 구분되게", "다 색칠하면 색칠놀이지" → [내부 | 이름] 한 네모, 흰 바탕 · 회색 테두리, 색은 지난 BY 글자만 */
 const og=!me&&!(t.dn&&t.wu)?`<span class="og ${wOrg(t)}"${t.dn?'':` data-wo="${t.id}" title="누르면 ${t.w==='cu'&&!t.wu?'내부':'고객사'}"`}>${t.wu?'고객사/내부':ORG[t.w]}</span>`:'',
  wn=t.wn?`<span class="wn" title="${esc(t.wn)}">${esc(t.wn)}</span>`:me||t.dn?'':'<span class="wn e">이름 +</span>';
 if(og||wn)L.push(`<span class="bx ow${t.wu&&!me?' un':''}">${og}${wn}</span>`);
 return L.length?`<div class="ws" data-ws="${t.id}"${me||t.dn?'':' title="누르면 이름 적기"'}>${L.join(' ')}</div>`:''};
const wTip=t=>t.dn?'':t.w!=='me'?'답을 받으셨으면 누르기 · 내가 처리할 차례':t.mn?'누르면 쪼으기':t.q?'누르면 대기 · 오늘 날짜가 들어갑니다':'요청해서 받을 일이면 누르기 · 쪼으기';

const SEED={v:1,sel:'',cases:[],tasks:[]};
let view='today';   // 열 때는 늘 [오늘 임시](12/29 10:45 승훈 "임시 할일을 제일 앞탭, 메인 화면으로"). 업체 · PO 를 누르면 PO 화면, 전체 노선도는 그 탭을 눌렀을 때만
let S, pg=1, flash=-1, edit=null, undo=[], redo=[];
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const uid=()=>Date.now()*100+Math.floor(Math.random()*100);
const CID='834578695151-gafmlsms6nje66428kmftb45q2pvcpno.apps.googleusercontent.com';
const SCOPES='https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/userinfo.email';
const FN='suju-route.json',DRIVE='https://www.googleapis.com/drive/v3/files',UPLOAD='https://www.googleapis.com/upload/drive/v3/files';
let A=LS.get('sr_auth',{})||{};
const dk=()=>'sr_doc2:'+(A.sub||''),bk=()=>'sr_base2:'+(A.sub||''),fk=()=>'sr_fid:'+(A.sub||'');
const okDoc=d=>d&&Array.isArray(d.cases)&&Array.isArray(d.tasks);
/* 창 여러 개 (12/27 승훈 "다른 창이 다른 창 글 지우는 건 잘못됐다"): 저장본은 이 브라우저의 모든 창이 같이 씀.
   seen = 이 창이 마지막으로 읽거나 쓴 저장본. 지금 저장본이 이와 다르면 다른 창이 바꾼 것이니, 덮어쓰기 전에 먼저 받아서 합침 */
const rdDoc=()=>{try{return localStorage.getItem(dk())}catch(e){return null}},wrDoc=()=>{const ok=LS.set(dk(),S);seen=rdDoc();return ok};
let seen=rdDoc();
S=LS.get(dk(),null);
/* 버전 19 까지의 저장본을 한 번 옮겨 옴. 저장 이름을 바꾼 까닭: 아직 안 바뀐 예전 버전 창이 새 저장본을 덮어쓰지 못하게. 예전 것은 sr_old 로 남겨 둠 */
{const k='sr_doc:'+(A.sub||''),o=LS.get(k,null);if(okDoc(o)){S=okDoc(S)?merge3(null,S,o):o;if(LS.set('sr_old:'+(A.sub||''),o)&&LS.set(dk(),S)){LS.del(k);LS.del('sr_base:'+(A.sub||''))}seen=rdDoc()}}
if(!okDoc(S))S=JSON.parse(JSON.stringify(SEED));
let dirty=false,pend=LS.get('sr_pend:'+(A.sub||''),false),busy=false,again=false,wt=0,SY='',lsOK=true;
const signed=()=>!!A.sub;
const tokOK=()=>!!A.token&&Date.now()<(A.exp||0)-60000;
const setSt=m=>{SY=m;const e=document.getElementById('sv');if(!e)return;e.dataset.m=m;
 e.textContent={ok:'저장됨 · 구글 드라이브',busy:'저장 중…',wait:'저장 대기 · 아무 곳이나 누르면 다시 연결',err:'드라이브 저장 실패 · 이 PC엔 저장됨',local:'로그인 안 함 · 이 PC 브라우저에만 저장',none:'저장 안 됨 · 이 창 닫으면 사라짐',auth:'구글 연결 끊김 · 다시 로그인 필요'}[m]||'';paintAcct()};
function paintAcct(){const g=document.getElementById('gear');if(!g)return;g.classList.toggle('bad',/^(err|auth|none)$/.test(SY));g.classList.toggle('new',vNew()&&!/^(err|auth|none)$/.test(SY));
 const m=document.getElementById('gmenu');if(!m)return;
 m.innerHTML=`<div class="gst ${/^(err|auth|none)$/.test(SY)?'bad':''}">${esc(document.getElementById('sv')?document.getElementById('sv').textContent:'')}</div>`+
  (signed()?`<div class="gem">${esc(A.email||'')}</div>${SY==='auth'?'<button class="gi strong" data-acc="relogin">다시 로그인</button>':''}`:'<button class="gi strong" data-acc="login">구글 로그인</button><div class="gnote">로그인하면 내 구글 드라이브에 저장되어 다른 PC에서도 볼 수 있습니다</div>')+
  '<div class="gsep"></div><button class="gi" data-acc="co">업체 이름</button><button class="gi" data-acc="find">지워진 할 일 찾기</button><button class="gi" data-acc="imp">가져오기 (파일)</button><button class="gi" data-acc="exp">내보내기 (파일로 저장)</button>'+
  (signed()?'<div class="gsep"></div><button class="gi" data-acc="logout">로그아웃</button>':'')+
  '<div class="gsep"></div><button class="gi" data-acc="vlog">업데이트 내역</button>'+(vNew()?`<button class="gi strong" data-acc="vgo">새 버전 ${VN.build} · 지금 바꾸기</button>`:'')+`<div class="gver">버전 ${BUILD}</div>`;
 m.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>{const k=b.dataset.acc;closeGear();({login:()=>authGo('select_account','login'),relogin:()=>authGo('','login'),logout,imp:()=>$('#impf').click(),exp:()=>doExport(),find:()=>fBox(),co:()=>coBox(),vlog:()=>vLog(),vgo:()=>vGo()})[k]()})}
function closeGear(){const m=document.getElementById('gmenu');if(m&&m.classList.contains('on')){m.classList.remove('on');hist()}}
/* 없어진 할 일 기록(12/28 승훈 "아까 적어둔 거 왜 사라졌지"): 어떤 까닭으로든 할 일이 자료에서 빠지면 남겨 둠. by = me(이 창에서 지움) · sync(다른 창 · PC 에서 받아 옴) */
const AL='~al';   // 업체를 부르는 말(coBox). 할 일이 아님
const tk0=()=>'sr_trash:'+(A.sub||''),mapT=()=>new Map(S.tasks.map(t=>[String(t.id),Object.assign({},t)]));let known=mapT();
function lost(by){const h=new Set(S.tasks.map(t=>String(t.id))),g=[...known.values()].filter(t=>t.c!==AL&&!h.has(String(t.id)));known=mapT();
 if(g.length)LS.set(tk0(),g.map(t=>({at:Date.now(),by,t})).concat(LS.get(tk0(),[])||[]).slice(0,300))}
const save=()=>{absorb();lost('me');if(dirty){S.at=Date.now();dirty=false;pend=true;LS.set('sr_pend:'+(A.sub||''),true);if(signed()){clearTimeout(wt);wt=setTimeout(syncNow,1200)}}
 lsOK=wrDoc();if(!signed())setSt(lsOK?'local':'none')};
const snap=()=>{dirty=true;redo=[];undo.push(JSON.stringify(S));if(undo.length>80)undo.shift()};
/* 왼쪽 목록 폭도 되돌리기 줄에 한 칸으로(12/29 09:29 승훈 "폭 조절했다가 컨트롤 Z Y 는 왜 안 먹히냐"). 'w:폭'(0 = 처음 폭) 글로 넣어 할 일 자료(S)와 안 섞이고 저장 · 동기화도 안 함 */
const isW=u=>u.startsWith('w:');let slw=+LS.get('sr_slw',0)||0;
const setW=n=>{slw=n;const d=document.documentElement;if(n){d.style.setProperty('--slw',n+'px');LS.set('sr_slw',n)}else{d.style.removeProperty('--slw');LS.del('sr_slw')}};
const snapW=n=>{if(n===slw)return;redo=[];undo.push('w:'+slw);if(undo.length>80)undo.shift();setW(n)};
/* 세 갈래 합치기: 마지막으로 맞춘 판(B) 기준으로 이쪽(L)과 저쪽(R)에서 바뀐 것만 모음. 같은 것을 둘 다 고쳤으면 칸별로 합치고, 같은 칸이면 이쪽 */
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function mergeNotes(b,l,r){b=b||{};l=l||{};r=r||{};const o=Array.isArray(l)?[]:{};
 new Set([...Object.keys(r),...Object.keys(l)]).forEach(i=>{const x=b[i]||[],y=l[i]||[],z=r[i]||[];
  o[i]=same(y,x)?z:same(z,x)?y:y.filter(n=>!(x.includes(n)&&!z.includes(n))).concat(z.filter(n=>!x.includes(n)&&!y.includes(n)))});
 return o}
function mergeOne(b,l,r){const o={};new Set([...Object.keys(l),...Object.keys(r)]).forEach(k=>{const v=k==='notes'?mergeNotes(b[k],l[k],r[k]):same(l[k],b[k])?r[k]:l[k];if(v!==undefined)o[k]=v});return o}
function mergeList(B,L,R){const m=a=>new Map((a||[]).map(x=>[String(x.id),x])),bm=m(B),lm=m(L),rm=m(R),J=JSON.stringify,out=new Map();
 new Set([...lm.keys(),...rm.keys(),...bm.keys()]).forEach(k=>{const b=bm.get(k),l=lm.get(k),r=rm.get(k);let v;
  if(b){const lc=!l||J(l)!==J(b),rc=!r||J(r)!==J(b);
   if(!l&&!r)v=null;else if(!l)v=rc?r:null;else if(!r)v=lc?l:null;else v=lc&&rc?mergeOne(b,l,r):lc?l:r}
  else v=l||r;
  if(v)out.set(k,v)});
 const ids=a=>(a||[]).map(x=>String(x.id)).filter(k=>out.has(k)),bo=ids(B),lo=ids(L),ro=ids(R);
 const lOrd=lo.filter(k=>bm.has(k)).join(),bOrd=bo.filter(k=>lm.has(k)).join();
 const first=lOrd!==bOrd?lo:ro,second=lOrd!==bOrd?ro:lo,order=[...first];
 second.forEach((k,i)=>{if(order.includes(k))return;const prev=second.slice(0,i).reverse().find(p=>order.includes(p)),next=prev?'':second.slice(i+1).find(p=>order.includes(p));order.splice(prev?order.indexOf(prev)+1:next?order.indexOf(next):order.length,0,k)});
 out.forEach((v,k)=>{if(!order.includes(k))order.push(k)});
 return order.map(k=>out.get(k))}
function merge3(B,L,R){if(!okDoc(R))return L;if(!okDoc(B))B={cases:[],tasks:[]};
 return {v:1,sel:L.sel,at:Math.max(L.at||0,R.at||0),cases:mergeList(B.cases,L.cases,R.cases),tasks:mergeList(B.tasks,L.tasks,R.tasks)}}
const pure=d=>JSON.stringify({cases:d.cases,tasks:d.tasks});
/* 다른 창 · 다른 PC 에서 바뀐 것(B → R)을 지금 자료와 되돌리기 목록에 얹음. 되돌리기에도 얹어야 Ctrl+Z 가 남의 글을 지우지 않음 */
function take(B,R){lost('me');const m=L=>JSON.parse(JSON.stringify(merge3(B,L,R)));S=m(S);const h=u=>isW(u)?u:JSON.stringify(m(JSON.parse(u)));undo=undo.map(h);redo=redo.map(h);if(!S.cases.some(c=>c.id===S.sel)&&S.cases[0])S.sel=S.cases[0].id;lost('sync')}
function absorb(){const raw=rdDoc();if(raw===null||raw===seen)return false;let D,B=null;try{D=JSON.parse(raw);B=JSON.parse(seen)}catch(e){}
 if(!okDoc(D))return false;const b=pure(S);take(B,D);seen=raw;return pure(S)!==b}
/* 저절로 다시 그리기: 치는 중 · 끄는 중이면 자료만 받아 두고 끝난 뒤에 그림 */
let needR=0,ptr=0,rDay=0;
function softR(){if(ptr||dragging||vDirty()){needR=1;return}const a=document.activeElement,k=a&&a.dataset?a.dataset.a:undefined;edit=null;render();if(k!==undefined){const e=document.querySelector(`[data-a="${k}"]`);if(e)e.focus({preventScroll:true})}}
addEventListener('storage',e=>{if(e.key===dk()&&absorb())softR();
 if(e.key==='sr_auth'&&((LS.get('sr_auth',{})||{}).sub||'')!==(A.sub||'')&&!vDirty())location.reload()});   // 다른 창에서 로그인 · 로그아웃
addEventListener('pointerdown',()=>{ptr=1},true);['pointerup','pointercancel','blur'].forEach(k=>addEventListener(k,()=>setTimeout(()=>{ptr=0},50),true));
setInterval(()=>{if(rDay&&rDay!==new Date().getDate())needR=1;if(needR)softR()},700);   // 켜 둔 채 날이 바뀌면 회신 대기 날수도 바뀌게
function gapi(url,opt){opt=opt||{};opt.headers=Object.assign({Authorization:'Bearer '+A.token},opt.headers||{});
 return fetch(url,opt).then(r=>{if(r.ok)return r.status===204?null:r.json();throw {status:r.status}},e=>{throw e&&e.status?e:{net:true}})}
function mp(meta,body){const b='sr'+uid();return {type:'multipart/related; boundary='+b,body:'--'+b+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(meta)+'\r\n--'+b+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+body+'\r\n--'+b+'--'}}
function findFile(){const fid=LS.get(fk(),'');
 const list=()=>gapi(DRIVE+'?spaces=appDataFolder&pageSize=10&orderBy=createdTime&fields=files(id,headRevisionId)&q='+encodeURIComponent("name = '"+FN+"' and trashed = false")).then(j=>{const f=(j.files||[])[0];return f?[f.id,f.headRevisionId]:['','']});
 if(!fid)return list();return gapi(DRIVE+'/'+fid+'?fields=id,trashed,headRevisionId').then(m=>m.trashed?list():[m.id,m.headRevisionId],e=>{if(e.status===404)return list();throw e})}
/* 읽고 올리는 사이에 다른 PC 가 먼저 올렸으면 그 판이 덮여 그쪽 글이 사라짐 → 올린 뒤 판 목록에서 사이에 낀 판을 찾아 합치고 다시 올림 */
const revs=fid=>gapi(DRIVE+'/'+fid+'/revisions?pageSize=1000&fields=revisions(id,modifiedTime)').then(j=>(j.revisions||[]).sort((a,b)=>a.modifiedTime<b.modifiedTime?-1:a.modifiedTime>b.modifiedTime?1:0)),revDoc=(fid,r)=>gapi(DRIVE+'/'+fid+'/revisions/'+r+'?alt=media');
function between(fid,from,mine,R,M){if(!from||!mine)return Promise.resolve(M);
 return revs(fid).then(L=>{const I=L.map(r=>r.id),i=I.indexOf(from),j=I.indexOf(mine);return i<0||j<=i+1?[]:Promise.all(I.slice(i+1,j).map(r=>revDoc(fid,r)))}).then(D=>D.reduce((X,d)=>merge3(R,X,d),M)).catch(()=>M)}
function syncNow(){if(!signed())return;if(busy){again=true;return}
 if(!tokOK()){setSt(A.fail?'auth':'wait');return}
 busy=true;again=false;if(pend)setSt('busy');
 const sub=A.sub,lock=f=>navigator.locks?navigator.locks.request('sr_sync',f):Promise.resolve().then(f);   // 창이 여러 개여도 한 번에 한 창만 드라이브에 씀
 lock(()=>{if(A.sub!==sub)throw {stale:true};if(absorb())softR();const sent=JSON.stringify(S);
 return findFile().then(([fid,rev])=>{if(A.sub!==sub)throw {stale:true};
  return (fid?gapi(DRIVE+'/'+fid+'?alt=media').then(R=>[fid,R,rev]):Promise.resolve(['',null]))})
 .then(([fid,R,rev])=>{if(A.sub!==sub)throw {stale:true};
  const B=LS.get(bk(),null),L=JSON.parse(sent),M=merge3(B,L,R);
  if(okDoc(R)&&pure(M)!==pure(L)){absorb();take(L,M);wrDoc();softR()}   // 주고받는 사이에 쓴 글도 그대로 두고 얹음
  const need=!okDoc(R)||pure(M)!==pure(R);
  const done=()=>{LS.set(bk(),{cases:M.cases,tasks:M.tasks});LS.set(fk(),fid);if(pure(S)===pure(M)){pend=false;LS.set('sr_pend:'+sub,false)}setSt('ok')};
  if(!need){done();return}
  const body=JSON.stringify({app:'suju-route',v:1,at:M.at||Date.now(),cases:M.cases,tasks:M.tasks});
  if(fid){const m=mp({},body);return gapi(UPLOAD+'/'+fid+'?uploadType=multipart&fields=id,headRevisionId',{method:'PATCH',headers:{'Content-Type':m.type},body:m.body}).then(f=>between(fid,rev,f&&f.headRevisionId,R,M)).then(X=>{if(A.sub!==sub)throw {stale:true};
   if(pure(X)!==pure(M)){absorb();take(M,X);wrDoc();pend=true;LS.set('sr_pend:'+sub,true);softR()}done()})}
  const m=mp({name:FN,parents:['appDataFolder']},body);
  return gapi(UPLOAD+'?uploadType=multipart&fields=id',{method:'POST',headers:{'Content-Type':m.type},body:m.body}).then(f=>{fid=f.id;done()})})})
 .catch(e=>{if(e&&e.stale)return;if(e&&(e.status===401||e.status===403)){A.token='';LS.set('sr_auth',A);setSt('wait')}else setSt('err');setTimeout(()=>{if(pend)syncNow()},30000)})
 .finally(()=>{busy=false;if(again||(pend&&SY==='ok'))setTimeout(syncNow,300)})}
/* 구글 로그인: 수주 보드와 같은 팝업 방식(Google Identity Services 토큰 창) */
const gisReady=()=>!!(window.google&&google.accounts&&google.accounts.oauth2);
function gisLoad(cb){if(gisReady()){cb&&cb(true);return}let s=document.querySelector('script[data-gis]');
 if(!s){s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.dataset.gis='1';document.head.appendChild(s)}
 if(cb){s.addEventListener('load',()=>cb(gisReady()));s.addEventListener('error',()=>cb(false))}}
function authGo(prompt,mark){const go=ok=>{if(!ok){if(mark==='login')toastMsg('구글에 연결되지 않습니다. 인터넷 연결을 확인해 주세요');return}
  const o={client_id:CID,scope:SCOPES,include_granted_scopes:true,prompt:prompt||'',
   callback:r=>{if(r&&r.access_token&&google.accounts.oauth2.hasGrantedAllScopes(r,'https://www.googleapis.com/auth/drive.appdata'))gotToken(r);else{if(mark==='login')toastMsg(r&&r.access_token?'드라이브 저장 허용에 체크해 주세요':'로그인되지 않았습니다');if(r&&r.access_token&&mark!=='login'){}}},
   error_callback:e=>{if(mark==='login')toastMsg(e&&e.type==='popup_failed_to_open'?'팝업이 차단되었습니다. 주소창 오른쪽에서 팝업을 허용해 주세요':'로그인 창이 닫혔습니다');else if(signed()){A.fail=1;LS.set('sr_auth',A);setSt('auth')}}};
  if(A.email&&mark!=='login')o.login_hint=A.email;
  try{google.accounts.oauth2.initTokenClient(o).requestAccessToken()}catch(x){}};
 gisReady()?go(true):gisLoad(go)}
function gotToken(r){const tok=r.access_token,exp=Date.now()+(+r.expires_in||3600)*1000;
 fetch('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:'Bearer '+tok}}).then(x=>x.json()).then(u=>{
  if(!u||!u.sub){toastMsg('계정 정보를 받지 못했습니다');return}
  const was=A.sub;
  if(was&&was!==u.sub){A={}}
  if(!was||was!==u.sub){const outDoc=LS.get('sr_doc2:',null),acc=LS.get('sr_doc2:'+u.sub,null);
   A={sub:u.sub,email:u.email||'',token:tok,exp};LS.set('sr_auth',A);
   S=okDoc(acc)?acc:JSON.parse(JSON.stringify(SEED));
   if(okDoc(outDoc)&&(outDoc.cases.length||outDoc.tasks.length)){S.cases=S.cases.concat(outDoc.cases.filter(c=>!S.cases.some(x=>x.id===c.id)));S.tasks=S.tasks.concat(outDoc.tasks.filter(t=>!S.tasks.some(x=>String(x.id)===String(t.id))));LS.del('sr_doc2:');LS.del('sr_pend:');pend=true;LS.set('sr_pend:'+u.sub,true)}
   else pend=LS.get('sr_pend:'+u.sub,false);
   if(!S.cases.some(c=>c.id===S.sel))S.sel=S.cases[0]?S.cases[0].id:'';
   known=mapT();undo=[];redo=[];wrDoc();edit=null;render()}
  else{A.token=tok;A.exp=exp;A.fail=0;A.email=u.email||A.email;LS.set('sr_auth',A)}
  setSt('busy');syncNow()}).catch(()=>toastMsg('구글에 연결되지 않습니다'))}
function logout(){if(pend&&!confirmLeave())return;const t=A.token,sub=A.sub;
 ['doc2','base2','old','doc','base','trash'].forEach(k=>LS.del('sr_'+k+':'+sub));LS.del('sr_fid:'+sub);LS.del('sr_pend:'+sub);
 A={};LS.set('sr_auth',A);
 if(t){try{fetch('https://oauth2.googleapis.com/revoke?token='+encodeURIComponent(t),{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'}}).catch(()=>{})}catch(e){}}
 seen=rdDoc();S=LS.get(dk(),null);if(!okDoc(S))S=JSON.parse(JSON.stringify(SEED));known=mapT();pend=false;undo=[];redo=[];edit=null;render();setSt(lsOK?'local':'none')}
let leaveAsk=0;function confirmLeave(){if(Date.now()-leaveAsk<4000)return true;leaveAsk=Date.now();toastMsg('아직 드라이브에 올리지 못한 내용이 있습니다. 그래도 로그아웃하려면 한 번 더 눌러 주세요');return false}
/* 토큰은 1시간마다 끝남: 누름 없이 창을 못 여니, 다음 클릭 때 조용히 다시 받음 */
document.addEventListener('pointerdown',e=>{if(!signed()||tokOK()||A.fail||!gisReady()||e.button>0)return;
 const t=e.target;if(t&&t.closest&&t.closest('input,textarea,[contenteditable],[data-acc]'))return;
 if(Date.now()-(LS.get('sr_silent',0))<60000)return;LS.set('sr_silent',Date.now());authGo('none','none')},true);
addEventListener('focus',()=>{if(signed()&&tokOK())syncNow()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&signed()&&tokOK())syncNow()});
addEventListener('beforeunload',e=>{if(signed()&&pend&&!window.__vgo){e.preventDefault();e.returnValue=''}});
let toastT=0;function toastMsg(m){let e=document.getElementById('toast');if(!e)return;e.textContent=m;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3500)}
const $=q=>document.querySelector(q);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=()=>S.cases.find(c=>c.id===S.sel)||S.cases[0];
/* ───────── 왼쪽 목록(rail.js): 모양만 수주 보드 목록, 내용은 노선도에 만든 것뿐 ───────── */
let selCo=null,slFd=LS.get('sr_fold',null)||{},slSec=0,slAdd=0;   // selCo = 고른 업체(소문자), null 이면 전체
try{Object.keys(localStorage).filter(k=>/^sr_rail:/.test(k)||k==='sr_open'||k==='sr_sec').forEach(k=>localStorage.removeItem(k))}catch(e){}   // 버전 9 가 남긴 수주 보드 목록 사본 지움
const nm=c=>{const p=SL.parts(c);return [p.co,SL.title(p)].filter(Boolean).join(' · ')};
const nb=t=>esc(t).split(' ').map(x=>/-/.test(x)?`<span class="nb">${x}</span>`:x).join(' ');   // MX-100 이 줄표에서 안 꺾이게
const now=new Date();const NEXTW=(()=>{const d=new Date(now);do{d.setDate(d.getDate()+1)}while(d.getDay()===0||d.getDay()===6);return d})();
const dv=s=>{const q=String(s||'').match(/^(\d{4})-(\d{2})-(\d{2})/);if(q)return new Date(+q[1],+q[2]-1,+q[3]);const m=String(s||'').match(/^(\d{1,2})\/(\d{1,2})/);if(!m)return null;let y=now.getFullYear();const d=new Date(y,+m[1]-1,+m[2]);if(d-now<-1000*86400*120)d.setFullYear(y+1);return d};
const p2=n=>String(n).padStart(2,'0');const iso=d=>d?d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()):'';
const wk=d=>'일월화수목금토'[d.getDay()];
const md=d=>(d.getMonth()+1)+'/'+d.getDate();   // 앱 안 날짜는 12/29 (33~35 에서 "12월 29일"로 바꿨다가 되돌림. 그 규칙은 채팅 · 통화용)
const dueTxt=s=>{const d=dv(s);return d?`${md(d)}(${wk(d)})`:s};
const urgent=s=>{const d=dv(s);return d&&d<=NEXTW};
const open=id=>S.tasks.filter(t=>t.c===id&&!t.dn);
function chips(list){const o={me:0,un:0,in:0,cu:0};list.forEach(t=>o[wOrg(t)]++);const u=list.filter(t=>t.w==='me'&&urgent(t.due)).length;
 return Object.entries(o).filter(e=>e[1]).map(([k,v])=>`<span class="tg ${k==='me'?'me':''}">${k==='un'?'대기':ORG[k]} ${v}</span>`).join('')+(u?`<span class="tg ur">급함 ${u}</span>`:'')}
const coK=c=>SL.key(SL.parts(c).co),lastPo={};   // lastPo = 업체마다 마지막에 본 PO. 업체 이름을 누르면 그 PO(없으면 맨 위 PO)
function sideR(){const c=view==='case'?C():null,WK={me:'나',in:'내부',cu:'고객사'};
 if(c)lastPo[coK(c)]=c.id;
 $('#cases').innerHTML=SL.html(S.cases,{co:c&&slFd[coK(c)]?coK(c):null,cur:c?c.id:'',fold:slFd,sec:slSec,add:slAdd,
  st:x=>{const L=open(x.id);return {n:N(x.cur)+' '+ST[x.cur][0],w:['me','in','cu'].map(k=>[k,L.filter(t=>t.w===k).length]).filter(e=>e[1]).map(([k,v])=>WK[k]+' '+v).join(' · '),k:L.length,u:L.some(t=>t.w==='me'&&urgent(t.due))}}})}
/* ───────── 오늘 임시 = 52판부터 화면에 보이는 이름은 '오늘 일정 To Do'(12/31). 코드 · 주석의 '오늘 임시'는 같은 것 (12/28 승훈 "리스트 제일 위에 오늘까지 임시로 해야 되는 거 하나 고정으로. 그냥 막 적고 막 지우게") ─────────
 * 업체 · 역 · 기한 없음. 할 일(S.tasks)에 c = TD 로 넣어 저장 · 동기화 · 되돌리기를 같이 씀. 없는 노선도의 일이라 다른 목록 · 개수에는 안 나옴(예전 버전 창에서도 안 지워짐).
 * 날이 바뀌어도 저절로 지우지 않음. 글은 누르면 그 자리에서 고치고, 다 지우면 줄도 없어짐 */
const TD='~today';let tdEd=false;   // tdEd = [편집] 중(✕ 자리에 끄는 손잡이)
/* [오늘 임시] 탭에서만 두 묶음(12/29 10:31 승훈 "이메일 보내고 내 손을 떠났고 팔로우업만 하면서 지켜만 보면 되는데, 그런 걸 따로 빼면"): a 내가 할 일 / b 지켜보는 중.
 * 대기 = b, 단 BY 가 지난 대기는 쪼을 차례라 a. 보여 줄 때만 나누고 저장된 순서는 그대로. 체크해도 제자리.
 * tdH = 지금 손대고 있는 줄. 마우스가 그 줄을 떠날 때까지 자리를 안 옮김(누르자마자 사라지지 않게 · 이어서 BY 나 이름을 적게) */
const tdLate=t=>t.w!=='me'&&!t.bo&&past(t.due),tdG=t=>t.w!=='me'&&!tdLate(t)?'b':'a';let tdH=null;
/* 하위 할 일(12/29 20:20 승훈 "알트 엔터는 그냥 줄바꿈하는 걸로", 20:28 "엔터 = 같은 계층 다음 칸, F2 = 하위, F3 = 하하위, F1 = 다시 원래 상태"): p = 위 할 일의 id. 몇 단계든 됨(PO 화면은 한 단계라 옮길 때 폄).
 * 묶음은 맨 위 할 일(건) 통째로 움직임. 기준 = tdRep: 지금 할 순서(안 끝난 첫 하위). 그게 대기면 건 전체가 지켜보는 중 */
const tdPar=t=>t.p==null?null:S.tasks.find(x=>x.c===TD&&x!==t&&String(x.id)===String(t.p))||null,tdKids=t=>S.tasks.filter(x=>x.c===TD&&x!==t&&x.p!=null&&String(x.p)===String(t.id));
const tdDesc=t=>tdKids(t).flatMap(x=>[x,...tdDesc(x)]),tdTop=t=>{let m=t,p,n=0;while((p=tdPar(m))&&n++<20)m=p;return m};
const tdRep=t=>{const K=tdKids(t);return t.w!=='me'||!K.length?t:tdRep(K.find(x=>!x.dn)||K[K.length-1])};
/* 체크: 위를 체크하면 아래도 다, 아래를 다 체크하면 위도. 하나라도 풀면 위도 풀림 */
function tdDn(t){t.dn=!t.dn;if(t.dn)tdDesc(t).forEach(x=>x.dn=true);tdUp(t)}
function tdUp(t){for(let m=tdPar(t),n=0;m&&n++<20;m=tdPar(m))m.dn=tdKids(m).every(x=>x.dn)}
const tdMk=(v,p)=>Object.assign({id:uid(),c:TD,st:0,w:'me',t:v,x:'',nx:'',due:'',fx:0,src:'',dn:false,cd:iso(new Date()),co:''},p?{p:p.id}:{});
/* 새 하위 줄을 만들고 바로 적게 함. at = 이 줄 바로 뒤(없으면 맨 끝, 0 = 맨 앞). 빈 채로 떠나면 없던 일(tdNew) */
let tdNew=null;
/* t 다음에 d 단계(0 = 건) 칸을 엶. 위 단계로 가면 그 단계의 바로 다음 칸, 두 단계를 건너뛸 수는 없음 */
function tdLv(t,d,clean){const A=[t];for(let m;A.length<20&&(m=tdPar(A[0]));)A.unshift(m);if(d<A.length)return tdAdd(A[d-1],'',A[d],clean,t);const K=tdKids(t);tdAdd(d>A.length&&K.length?K[K.length-1]:t,'',undefined,clean,t)}
function tdAdd(m,v,at,clean,from){const K=tdKids(m),k=tdMk(v,m),a=at===0?m:at||K[K.length-1]||m,D=a===m?[]:tdDesc(a),z=D[D.length-1]||a;while(S.tasks.some(x=>x.id===k.id))k.id++;S.tasks.splice(S.tasks.indexOf(z)+1,0,k);k.dn=false;tdUp(k);tdNew=v?null:{id:String(k.id),from:(from||m).id,n:clean?undo.length:-1};tdFoc(k.id)}
/* 다시 그리고 그 줄에 커서. 그리는 동안 옛 칸에서 나는 focusout 은 무시(tdMv) */
let tdMv=0;function tdFoc(id){dirty=true;tdMv=1;render();tdMv=0;const e=document.querySelector(`#tdl [data-td="${id}"] .td-t`);if(!e)return;e.focus({preventScroll:true});const s=getSelection(),r=document.createRange();r.selectNodeContents(e);r.collapse(false);s.removeAllRanges();s.addRange(r);e.closest('.td-r').scrollIntoView({block:'nearest'})}
/* 정렬(12/30 15:53 승훈 "우측에 그냥 정렬 만들자 업체별 이런 식으로"): '' 내가 놓은 순서 · co 업체별(이름순, 업체 없음은 맨 아래) · dn 완료한 것 위로.
 * 보여 줄 때만 바꾸고 저장된 순서는 그대로. 맨 위 할 일(건) 단위라 하위는 같이 움직임. 정렬한 채로 끌면 보이는 순서가 내 순서가 됨(tdDrag).
 * 정렬을 누른 뒤에 생긴 줄(tdSk 에 없는 것)은 다시 누를 때까지 맨 위에 쌓임(12/30 16:31 승훈 "정렬을 했어도 새로운 줄을 추가하면 제일 위에 쌓여야지") */
let tdSo=LS.get('sr_tdso','')||'',tdSk=null,tdRl=null,soWas=false;const SOS=[['','내가 놓은 순서'],['co','업체별'],['dn','완료한 것 위로']];
const tdIds=()=>S.tasks.filter(t=>t.c===TD).map(t=>String(t.id)),soMark=()=>{tdSk=new Set(tdIds());LS.set('sr_tdsk',[...tdSk])};
const tdKey=(t,D)=>tdSo&&tdSk&&!tdSk.has(String(t.id))?null:tdSo==='co'?coS(tdCo(t,D||coDict()).n).toLowerCase():tdSo==='dn'?!!t.dn:'';
const tdHeld=t=>!!tdH&&String(tdTop(T(tdH.id)||{}).id)===String(t.id);
function tdSort(V){if(!tdSo)return V;if(!tdSk){const k=LS.get('sr_tdsk',null);if(Array.isArray(k))tdSk=new Set(k);else soMark()}const D=tdSo==='co'?coDict():null,M=new Map(V.map(t=>[t,tdHeld(t)?tdH.k:tdKey(t,D)]));
 return V.slice().sort((a,b)=>{const x=M.get(a),y=M.get(b);return x===null||y===null?(x!==null)-(y!==null):tdSo==='dn'?y-x:(!x)-(!y)||x.localeCompare(y,'ko')})}
function soSet(v){tdSo=v;if(v){LS.set('sr_tdso',v);soMark()}else{LS.del('sr_tdso');LS.del('sr_tdsk');tdSk=null}tdH=null}
function soMenu(b){if(soWas){soWas=false;return}closeCM();const r=b.getBoundingClientRect(),m=document.createElement('div');m.id='cm';m.className='tmw';
 m.innerHTML=`<div class="tm cp so" role="menu">${SOS.map(([k,n])=>`<button type="button" class="tm-i${k===tdSo?' on':''}" role="menuitemradio" aria-checked="${k===tdSo}" data-k="${k}"><span class="tm-t">${n}</span></button>`).join('')}</div>`;document.body.appendChild(m);
 const q=m.firstChild;q.style.left=Math.max(8,r.right-q.offsetWidth)+'px';q.style.top=r.bottom+4+'px';
 q.addEventListener('click',e=>{const x=e.target.closest('.tm-i');if(!x)return;e.stopPropagation();closeCM();if(!x.dataset.k&&!tdSo)return;soSet(x.dataset.k);$('#tdl').scrollTop=0;render()})}
const tdShow=t=>tdH&&String(tdTop(T(tdH.id)||{}).id)===String(t.id)?tdH.g:tdG(tdRep(t));
/* (v50) 대기 정보(SENT · BY · 상대)가 없는 줄은 글이 그 자리까지 가므로, 딱지를 눌러 대기 정보가 생기거나 없어지면 글이 다시 꺾여 딱지가 마우스 밑에서 달아날 수 있음
 * → 누른 줄은 마우스가 떠날 때까지 글 칸 폭을 그대로 둠(12/27 승훈 "버튼은 눌러도 위치가 절대 안 움직이게"). hs = 대기 정보 자리까지 쓰던 긴 줄(대기 정보는 아랫줄에 보임) · hn = 대기 정보가 있던 줄 */
const tdLay=r=>{const f=r.querySelector('.td-f'),x=f&&f.querySelector('.td-t'),c=(r.closest('.td-pn')||$('#tdl')).querySelector('.td-ch .c6');if(!x||!c)return'';if(r.querySelector('.ws'))return'hn';return x.getBoundingClientRect().right+112>c.getBoundingClientRect().left?'hs':''},
 tdLay0=()=>document.querySelectorAll('#tdl .td-r.hs,#tdl .td-r.hn').forEach(r=>r.classList.remove('hs','hn'));
document.addEventListener('pointerdown',e=>{if(view!=='today')return;soWas=!!(e.target.closest&&e.target.closest('.td-so')&&document.querySelector('#cm .so'));const r=e.target.closest&&e.target.closest('#tdl .td-r');if(r&&!(tdH&&tdH.id===r.dataset.td)){tdLay0();tdH={id:r.dataset.td,g:r.closest('.td-gp').dataset.g,k:tdKey(tdTop(T(r.dataset.td)||{})),l:tdLay(r)}}},true);
document.addEventListener('pointermove',e=>{if(!tdH||e.buttons||dragging||WB||DP&&DP.el.classList.contains('on')||document.getElementById('cm'))return;const r=e.target.closest&&e.target.closest('.td-r');if(r&&r.dataset.td===tdH.id||$('#tdl').contains(document.activeElement))return;
 const t=T(tdH.id),{g,k}=tdH,m=t&&tdTop(t);tdH=null;tdLay0();if(view!=='today'||!t)return;if(tdKey(m)!==k)tdRl=String(m.id);else if(tdG(tdRep(m))===g)return;render();tdRl=null});
/* 업체 칸 폭(--co). 글씨체가 늦게 실리면 처음 잰 폭이 몇 px 달라, 그 뒤 처음 누를 때 칸이 그만큼 밀렸음(v50 에서 고침) → 글씨체가 다 실리면 폭만 다시 잼(줄은 다시 안 그림) */
const coFit=()=>{const N=[...$('#tdl').querySelectorAll('.td-c')].map(e=>e.dataset.n);document.body.style.setProperty('--co',view==='today'&&N.length?coW(N.concat(coAll().map(o=>coS(o.n)))):'0px')};
if(document.fonts&&document.fonts.ready){const f=()=>{try{coFit()}catch(e){}};document.fonts.ready.then(f);if(document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',f)}
function todayR(){const L=$('#tdl'),A=S.tasks.filter(t=>t.c===TD&&!tdPar(t)),big=view==='today';if(!big)tdH=null;tdFit();
 const P=new Map();if(big&&L.dataset.big)L.querySelectorAll('.td-r').forEach(r=>P.set(r.dataset.td,[r.getBoundingClientRect().top,r.closest('.td-gp').dataset.g]));L.dataset.big=big?1:'';
 /* 큰 화면(v51): 묶음마다 흰 판 한 장(.td-pn). 판 머리(.td-ph, 내려도 위에 붙음) = 묶음 이름 + 남은 수 · 쪼을 차례 · 완료 수 + 오른쪽 끝 [정렬] + 열 머리글 줄.
  * 열 머리글(12/27 승훈 "목록 화면엔 항상 엑셀처럼 열 머리글 + 번호", "날짜는 무슨 날짜인지 이름")은 판마다 한 줄. [정렬](12/30 승훈 "우측에 그냥 정렬 만들자")은 두 판에 같이 걸리는 것이라 맨 위 판 머리에 하나만 */
 const so=SOS.find(o=>o[0]===tdSo)||SOS[0];$('#tdd').textContent=big?dueTxt(iso(new Date())):'';
 const SO=`<button type="button" class="td-so${tdSo?' on':''}" aria-haspopup="menu" title="목록 정렬하기">정렬${tdSo?': '+(tdSo==='dn'?'완료 위로':so[1]):''}</button>`,CH='<div class="td-ch"><span class="c2">번호</span><span class="c4">업체</span><span class="c5">할 일</span><span class="c6"><i>SENT 보낸 날</i><i>BY 받을 날</i><i>상대</i></span></div>';
 let so1=1;const gp=(k,name,V)=>{V=tdSort(V);const n=V.filter(t=>!t.dn).length,d=V.length-n,l=k==='a'?V.filter(t=>!t.dn&&tdLate(tdRep(t))).length:0;return V.length?`<section class="td-pn" data-g="${k}" aria-label="${name}"><div class="td-ph"><div class="td-s">${name} <b>${n}</b>${l?`<em>쪼을 차례 ${l}</em>`:''}${d?`<i>완료 ${d}</i>`:''}</div>${so1--?SO:''}${CH}</div><div class="td-gp" data-g="${k}">${tdRows(V)}</div></section>`:''};
 L.innerHTML=(big?shToday():'')+(!big?`<div class="td-gp">${tdRows(A)}</div>`:A.length?gp('a','내가 할 일',A.filter(t=>tdShow(t)==='a'))+gp('b','지켜보는 중',A.filter(t=>tdShow(t)==='b')):'<div class="td-0">적어 두신 할 일이 없습니다.<br>위 칸에 할 일을 적고 Enter를 누르시면 이 아래에 쌓입니다.</div>');
 /* 묶음이 바뀐 줄은 미끄러져 옮겨 가고 잠깐 표시. 안 보이는 데로 갔으면 글로 알림 */
 if(P.size){const R=[...L.querySelectorAll('.td-r')],mv=R.filter(r=>{const p=P.get(r.dataset.td);return p&&p[1]!==r.closest('.td-gp').dataset.g}),ids=R.map(r=>r.dataset.td).filter(i=>P.has(i)),has=new Set(ids),sl=[...P.keys()].filter(i=>has.has(i)).join()!==ids.join();
  if(!mv.length&&tdRl)mv.push(...R.filter(r=>r.dataset.td===tdRl));
  if(mv.length||sl)R.forEach(r=>{const p=P.get(r.dataset.td),d=p?p[0]-r.getBoundingClientRect().top:0;if(d)r.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:260,easing:'ease'})});
  if(mv.length){mv.forEach(r=>r.classList.add('mvd'));const l=L.getBoundingClientRect(),r=mv[0],q=r.offsetTop-L.offsetTop-L.scrollTop;if(q<0||q+r.offsetHeight>l.height)toastMsg(P.get(r.dataset.td)[1]===r.closest('.td-gp').dataset.g?'정렬된 자리로 옮겼습니다':r.closest('.td-gp').dataset.g==='b'?'아래 [지켜보는 중]으로 옮겼습니다':'위 [내가 할 일]로 옮겼습니다')}}
 coFit();if(big)L.style.setProperty('--sb',L.offsetWidth-L.clientWidth+'px');else L.style.removeProperty('--sb');   // 스크롤 막대 폭(브라우저마다 다름)만큼 목록을 오른쪽으로 내밀어 판의 오른쪽 끝을 위 띠와 맞춤
 const b=$('#tde');b.textContent=tdEd?'저장':'편집';b.classList.toggle('on',tdEd)}
/* 손잡이: [오늘 임시] 화면은 줄 맨 왼쪽에 늘(12/29 11:46 승훈 "손잡이도 좌측에 만들어 움직이게"), 좁은 왼쪽 칸은 [편집]을 눌렀을 때 ✕ 자리에 */
const GRIP='<svg viewBox="0 0 10 16" aria-hidden="true"><circle cx="2.5" cy="3" r="1.4"/><circle cx="7.5" cy="3" r="1.4"/><circle cx="2.5" cy="8" r="1.4"/><circle cx="7.5" cy="8" r="1.4"/><circle cx="2.5" cy="13" r="1.4"/><circle cx="7.5" cy="13" r="1.4"/></svg>';
/* 업체 명패(12/30 09:34 승훈 "b 또는 바 라고 치면 바로 밑에 드롭다운으로 … 엔터를 치면 앞에 명패 박아주고 내가 내용을 계속 입력 … 엔터 안 치고 쭉 쳐나가다 그냥 엔터 치면 아무 이름 없이 그냥 내용만"):
 * 할 일의 co = 고른 업체('' = 안 고름). co 가 아예 없는 것은 v44 까지 적은 글이라 예전처럼 글에서 찾아 보여 줌(아래 coFind) */
const coS=n=>{let v=String(n||'').replace(/\s*\([^)]*\)/g,'').trim()||String(n||''),w;while((w=v.replace(/[\s,]+(?:solutions?|inc|corp|corporation|co|company|ltd|limited|llc|gmbh|technolog(?:y|ies)|semiconductors?|group)\.?$/i,''))!==v)v=w;return v};
/* 고를 업체 = coBox 에 적은 이름 + 왼쪽 목록. 부르는 말이나 짧은 이름이 같으면 한 업체 */
function coAll(){const A=[],K=SL.key,put=(n,x)=>{n=String(n||'').trim();if(!n)return;const k=[n,coS(n)].map(K),o=A.find(o=>[o.n,coS(o.n),...o.x].some(w=>k.includes(K(w))));if(o)o.x.push(n,...x);else A.push({n,x})};
 alL().forEach(t=>put(t.t,alW(t.x)));SL.tree(S.cases).forEach(c=>put(c.n,[]));return A}
/* 친 글자로 시작하는 업체: 이름 · 부르는 말 → 소리(바 = BA…) · 글자 이름(에이 = A…). 받침이 다음 글자의 첫소리로 넘어가기 전(밪 → 바즈)도 봄 */
const JC='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JF={1:0,4:2,7:3,8:5,16:6,17:7,19:9,20:10,21:11,22:12,23:14,24:15,25:16,26:17,27:18};
function coHit(q){q=q.toLowerCase();const ko=/^[가-힣]*[가-힣ㄱ-ㅎ]$/.test(q),Q=[];
 if(ko){const l=q.slice(-1),h=q.slice(0,-1),j=JC.indexOf(l);if(j>=0)Q.push(dbl(sndK(h)+HJ[j]));else{Q.push(sndK(q));const c=l.charCodeAt(0)-44032,f=JF[c%28];if(f!==undefined)Q.push(dbl(sndK(h+String.fromCharCode(44032+c-c%28))+HJ[f]))}}
 const sc=o=>{const W=[o.n,coS(o.n),...o.x];if(W.some(w=>w.toLowerCase().startsWith(q)))return 0;if(!ko)return 9;
  if(W.some(w=>{const v=/[가-힣]/.test(w)?sndK(w.replace(/[^가-힣]/g,'')):sndE(w);return Q.some(z=>z&&v.startsWith(z))}))return 1;return W.some(w=>spl(w).startsWith(q))?2:9};
 return coAll().map(o=>[sc(o),o]).filter(a=>a[0]<9).sort((a,b)=>a[0]-b[0]).slice(0,8).map(a=>a[1])}
/* 이름을 다 쳤는지: 이름 · 짧은 이름 · 부르는 말과 똑같거나, 영어 이름을 소리대로 다 쓴 한글 */
function coIs(q){q=q.toLowerCase();const ko=/^[가-힣]+$/.test(q),W=o=>[o.n,coS(o.n),...o.x].map(w=>w.trim()),A=coAll();
 return A.find(o=>W(o).some(w=>w.toLowerCase()===q))||ko&&A.find(o=>W(o).some(w=>w&&!/[가-힣]/.test(w)&&sndE(w)===sndK(q)))||null}
/* 업체 칸 폭: 고를 수 있는 업체 가운데 가장 긴 짧은 이름에 맞춤(줄이 늘어도 안 흔들리게) */
let coCv=null;const coW=N=>{const g=coCv||(coCv=document.createElement('canvas').getContext('2d'));g.font='600 13px '+getComputedStyle(document.body).fontFamily;return Math.min(156,Math.max(76,Math.ceil(Math.max(...N.map(n=>g.measureText(n).width)))+24))+'px'};
/* 업체 이름 알아보기(v44 까지 적은 글만, 12/29 20:07 승훈 "이름을 인식해서 앞에 나오게"): 고르지 않고 글에서 찾음. 저장하지 않고 그릴 때마다 찾으므로 글이나 업체를 고치면 따라 바뀜.
 * 찾는 말 = 왼쪽 목록의 업체 이름 + coBox 에 적은 말(S.tasks 의 c=AL: t 업체, x 부르는 말들). 영어 이름은 소리대로 쓴 한글(snd) · 글자 이름(spl)도 */
const alL=()=>S.tasks.filter(t=>t.c===AL),dbl=v=>v.replace(/(.)\1+/g,'$1');
const HJ='k k n t t l m p p s s  z z z k t p h'.split(' '),HV=['a','e','a','e','o','e','o','e','o','oa','oe','oe','o','u','uo','ue','ui','u','','i','i'],HE=['','k','k','k','n','n','n','t','l','l','l','l','l','l','l','l','m','p','p','t','t','nk','z','t','k','t','p',''];
const sndK=v=>dbl([...v].map(c=>{const n=c.charCodeAt(0)-44032;return n<0||n>11171?'?':HJ[n/588|0]+HV[(n/28|0)%21]+HE[n%28]}).join(''));
const sndE=v=>dbl(v.toLowerCase().replace(/[^a-z]/g,'').replace(/ph/g,'p').replace(/th/g,'t').replace(/sh/g,'s').replace(/ch/g,'z').replace(/c(?=[eiy])/g,'s').replace(/x/g,'ks').replace(/[cqkg]/g,'k').replace(/j/g,'z').replace(/r/g,'l').replace(/[fvb]/g,'p').replace(/d/g,'t').replace(/w/g,'u').replace(/y/g,'i'));
const SPL='에이 비 씨 디 이 에프 지 에이치 아이 제이 케이 엘 엠 엔 오 피 큐 알 에스 티 유 브이 더블유 엑스 와이 지'.split(' '),spl=v=>/^[a-z]{2,5}$/i.test(v)?[...v.toLowerCase()].map(c=>SPL[c.charCodeAt(0)-97]).join(''):'';
const alW=v=>String(v||'').split(/[,，、/\n]/).map(x=>x.trim()).filter(x=>x.length>1);
function coDict(){const M=new Map(),rx=v=>{const e=v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s*');return new RegExp((/^[a-z0-9]/i.test(v)?'(?<![a-z0-9])':/^[가-힣]/.test(v)?'(?<![가-힣])':'')+e+(/[a-z0-9]$/i.test(v)?'(?![a-z0-9])':''),'i')};
 const put=(n,x)=>{const k=SL.key(n);if(!k)return;let o=M.get(k);if(!o){const N=[...new Set([n,n.replace(/\s*\([^)]*\)/g,'').trim()])].filter(v=>v.length>1),e=N.filter(v=>/^[a-z][a-z .&-]*$/i.test(v)),q=e.map(sndE).filter(v=>v.length>3);M.set(k,o={n,R:N.map(rx),Q:q,P:e.map(spl).filter(Boolean),X:[]})}alW(x).forEach(v=>o.X.push(rx(v)))};
 SL.tree(S.cases).forEach(c=>put(c.n));alL().forEach(t=>put(t.t.trim(),t.x));return [...M.values()]}
/* → [{n, at, len, own(업체 이름 자체로 찾음)}] 글에 나온 순서 */
function coFind(D,t){const H=[];const W=[...t.matchAll(/[가-힣]+/g)];D.forEach(o=>{let b=null;const add=(at,len,own)=>{if(!b||at<b.at||at===b.at&&own&&!b.own)b={n:o.n,at,len,own}};
  o.R.forEach(r=>{const m=r.exec(t);if(m)add(m.index,m[0].length,1)});o.X.forEach(r=>{const m=r.exec(t);if(m)add(m.index,m[0].length,0)});
  if(o.Q.length||o.P.length)W.forEach(m=>{const p=o.P.find(v=>m[0].startsWith(v));if(p)add(m.index,p.length,1);for(let i=2;i<=m[0].length&&i<9;i++)if(o.Q.includes(sndK(m[0].slice(0,i)))){add(m.index,i,1);break}});
  if(b)H.push(b)});return H.sort((a,b)=>a.at-b.at||b.len-a.len)}
/* 이 줄의 업체: n 전체 이름 · F 글에서 찾은 것들(v44 까지 적은 글만) · px 맨 앞에 쓴 "업체: "의 길이 */
function tdCo(t,D){const own=t.co!==undefined,F=!own&&D.length?coFind(D,t.t):[],f=F[0],m=f&&f.own&&!f.at?/^\s*[:：]\s*(?=\S)/.exec(t.t.slice(f.len)):null;return {own,F,n:own?t.co:f?f.n:'',px:m?f.len+m[0].length:0}}
const tdRows=V=>{const big=view==='today',D=big?coDict():[],one=(t,no,d,now)=>{const K=tdKids(t),{own,F,n:cn,px}=d?{F:[],n:'',px:0}:tdCo(t,D),late=big&&!t.dn&&tdLate(t),me=t.w==='me',mn=me&&!t.q&&t.mn,n=coS(cn)+(F.length>1?' 외 '+(F.length-1):''),tip=own?t.co:F.map(x=>x.n).join(', '),nb=n?`<button type="button" class="td-c" data-n="${esc(n)}" title="${esc(tip)} · 누르면 업체 바꾸기"><b>${esc(n)}</b></button>`:big&&!d&&!t.dn?'<button type="button" class="td-c0" title="누르면 업체 고르기"><b>+ 업체</b></button>':'';   // 업체가 없는 줄: 마우스를 올리면 빈 업체 칸에 [+ 업체](.td-c 가 아니라 칸 폭 계산에 안 들어감)
 /* 맨 앞에 "업체: "라고 쓴 줄(px)은 그 글자를 숨기고 명패만 보임. 글은 그대로라 누르면 그 자리에 나와 고칠 수 있음 */
 if(!now&&K.length&&!t.dn)now=tdRep(t);
 const tag=K.length&&me&&!t.q&&!mn?'':`<button type="button" class="who td-w${late?' me lt':me?t.q?' me':mn?' mn':' add0':''}" data-w="${t.id}" title="${late?'답 받을 날(BY)이 지났습니다 · 누르면 쪼으기':wTip(t)}">${big?'<i>':''}${late?'쪼을 차례':mn?big?'내가 처리할 차례':'내 차례':me?'쪼으기':'대기'}${big?'</i>':''}</button>`,   // 큰 화면: 누르는 자리(버튼)는 폭 고정 · 보이는 딱지(<i>)는 글자만큼
  txt=`<div class="td-t" contenteditable="true" spellcheck="false">${px?`<span class="td-px">${esc(t.t.slice(0,px))}</span>`:''}${esc(t.t.slice(px))}</div>`;
 return `<div class="td-u" data-u="${t.id}"><div class="td-r${t.dn?' dn':''}${d?' k':''}${now===t?' now':''}${big&&tdH&&tdH.l&&tdH.id===String(t.id)?' '+tdH.l:''}" data-td="${t.id}"${d?` style="--d:${d}"`:''}>${big?`<div class="td-d" title="끌어서 순서 바꾸기">${GRIP}</div>`:''}<span class="td-n">${no}</span><div class="cb" data-d="${t.id}" role="checkbox" aria-checked="${!!t.dn}" title="${t.dn?'끝남 취소하기':'끝남으로 표시하기'}">${t.dn?'✓':''}</div><div class="td-b">${big?`${nb}<div class="td-f${px?' px':''}">${txt}${tag}</div>`:tag+nb+txt}${wSub(t,big)}</div>${tdEd&&!big?'<div class="td-d" title="끌어서 순서 바꾸기">≡</div>':'<button type="button" class="td-x" title="삭제하기 (Ctrl+Z로 되살림)" aria-label="삭제하기">✕</button>'}</div>${K.length?`<div class="td-ks">${K.map((x,i)=>one(x,no+'-'+(i+1),d+1,now)).join('')}</div>`:''}</div>`};
 return V.map((t,i)=>one(t,i+1,0,null)).join('')};
/* 줄 앞 명패를 누르면: 업체 바꾸기 · 떼기 */
function coMenu(b,id){closeCM();const t=T(id);if(!t)return;const A=coAll(),cn=tdCo(t,coDict()).n,r=b.getBoundingClientRect(),m=document.createElement('div');m.id='cm';m.className='tmw';
 m.innerHTML=`<div class="tm cp" role="menu">${A.map((o,i)=>`<button type="button" class="tm-i${cn&&SL.key(coS(o.n))===SL.key(coS(cn))?' on':''}" data-i="${i}"><span class="tm-t">${esc(o.n)}</span></button>`).join('')}<button type="button" class="tm-i no" data-i="-1"><span class="tm-t">업체 없음</span></button></div>`;document.body.appendChild(m);
 const q=m.firstChild;q.style.left=Math.min(r.left,innerWidth-q.offsetWidth-8)+'px';q.style.top=Math.max(8,Math.min(r.bottom+4,innerHeight-q.offsetHeight-8))+'px';
 q.addEventListener('click',e=>{const x=e.target.closest('.tm-i');if(!x)return;e.stopPropagation();const o=A[+x.dataset.i],v=o?o.n:'',t=T(id);closeCM();if(t&&t.co!==v){const px=v?tdCo(t,coDict()).px:0;snap();t.co=v;if(px)t.t=t.t.slice(px);render()}})}
/* 주소 끝 #co=이름:부르는 말,부르는 말|이름… 으로 업체 이름을 한 번에 넣음(# 뒤는 서버로 안 감. 저장소가 공개라 업체 이름을 코드에 안 적으려고) */
function coHash(){const m=/^#co=(.+)$/.exec(location.hash);if(!m)return;let v='';try{v=decodeURIComponent(m[1])}catch(e){}history.replaceState(history.state,'',location.pathname+location.search);
 const N=v.split('|').map(x=>x.split(':')).map(([n,x])=>[(n||'').trim().slice(0,40),alW((x||'').slice(0,200))]).filter(a=>a[0]).slice(0,30);if(!N.length)return;let c=0;const b=JSON.stringify(S);
 N.forEach(([n,x])=>{const o=alL().find(t=>SL.key(t.t)===SL.key(n));if(o){const h=alW(o.x),w=x.filter(y=>!h.some(z=>SL.key(z)===SL.key(y)));if(w.length){o.x=h.concat(w).join(', ');c++}}else{let id=uid();while(T(id))id++;S.tasks.push({id,c:AL,st:0,w:'me',t:n,x:x.join(', '),nx:'',due:'',fx:0,src:'',dn:true,cd:iso(new Date())});c++}});
 if(c){const a=S;S=JSON.parse(b);snap();S=a;render()}toastMsg(c?`업체 이름 ${N.length}곳을 넣었습니다`:'이미 들어 있는 업체 이름입니다')}
addEventListener('hashchange',coHash);
/* 업체를 부르는 말 적는 창(톱니 · 줄 앞 업체 이름). 창 하나에서 고친 것은 Ctrl+Z 한 번 */
function coBox(){let rec=0;const C=SL.tree(S.cases).filter(c=>c.n),ks=new Set(C.map(c=>c.k)),ex=alL().filter(t=>!ks.has(SL.key(t.t))),of=k=>alL().filter(t=>SL.key(t.t)===k);
 const row=(i,k,n,x,id)=>`<div class="fb-r" data-k="${esc(k)}" data-al="${id||''}"><span class="no">${i+1}</span>${k?`<span><b>${esc(n)}</b></span>`:`<input data-f="t" value="${esc(n)}" placeholder="업체 이름" aria-label="업체 이름">`}<input data-f="x" value="${esc(x)}" placeholder="쉼표로 나누어 적기" aria-label="부르는 말"></div>`;
 const rows=C.map((c,i)=>row(i,c.k,c.n,of(c.k).map(t=>t.x).filter(Boolean).join(', '))).concat(ex.map((t,i)=>row(C.length+i,'',t.t,t.x,t.id)));rows.push(row(rows.length,'','',''));
 const box=vBox('업체 이름','[오늘 일정]에 업체 이름이나 부르는 말을 적고 스페이스바를 누르시면 앞에 명패가 붙습니다. 두 글자 이상만 됩니다.','<div class="fb-r fb-h"><span>번호</span><span>업체</span><span>부르는 말 (담당자 이름 등)</span></div>'+rows.join(''),'닫기');box.classList.add('fb','co');
 box.addEventListener('input',e=>{const r=e.target.closest('.fb-r');if(!r)return;const v=f=>{const i=r.querySelector(`[data-f="${f}"]`);return i?i.value.trim():''};if(rec)dirty=true;else{snap();rec=1}
  const k=r.dataset.k;let L=k?of(k):alL().filter(t=>String(t.id)===r.dataset.al),t=L[0];const n=k?C.find(c=>c.k===k).n:v('t'),x=v('x');
  if(k?!x:!n&&!x)S.tasks=S.tasks.filter(y=>!L.includes(y));
  else{if(!t){t={id:r.dataset.al?+r.dataset.al:uid(),c:AL,st:0,w:'me',nx:'',due:'',fx:0,src:'',dn:true,cd:iso(new Date())};S.tasks.push(t);if(!k)r.dataset.al=t.id}if(!k){const o=SL.key(t.t);r.was=r.was||S.tasks.filter(y=>o&&y.co&&SL.key(y.co)===o).map(y=>y.id);if(n)S.tasks.forEach(y=>{if(r.was.includes(y.id))y.co=n})}t.t=n;t.x=x;if(L.length>1)S.tasks=S.tasks.filter(y=>y===t||!L.includes(y))}
  save();todayR();
  if(!k&&r===box.querySelector('.vn').lastElementChild&&n)r.insertAdjacentHTML('afterend',row(box.querySelectorAll('.fb-r').length-1,'','',''))})}
{const L=$('#tdl'),I=$('#tdi'),idOf=e=>e.closest('[data-td]').dataset.td,line=v=>String(v).replace(/\s+/g,' ').trim(),ml=v=>String(v).split('\n').map(line).join('\n').trim(),txt=x=>{const c=x.cloneNode(true);c.querySelectorAll('br').forEach(b=>b.replaceWith('\n'));c.querySelectorAll('div').forEach(d=>d.prepend('\n'));return ml(c.textContent)},SB=/^(\t+)└ ?/;
 /* 한글 조합 중에 누른 키는 글자가 다 들어간 뒤에 한 번만 */
 let kt=0;const key=(e,f)=>{e.preventDefault();clearTimeout(kt);if(e.isComposing||e.keyCode===229)kt=setTimeout(f,60);else f()};
 /* F1 · F2 · F3 = 단계. 글이 있는 칸이면 그 글은 두고 누른 단계의 다음 칸, 빈 칸이면 그 칸의 단계만 바뀜. Enter = 같은 단계 다음 칸. Alt+Enter = 같은 할 일 안의 줄바꿈.
  * 적는 칸의 하위 줄 = 탭 n개 + └ */
 const fk=e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return 0;const m=/^F([123])$/.exec(e.code||'')||/^F([123])$/.exec(e.key||'');return m?+m[1]:0};let last=null;   // last = 방금 넣은 건: 빈 적는 칸에서 F2 를 누르면 그 아래로
 const inp=()=>I.dispatchEvent(new Event('input')),at=()=>{const a=I.value.slice(0,I.selectionStart).split('\n'),i=a.length-1,l=I.value.split('\n'),dep=k=>{for(;k>=0;k--){const m=SB.exec(l[k]);if(m)return m[1].length}return 0};return {l,i,d:dep(i)}},
  put=v=>{I.setRangeText(v,I.selectionStart,I.selectionEnd,'end');inp();I.scrollTop=I.scrollHeight},
  /* 커서가 있는 할 일의 첫 줄 s · 끝 줄 e · 단계 d · 글이 비었는지 */
  cur=()=>{const o=at(),l=o.l;let s=o.i,e=o.i;while(s>0&&!SB.test(l[s]))s--;while(e<l.length-1&&!SB.test(l[e+1]))e++;return {l,s,e,d:o.d,emp:!line(l.slice(s,e+1).join(' ').replace(SB,'')),pos:k=>l.slice(0,k).join('\n').length+(k?1:0)}},
  nl=(o,d)=>{const c=o.pos(o.e)+o.l[o.e].length;I.setSelectionRange(c,c);put('\n'+'\t'.repeat(d)+'└ ')},
  drop=o=>{const a=o.pos(o.s);I.setRangeText('',Math.max(0,a-1),o.pos(o.e)+o.l[o.e].length,'end');inp()},
  iLv=n=>{if(!line(I.value.replace(/└/g,''))){if(bk)return;const t=last&&T(last);if(n===1){I.value='';inp()}else if(t&&t.c===TD){I.value='';inp();snap();tdLv(t,n-1,true)}return}
   if(n===1){commit();return}const o=cur();if(!o.emp||!o.s){nl(o,Math.min(n-1,o.d+1));return}
   const c=o.pos(o.s-1);I.setSelectionRange(c,c);const r=cur().d,d=Math.min(n-1,r+1),h=o.pos(o.s);I.setRangeText('\t'.repeat(d)+'└ ',h,o.pos(o.e)+o.l[o.e].length,'end');inp()},
  iEnt=()=>{const o=cur();if(!o.d)commit();else if(o.emp){drop(o);commit()}else nl(o,o.d)},
  iNl=()=>{const o=at();put('\n'+(o.d?'\t'.repeat(o.d)+'   ':''))},
  parse=v=>{const A=[];v.split('\n').forEach(l=>{const m=SB.exec(l);if(m||!A.length)A.push({d:m?m[1].length:0,t:m?l.slice(m[0].length):l});else A[A.length-1].t+='\n'+l});return A.map(a=>({d:a.d,t:ml(a.t)})).filter(a=>a.t)};
 /* 명패: bk = 고른 업체. 이름을 다 치고(coIs) 스페이스 = 명패. 앞 글자만 치고 스페이스는 그냥 빈칸. Enter 는 늘 확정이고, 아래 후보(P)를 화살표로 직접 고른 때만 명패(12/30 승훈).
  * 스페이스는 눌린 키가 아니라 글자가 들어온 뒤에 봄(한글 조합 중이면 글자가 먼저 끝나고 빈칸이 들어옴). sp = 스페이스로 붙인 직후 Backspace 로 되살릴 글자 */
 const B=$('#tdk');let bk='',P=null,off='',cmp=0,gd=null,sp='';
 const setB=n=>{bk=n||'';sp='';B.textContent=coS(bk);B.title=bk;B.hidden=!bk;if(bk)LS.set('sr_tdraftk',bk);else LS.del('sr_tdraftk');tdFit()},
  pX=()=>{if(P){P.el.remove();P=null}},pOn=i=>{P.i=i;[...P.el.children].forEach((b,k)=>{b.classList.toggle('on',k===P.i);b.setAttribute('aria-selected',k===P.i)})},
  pShow=()=>{const q=I.value,A=bk||!q||/\s/.test(q)||q.length>24||q===off||document.activeElement!==I?[]:coHit(q);if(q!==off)off='';if(!A.length){pX();return}
   if(!P){const el=document.createElement('div');el.className='tm cp';el.setAttribute('role','listbox');document.body.appendChild(el);P={el};el.addEventListener('mousedown',e=>{e.preventDefault();const b=e.target.closest('.tm-i');if(b&&!e.button)pick(P.A[+b.dataset.i])})}
   P.A=A;P.el.innerHTML=A.map((o,i)=>`<button type="button" tabindex="-1" role="option" class="tm-i" data-i="${i}"><span class="tm-t">${esc(o.n)}</span></button>`).join('');pOn(-1);
   const r=I.closest('.td-i').getBoundingClientRect(),x=I.getBoundingClientRect().left;P.el.style.left=Math.min(x-9,innerWidth-P.el.offsetWidth-8)+'px';P.el.style.top=r.bottom+4+'px'},
  /* 한글 조합이 안 끝났으면 끝난 뒤에. gd = 비운 직후 조합하던 글자가 다시 들어오면 지움 */
  pick=(o,q)=>{if(cmp){I.addEventListener('compositionend',()=>setTimeout(()=>pick(o,q)),{once:true});return}const l=I.value.slice(-1);gd={v:q||/[가-힣ㄱ-ㅎ]/.test(l)?l:'',t:Date.now()};pX();I.value='';setB(o.n);inp();sp=q||''};
 I.addEventListener('compositionstart',()=>cmp=1);I.addEventListener('compositionend',()=>cmp=0);
 I.addEventListener('blur',pX);addEventListener('resize',pX);
 const commit=()=>{const V=parse(I.value);if(!V.length)return;
  snap();const k=S.tasks.findIndex(t=>t.c===TD),b=uid(),N=[],up=[];V.forEach((v,i)=>{while(up.length&&up[up.length-1].d>=v.d)up.pop();const t=Object.assign(tdMk(v.t,i?(up[up.length-1]||{t:N[0]}).t:null),{id:b+i});N.push(t);up.push({d:i?v.d:-1,t})});S.tasks.splice(k<0?S.tasks.length:k,0,...N);N[0].co=bk;last=N[0].id;I.value='';LS.del('sr_tdraft');pX();setB('');L.scrollTop=0;render();N.forEach(t=>{const r=L.querySelector(`[data-td="${t.id}"]`);if(r)r.classList.add('new')})};
 I.addEventListener('keydown',e=>{if(P&&!e.altKey&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey){const c=e.key==='Process'?e.code:e.key;
   if(P.i>=0&&(c==='Enter'||c==='NumpadEnter')){const o=P.A[P.i];key(e,()=>{if(P||cmp)pick(o)});return}
   if(c==='ArrowDown'||c==='ArrowUp'){key(e,()=>{if(!P)return;const n=P.A.length;pOn(c==='ArrowDown'?(P.i+1)%n:P.i>0?P.i-1:n-1)});return}
   if(c==='Escape'){e.preventDefault();e.stopPropagation();off=I.value;pX();return}}
  if(e.key==='Backspace'&&bk&&!I.value&&!e.isComposing){e.preventDefault();const q=sp;setB('');if(q){off=q;I.value=q;I.setSelectionRange(q.length,q.length);inp()}return}
  const f=fk(e);if(f){key(e,()=>iLv(f));return}if(e.key==='Enter'&&(e.altKey||e.shiftKey)){key(e,iNl);return}
  if(e.isComposing||e.keyCode===229)return;if(e.key==='Escape'){I.blur();return}
  if(e.key==='Backspace'&&I.selectionStart===I.selectionEnd){const c=I.selectionStart,m=/\n\t+(?:└ | {3})$/.exec(I.value.slice(0,c));if(m){e.preventDefault();I.setRangeText('',c-m[0].length,c,'end');inp()}return}
  if(e.key==='Enter'){e.preventDefault();iEnt()}});
 $('#tde').addEventListener('click',e=>{e.preventDefault();tdEd=!tdEd;render()});
 L.addEventListener('pointerdown',e=>{const h=e.target.closest('.td-d');if(!h||e.button>0)return;e.preventDefault();if(L.contains(document.activeElement))document.activeElement.blur();tdDrag(h.closest('.td-u'),e)});
 /* Enter 안 누른 글도 새로 고침 · 새 버전 때 남게 */
 setB(LS.get('sr_tdraftk','')||'');I.value=LS.get('sr_tdraft','')||'';I.addEventListener('input',()=>{if(gd&&I.value){if(Date.now()-gd.t<200&&I.value===gd.v&&!cmp)I.value='';gd=null}if(I.value)sp='';
  const m=P&&!bk&&/^(\S+)[ \u00a0\u3000]$/.exec(I.value),o=m&&coIs(m[1]);if(o){pick(o,m[1]);return}
  tdFit();pShow();if(I.value)LS.set('sr_tdraft',I.value);else LS.del('sr_tdraft')});
 L.addEventListener('mousedown',e=>{if(e.button||!e.target.classList.contains('td-f'))return;e.preventDefault();const x=e.target.querySelector('.td-t'),r=document.createRange(),s=getSelection();x.focus();r.selectNodeContents(x);r.collapse(false);s.removeAllRanges();s.addRange(r)});
 L.addEventListener('click',e=>{const so=e.target.closest('.td-so');if(so){soMenu(so);return}const cb=e.target.closest('.td-c,.td-c0');if(cb){coMenu(cb,idOf(cb));return}const x=e.target.closest('.td-x');if(!x)return;const t=T(idOf(x));if(!t)return;const D=[t,...tdDesc(t)];snap();S.tasks=S.tasks.filter(y=>!D.includes(y));render();if(D.length>1)toastMsg(`하위 할 일 ${D.length-1}개도 함께 삭제했습니다. 되돌리기 Ctrl+Z`)});
 /* 줄에서: n = 누른 단계(0 = Enter, 같은 단계). 있던 건(1, 2 …)을 고치고 Enter 는 저장만 */
 const home=()=>I.focus({preventScroll:true}),rLv=(x,n)=>{if(!x.isConnected)return;const t=T(idOf(x)),v=txt(x);if(!t)return;const nw=tdNew&&tdNew.id===String(t.id)?tdNew:null,m=tdPar(t);let d=0;for(let q=m;q&&d<20;q=tdPar(q))d++;
  if(n===1||!v&&!nw||!v&&!n){x.blur();if(n===1||nw)home();return}if(!n&&!d){x.blur();return}
  if(!v){const q=T(nw.from);if(!q){x.blur();return}S.tasks=S.tasks.filter(y=>y!==t);tdNew=null;tdLv(q,n-1,nw.n===undo.length);return}
  let clean=v===t.t;if(nw){t.t=v;tdNew=null;snap();clean=true}else{snap();t.t=v}
  tdLv(t,n?n-1:d,clean)};
 L.addEventListener('keydown',e=>{const x=e.target.closest('.td-t');if(!x)return;
  if(rb&&String(rb.id)===idOf(x)&&e.key==='Backspace'&&!e.isComposing&&!e.ctrlKey&&!e.metaKey){e.preventDefault();rUn();return}if(!/^(Shift|Control|Alt|Meta|HangulMode|HanjaMode)$/.test(e.key))rb=null;
  const f=fk(e);if(f){key(e,()=>rLv(x,f));return}if(e.key==='Enter'&&(e.altKey||e.shiftKey)){key(e,()=>document.execCommand('insertLineBreak'));return}
  if(e.isComposing||e.keyCode===229)return;
  if(e.key==='Enter'){e.preventDefault();rLv(x,0)}else if(e.key==='Escape'){const t=T(idOf(x));if(t)x.textContent=t.t;x.blur()}});
 /* 적어 둔 줄의 글 맨 앞에 이름을 다 치고 스페이스 = 명패(12/30 16:35 승훈 "이미 있는 글에 맨 앞에 커서 놓고 글파 스페이스 한칸 띄우면 글파 마크 떠야지"). 하위 줄은 명패가 없어 그냥 글자.
  * rb = 막 붙인 것(바로 Backspace 면 되돌림) · ro = 되돌린 이름(그 줄에서 다시 안 붙게) */
 let rb=null,ro='';
 const car=(x,n)=>{const r=document.createRange(),k=x.firstChild,s=getSelection();if(k&&k.nodeType===3)r.setStart(k,Math.min(n,k.length));else r.setStart(x,0);r.collapse(true);s.removeAllRanges();s.addRange(r)},
  rGo=(id,v,n)=>{tdFoc(id);const x=L.querySelector(`[data-td="${id}"] .td-t`);if(x){x.textContent=v;car(x,n)}},
  rCo=x=>{const s=getSelection(),t=x.isConnected&&T(idOf(x));if(!t||tdPar(t)||!s.isCollapsed||!s.rangeCount||!x.contains(s.anchorNode))return;
   const a=document.createRange();a.selectNodeContents(x);a.setEnd(s.anchorNode,s.anchorOffset);const m=/^(\S+)[ \u00a0\u3000]$/.exec(a.toString());if(!m||a.cloneContents().querySelector('br,div')||ro===t.id+'|'+m[1])return;const o=coIs(m[1]);if(!o)return;
   const z=document.createRange(),d=document.createElement('div');z.selectNodeContents(x);z.setStart(s.anchorNode,s.anchorOffset);d.append(z.cloneContents());const full=txt(d),h=/^(\S+?)\s*[:：]\s*(?=\S)/.exec(full),v=t.co===undefined?full.slice(tdCo({t:full},coDict()).px||(h&&coIs(h[1])?h[0].length:0)):full,g=x.closest('.td-gp').dataset.g;
   if(view==='today'&&!(tdH&&tdH.id===String(t.id)))tdH={id:String(t.id),g,k:tdKey(t)};
   const b={id:t.id,q:m[1],full,co:t.co,t:t.t};snap();b.n=undo.length;t.co=o.n;if(v)t.t=v;rGo(t.id,v,0);rb=b},
  rUn=()=>{const b=rb,t=T(b.id);rb=null;if(!t)return;if(undo.length===b.n)undo.pop();else snap();if(b.co===undefined)delete t.co;else t.co=b.co;t.t=b.t;ro=b.id+'|'+b.q;rGo(b.id,b.q+b.full,b.q.length)};
 L.addEventListener('input',e=>{const x=e.target.closest('.td-t');if(!x)return;rb=null;if(!/[ \u00a0\u3000]$/.test(e.data||''))return;if(e.isComposing)x.addEventListener('compositionend',()=>setTimeout(()=>rCo(x)),{once:true});else rCo(x)});
 L.addEventListener('mousedown',()=>{rb=null});
 L.addEventListener('paste',e=>{e.preventDefault();document.execCommand('insertText',false,line(e.clipboardData.getData('text/plain')))});
 /* 여기서 바로 다시 그리면 옆 줄 ✕ 를 누르던 클릭이 사라지므로, 저장만 하고 그리기는 잠시 뒤에(needR) */
 L.addEventListener('focusout',e=>{const x=e.target.closest('.td-t');if(!x||tdMv||!x.isConnected)return;rb=null;ro='';const t=T(idOf(x)),v=txt(x),nw=t&&tdNew&&tdNew.id===String(t.id)?tdNew:null;
  if(nw){tdNew=null;if(v){t.t=v;x.textContent=v}else{S.tasks=S.tasks.filter(y=>y!==t);if(nw.n===undo.length)undo.pop()}dirty=true;save();needR=1;return}
  if(t&&!v&&tdKids(t).length){x.textContent=t.t;return}
  if(!t||v===t.t){if(t)x.textContent=t.t;return}
  snap();if(v){t.t=v;x.textContent=v}else S.tasks=S.tasks.filter(y=>y!==t);save();needR=1});
 L.addEventListener('mousedown',e=>{if(e.button===2)e.preventDefault()});
 L.addEventListener('contextmenu',e=>{const r=e.target.closest('.td-r');if(!r)return;e.preventDefault();e.stopPropagation();if(L.contains(document.activeElement))document.activeElement.blur();if(T(idOf(r)))tdMenu(r,e.clientX,e.clientY)})}
/* 적는 칸은 줄 수만큼 길어짐 */
function tdFit(){const I=$('#tdi'),big=view==='today';I.placeholder=!$('#tdk').hidden?'내용을 적고 Enter':'할 일을 적고 Enter';I.style.height='auto';I.style.height=Math.min(I.scrollHeight,big?262:128)+'px'}
/* 오늘 임시 순서 바꾸기: 잡은 줄이 손을 따라오고 다른 줄이 비켜남. 칸 위 · 아래 끝에 대면 칸 안에서 스크롤 */
function tdDrag(r,ev){const L=$('#tdl'),G=r.parentElement,b=r.getBoundingClientRect(),dy=ev.clientY-b.top,g=r.cloneNode(true),ids=()=>[...G.children].map(x=>x.dataset.u),up0=G.classList.contains('td-ks')?G.previousElementSibling.querySelector('.td-n').textContent+'-':'',num=(L,h)=>[...L.children].forEach((x,i)=>{x.querySelector('.td-n').textContent=h+(i+1);const k=x.querySelector('.td-ks');if(k)num(k,h+(i+1)+'-')}),o0=ids().join();
 g.classList.add('td-g');Object.assign(g.style,{left:b.left+'px',top:b.top+'px',width:b.width+'px'});document.body.append(g);r.classList.add('td-p');document.body.classList.add('drag');dragging=true;let y=ev.clientY;
 const mv=e=>{if(e)y=e.clientY;const l=L.getBoundingClientRect(),k=G.getBoundingClientRect();g.style.top=Math.max(l.top-6,k.top-6,Math.min(y-dy,Math.min(l.bottom,k.bottom)-b.height+6))+'px';
  const R=[...G.children],c=g.getBoundingClientRect().top-k.top;let q=0;   // q = 잡은 줄을 뺐을 때 그 줄이 시작하는 높이
  const n=R.filter(x=>x!==r).find(x=>{const h=x.offsetHeight,f=c<q+h/2;q+=h;return f})||null;
  if(n===r.nextElementSibling)return;const t0=new Map(R.map(x=>[x,x.offsetTop]));G.insertBefore(r,n);
  R.forEach(x=>{const d=t0.get(x)-x.offsetTop;if(d&&x!==r)x.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:150,easing:'ease'})});
  num(G,up0);const N=[...r.querySelectorAll('.td-n')];g.querySelectorAll('.td-n').forEach((e,i)=>e.textContent=N[i].textContent)};
 const tick=setInterval(()=>{const l=L.getBoundingClientRect(),d=y<l.top+16?-6:y>l.bottom-16?6:0,s=L.scrollTop;if(d){L.scrollTop+=d;if(L.scrollTop!==s)mv()}},16);
 const up=e=>{clearInterval(tick);removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);g.remove();document.body.classList.remove('drag');dragging=false;
  if(e.type==='pointerup'&&ids().join()!==o0){const all=tdSo&&view==='today'&&!up0,V=(all?[...L.querySelectorAll('.td-gp>.td-u')].map(x=>x.dataset.u):ids()).map(T).filter(Boolean).flatMap(t=>[t,...tdDesc(t)]);snap();const at=S.tasks.map((t,i)=>V.includes(t)?i:-1).filter(i=>i>=0);at.forEach((p,k)=>S.tasks[p]=V[k]);if(all){soSet('');toastMsg('지금 보이는 순서를 내가 놓은 순서로 저장했습니다. 되돌리기 Ctrl+Z')}}
  render()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}
/* 오늘 임시 줄 오른쪽 클릭 (12/28 승훈 "우클릭하면 리스트 있는 거 그대로 뜨고 폴더처럼 타고타고 들어가서 넣을 수 있게"): 업체 → PO → 역.
 * 순서 · 번호는 왼쪽 목록과 같음. PO 를 바로 누르면 그 PO 의 지금 역. 체크 · 작성일은 그대로 따라감 */
function tdMenu(r,x,y){closeCM();const id=r.dataset.td,R=SL.tree(S.cases),m=document.createElement('div');m.id='cm';m.className='tmw';document.body.appendChild(m);r.classList.add('sel');
 let tm=0;const cut=n=>{[...m.children].slice(n).forEach(c=>c.remove());if(m.children[n-1])m.children[n-1].querySelectorAll('.on').forEach(e=>e.classList.remove('on'))};
 const col=(n,head,h,at)=>{cut(n);const d=document.createElement('div');d.className='tm';d.innerHTML=`<div class="tm-h">${head}</div>`+h;m.appendChild(d);
  let l=x,t=y;if(at){const a=at.getBoundingClientRect(),b=at.closest('.tm').getBoundingClientRect();l=b.right-1;if(l+d.offsetWidth>innerWidth-8)l=b.left-d.offsetWidth+1;t=a.top-d.querySelector('.tm-h').offsetHeight-5}
  d.style.left=Math.max(8,Math.min(l,innerWidth-d.offsetWidth-8))+'px';d.style.top=Math.max(8,Math.min(t,innerHeight-d.offsetHeight-8))+'px';if(at)at.classList.add('on')};
 const arr=`<span class="tm-a">${SL.CHV}</span>`;
 col(0,'넣을 업체',R.map((o,i)=>`<button type="button" class="tm-i" data-i="${i}"><span class="tm-f">${SL.FOLD}</span><span class="tm-n">${i+1}.</span><span class="tm-t"><b>${esc(o.n||'업체 확인 필요')}</b></span>${arr}</button>`).join('')||'<div class="tm-e">아직 업체가 없습니다. [+ 업체 추가하기]로 먼저 만들어 주세요.</div>');
 const pos=(i,at)=>col(1,'PO · 바로 누르면 지금 역에 넣기',R[i].g.flatMap((G,j)=>G.map(({c,p},k)=>`<button type="button" class="tm-i" data-c="${esc(c.id)}"><span class="tm-n">${i+1}-${j+1}${G.length>1?'-'+(k+1):''}.</span><span class="tm-t"><b>${esc(SL.title(p))}</b>${p.sub?`<small>${esc(p.sub)}</small>`:''}</span>${arr}</button>`)).join(''),at);
 const sts=(cid,at)=>{const c=S.cases.find(v=>v.id===cid);if(c)col(2,'역',ST.map((s,i)=>`<button type="button" class="tm-i" data-c="${esc(cid)}" data-s="${i}"><span class="tm-n">${N(i)}</span><span class="tm-t"><b>${s[0]}</b></span>${i===c.cur?'<span class="bd c">지금 여기</span>':''}</button>`).join(''),at)};
 const sub=b=>{if(b.classList.contains('on')||!b.isConnected)return;if(b.dataset.i!==undefined)pos(+b.dataset.i,b);else if(b.dataset.s===undefined)sts(b.dataset.c,b)};
 m.addEventListener('pointerover',e=>{const b=e.target.closest('.tm-i');clearTimeout(tm);if(b)tm=setTimeout(()=>sub(b),130)});
 m.addEventListener('contextmenu',e=>e.preventDefault());
 m.addEventListener('click',e=>{const b=e.target.closest('.tm-i');if(!b)return;clearTimeout(tm);if(b.dataset.i!==undefined){sub(b);return}
  const t=T(id),c=S.cases.find(v=>v.id===b.dataset.c);closeCM();if(!t||!c)return;const st=b.dataset.s===undefined?c.cur:+b.dataset.s;
  snap();const D=tdDesc(t);S.tasks=S.tasks.filter(v=>v!==t&&!D.includes(v));delete t.p;[t,...D].forEach(v=>{v.c=c.id;v.st=st;const l=v.t.split('\n');if(l.length>1){v.t=l[0];v.x=[v.x,l.slice(1).join('\n').trim()].filter(Boolean).join('\n')}if(v!==t)v.p=t.id});const k=S.tasks.findIndex(v=>v.c===c.id&&v.st===st);S.tasks.splice(k<0?S.tasks.length:k,0,t,...D);flash=t.id;render();
  toastMsg(nm(c)+' · '+N(st)+' '+ST[st][0]+'에 넣었습니다. 되돌리기 Ctrl+Z')})}
/* 목록 누르기 */
function goCase(id){S.sel=id;LV=null;tb=null;const c=C();if(c)delete slFd[SL.key(SL.parts(c).co)];view='case';pg=0;edit=null;render();$('#qa').focus({preventScroll:true})}
function slFold(){const d=document.documentElement,on=d.classList.toggle('sloff');LS.set('sr_sloff',on?1:0)}
const foldCo=k=>{if(slFd[k])delete slFd[k];else slFd[k]=1;LS.set('sr_fold',slFd);sideR()};
/* 그 자리에서 고치기: Enter 저장 · Esc 취소 · 다른 곳을 누르면 저장. 다시 그리기 전에는 inlEnd 로 먼저 저장 */
let inlEnd=null;
function inl(host,val,ph,ok){if(inlEnd)inlEnd(1);if(!host)return;const w=host.getBoundingClientRect().width,i=document.createElement('input');i.className='inl';i.value=val;i.placeholder=ph;i.setAttribute('aria-label',ph);
 host.textContent='';host.append(i);if(!host.closest('.sl')&&!CSS.supports('field-sizing','content'))i.style.width=Math.round(Math.max(130,Math.min(420,w+28)))+'px';
 let done=0;const end=(save,next)=>{if(done)return;done=1;inlEnd=null;ok(save?i.value.trim():null,next)};inlEnd=end;
 i.addEventListener('keydown',e=>{e.stopPropagation();if(e.isComposing||e.keyCode===229)return;if(e.key==='Enter'||(e.key==='Tab'&&!e.shiftKey)){e.preventDefault();end(1,1)}else if(e.key==='Escape'){e.preventDefault();end(0)}});
 ['click','dblclick','pointerdown'].forEach(k=>i.addEventListener(k,e=>e.stopPropagation()));i.addEventListener('blur',()=>end(1));i.focus();if(host.closest('.sl'))i.select();else i.setSelectionRange(val.length,val.length)}
const FPH={co:'업체 이름',s:'PO 번호 또는 RFQ',n:'모델 (n대)'};
const fval=(p,f)=>f==='co'?p.co:f==='n'?p.rest:p.po?[p.po,p.x].filter(Boolean).join(' '):p.s;
function setF(id,f,v){const c=S.cases.find(x=>x.id===id);if(!c||v===null)return false;const p=SL.parts(c);if(v===fval(p,f)||(f==='co'&&!v))return false;snap();
 const fresh=!p.s&&!c.cur&&!Object.keys(c.notes||{}).length&&!S.tasks.some(t=>t.c===id);c.co=p.co;c.n=p.rest;c[f]=f==='s'?SL.poIn(v):v;if(f==='s'&&fresh&&SL.parts(c).po)c.cur=2;return true}
/* 목록에서 고치기: 모델 칸 → Enter → PO 번호 칸 → Enter → 할 일 칸 */
function edRow(id,f,flow){const e=[...document.querySelectorAll('.sl .sl-p')].find(x=>x.dataset.own===id),h=e&&e.querySelector(`[data-le="${f}"]`),c=S.cases.find(x=>x.id===id);if(!h||!c)return;e.scrollIntoView({block:'nearest'});
 inl(h,fval(SL.parts(c),f),FPH[f],(v,next)=>{setF(id,f,v);render();if(next&&flow&&f==='n')edRow(id,'s',1);else if(next)$('#qa').focus({preventScroll:true})})}
function edCo(host,k){const R=SL.tree(S.cases).find(x=>x.k===k);if(!R)return;inl(host,R.n,FPH.co,v=>{if(v&&v!==R.n){snap();R.L.forEach(x=>{const c=S.cases.find(y=>y.id===x.id);if(!c)return;const p=SL.parts(c);c.n=p.rest;c.co=v});const nk=SL.key(v);alL().forEach(t=>{if(SL.key(t.t)===k)t.t=v});S.tasks.forEach(t=>{if(t.co&&SL.key(t.co)===k)t.co=v;if(t.c===SD&&SL.key(t.t)===k)t.t=v});if(slFd[k]){delete slFd[k];slFd[nk]=1;LS.set('sr_fold',slFd)}if(selCo===k)selCo=nk}render()})}
function newPo(co){snap();const id='c'+uid().toString(36),k=SL.key(co),c={id,co,n:'',s:'',cur:0,notes:{}};let at=-1;S.cases.forEach((x,i)=>{if(SL.key(SL.parts(x).co)===k)at=i});if(at<0)S.cases.push(c);else S.cases.splice(at+1,0,c);
 S.sel=id;view='case';pg=0;edit=null;delete slFd[k];slSec=0;render();edRow(id,'n',1)}
function addCo(){slSec=0;slAdd=1;sideR();const h=$('#sl-newco');h.scrollIntoView({block:'nearest'});inl(h,'',FPH.co+' 적고 Enter',(v,next)=>{slAdd=0;if(v)newPo(v);else render()})}
let slKey=false,slGo=0;
$('.sl').addEventListener('click',ev=>{const q=a=>ev.target.closest('['+a+']'),v=(e,a)=>e.getAttribute(a);let e;
 if(q('data-side')||ev.target.closest('.sl-gp')){slFold();return}
 if(q('data-addco')){addCo();return}
 if(e=q('data-addpo')){const R=SL.tree(S.cases).find(x=>x.k===v(e,'data-addpo'));if(R)newPo(R.n);return}
 if(e=q('data-cdel')){snap();const id=v(e,'data-cdel'),c=S.cases.find(x=>x.id===id),t=c?nm(c):'';S.cases=S.cases.filter(c=>c.id!==id);S.tasks=S.tasks.filter(t=>t.c!==id);if(S.sel===id)S.sel=S.cases[0]?S.cases[0].id:'';render();toastMsg(t+' 노선도를 삭제했습니다. 되돌리기 Ctrl+Z');return}
 if(q('data-sec')){slSec=slSec?0:1;sideR();return}
 if(e=q('data-fold')){foldCo(v(e,'data-fold'));return}
 if(ev.detail>1)return;
 if(e=q('data-co')){const k=v(e,'data-co');const c=C();if(view==='case'&&c&&coK(c)===k){foldCo(k);return}const g=SL.tree(S.cases).find(x=>x.k===k);if(g)goCase((g.L.find(x=>x.id===lastPo[k])||g.L[0]).id);return}
 if(e=q('data-own'))goCase(v(e,'data-own'))});
$('.sl').addEventListener('dblclick',ev=>{const c=ev.target.closest('.sl-cb'),p=ev.target.closest('.sl-p');if(ev.target.closest('button'))return;if(c){const k=c.dataset.co;if(slFd[k])foldCo(k);edCo([...document.querySelectorAll('.sl .sl-cb')].find(x=>x.dataset.co===k).querySelector('[data-lc]'),k)}
 else if(p){const t=ev.target.closest('[data-le]');edRow(p.dataset.own,t?t.dataset.le:p.querySelector('[data-le]').dataset.le)}});
/* 방향키(수주 보드와 같음): 목록을 누른 뒤 ↑ ↓ 위 · 아래 줄, → 펼치기, ← 접기 · 윗줄. 맨 위 입력 칸이 비어 있으면 커서가 거기 있어도 됨 */
addEventListener('pointerdown',e=>{slKey=!!(e.target.closest&&e.target.closest('.sl'))},true);
addEventListener('keydown',ev=>{if((ev.ctrlKey||ev.metaKey)&&!ev.altKey&&!ev.shiftKey&&(ev.code==='Backslash'||ev.key==='\\'||ev.key==='₩')){ev.preventDefault();slFold();return}
 const a=document.activeElement,inp=a&&(a.isContentEditable||/^(INPUT|TEXTAREA)$/.test(a.tagName));
 if((ev.key==='Enter'||ev.key===' ')&&a&&a.dataset&&(a.dataset.own||a.dataset.co||a.dataset.sec)&&a.closest('.sl')){ev.preventDefault();a.click();return}
 if(!/^Arrow(Up|Down|Left|Right)$/.test(ev.key)||ev.altKey||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.isComposing)return;
 if(inp&&!(a.id==='qa'&&!a.value))return;if(!slKey&&!(a&&a.closest&&a.closest('.sl')))return;if(document.getElementById('vbox')||document.getElementById('cm')||(DP&&DP.el.classList.contains('on')))return;
 const R=[...document.querySelectorAll('.sl [data-nav]')],cu=R.find(x=>x.classList.contains('cur'))||R.find(x=>x.classList.contains('on'))||R[0],i=R.indexOf(cu);if(!cu)return;ev.preventDefault();
 const go=x=>{if(!x||x===cu)return;const t=Date.now();hKey=t-slGo<1500?1:0;slGo=t;x.click();hKey=0;const n=$('.sl :is(.cur,.on)');if(n)n.scrollIntoView({block:'nearest'})},co=cu.dataset.co;
 const ok=x=>x.dataset.co===undefined||slFd[x.dataset.co];   // 펼친 업체 줄은 건너뜀(그 PO 가 바로 아래 있음)
 if(ev.key==='ArrowDown')go(R.slice(i+1).find(ok));else if(ev.key==='ArrowUp')go(R.slice(0,i).reverse().find(ok));
 else if(ev.key==='ArrowRight'){if(co!==undefined){if(slFd[co])foldCo(co);else go(R[i+1])}}
 else if(co!==undefined){if(!slFd[co])foldCo(co)}
 else{const p=R.slice(0,i).reverse().find(x=>x.dataset.co!==undefined);if(p)foldCo(p.dataset.co)}});
/* 접은 목록: 손잡이(또는 Ctrl+\)를 눌러야만 펼침. 마우스를 올렸다고 겹쳐 띄우지 말 것(12/27 승훈). 오른쪽 끝을 끌면 폭, 두 번 누르면 처음 폭 */
{const d=document.documentElement,el=$('.sl');if(slw)d.style.setProperty('--slw',slw+'px');if(LS.get('sr_sloff',0))d.classList.add('sloff');
 const rz=$('.sl-rz');rz.addEventListener('dblclick',()=>snapW(0));
 rz.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();const a=document.activeElement;if(a&&a!==document.body)a.blur();const x=e.clientX,w0=el.offsetWidth;let n=0;rz.setPointerCapture(e.pointerId);document.body.classList.add('slrz');
  const mv=v=>{n=Math.round(Math.max(180,Math.min(480,w0+v.clientX-x)));d.style.setProperty('--slw',n+'px')},up=()=>{rz.removeEventListener('pointermove',mv);rz.removeEventListener('pointerup',up);rz.removeEventListener('pointercancel',up);document.body.classList.remove('slrz');if(n&&n!==w0)snapW(n);else setW(slw)};
  rz.addEventListener('pointermove',mv);rz.addEventListener('pointerup',up);rz.addEventListener('pointercancel',up)})}
const ed=(id,f,v,cls,ph)=>edit&&edit.id===id&&edit.f===f?`<div class="${cls} ein" contenteditable="true" spellcheck="false" data-ph="${ph}" data-ef="${f}" data-eid="${id}">${esc(v)}</div>`:`<div class="${cls} ec" data-ef="${f}" data-eid="${id}">${v?esc(v):`<span class="ph2">${ph}</span>`}</div>`;
/* 딸린 할 일 (12/27 승훈): t.p = 큰 할 일의 id. 들여쓰기는 "어디에 속하는지"만 뜻함(묻는 순서 · 상태와 무관). 한 단계만. 큰 할 일이 없어지거나 다른 역이면 따로 있는 할 일로 봄 */
const par=t=>{if(!t||t.p==null)return null;const m=S.tasks.find(x=>String(x.id)===String(t.p));return m&&m!==t&&m.p==null&&m.c===t.c&&m.st===t.st?m:null};
const kids=t=>S.tasks.filter(x=>x!==t&&par(x)===t);
/* 역 한 칸의 순서: 큰 할 일 바로 아래 딸린 것. 체크해도 제자리 (12/27 승훈 "그냥 체크하면 제자리에 놔둬") */
function grpR(L){return L.filter(t=>!par(t)).map((t,i)=>tk(t,i+1)+(edit&&edit.f==='kid'&&edit.id===t.id?`<label class="add kidadd">+<input data-kid="${t.id}" placeholder="딸린 질문을 적고 Enter"></label>`:'')+kids(t).map((k,j)=>tk(k,(i+1)+'-'+(j+1))).join('')).join('')}
/* 번호 (12/27 승훈 "넘버링 항상 하랬지. 엑셀처럼. 1. / 1-1."): 역마다 위에서부터 1, 2, 3 · 딸린 것은 1-1, 1-2. 자리를 옮기면 번호도 다시 매김 */
function noOf(t){const m=par(t)||t,i=S.tasks.filter(x=>x.c===m.c&&x.st===m.st&&!par(x)).indexOf(m)+1;return m===t?''+i:i+'-'+(kids(m).indexOf(t)+1)}
/* 편집: 끄는 손잡이는 상단 [편집]을 눌렀을 때만 나오고 [저장]을 누르면 사라짐. 글 고치기 · 체크는 늘 됨 */
let edm=false;
/* 할 일 한 줄 (12/27 승훈 "제목, 내용, 할일 셋 다, 대신 최대한 얇은 줄로"): 제목 | 내용(근거) | 할 일 | 차례 · 기한 | 작성일 */
function tk(t,no){const ur=!t.dn&&t.w==='me'&&urgent(t.due);const c=t.dn?'#d0d0cc':(t.w==='me'?'var(--me)':'#b5b5b0');
 return `<div data-tk="${t.id}" class="tk ${par(t)?'kid':''} ${t.dn?'dn':''} ${t.id===flash?'new':''}" style="border-left-color:${c}">`+
 (edm?`<div class="hdl" data-h="${t.id}" title="끌어서 옮기기">≡</div>`:'')+`<div class="no">${no}</div><div class="c1"><div class="cb" data-d="${t.id}">${t.dn?'✓':''}</div>${ed(t.id,'t',t.t,'t','제목')}${wSub(t)}</div>`+
 `<div class="xc">${ed(t.id,'x',t.x,'x','내용 적기')}${t.src?` <span class="src">${esc(t.src)}</span>`:''}</div>${ed(t.id,'nx',t.nx,'nx','할 일 적기')}`+
 `<div class="wc"><span class="who ${t.w==='me'&&!t.dn?'me':''}" data-w="${t.id}" title="${wTip(t)}">${t.dn?'끝':wLab(t)}</span></div>`+
 `<div class="uc">${t.w!=='me'&&!t.bo&&!(t.dn&&!t.ws)?'':t.due?`<span class="due ${ur?'ur':''}" data-du="${t.id}" title="기한 · 누르면 바꾸기">${esc(dueTxt(t.due))}</span>`:(t.dn?'':`<span class="due empty" data-du="${t.id}">기한 +</span>`)}</div>`+
 `<span class="cd" data-cd="${t.id}" title="${cdTip(t)}">${esc(cdTxt(t.cd))}</span><button class="del" data-del="${t.id}" title="삭제하기 (Ctrl+Z로 되살림)">✕</button></div>`}
function cdOf(t){const n=Number(t.id);return iso(n>1e14&&n<1e16?new Date(n/100):new Date())}
/* 작성일 설명: 앱에서 직접 쓴 것은 쓴 시각까지 */
function cdTip(t){const n=wAt(t),d=n&&new Date(n/100);return '작성일'+(d&&iso(d)===iso(dv(t.cd))?' '+cdTxt(t.cd)+' '+p2(d.getHours())+':'+p2(d.getMinutes()):'')+' · 누르면 기준일 바꾸기'}
function cdTxt(v){const d=dv(v);return d?md(d):''}
/* 이름 글: 누르면 그 자리에서 고침 */
const hf=(f,v,ph,cls)=>`<span class="hf${v?'':' ph2'}${cls?' '+cls:''}" data-hf="${f}" title="누르면 고치기">${esc(v||ph)}</span>`;
function hdT(c){const p=SL.parts(c),co=hf('co',p.co,'업체 적기'),m=hf('n',SL.qty(p.rest),'모델 · 수량 적기'),x=p.x?` <span>${esc(p.x)}</span>`:'',po=p.rfq?hf('s','RFQ','','rfq')+x:hf('s',p.po?'PO '+p.po:p.s,'PO 번호 적기')+(p.po?x:'');
 return p.rest||!p.s||p.rfq?`<span class="n">${co} · ${m}</span><span class="s">${po}</span>`:`<span class="n">${co} · ${po}</span><span class="s">${m}</span>`}
/* 쪽 3개 (12/27 승훈 "활성화된 게 2,3이면 1, 2~3(현재), 4~9"): 0 = 할 일이 걸린 첫 역~끝 역(현재), 1 = 그 앞, 2 = 그 뒤.
   보고 있는 동안에는 체크 · 추가를 해도 범위가 그대로고, 쪽 버튼을 누르거나 다른 화면에 다녀오면(LV=null) 다시 셈 */
let LV=null;
/* 역 탭 (12/27 승훈 "PO가 너무 밑이라 안 보임. 탭처럼 눌러서 왔다갔다", "공책 섹션 구분하는 색깔 플라스틱 느낌"): tb = 보고 있는 역. null 이면 그 쪽의 지금 역, 없으면 첫 역 */
let tb=null;
const liveR=c=>{const a=open(c.id).map(t=>t.st);return a.length?[Math.min(...a),Math.max(...a)]:[c.cur,c.cur]};
const pgOf=(id,st)=>{const c=S.cases.find(x=>x.id===id);if(!c)return 0;const [a,b]=liveR(c);return st<a?1:st>b?2:0};
function rng(c){const k=c.id+'|'+view;if(!LV||LV.k!==k)LV={k,r:liveR(c)};const [a,b]=LV.r;return [[a,b],[0,a-1],[b+1,8]]}
function mainR(){const c=C();if(!c){$('#hd').innerHTML='<span class="s">왼쪽 위 + 업체 추가하기를 눌러 업체와 PO를 적으면 노선도가 열립니다</span>';$('#board').innerHTML='';$('#qato').innerHTML='';return}
 const R=rng(c);if(!R[pg]||R[pg][0]>R[pg][1])pg=0;
 const [t0,t1]=R[pg];if(tb===null||tb<t0||tb>t1)tb=c.cur>=t0&&c.cur<=t1?c.cur:t0;const live=new Set(open(c.id).map(t=>t.st));
 const ah=new Set(open(c.id).filter(t=>t.st>c.cur).map(t=>t.st));
 const kind=i=>i<c.cur?'f':(i===c.cur?'c':(ah.has(i)?'a':'t'));
 $('#hd').innerHTML=`${hdT(c)}<span class="st">지금 ${N(c.cur)} ${ST[c.cur][0]}</span><span class="pgs">${[1,0,2].map(p=>{const [a,b]=R[p];return `<button class="pgb ${pg===p?'on':''}" data-pg="${p}" aria-pressed="${pg===p}"${a>b?' style="visibility:hidden" tabindex="-1"':''}>${a<b?(a+1)+'~'+(b+1):b+1}${p?'':'(현재)'}</button>`}).join('')}<button class="pgb edb ${edm?'on':''}" data-edm="1">${edm?'저장':'편집'}</button></span>`;
 let h='<div class="bh"><b>역</b><div>'+['번호','제목','내용','할 일','차례','기한','작성일',''].map(x=>`<b>${x}</b>`).join('')+'</div></div>';
 /* 왼쪽 = 그 쪽의 역 탭, 오른쪽 = 고른 역 하나 */
 let tabs='';
 for(let i=t0;i<=t1;i++){const k=kind(i),s=ST[i];
  tabs+=`<div class="tb ${k} ${i===tb?'on':''} ${live.has(i)||i===c.cur?'':'no0'}" role="tab" tabindex="0" aria-selected="${i===tb}" data-tb="${i}" title="${N(i)} ${s[0]} · ${s[1]}${k==='f'?' · 끝':k==='a'?' · 앞서 도는 일':''}"><i>${i+1}</i><b>${s[0]}</b>${k==='c'?'<span class="bd c">지금 여기</span>':''}</div>`}
 {const i=tb,k=kind(i);
  /* 왼쪽 = 역 이름, 오른쪽 = 적는 칸 → 할 일(끝난 것도 제자리) → 지난 기록 */
  let b=`<label class="add"><span>+</span><input data-a="${i}" placeholder="여기에 적고 Enter">${k==='c'?'':`<button class="mk" data-cur="${i}" title="이 PO의 지금 역을 ${N(i)} ${ST[i][0]}(으)로 바꾸기">지금 역으로</button>`}<button class="addn" data-addn="${i}">+ 기록</button></label>`;
  b+=grpR(S.tasks.filter(t=>t.c===c.id&&t.st===i));
  const notes=(c.notes&&c.notes[i])||[];
  if(notes.length)b+='<div class="frh">지난 기록</div>';
  b+=notes.map((n,j)=>`<div class="fr"><div class="no">${notes.length-j}</div>`+(edit&&edit.id==='n'+i+'_'+j?`<div class="fact ein" contenteditable="true" spellcheck="false" data-ph="기록 적기" data-note="${i}_${j}">${esc(n)}</div>`:`<div class="fact ec" data-note="${i}_${j}">${esc(n)}</div>`)+'</div>').reverse().join('');   // 최근 기록이 위
  h+=`<div class="lane"><div class="tbs" role="tablist">${tabs}</div><div class="pane"><div class="col ${k}" data-st="${i}">${b}</div></div></div>`}
 $('#board').innerHTML=h;
 $('#qato').innerHTML=`→ <b>${esc(nm(c))}</b> · ${N(c.cur)} ${ST[c.cur][0]}`}
function rpR(){const L=S.tasks.filter(t=>!t.dn&&S.cases.some(c=>c.id===t.c));
 const g={},ord=[];const key=t=>t.w==='me'?(t.due?'d:'+(iso(dv(t.due))||t.due):'d:') :'w:'+wOrg(t);
 L.forEach(t=>{const k=key(t);(g[k]=g[k]||[]).push(t)});
 const rank=k=>k==='w:un'?9.05e15:k==='w:in'?9.1e15:k==='w:cu'?9.2e15:k==='d:'?9e15:((dv(k.slice(2))||{getTime:()=>8.9e15}).getTime());
 $('#rp').innerHTML=Object.keys(g).sort((a,b)=>rank(a)-rank(b)).map(k=>{const me=k.startsWith('d:');const dd=k.slice(2);
  const lab=me?(dd?'기한 '+dueTxt(dd):'기한 없음'):({un:'답 기다리는 것 · 내부/고객사 안 고름',in:'내부 답 기다리는 것',cu:'고객사 답 기다리는 것'})[k.slice(2)];
  return `<div class="grp"><div class="gh"><span class="tg ${me?'me':''}">${me?'내 차례':(k==='w:un'?'대기':ORG[k.slice(2)])}</span><span style="${me&&urgent(dd)?'color:var(--me)':''}">${lab}</span><span class="c">${g[k].length}개</span></div>`+
  g[k].sort(newer).map((t,n)=>{const c=S.cases.find(x=>x.id===t.c);return `<div class="ri" data-go="${t.c}" data-gst="${t.st}"><div class="cb" data-d="${t.id}"></div><div><div class="t"><span class="rn">${n+1}.</span> ${esc(t.t)}</div>${par(t)?`<div class="cn">└ ${esc(par(t).t)}</div>`:''}<div class="cn">${esc(nm(c))} · ${N(t.st)} ${ST[t.st][0]}</div>${wSub(t)}</div><div class="w">${me&&!t.q?'':`<span class="who ${me?'me':''}" data-w="${t.id}" title="${wTip(t)}">${me?'쪼으기':'대기'}</span>`}</div></div>`}).join('')+'</div>'}).join('')||'<div class="note">안 끝난 일 없음</div>'}
function mapR(){const m=$('#map');let R=SL.tree(S.cases),co=selCo===null?null:R.find(x=>x.k===selCo);if(!co)selCo=null;const L=co?co.L:R.flatMap(x=>x.L),pno=new Map(R.flatMap((x,i)=>x.g.flatMap((G,j)=>G.map(({c},k)=>[c.id,(i+1)+'-'+(j+1)+(G.length>1?'-'+(k+1):'')]))));
 if(!L.length){m.innerHTML='<div class="note">아직 없습니다. 왼쪽 위 + 업체 추가하기를 눌러 업체와 PO를 적어 주세요. 여러 PC에서 같이 보려면 오른쪽 위 톱니바퀴에서 구글 로그인을 하세요.</div>';return}
 let h='<div class="mrow mhead"><div class="mn">'+(co?`<span class="hf" data-hco="1" title="누르면 고치기">${esc(co.n||'업체 확인 필요')}</span>`:'PO')+'</div>'+ST.map((s,i)=>`<div class="ms"><b>${N(i)} ${s[0]}</b></div>`).join('')+'<div class="mr">남은 일</div></div>';
 L.forEach(c=>{const p=SL.parts(c),op=open(c.id);const ah=new Set(op.filter(t=>t.st>c.cur).map(t=>t.st));
  const nd=d=>{const ds=op.filter(t=>t.w==='me'&&t.due).map(t=>dv(t.due)).filter(Boolean).sort((a,b)=>a-b)[0];return ds};
  const nx=nd();
  h+=`<div class="mrow" data-mc="${c.id}"><div class="mn" data-mgo="${c.id}" data-mst="${c.cur}"><div class="n">${pno.get(c.id)}. ${esc(SL.title(p))}</div><div class="s">${nb([co?'':p.co,p.rfq?'RFQ':'',p.sub].filter(Boolean).join(' · '))}</div><div class="now">지금 ${N(c.cur)} ${ST[c.cur][0]}</div></div>`;
  ST.forEach((s,i)=>{const k=i<c.cur?'f':(i===c.cur?'c':(ah.has(i)?'a':'t'));const O=op.filter(t=>t.st===i),L=O.filter(t=>!O.includes(par(t))).flatMap(t=>[t,...O.filter(k=>par(k)===t)]);
   const li=L.slice(0,4).map(t=>{const ur=t.w==='me'&&urgent(t.due);return `<div class="mt ${t.w==='me'?'me':''} ${O.includes(par(t))?'kid':''}">${noOf(t)}. ${esc(t.t)}${t.w!=='me'||t.q?` <span class="md">${t.q&&t.w==='me'?'쪼으기':'대기'}</span>`:''}${t.due?` <span class="md ${ur?'ur':''}">기한 ${esc(dueTxt(t.due))}</span>`:''}</div>`}).join('')+(L.length>4?`<div class="mt more">+${L.length-4}개 더</div>`:'');
   h+=`<div class="ms ${k} ${i===0?'first':''} ${i===8?'last':''}" data-mgo="${c.id}" data-mst="${i}"><div class="mline"><i>${i===c.cur?i+1:''}</i></div>${li}</div>`});
  h+=`<div class="mr"><div class="cnt">${chips(op)||'<span class="tg">없음</span>'}</div>${nx?`<div class="nx2 ${urgent(iso(nx))?'ur':''}">가장 빠른 기한 ${dueTxt(iso(nx))}</div>`:''}</div></div>`});
 m.innerHTML=h}
/* [오늘 임시] 탭 (12/29 10:30 승훈 "나는 이렇게 적는 게 편한 거 같은데, 탭 하나 만들어봐. 오늘 임시를 아예 풀 화면으로"):
 * 왼쪽 칸을 따로 하나 더 그리지 않고 그 칸(.td)을 통째로 가운데로 옮김 → 목록 · 적던 글 · 누르는 동작이 늘 하나. 왼쪽 업체 목록은 그대로 보이고(10:45 승훈 "리스트는 좌측에 나오게") 오른쪽 목록만 숨김 */
function viewR(){{const t=$('.td'),to=$(view==='today'?'.main':'.sl');if(t.parentElement!==to){const l=$('#tdl'),y=l.scrollTop;to.prepend(t);l.scrollTop=y}}document.body.dataset.v=view;document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('on',b.dataset.view===view));}
/* ───────── 출하 달력 (v53, 1/2 승훈 "출하 확정된 건들을 달력으로", "1/4 출하면 내가 적어도 2~3주전부터는 쪼아야한다는걸 알아야", "진짜 실용성있게") ─────────
 * 확정된 출하만 적는 곳(미확정 · 예정 표시는 일부러 안 만듦). 저장은 할 일(S.tasks)에 숨은 묶음으로 넣어 합치기 · 동기화 · 되돌리기를 그대로 씀:
 *  SH 출하 한 건 = 출하일(sd) 하나 × 업체(co) · 공장(fb) 하나. it = 나가는 장비 줄들 [{po 번호, n 품목, q 수량(숫자나 '1세트(3개)' 같은 글), tl 자리 번호, pn 품번, zx ZEX}] · ad 도착일(출하일과 섞지 말 것) · tr 운송 방법 · tm 운송 조건 · x 메모
 *  SK 확인할 것 한 줄(p = 출하 id). t 이름 · x 물어볼 말 · wh 누구에게 · off 출하일 며칠 전(0 당일, '' 날짜 없음) · dn/da 확인됨과 그날 · aq 물어본 날(ap 그 앞 것)
 *  SD 업체마다의 기본 순서(sp). 사람 이름은 코드에 안 적고 여기(가져오기 파일)에만
 * 물을 날은 저장하지 않고 늘 출하일에서 거꾸로 셈 → 출하일을 바꾸면 저절로 같이 옮겨짐 */
const SH='~ship',SK='~shk',SD='~shd',shIn=t=>t.c===SH||t.c===SK||t.c===SD;
const SHK=[['mk','제작 · 검사 끝','출하일에 맞게 나오는지',21],['ca','운송사 정해짐','고객사가 지정한 운송사가 어디인지',21],['dc','필수 서류 넘김','PO 등 서류 다 드렸는지',14],['iv','상업송장 등 서류 준비','송장 · 패킹 리스트 됐는지',7],['fi','운송사 최종 확인','정해진 운송사와 가져가는 날이 그대로인지',7],['fd','출하일 최종 확인','출하일이 그대로인지',7],['sh','실제 출하','장비가 실제로 나갔는지',0],['cr','CRM 출하 요청서','출하 확인하고 CRM 출하 요청서 올리기',0]];
const SHN={mk:'제작 · 검사',ca:'운송사',dc:'필수 서류',iv:'송장 등 서류',fi:'운송사 최종',fd:'출하일 최종',sh:'실제 출하',cr:'CRM 요청서'};
let shM=iso(new Date()).slice(0,7),shSel=null,shDr=null;   // 보는 달 · 고른 출하 · 새로 넣는 중인 날짜
const DAY=864e5,addD=(s,n)=>{const d=dv(s);if(!d)return'';d.setDate(d.getDate()+n);return iso(d)},difD=(a,b)=>Math.round((dv(a)-dv(b))/DAY),tdy=()=>iso(new Date());
const ships=()=>S.tasks.filter(t=>t.c===SH&&dv(t.sd)).sort((a,b)=>a.sd.localeCompare(b.sd)||String(a.co).localeCompare(String(b.co),'ko')||String(a.fb||'').localeCompare(String(b.fb||''),'ko'));
const shOf=k=>S.tasks.find(t=>t.c===SH&&String(t.id)===String(k.p)),offN=k=>k.off===''||k.off==null?null:+k.off,shQ=k=>{const s=shOf(k),o=offN(k);return s&&o!==null?addD(s.sd,-o):''};
const shKs=s=>{const r=k=>{const o=offN(k);return o===null?-1e6:o*10-(k.k==='cr'?2:k.k==='sh'?1:0)};return S.tasks.filter(t=>t.c===SK&&String(t.p)===String(s.id)).map((k,i)=>[k,i]).sort((a,b)=>r(b[0])-r(a[0])||a[1]-b[1]).map(a=>a[0])};
/* 나갔는지: [실제 출하]를 체크한 것. 그 줄을 지웠으면 출하일이 지난 것 */
const shOut=(s,K)=>{const k=(K||shKs(s)).find(k=>k.k==='sh');return k?!!k.dn:s.sd<tdy()};
/* 지금 물어볼 차례: 물을 날이 됐고 아직 확인 안 됨. 나간 뒤에는 CRM 요청서만. 운송사가 안 정해졌으면 [운송사 최종 확인]은 아직 안 물음 */
const shNow=(k,s,out)=>{const q=shQ(k);return !k.dn&&!!q&&q<=tdy()&&(k.k==='cr')===out&&!(k.k==='fi'&&S.tasks.some(x=>x.c===SK&&x.k==='ca'&&!x.dn&&String(x.p)===String(k.p)))};
/* 좁은 칸에서 긴 업체 이름은 적어 두신 부르는 말 가운데 짧은 영어 대문자로 */
const coT=n=>{const v=coS(n);if(v.length<9)return v;const t=alL().find(t=>SL.key(t.t)===SL.key(String(n)));return t&&alW(t.x).find(w=>/^[A-Z]{2,6}$/.test(w))||v},shNm=s=>[coT(s.co),s.fb].filter(Boolean).join(' '),offT=o=>o===null?'날짜 없음':o===0?'출하 당일':o<0?-o+'일 뒤':o%7?o+'일 전':o/7+'주 전',leftT=d=>{const n=difD(d,tdy());return n>0?n+'일 남음':n?-n+'일 지남':'오늘'};
const shIt=s=>Array.isArray(s.it)?s.it:[],qN=v=>{const m=/^\s*([\d,]+)\s*$/.exec(String(v==null?'':v));return m?+m[1].replace(/,/g,''):null};
/* 같은 것끼리 더함. 숫자는 숫자끼리, '1세트(3개)' 같은 글은 세트 수와 개수를 각각 더함 */
const qSum=L=>{let n=0,a=0,b=0,o=[];L.forEach(v=>{const q=qN(v),m=/^\s*(\d+)\s*세트\s*\(\s*(\d+)\s*개\s*\)\s*$/.exec(String(v||''));if(q!==null)n+=q;else if(m){a+=+m[1];b+=+m[2]}else if(String(v||'').trim())o.push(String(v).trim())});return [n?n+'대':'',a?`${a}세트(${b}개)`:'',...o].filter(Boolean)};
const shSum=s=>shSu(s).join(' · '),shSu=s=>{const M=new Map();shIt(s).forEach(i=>{const n=String(i.n||'').trim();if(n)(M.get(n)||M.set(n,[]).get(n)).push(i.q)});return [...M].map(([n,L])=>[n,qSum(L).join(' + ')].filter(Boolean).join(' '))};
const shTp=co=>{const k=SL.key(coS(co));return k?S.tasks.find(t=>t.c===SD&&SL.key(coS(t.t))===k):null},shBase=co=>{const t=shTp(co);return t&&Array.isArray(t.sp)&&t.sp.length?t.sp:SHK.map(([k,t,x,off])=>({k,t,x,wh:'',off}))};
const shId=()=>{let n=uid();while(S.tasks.some(t=>String(t.id)===String(n)))n++;return n},shMk=(c,o)=>Object.assign({id:shId(),c,st:0,w:'me',t:'',x:'',nx:'',due:'',fx:0,src:'',dn:false,cd:tdy()},o);
const shPp=co=>{const A=[],put=v=>{v=String(v||'').trim();if(v&&!A.includes(v))A.push(v)},k=SL.key(coS(co));const t=shTp(co);if(t)(t.sp||[]).forEach(x=>put(x.wh));S.tasks.filter(t=>t.c===SK).sort((a,b)=>{const f=x=>{const s=shOf(x);return s&&SL.key(coS(s.co))===k?0:1};return f(a)-f(b)}).forEach(t=>put(t.wh));S.tasks.filter(t=>t.c===SD).forEach(t=>(t.sp||[]).forEach(x=>put(x.wh)));return A};
/* 넣기 · 지우기 · 고치기 */
function shAdd(co,sd){snap();const s=shMk(SH,{co,sd,ad:'',fb:'',tr:'',tm:'',it:[{po:'',n:'',q:''}]});S.tasks.push(s);shBase(co).forEach(b=>S.tasks.push(shMk(SK,{p:s.id,k:b.k||'',t:b.t,x:b.x||'',wh:b.wh||'',off:b.off})));shDr=null;shSel=String(s.id);shM=sd.slice(0,7);render();const e=document.querySelector(`#ship [data-sf="${s.id}|fb"]`);if(e)e.focus({preventScroll:true})}
function shDel(id){const s=T(id);if(!s)return;const n=shNm(s);snap();S.tasks=S.tasks.filter(t=>t!==s&&!(t.c===SK&&String(t.p)===String(id)));shSel=null;render();toastMsg(`${md(dv(s.sd))} ${n} 출하를 삭제했습니다. 되돌리기 Ctrl+Z`)}
function shMove(id,v){const s=T(id);if(!s||s.sd===v)return;snap();s.sd=v;shSel=String(id);if(view==='ship')shM=v.slice(0,7);render();toastMsg(`출하일을 ${dueTxt(v)}로 바꿨습니다. 물어볼 날도 함께 옮겼습니다. 되돌리기 Ctrl+Z`)}
function shTick(k){snap();k.dn=!k.dn;if(k.dn)k.da=tdy();else delete k.da;render()}
function shAsk(L){if(!L.length)return;const d=tdy(),all=L.every(k=>k.aq===d);snap();L.forEach(k=>{if(all){if(k.ap)k.aq=k.ap;else delete k.aq;delete k.ap}else if(k.aq!==d){if(k.aq)k.ap=k.aq;k.aq=d}});render()}
/* 적는 칸(data-sf="id|칸"). 저장은 칸을 떠날 때 · Enter. 누르던 단추가 사라지지 않게 그리기는 누름이 끝난 뒤 */
let shMv=0,shT=0;const shLater=()=>{clearTimeout(shT);shT=setTimeout(()=>{if(ptr||dragging)shLater();else if(view==='ship')render()},60)};
const shGet=key=>{const [id,f]=key.split('|'),t=T(id);if(!t)return null;const m=/^it\.(\d+)\.(\w+)$/.exec(f);return {t,f,m,v:String((m?(shIt(t)[+m[1]]||{})[m[2]]:t[f])||'')}};
function shSet(e){const o=shGet(e.dataset.sf);if(!o)return;const v=e.tagName==='TEXTAREA'?e.value.replace(/\s+$/,''):e.value.replace(/\s+/g,' ').trim();if(v===o.v)return;if(o.f==='t'&&!v){e.value=o.v;return}snap();if(o.m){const A=shIt(o.t).map(x=>Object.assign({},x));A[+o.m[1]]=Object.assign({},A[+o.m[1]],{[o.m[2]]:v});o.t.it=A}else o.t[o.f]=v;save();shLater()}
const sI=(key,ph,cls,need)=>{const o=shGet(key),v=o?o.v:'';return `<span class="si${cls?' '+cls:''}${need&&!v?' need':''}"><input data-sf="${key}" value="${esc(v)}" placeholder="${ph}" title="${esc(v||ph)}" aria-label="${ph}" autocomplete="off" spellcheck="false"></span>`};
/* 고르는 작은 목록: 누른 단추 바로 아래. inp = 목록에 없는 것을 직접 적는 칸 */
function shMenu(b,L,cur,ok,inp){closeCM();const r=b.getBoundingClientRect(),m=document.createElement('div');m.id='cm';m.className='tmw';
 m.innerHTML=`<div class="tm cp" role="menu">${L.map(([k,n,s],i)=>`<button type="button" class="tm-i${k===cur?' on':''}" data-i="${i}"><span class="tm-t">${esc(n)}</span>${s?`<span class="tm-n">${esc(s)}</span>`:''}</button>`).join('')}${inp?`<input class="sm-i" placeholder="${inp}" aria-label="${inp}" autocomplete="off">`:''}</div>`;document.body.appendChild(m);
 const q=m.firstChild,I=q.querySelector('input');q.style.left=Math.max(8,Math.min(r.left,innerWidth-q.offsetWidth-8))+'px';q.style.top=(r.bottom+4+q.offsetHeight>innerHeight-8?Math.max(8,r.top-4-q.offsetHeight):r.bottom+4)+'px';
 q.addEventListener('click',e=>{const x=e.target.closest('.tm-i');if(!x)return;e.stopPropagation();closeCM();ok(L[+x.dataset.i][0],b)});
 if(I){I.addEventListener('keydown',e=>{if(e.isComposing||e.keyCode===229||e.key!=='Enter')return;e.preventDefault();const v=I.value.replace(/\s+/g,' ').trim();if(v){closeCM();ok(v,b)}});I.focus({preventScroll:true})}}
/* ── 화면 ── */
const shI=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
function shipR(){const X=$('#ship');if(view!=='ship'){if(X.innerHTML)X.innerHTML='';return}
 const a=document.activeElement,ak=a&&X.contains(a)&&a.dataset.sf,av=ak?[a.value,a.selectionStart,a.selectionEnd]:null,sc=['.sh-g','.sh-p'].map(q=>{const e=X.querySelector(q);return e?e.scrollTop:0}),wasId=X.dataset.id;
 const A=ships(),t0=tdy();let s=A.find(x=>String(x.id)===String(shSel));if(!s){s=A.find(x=>!shOut(x)&&x.sd>=t0)||A.find(x=>!shOut(x))||A[A.length-1]||null;shSel=s?String(s.id):null}
 const [y,m]=shM.split('-').map(Number),f=new Date(y,m-1,1),st=iso(new Date(y,m-1,1-f.getDay())),wks=Math.ceil((f.getDay()+new Date(y,m,0).getDate())/7),by=new Map(),mk=new Map();
 A.forEach(x=>(by.get(x.sd)||by.set(x.sd,[]).get(x.sd)).push(x));if(s&&!shDr)shKs(s).forEach(k=>{const q=shQ(k);if(q&&q!==s.sd)(mk.get(q)||mk.set(q,[]).get(q)).push(k)});
 let g='';for(let i=0;i<wks*7;i++){const d=addD(st,i),o=dv(d);g+=`<div class="sh-d${d.slice(0,7)!==shM?' ot':''}${d===t0?' tdy':''}${i%7===0?' sun':i%7===6?' sat':''}${shDr===d?' dr':''}" data-day="${d}"><div class="sh-n"><b>${o.getDate()===1||!i?md(o):o.getDate()}</b><i title="이날 출하 추가하기">+</i></div>${(by.get(d)||[]).map(x=>shChip(x,s)).join('')}${(mk.get(d)||[]).map(k=>`<div class="sh-m${k.dn?' ok':shNow(k,s,shOut(s))?' nw':''}" title="${esc(shNm(s))} 출하 ${offT(offN(k))} · ${esc(k.t)}">${esc(SHN[k.k]&&k.t===SHK.find(z=>z[0]===k.k)[1]?SHN[k.k]:k.t)}</div>`).join('')}</div>`}
 const U=A.filter(x=>!shOut(x)),po=new Set(U.flatMap(x=>shIt(x).map(i=>String(i.po||'').trim()).filter(Boolean))).size;
 shMv=1;X.innerHTML=`<div class="sh-h"><div class="sh-t"><b>출하 달력</b><span>${A.length?`남은 출하 ${U.length}건${po?` · PO ${po}개`:''}`:'확정된 출하만 적습니다'}</span></div><div class="sh-v"><button type="button" data-mv="-1" aria-label="이전 달">${shI('M15 5l-7 7 7 7')}</button><b>${y}년 ${m}월</b><button type="button" data-mv="1" aria-label="다음 달">${shI('M9 5l7 7-7 7')}</button><button type="button" class="sh-o" data-mv="0"${shM===t0.slice(0,7)?' disabled':''}>이번 달</button></div><button type="button" class="sh-a" data-new="1">+ 출하 추가하기</button></div>
 <div class="sh-b"><div class="sh-g"><div class="sh-w">${[...'일월화수목금토'].map(w=>`<span>${w}</span>`).join('')}</div><div class="sh-gr">${g}</div></div><div class="sh-p">${shDr?shNew():s?shPan(s):'<div class="sh-0"><b>아직 적으신 출하가 없습니다</b>달력에서 출하일을 누르시고 업체를 고르시면,<br>언제 누구에게 무엇을 물어볼지 자동으로 채워집니다.</div>'}</div></div>`;
 shMv=0;X.dataset.id=shDr?'':shSel||'';X.querySelector('.sh-g').scrollTop=sc[0];if(wasId===X.dataset.id)X.querySelector('.sh-p').scrollTop=sc[1];
 if(ak){const e=X.querySelector(`[data-sf="${ak}"]`);if(e){e.value=av[0];e.focus({preventScroll:true});try{e.setSelectionRange(av[1],av[2])}catch(x){}}}}
function shChip(x,s){const K=shKs(x),out=shOut(x,K),n=K.filter(k=>k.dn).length,hot=!out&&K.some(k=>shNow(k,x,out)&&k.aq!==tdy())&&difD(x.sd,tdy())<=7,sm=shSum(x);
 return `<div class="sh-c${s===x&&!shDr?' on':''}${out?' out':''}" role="button" tabindex="0" draggable="true" data-sh="${x.id}" title="${esc(shNm(x))} 출하${sm?'\n'+esc(sm):''}\n확인된 것 ${n} / ${K.length}"><b>${hot?'<em></em>':''}${esc(shNm(x))}</b>${(L=>L.slice(0,L.length>4?3:4).map(v=>`<span>${esc(v)}</span>`).join('')+(L.length>4?`<span>외 ${L.length-3}가지</span>`:''))(shSu(x))}<div class="sh-r"><u>${K.map(k=>`<i${k.dn?' class="k"':''}></i>`).join('')}</u><small>${out?'출하됨':n+'/'+K.length}</small></div></div>`}
function shNew(){const A=coAll();return `<div class="sh-ph"><div><b>${dueTxt(shDr)} 출하 추가하기</b><span>다른 날이면 달력에서 그 날짜를 누르세요</span></div><button type="button" class="sh-x" data-cancel="1">취소</button></div><div class="sh-s">업체를 고르세요</div><div class="sh-co">${A.map((o,i)=>`<button type="button" data-nc="${i}">${i+1}. ${esc(o.n)}</button>`).join('')}</div><span class="si nw"><input id="shco" placeholder="${A.length?'목록에 없으면 업체 이름을 적고 Enter':'업체 이름을 적고 Enter'}" autocomplete="off"></span>`}
function shPan(s){const K=shKs(s),out=shOut(s,K),n=K.filter(k=>k.dn).length,I=shIt(s),id=s.id,tot=qSum(I.map(i=>i.q)).join(' + '),J=L=>JSON.stringify(L.map(k=>[k.k||'',k.t,k.x||'',k.wh||'',offN(k)])),df=J(K)!==J(shBase(s.co)),now=K.filter(k=>shNow(k,s,out)).length;
 const dt=(f,ph)=>`<button type="button" class="sh-dt${s[f]?'':' e'}" data-dt="${f}">${s[f]?esc(dueTxt(s[f])):ph}</button>`;
 return `<div class="sh-ph"><div><b>${esc(shNm(s)||'업체 없음')}</b><span class="${!out&&difD(s.sd,tdy())<=7?'hot':''}">${out?'출하됨':'출하까지 '+leftT(s.sd)}</span></div><button type="button" class="sh-x" data-del1="1" title="이 출하 삭제하기 (Ctrl+Z로 되살림)">삭제하기</button></div>
 <div class="sh-f"><label>출하일</label>${dt('sd','날짜 고르기')}<label>도착일</label>${dt('ad','날짜 고르기')}<label>업체</label><button type="button" class="sh-dt" data-co1="1">${esc(s.co||'고르기')}</button><label>공장 · 납품처</label>${sI(id+'|fb','적기')}<label>운송 방법</label>${sI(id+'|tr','적기')}<label>운송 조건</label>${sI(id+'|tm','적기')}</div>
 <div class="sh-s">확인할 것 <b>${n} / ${K.length}</b><i>체크 안 된 것은 아직 확인 안 됨</i>${now?`<em>지금 물을 것 ${now}</em>`:''}</div><div class="sh-k">${K.map((k,i)=>shRow(k,i+1,s,out)).join('')}</div>
 <div class="sh-l"><button type="button" data-addk="1">+ 확인할 것 추가하기</button>${s.co&&df?`<button type="button" data-base="1" title="다음에 ${esc(coS(s.co))} 출하를 추가하시면 이 순서와 담당자로 채워집니다">이 순서를 ${esc(coS(s.co))} 기본으로 저장하기</button>`:''}</div>
 <div class="sh-s">나가는 장비</div><div class="sh-i"><div class="sh-ir h0"><span>번호</span><span>PO 번호</span><span>품목</span><span>수량</span><span></span></div>${I.map((x,i)=>{const p=id+'|it.'+i+'.';return `<div class="sh-ir"><span>${i+1}</span>${sI(p+'po','PO 적기','',1)}${sI(p+'n','품목 적기','',1)}${sI(p+'q','수량','q',1)}<button type="button" class="sh-rx" data-dit="${i}" title="이 줄 삭제하기" aria-label="이 줄 삭제하기">✕</button><div class="sh-i2"><label>자리</label>${sI(p+'tl','적기')}<label>품번</label>${sI(p+'pn','적기')}<label>ZEX</label>${sI(p+'zx','적기')}</div></div>`}).join('')}${I.length>1&&tot?`<div class="sh-ir sum"><span></span><span>합계</span><span>${esc(tot)}</span></div>`:''}</div>
 <div class="sh-l"><button type="button" data-addi="1">+ 장비 추가하기</button></div>
 <div class="sh-s">메모</div><textarea class="sh-tx" data-sf="${id}|x" placeholder="적기" aria-label="메모" rows="2">${esc(s.x||'')}</textarea>`}
function shRow(k,no,s,out){const q=shQ(k),nw=shNow(k,s,out),d=tdy();
 return `<div class="sh-kr${k.dn?' ok':nw?' nw':''}" data-k="${k.id}"><span class="no">${no}</span><button type="button" class="ck" data-tick="${k.id}" role="checkbox" aria-checked="${!!k.dn}" title="${k.dn?'확인 취소하기':'확인됨으로 표시하기'}">${k.dn?'✓':''}</button>${sI(k.id+'|t','이름','t')}<button type="button" class="sh-of" data-off="${k.id}" title="누르면 언제 물어볼지 바꾸기">${q?esc(dueTxt(q)):''}<small>${k.k==='cr'&&offN(k)===0?'출하 뒤':offT(offN(k))}</small></button><button type="button" class="sh-rx" data-dk="${k.id}" title="이 줄 삭제하기" aria-label="이 줄 삭제하기">✕</button>
 <div class="sh-k2"><button type="button" class="wh${k.wh?'':' need'}" data-wh="${k.id}" title="누르면 물어볼 사람 바꾸기">${esc(k.wh||'누구에게')}</button>${sI(k.id+'|x','물어볼 내용 적기','x')}${k.dn?`<span class="sh-st">${k.da?md(dv(k.da))+' ':''}확인됨</span>`:`<button type="button" class="sh-aq${k.aq===d?' on':''}" data-aq="${k.id}" title="오늘 물어봤으면 누르세요">${k.aq?md(dv(k.aq))+' 물어봄':'물어봤음'}</button>`}</div>${k.src?`<div class="sh-sr">${esc(k.src)}</div>`:''}</div>`}
/* ── [오늘 일정] 맨 위 판: 오늘 누구에게 무엇을 물을지. 같은 사람에게 같은 것을 묻는 출하는 한 줄로 모음(전화 한 통에 다 묻게).
 * 오늘 확인한 것은 그날은 제자리에 체크된 채로 둠(12/27 "체크하면 제자리에") */
function shToday(){const d=tdy(),G=new Map();let nx='';
 ships().forEach(s=>{const K=shKs(s),out=shOut(s,K);K.forEach(k=>{const q=shQ(k);if(!q)return;if(!k.dn&&!out&&k.k!=='cr'&&q>d&&(!nx||q<nx))nx=q;if(!(shNow(k,s,out)||k.dn&&k.da===d&&q<=d))return;const w=k.wh||'',x=k.x||k.t,i=w+'\n'+x;(G.get(i)||G.set(i,{w,x,L:[]}).get(i)).L.push([k,s])})});
 if(!G.size)return'';const P=new Map();G.forEach(r=>(P.get(r.w)||P.set(r.w,[]).get(r.w)).push(r));let no=0,left=0;
 const h=[...P].map(([w,R])=>`<div class="sq-p"><div class="sq-w${w?'':' need'}"><b>${esc(w||'누구에게 물을지 안 적음')}</b></div><div>${R.map(r=>{const o=r.L.filter(([k])=>!k.dn).map(a=>a[0]),as=o.length&&o.every(k=>k.aq===d),la=o.map(k=>k.aq||'').filter(Boolean).sort().pop();if(o.length&&!as)left++;
  return `<div class="sq-r${!o.length?' dn':as?' as':''}"><span class="no">${++no}</span><span class="sq-x">${esc(r.x)}</span><span class="sq-c">${r.L.map(([k,s])=>{const n=difD(s.sd,d);return `<span class="sq-i${k.dn?' dn':''}"><button type="button" class="ck" data-tick="${k.id}" role="checkbox" aria-checked="${!!k.dn}" title="${k.dn?'확인 취소하기':'확인됐으면 누르세요'}">${k.dn?'✓':''}</button><button type="button" class="sq-g" data-gs="${s.id}" title="출하 달력에서 보기">${md(dv(s.sd))} ${esc(shNm(s))} <small class="${n<=7&&!k.dn?'hot':''}">${leftT(s.sd)}</small></button></span>`}).join('')}</span><span class="sq-a">${o.length?`<button type="button" class="sh-aq${as?' on':''}" data-aq="${o.map(k=>k.id).join()}" title="${as?'다시 누르면 취소됩니다':'오늘 물어봤으면 누르세요'}">${as?'오늘 물어봄':'물어봤음'}</button>${!as&&la?`<small>${md(dv(la))} 물어봄, 답 없음</small>`:''}`:''}</span></div>`}).join('')}</div></div>`).join('');
 return `<section class="td-pn sq" aria-label="출하 때문에 오늘 물어볼 것"><div class="td-ph"><div class="td-s">출하 쪼기 <b>${left}</b>${nx?`<i>다음에 물어볼 날 ${dueTxt(nx)}</i>`:''}</div><button type="button" class="sq-v" data-gv="1">출하 달력 보기</button><div class="sq-h"><span>누구에게</span><span>번호</span><span>물어볼 것</span><span>출하일 · 확인되면 체크</span><span>물어본 날</span></div></div>${h}</section>`}
{const X=$('#ship'),day=e=>{const d=e.target.closest('[data-day]');return d?d.dataset.day:''};
 const go=id=>{shDr=null;shSel=String(id);render()};
 document.addEventListener('click',e=>{const q=e.target.closest&&e.target.closest('[data-tick],[data-aq],[data-gs],[data-gv]');if(!q||!q.closest('#ship,#tdl'))return;e.stopPropagation();const D=q.dataset;
  if(D.tick){const k=T(D.tick);if(k)shTick(k)}else if(D.aq)shAsk(D.aq.split(',').map(T).filter(Boolean));
  else{if(D.gs){const s=T(D.gs);if(!s)return;shSel=D.gs;shM=s.sd.slice(0,7)}shDr=null;view='ship';render()}});
 X.addEventListener('click',e=>{const t=e.target.closest('button,[data-sh]'),D=t?t.dataset:{},s=T(shSel);
  if(!t){const d=e.target.closest('.sh-m')?'':day(e);if(d){shDr=d;render()}return}
  if(D.sh){go(D.sh);return}
  if(D.mv!==undefined){if(D.mv==='0')shM=tdy().slice(0,7);else{const [y,m]=shM.split('-').map(Number);shM=iso(new Date(y,m-1+ +D.mv,1)).slice(0,7)}render();return}
  if(D.new){shDr=shM===tdy().slice(0,7)?tdy():shM+'-01';render();return}
  if(D.cancel){shDr=null;render();return}
  if(D.nc!==undefined){const o=coAll()[+D.nc];if(o)shAdd(o.n,shDr);return}
  if(!s)return;
  if(D.del1)shDel(s.id);
  else if(D.dt)openDP(s.id,t,D.dt);
  else if(D.co1)shMenu(t,coAll().map(o=>[o.n,o.n]),s.co,v=>{const s=T(shSel);if(s&&v!==s.co){snap();s.co=v;render()}},'새 업체 이름을 적고 Enter');
  else if(D.wh)shMenu(t,shPp(s.co).map(n=>[n,n]),(T(D.wh)||{}).wh,v=>{const k=T(D.wh);if(k&&v!==k.wh){snap();k.wh=v;render()}},'이름과 직함을 적고 Enter');
  else if(D.off)shMenu(t,[28,21,14,10,7,5,3,1,0].map(n=>[n,offT(n),dueTxt(addD(s.sd,-n))]).concat([['dp','달력에서 고르기'],['','날짜 없음']]),offN(T(D.off)),(v)=>{const k=T(D.off);if(!k)return;if(v==='dp'){openDP(k.id,document.querySelector(`#ship [data-off="${k.id}"]`),'qd');return}if(k.off!==v){snap();k.off=v;render()}});
  else if(D.dk){snap();S.tasks=S.tasks.filter(x=>String(x.id)!==D.dk);render()}
  else if(D.addk){snap();const k=shMk(SK,{p:s.id,k:'',t:'새로 확인할 것',wh:'',off:7});S.tasks.push(k);render();const e=X.querySelector(`[data-sf="${k.id}|t"]`);if(e){e.focus();e.select()}}
  else if(D.base){snap();const sp=shKs(s).map(k=>({k:k.k||'',t:k.t,x:k.x||'',wh:k.wh||'',off:offN(k)===null?'':offN(k)})),b=shTp(s.co);if(b)b.sp=sp;else S.tasks.push(shMk(SD,{t:s.co,sp,dn:true}));render();toastMsg(`${coS(s.co)} 출하를 새로 추가하시면 이 순서로 채워집니다`)}
  else if(D.addi){snap();const L=shIt(s),z=L[L.length-1];s.it=L.concat([{po:z&&z.po||'',n:'',q:''}]);render();const e=X.querySelector(`[data-sf="${s.id}|it.${s.it.length-1}.n"]`);if(e)e.focus()}
  else if(D.dit!==undefined){snap();s.it=shIt(s).filter((_,i)=>i!==+D.dit);render()}});
 X.addEventListener('focusout',e=>{if(!shMv&&e.target.dataset.sf&&e.target.isConnected)shSet(e.target)});
 X.addEventListener('keydown',e=>{const t=e.target;if(e.isComposing||e.keyCode===229)return;
  if(t.id==='shco'){if(e.key==='Enter'){e.preventDefault();const v=t.value.replace(/\s+/g,' ').trim();if(v)shAdd((coIs(v)||{n:v}).n,shDr)}return}
  if(t.dataset.sf){if(e.key==='Enter'&&!(t.tagName==='TEXTAREA'&&(e.shiftKey||e.altKey))){e.preventDefault();t.blur()}else if(e.key==='Escape'){const o=shGet(t.dataset.sf);if(o)t.value=o.v;t.blur()}return}
  if((e.key==='Enter'||e.key===' ')&&t.dataset.sh){e.preventDefault();go(t.dataset.sh)}});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&shDr&&view==='ship'&&!document.getElementById('cm')&&!document.getElementById('vbox')){shDr=null;render()}});
 /* 달력에서 끌어서 출하일 바꾸기 */
 let dg='';const off=()=>X.querySelectorAll('.ov').forEach(e=>e.classList.remove('ov'));
 X.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('[data-sh]');if(!c)return;dg=c.dataset.sh;dragging=true;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain','')});
 X.addEventListener('dragover',e=>{const c=e.target.closest('[data-day]');if(!dg||!c)return;e.preventDefault();if(!c.classList.contains('ov')){off();c.classList.add('ov')}});
 X.addEventListener('drop',e=>{const d=day(e);if(!dg||!d)return;e.preventDefault();const i=dg;dg='';dragging=false;off();shDr=null;shMove(i,d)});
 X.addEventListener('dragend',()=>{dg='';dragging=false;off()})}
/* ───────── 뒤로 가기 = 바로 전 화면 (12/27 승훈 "어떤 창을 켜든 뭐하든 바로 전화면으로 돌아오게") ─────────
 * 화면(보기 · 업체 · 노선도 · 쪽)이 바뀌거나 창(톱니 · 달력 · 내역)이 뜰 때마다 브라우저 방문 기록에 한 칸. 주소는 안 바뀜.
 * 창을 ✕ · Esc 로 닫으면 그 칸은 빈 칸(dup) → 다음 화면이 그 자리를 쓰고, 뒤로 가기 때는 건너뜀. 지워진 노선도도 건너뜀 */
let HC=null,hOff=1,hKey=0,DP=null;
const scr=()=>JSON.stringify(view==='today'?['today']:view==='ship'?['ship',shM,shSel]:view==='all'?['all',selCo]:['case',(C()||{}).id||'',pg,tb]);
const popNow=()=>{const b=document.getElementById('vbox');if(b)return b.dataset.lock?'':'box';if(DP&&DP.el.classList.contains('on'))return 'dp';if(WB)return 'wb';const m=document.getElementById('gmenu');return m&&m.classList.contains('on')?'gear':''};
const scY=()=>['.main','.sl-sc'].map(q=>{const e=$(q);return e?e.scrollTop:0}).concat(scrollY);
const toY=y=>{if(!y)return;['.main','.sl-sc'].forEach((q,i)=>{const e=$(q);if(e)e.scrollTop=y[i]});scrollTo(0,y[2])};
function hSet(o,push){HC=Object.assign({sr:1,p:'',dup:0},o);try{history[push?'pushState':'replaceState'](HC,'')}catch(e){}}
function hist(y){if(hOff)return;const k=scr(),p=popNow();if(k===HC.k&&p===HC.p)return;
 if(k===HC.k){if(p&&!HC.p&&!HC.dup)hSet({i:HC.i+1,k,p},1);else hSet({i:HC.i,k,p,dup:p?0:1});return}
 if(HC.p||HC.dup||hKey)hSet({i:HC.i,k,p});else{hSet(Object.assign({},HC,{y:y||scY()}));hSet({i:HC.i+1,k,p},1)}}
function hGo(t){let a;try{a=JSON.parse(t.k)}catch(e){return false}
 if(a[0]==='today')view='today';
 else if(a[0]==='ship'){view='ship';shM=a[1];shSel=a[2];shDr=null}
 else if(a[0]==='all'){if(a[1]!==null&&!SL.tree(S.cases).some(x=>x.k===a[1]))return false;view='all';selCo=a[1]}
 else{if(a[1]&&!S.cases.some(c=>c.id===a[1]))return false;view='case';if(a[1])S.sel=a[1];pg=a[2];tb=a[3]===undefined?null:a[3];LV=null}
 edit=null;render();toY(t.y);return true}
addEventListener('popstate',e=>{const t=e.state;if(!t||!t.sr||!HC)return;const was=HC,had=popNow(),d=t.i<was.i?-1:1;hOff=1;
 closeGear();closeDP();closeWB(1);{const b=document.getElementById('vbox');if(b&&!b.dataset.lock&&b.off)b.off()}
 let ok=true;const same=t.k===scr();if(same){if(inlEnd||edit){edit=null;render()}ok=!!had&&!t.p}else ok=hGo(t);
 HC=t;hOff=0;if(!ok)history.go(d)});
function hInit(){try{history.scrollRestoration='manual'}catch(e){}const t=history.state,n=(performance.getEntriesByType('navigation')[0]||{}).type;hOff=1;if(t&&t.sr&&n==='back_forward')hGo(t);hOff=0;hSet({i:t&&t.sr?t.i:0,k:scr()})}
/* 최근에 쓴 것이 위 (12/27 승훈): 작성일 → 쓴 시각 순. 가져온 일은 쓴 시각이 없어 같은 날 안에서는 원래 순서대로 뒤에 */
const wAt=t=>{const n=Number(t.id);return n>1e14&&n<1e16?n:0},newer=(a,b)=>(b.cd||'').localeCompare(a.cd||'')||wAt(b)-wAt(a);
/* 버전 18 까지 아래로 쌓인 할 일을 한 번만 최근 순으로 바꿈. 그 뒤로는 새 일이 맨 위에 들어가고, 끌어서 바꾼 순서는 그대로 둠 */
function ordOnce(){if(LS.get('sr_newest',0))return;LS.set('sr_newest',1);const b=S.tasks.map(t=>t.id).join();S.tasks.sort(newer);if(S.tasks.map(t=>t.id).join()!==b)dirty=true}
function render(){const y0=scY();if(inlEnd)inlEnd(1);S.tasks.forEach(t=>{if(!t.cd)t.cd=cdOf(t)});ordOnce();save();needR=0;rDay=new Date().getDate();viewR();todayR();sideR();mainR();if(view==='all')mapR();shipR();rpR();bind();hist(y0);
 const e=document.querySelector('.ein');if(e){e.focus({preventScroll:cAt>=0});const r=document.createRange(),n=e.firstChild;r.selectNodeContents(e);if(cAt>=0&&n&&n.nodeType===3){r.setStart(n,Math.min(cAt,n.length));r.collapse(true)}else r.collapse(false);cAt=-1;const s=getSelection();s.removeAllRanges();s.addRange(r)}
 const di=document.querySelector('[data-due]');if(di){di.focus();di.select()}}
const T=id=>S.tasks.find(x=>x.id==id);
/* 누른 글자 자리에 커서가 놓이게: 누른 곳의 글자 순번 */
let cAt=-1;
function caretAt(ev,e){cAt=-1;let n,o;if(document.caretPositionFromPoint){const c=document.caretPositionFromPoint(ev.clientX,ev.clientY);if(c){n=c.offsetNode;o=c.offset}}else if(document.caretRangeFromPoint){const c=document.caretRangeFromPoint(ev.clientX,ev.clientY);if(c){n=c.startContainer;o=c.startOffset}}
 if(n&&n.nodeType===3&&n.parentNode===e)cAt=o}
function bind(){
 document.querySelectorAll('.ein').forEach(e=>e.addEventListener('paste',ev=>{ev.preventDefault();const t=(ev.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,t)}));
 document.querySelectorAll('#hd [data-hf]').forEach(e=>e.onclick=()=>{const c=C(),f=e.dataset.hf;inl(e,fval(SL.parts(c),f),FPH[f],v=>{setF(c.id,f,v);render()})});
 {const e=document.querySelector('[data-hco]');if(e)e.onclick=()=>edCo(e,selCo)}
 document.querySelectorAll('[data-d]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();snap();const t=T(e.dataset.d);if(t.c===TD)tdDn(t);else t.dn=!t.dn;render()});
 document.querySelectorAll('[data-w],[data-ws]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();wGo(e.dataset.w||e.dataset.ws,e,!e.dataset.w)});
 document.querySelectorAll('[data-wo]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();const t=T(e.dataset.wo);if(!t||t.dn||t.w==='me')return;snap();if(t.wu){t.w='cu';delete t.wu}else t.w=t.w==='cu'?'in':'cu';render()});
 document.querySelectorAll('[data-del]').forEach(e=>e.onclick=()=>{snap();const k=T(e.dataset.del);kids(k).forEach(x=>delete x.p);S.tasks=S.tasks.filter(t=>t!==k);render()});
 document.querySelectorAll('[data-pg]').forEach(e=>e.onclick=()=>{pg=+e.dataset.pg;LV=null;tb=null;render()});
 document.querySelectorAll('[data-tb]').forEach(e=>{const go=()=>{const n=+e.dataset.tb;if(n===tb)return;tb=n;edit=null;render();$('.main').scrollTop=0};e.onclick=go;e.onkeydown=ev=>{if(ev.target===e&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();go();const x=document.querySelector(`[data-tb="${tb}"]`);if(x)x.focus()}}});
 document.querySelectorAll('[data-edm]').forEach(e=>e.onclick=()=>{edm=!edm;render()});
 document.querySelectorAll('[data-cur]').forEach(e=>e.onclick=ev=>{ev.preventDefault();snap();C().cur=+e.dataset.cur;render()});
 document.querySelectorAll('[data-view]').forEach(e=>e.onclick=()=>{view=e.dataset.view;selCo=null;shDr=null;tb=null;render();if(view==='today')$('#tdi').focus({preventScroll:true})});
 document.querySelectorAll('[data-mgo]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();S.sel=e.dataset.mgo;pg=pgOf(S.sel,+e.dataset.mst);tb=+e.dataset.mst;LV=null;view='case';edit=null;render()});
 document.querySelectorAll('[data-go]').forEach(e=>e.onclick=()=>{S.sel=e.dataset.go;pg=pgOf(S.sel,+e.dataset.gst);tb=+e.dataset.gst;LV=null;view='case';render()});
 document.querySelectorAll('#board .hdl').forEach(h=>{h.onpointerdown=armDrag;h.addEventListener('touchstart',e=>e.preventDefault(),{passive:false})});
 document.querySelectorAll('[data-du]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();openDP(+e.dataset.du,e)});
 document.querySelectorAll('[data-ds]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();openDP(+e.dataset.ds,e,'ws')});
 document.querySelectorAll('[data-cd]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();openDP(+e.dataset.cd,e,'cd')});
 document.querySelectorAll('[data-due]').forEach(e=>{let done=false;const sv=()=>{if(done)return;done=true;const t=T(e.dataset.due);if(t.due!==e.value.trim()){snap();t.due=e.value.trim();t.fx=0}edit=null;render()};
  e.onkeydown=ev=>{if(ev.key==='Enter')sv();if(ev.key==='Escape'){done=true;edit=null;render()}};e.onblur=sv});
 document.querySelectorAll('.ec[data-eid]').forEach(e=>e.onclick=ev=>{if(Date.now()-justDragged<300)return;caretAt(ev,e);edit={id:+e.dataset.eid,f:e.dataset.ef};render()});
 document.querySelectorAll('.ein[data-eid]').forEach(e=>{let done=false;const sv=()=>{if(done)return;done=true;const t=T(e.dataset.eid),f=e.dataset.ef,v=e.innerText.replace(/\n+$/,'').trim();
   if(f==='t'&&!v){edit=null;render();return}if(t[f]!==v){snap();t[f]=v}edit=null;render()};
  e.onkeydown=ev=>{if(ev.key==='Enter'&&!(ev.shiftKey&&e.dataset.ef!=='t')){ev.preventDefault();sv()}if(ev.key==='Escape'){done=true;edit=null;render()}};e.onblur=sv});
 document.querySelectorAll('.xc').forEach(e=>e.onclick=ev=>{const x=e.querySelector('.ec');if(x&&(ev.target===e||ev.target.classList.contains('src')))x.click()});
 document.querySelectorAll('.fact.ec').forEach(e=>e.onclick=ev=>{caretAt(ev,e);edit={id:'n'+e.dataset.note};render()});
 document.querySelectorAll('.fact.ein').forEach(e=>{let done=false;const [i,j]=e.dataset.note.split('_').map(Number);const sv=()=>{if(done)return;done=true;const c=C();const v=e.innerText.trim();if(v&&v===c.notes[i][j]){edit=null;render();return}snap();
   if(!v)c.notes[i].splice(j,1);else c.notes[i][j]=v;edit=null;render()};
  e.onkeydown=ev=>{if(ev.key==='Enter'&&!ev.shiftKey){ev.preventDefault();sv()}if(ev.key==='Escape'){done=true;edit=null;render()}};e.onblur=sv});
 document.querySelectorAll('[data-addn]').forEach(e=>e.onclick=ev=>{ev.preventDefault();const c=C(),i=+e.dataset.addn;c.notes=c.notes||{};c.notes[i]=c.notes[i]||[];c.notes[i].push('');edit={id:'n'+i+'_'+(c.notes[i].length-1)};render()});
 document.querySelectorAll('[data-a]').forEach(e=>e.onkeydown=ev=>{if(ev.key==='Enter'&&e.value.trim()){add(e.value,+e.dataset.a);const st=e.dataset.a;render();document.querySelector(`[data-a="${st}"]`).focus()}});
 {const e=document.querySelector('[data-kid]');if(e){let done=false;const sv=more=>{if(done)return;done=true;const m=T(e.dataset.kid);if(m&&e.value.trim())addKid(m,e.value);else more=0;edit=more?{id:m.id,f:'kid'}:null;render()};
  e.onkeydown=ev=>{if(ev.isComposing)return;if(ev.key==='Enter'){ev.preventDefault();sv(1)}if(ev.key==='Escape'){done=true;edit=null;render()}};e.onblur=()=>sv(0);e.focus()}}
}
/* 차례 딱지 누르기: 쪼으기 → 대기(오늘 날짜) → 내가 처리할 차례 → 쪼으기. BY 가 지나 [쪼을 차례]로 보이는 줄은 바로 쪼으기로. sub = 제목 아래 작은 줄: 이름 · 보낸 날 창 */
let WB=null,wbOff=null;   // wbOff = 지금 누름으로 막 닫힌 창의 할 일(같은 딱지를 또 누르면 닫히기만)
function wGo(id,e,sub){const t=T(id);if(!t||t.dn)return;if(sub){if(t.w!=='me'&&wbOff!=id)openWB(id,e.getBoundingClientRect());return}
 snap();if(t.w!=='me'){const late=view==='today'&&t.c===TD&&tdLate(t);wBack(t);if(!t.wu)t.wk=t.w;delete t.wu;t.w='me';delete t.ws;if(late)t.q=1;else t.mn=1}
 else if(!t.q){t.q=1;delete t.mn}else{const k=t.wk||wOf(t.wn,t);t.w=k||'cu';if(!k)t.wu=1;delete t.wk;delete t.q;t.ws=iso(new Date());if(past(t.due))t.bo=1}render()}
/* 같은 이름을 전에 내부 · 고객사 어느 쪽으로 골랐는지 */
const wOf=(n,me)=>{const x=n&&S.tasks.filter(v=>v!==me&&v.wn===n&&v.w!=='me'&&!v.wu).sort((a,b)=>(b.ws||'').localeCompare(a.ws||''))[0];return x?x.w:''};
/* rec = 이 창에서 되돌리기 한 칸을 이미 만들었는지. 창 하나에서 고친 것은 Ctrl+Z 한 번 */
function openWB(id,r){closeWB(1);let rec=0;const t0=T(id);if(!t0)return;const el=document.createElement('div');el.id='wb';el.setAttribute('role','dialog');el.setAttribute('aria-label','대기');
 el.innerHTML=`<div class="wb-t"></div><label class="wb-r"><span>상대</span><input autocomplete="off" placeholder="이름을 적고 Enter"></label><div class="wb-r"><span>보낸 날</span><button type="button" data-x="date"></button><button type="button" data-x="now">오늘 다시 보냄</button></div><div class="wb-r"><span>답할 곳</span><button type="button" data-x="cu">고객사</button><button type="button" data-x="in">내부</button></div><div class="wb-f"><button type="button" data-x="q">쪼으기로</button><button type="button" data-x="me">${t0.c===TD?'표시 없애기':'내 차례로'}</button><button type="button" data-x="ok">확인</button></div>`;
 document.body.append(el);const I=el.querySelector('input'),B=k=>el.querySelector(`[data-x="${k}"]`);I.value=t0.wn||'';let hand=0;
 const paint=()=>{const t=T(id);if(!t||t.w==='me'){closeWB(0);return}el.querySelector('.wb-t').textContent=t.t;B('date').textContent=t.ws?dueTxt(t.ws):'날짜 넣기';B('now').style.visibility=t.ws===iso(new Date())?'hidden':'';['in','cu'].forEach(k=>{B(k).classList.toggle('on',wOrg(t)===k);B(k).setAttribute('aria-pressed',wOrg(t)===k)})};
 const set=(f,late)=>{const t=T(id),v=I.value.replace(/\s+/g,' ').trim();if(!t)return;if(!f&&v===(t.wn||''))return;if(rec)dirty=true;else{snap();rec=1}
  if(v!==(t.wn||'')){if(v)t.wn=v;else delete t.wn;const w=!hand&&wOf(v,t);if(w){t.w=w;delete t.wu}}if(f)f(t);if(late){save();needR=1}else render()};
 WB={el,id,paint,set};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x;
  if(k==='ok'){closeWB(1)}else if(k==='date'){set();paint();openDP(id,b,'ws')}else if(k==='now'){set(t=>{t.ws=iso(new Date())});paint()}
  else if(k==='in'||k==='cu'){hand=1;set(t=>{t.w=k;delete t.wu});paint()}
  else{set(t=>{if(t.w!=='me')wBack(t);if(k==='q'&&!t.wu)t.wk=t.w;delete t.wu;t.w='me';delete t.ws;if(k==='q')t.q=1;else delete t.q});closeWB(0)}});
 I.addEventListener('keydown',e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==='Enter'){e.preventDefault();closeWB(1)}});
 paint();const w=el.offsetWidth,h=el.offsetHeight;el.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';el.style.top=(r.bottom+5+h>innerHeight-8?Math.max(8,r.top-5-h):r.bottom+5)+'px';
 I.focus({preventScroll:true});I.select();hist()}
/* ok = 적던 이름까지 저장. late = 다른 곳을 눌러 닫힘: 바로 다시 그리면 그 누름이 사라지므로 그리기는 잠시 뒤 */
function closeWB(ok,late){const w=WB;if(!w)return;WB=null;w.el.remove();if(ok)w.set(null,late);hist()}
document.addEventListener('pointerdown',e=>{wbOff=null;if(!WB||e.target.closest('#wb,.dp,.dpback'))return;wbOff=WB.id;closeWB(1,1);addEventListener('pointerup',()=>setTimeout(()=>{if(needR)softR()},80),{once:true})},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&WB&&!(DP&&DP.el.classList.contains('on'))){e.stopPropagation();closeWB(0)}},true);addEventListener('resize',()=>closeWB(1));
function addKid(m,txt){snap();const t={id:uid(),c:m.c,st:m.st,w:'me',t:txt.trim(),x:'',nx:'',due:'',fx:0,src:'',dn:false,cd:iso(new Date()),p:m.id};S.tasks.splice(S.tasks.indexOf(m)+1,0,t);flash=t.id}
/* 카드 오른쪽 클릭 메뉴 */
function closeCM(){const m=document.getElementById('cm');if(m)m.remove();document.querySelectorAll('.td-r.sel').forEach(e=>e.classList.remove('sel'))}
document.addEventListener('contextmenu',ev=>{closeCM();const e=ev.target.closest&&ev.target.closest('#board .tk');if(!e||ev.target.closest('.ein'))return;const t=T(e.dataset.tk);if(!t)return;ev.preventDefault();
 const P=par(t),K=kids(t),top=S.tasks.filter(x=>x.c===t.c&&x.st===t.st&&!par(x)),ids=[...e.parentElement.querySelectorAll('.tk:not(.kid)')].map(x=>x.dataset.tk),up=!P&&!K.length?T(ids[ids.indexOf(String(t.id))-1]):null;
 const m=document.createElement('div');m.id='cm';m.className='gmenu on';
 m.innerHTML=(P?'':'<button class="gi" data-k="add">딸린 질문 달기</button>')+(up?'<button class="gi" data-k="in">바로 위 질문 안으로 넣기</button>':'')+(P?'<button class="gi" data-k="out">따로 빼기</button>':'');
 document.body.appendChild(m);m.style.left=Math.max(8,Math.min(ev.clientX,innerWidth-m.offsetWidth-8))+'px';m.style.top=Math.max(8,Math.min(ev.clientY,innerHeight-m.offsetHeight-8))+'px';
 const id=t.id,uid2=up&&up.id;m.onclick=x=>{const k=x.target.dataset.k,t=T(id),up=T(uid2);if(!k)return;closeCM();if(!t||(k==='in'&&!up))return;
  if(k==='add')edit={id:t.id,f:'kid'};else{snap();if(k==='in')t.p=up.id;else delete t.p;flash=t.id}render()}});
document.addEventListener('pointerdown',ev=>{if(!ev.target.closest('#cm'))closeCM()},true);document.addEventListener('scroll',e=>{if(!(e.target.closest&&e.target.closest('#cm')))closeCM()},true);addEventListener('resize',closeCM);addEventListener('popstate',closeCM);
addEventListener('keydown',ev=>{if(ev.key==='Escape')closeCM()});
function add(txt,st){if(!C())return;snap();const c=C();if(st===undefined)st=c.cur;const t={id:uid(),c:c.id,st,w:'me',t:txt.trim(),x:'',nx:'',due:'',fx:0,src:'',dn:false,cd:iso(new Date())};const k=S.tasks.findIndex(x=>x.c===c.id&&x.st===st);S.tasks.splice(k<0?S.tasks.length:k,0,t);flash=t.id}
let justDragged=0,dragging=false;
function armDrag(ev){if(ev.button>0)return;ev.preventDefault();const card=ev.currentTarget.closest('.tk');startDrag(+card.dataset.tk,card,ev)}
function startDrag(id,card,ev){const r=card.getBoundingClientRect();
 const bd=$('#board'),mn=$('.main');
 const g=card.cloneNode(true);g.classList.add('ghost');g.style.width=r.width+'px';g.style.left=r.left+'px';g.style.top=r.top+'px';document.body.appendChild(g);
 const ph=document.createElement('div');ph.className='ph';ph.style.height=r.height+'px';const K0=kids(T(id)).map(k=>k.id),P0=(par(T(id))||{}).id;K0.forEach(k=>{const e=bd.querySelector(`[data-tk="${k}"]`);if(e)e.remove()});if(P0!=null)ph.classList.add('kid');card.replaceWith(ph);document.body.classList.add('drag');dragging=true;
 const dx=ev.clientX-r.left,dy=ev.clientY-r.top;
 const noScroll=e=>e.preventDefault();addEventListener('touchmove',noScroll,{passive:false});
 const tbAt=e=>{const x=(document.elementFromPoint(e.clientX,e.clientY)||document.body).closest('[data-tb]');return x?+x.dataset.tb:null};
 /* 탭 위에 놓으면 그 역의 맨 위로 */
 const toTab=n=>{tb=n;mainR();hide();const c=bd.querySelector('.col');c.insertBefore(ph,c.querySelector('.tk,.frh'))};
 const colAt=e=>{const L=[...bd.querySelectorAll('.lane')],B=bd.getBoundingClientRect();if(e.clientX<B.left||e.clientX>B.right||!L.length)return null;
  const l=L.find(x=>{const b=x.getBoundingClientRect();return e.clientY>=b.top&&e.clientY<b.bottom})||(e.clientY>=B.bottom&&e.clientY<B.bottom+60?L[L.length-1]:null);return l&&l.querySelector('.col')};
 let last=ev,hov=null,hovT=0;const hide=()=>[id,...K0].forEach(k=>{const e=bd.querySelector(`[data-tk="${k}"]`);if(e)e.remove()});
 const tick=setInterval(()=>{const b=mn.getBoundingClientRect(),y=last.clientY,d=y<b.top+92&&y>b.top-4?-10:y>b.bottom-36?10:0;if(d&&!hov){const o=mn.scrollTop;mn.scrollTop+=d;if(mn.scrollTop!==o)mv(last)}},16);
 const mv=e=>{last=e;g.style.left=(e.clientX-dx)+'px';g.style.top=(e.clientY-dy)+'px';
  const pb=(document.elementFromPoint(e.clientX,e.clientY)||document.body).closest('[data-pg]'),tn=tbAt(e),pn=pb?'p'+pb.dataset.pg:tn!==null?'t'+tn:null;
  if(pn!==hov){hov=pn;clearTimeout(hovT);if(pb&&+pb.dataset.pg!==pg)hovT=setTimeout(()=>{pg=+pb.dataset.pg;tb=null;mainR();hide();mv(last)},300);else if(tn!==null&&tn!==tb)hovT=setTimeout(()=>toTab(tn),300)}
  if(tn!==null){document.querySelectorAll('.col.dz').forEach(c=>c.classList.remove('dz'));return}
  const col=colAt(e);
  document.querySelectorAll('.col.dz').forEach(c=>c.classList.remove('dz'));if(!col)return;col.classList.add('dz');
  const cards=[...col.querySelectorAll('.tk')];const before=cards.find(c=>{const b=c.getBoundingClientRect();return e.clientY<b.top+b.height/2});
  const tgt=before||col.querySelector('.frh');
  if(ph.nextElementSibling===tgt&&ph.parentElement===col)return;
  const first=new Map(cards.map(c=>[c,c.getBoundingClientRect().top]));
  col.insertBefore(ph,tgt);
  cards.forEach(c=>{const dy2=first.get(c)-c.getBoundingClientRect().top;if(dy2){c.style.transition='none';c.style.transform=`translateY(${dy2}px)`;requestAnimationFrame(()=>{c.style.transition='transform .15s ease';c.style.transform=''})}})};
 const up=e=>{const tn=e&&e.clientX!==undefined?tbAt(e):null;if(tn!==null&&tn!==tb)toTab(tn);const overCol=e&&e.clientX!==undefined&&!!colAt(e);clearInterval(tick);clearTimeout(hovT);removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);removeEventListener('touchmove',noScroll);g.remove();document.body.classList.remove('drag');dragging=false;
  justDragged=Date.now();const col=ph.parentElement;const t=T(id);
  if(overCol&&col&&col.classList.contains('col')){snap();t.st=+col.dataset.st;K0.forEach(k=>{const x=T(k);if(x)x.st=t.st});
   /* 딸린 것 사이에 놓으면 그 묶음에 속하고, 자기 묶음 밖에 놓으면 따로 뺌. 큰 할 일은 딸린 것을 데리고 다님 */
   if(!K0.length){const E=e=>e&&e.classList.contains('tk')?T(e.dataset.tk):null,a=E(ph.previousElementSibling),b=E(ph.nextElementSibling),pa=a&&(par(a)||a),pb=b&&par(b);if(pb)t.p=pb.id;else if(!(P0!=null&&pa&&pa.id===P0))delete t.p}
   /* 놓은 뒤 화면에 보이는 순서 그대로 저장 (딸린 것은 큰 할 일 밑에 모여 있어 저장된 순서와 다를 수 있음) */
   const ids=[...col.children].map(x=>x===ph?id:x.classList.contains('tk')?+x.dataset.tk:null).filter(x=>x!==null),V=ids.map(T),at=S.tasks.map((x,i)=>ids.includes(x.id)?i:-1).filter(i=>i>=0);at.forEach((p,k)=>S.tasks[p]=V[k])}
  flash=id;render()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);mv(ev)}
/* 되돌리기 · 다시 하기로 바뀐 할 일이나 기록이 다른 탭에 있으면 그 탭을 엶 */
function seeCh(o){const c=C();if(!c||view!=='case')return;const m=L=>new Map(L.filter(t=>t.c===c.id).map(t=>[t.id,JSON.stringify(t)])),a=m(o.tasks),b=m(S.tasks),st=[];
 b.forEach((v,k)=>{if(a.get(k)!==v)st.push(JSON.parse(v).st)});a.forEach((v,k)=>{if(!b.has(k))st.push(JSON.parse(v).st)});
 const p=(o.cases.find(x=>x.id===c.id)||{}).notes||{},q=c.notes||{};ST.forEach((_,i)=>{if(JSON.stringify(p[i]||[])!==JSON.stringify(q[i]||[]))st.push(i)});
 if(!st.length||st.includes(tb))return;tb=st[0];const r=rng(c)[pg];if(tb<r[0]||tb>r[1]){LV=null;pg=pgOf(c.id,tb)}}
$('#qa').onkeydown=ev=>{if(ev.key==='Enter'&&ev.target.value.trim()){add(ev.target.value);ev.target.value='';const c=C();if(c){const q=rng(c)[pg];if(c.cur<q[0]||c.cur>q[1]){LV=null;pg=pgOf(c.id,c.cur)}tb=c.cur}render()}};
document.addEventListener('keydown',ev=>{const tag=document.activeElement.tagName,ce=document.activeElement.isContentEditable;
 const zy=(ev.ctrlKey||ev.metaKey)&&!ev.altKey?(ev.code==='KeyY'||ev.code==='KeyZ'&&ev.shiftKey?'y':ev.code==='KeyZ'?'z':''):'';
 if(zy&&!(/^(INPUT|TEXTAREA)$/.test(tag)&&document.activeElement.value)&&!ce){ev.preventDefault();closeWB(0);const u=(zy==='z'?undo:redo).pop();if(u&&isW(u)){(zy==='z'?redo:undo).push('w:'+slw);if(document.documentElement.classList.contains('sloff'))slFold();setW(+u.slice(2))}else if(u){(zy==='z'?redo:undo).push(JSON.stringify(S));const o=S;S=JSON.parse(u);dirty=true;edit=null;seeCh(o);render()}return}
 if((ev.key==='n'||ev.key==='N'||ev.key==='/')&&!/^(INPUT|TEXTAREA|SELECT)$/.test(tag)&&!ce){ev.preventDefault();if(view==='ship'){shDr=tdy();render();return}$(view==='today'?'#tdi':'#qa').focus()}});
pg=0;let vBack=null;try{vBack=JSON.parse(sessionStorage.getItem('sr_back2')||'null');sessionStorage.removeItem('sr_back2')}catch(e){}
if(vBack&&Date.now()-vBack.at<120000&&[0,1,2].includes(vBack.pg)){if(['today','case','all','ship'].includes(vBack.view))view=vBack.view;pg=vBack.pg;tb=vBack.tb===undefined?null:vBack.tb}render();if(vBack&&vBack.y)setTimeout(()=>scrollTo(0,vBack.y),50);
if(view==='today')$('#tdi').focus({preventScroll:true});
setSt(signed()?(tokOK()?'busy':'wait'):(lsOK?'local':'none'));gisLoad();if(signed()&&tokOK())syncNow();
const doExport=()=>{const d=new Date(),n=d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate());
 const b=new Blob([JSON.stringify({app:'suju-route',v:1,cases:S.cases,tasks:S.tasks},null,1)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='route-todo_'+n+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
$('#gear').onclick=ev=>{ev.stopPropagation();paintAcct();$('#gmenu').classList.toggle('on');hist()};
document.addEventListener('pointerdown',ev=>{const m=$('#gmenu');if(m&&m.classList.contains('on')&&!ev.target.closest('#gmenu,#gear'))closeGear()});
addEventListener('keydown',ev=>{if(ev.key==='Escape')closeGear()});
$('#impf').onchange=ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;const r=new FileReader();r.onerror=()=>toastMsg('파일을 읽지 못했습니다');
 r.onload=()=>{let d;try{d=JSON.parse(r.result)}catch(e){toastMsg('파일을 읽지 못했습니다');return}
  if(!okDoc(d)){toastMsg('이 앱에서 내보낸 파일이 아닙니다');return}
  const nc=d.cases.filter(c=>c&&c.id&&!S.cases.some(x=>x.id===c.id));let nt=d.tasks.filter(t=>t&&t.id!=null&&!S.tasks.some(x=>String(x.id)===String(t.id)));nt.forEach(t=>{if(!t.cd)t.cd=iso(new Date())});
  /* 출하 달력 자료: 이미 있는 출하(고쳤거나 줄을 지웠을 수 있음) · 업체 기본 순서는 건드리지 않음. 업체 이름은 앱에 있는 이름으로 맞춤 */
  {const old=new Set(S.tasks.filter(t=>t.c===SH).map(t=>String(t.id))),nmOf=n=>(coIs(String(n||'').trim())||{n}).n;nt=nt.filter(t=>!(t.c===SK&&old.has(String(t.p)))).filter(t=>{if(t.c===SH)t.co=nmOf(t.co);if(t.c===SD){t.t=nmOf(t.t);return !shTp(t.t)}return true})}
  /* 이미 있는 할 일은 글을 안 건드리고, 파일에 적힌 큰 할 일 밑으로 넣기만 함 */
  const all=S.tasks.concat(nt),lk=d.tasks.filter(t=>t&&t.p!=null).map(t=>[S.tasks.find(x=>String(x.id)===String(t.id)),all.find(x=>String(x.id)===String(t.p))]).filter(([a,b])=>a&&b&&a!==b&&a.p==null&&b.p==null&&a.c===b.c&&a.st===b.st&&!all.some(x=>String(x.p)===String(a.id)));
  if(!nc.length&&!nt.length&&!lk.length){toastMsg('새로 넣을 내용이 없습니다(이미 모두 있음)');return}
  snap();S.cases=S.cases.concat(nc);S.tasks=nt.concat(S.tasks);lk.forEach(([a,b])=>{a.p=b.id});if(nc[0]){S.sel=nc[0].id;pg=0}const ns=nt.filter(t=>t.c===SH).sort((a,b)=>String(a.sd).localeCompare(b.sd)),nw=nt.filter(t=>t.c!==AL&&!shIn(t)).length;if(ns.length&&!nc.length&&!nw){view='ship';shSel=null;shDr=null}render();toastMsg([ns.length?'출하 '+ns.length+'건':'',nc.length||nw||!ns.length?'노선도 '+nc.length+'개 · 할 일 '+nw+'개':''].filter(Boolean).join(' · ')+(nc.length||nw||!ns.length?'를':'을')+' 가져왔습니다'+(lk.length?' · '+lk.length+'개는 큰 할 일 안으로 넣었습니다':''))};
 r.readAsText(f)};

const CHEV=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const dpV=(t,f)=>f==='qd'?shQ(t):t[f];   // qd = 물어볼 날(출하일에서 거꾸로 센 값)
function openDP(id,anchor,f){const t=T(id);if(!t)return;f=f||'due';
 if(!DP){const bk=document.createElement('div');bk.className='dpback';const el=document.createElement('div');el.className='dp';el.setAttribute('role','dialog');
  el.innerHTML='<div class="dph"><div class="dps"><button type="button" class="nav" data-m="-12" aria-label="1년 전">'+CHEV('M12.5 5l-7 7 7 7M19 5l-7 7 7 7')+'</button><button type="button" class="nav" data-m="-1" aria-label="이전 달">'+CHEV('M15 5l-7 7 7 7')+'</button></div>'+
   '<div style="text-align:center"><div class="dpl"></div><div class="dpt"></div></div>'+
   '<div class="dps"><button type="button" class="nav" data-m="1" aria-label="다음 달">'+CHEV('M9 5l7 7-7 7')+'</button><button type="button" class="nav" data-m="12" aria-label="1년 뒤">'+CHEV('M11.5 5l7 7-7 7M5 5l7 7-7 7')+'</button></div></div>'+
   '<div class="dpw"><span>일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span></div><div class="dpg"></div>'+
   '<div class="dpf"><button type="button" data-a="today">오늘</button><button type="button" data-a="clear">기한 삭제하기</button><button type="button" data-a="close">닫기</button></div>';
  document.body.appendChild(bk);document.body.appendChild(el);DP={el,bk};
  bk.onclick=()=>closeDP();
  el.querySelectorAll('.nav').forEach(b=>b.onclick=()=>{const k=DP.y*12+DP.m+Number(b.dataset.m);DP.y=Math.floor(k/12);DP.m=k-DP.y*12;drawDP()});
  el.querySelector('[data-a="close"]').onclick=()=>closeDP();
  el.querySelector('[data-a="today"]').onclick=()=>setDP(iso(new Date()));
  el.querySelector('[data-a="clear"]').onclick=()=>{const t=T(DP.id);if(DP.f==='ad'&&t&&t.ad){snap();t.ad=''}if(DP.f==='due'&&t&&t.due){snap();t.due='';t.fx=0;delete t.bo}closeDP();render()};
 }
 const d=dv(dpV(t,f)),n=new Date();DP.id=id;DP.f=f;DP.y=d?d.getFullYear():n.getFullYear();DP.m=d?d.getMonth():n.getMonth();
 DP.el.querySelector('.dpl').textContent=(f==='sd'?'출하일 · '+shNm(t):f==='ad'?'도착일 · '+shNm(t):f==='qd'?'물어볼 날 · ':f==='cd'?'작성일 · ':f==='ws'?'SENT 보낸 날 · ':t.w!=='me'?'BY 회신 받을 날 · ':'')+t.t;{const c=DP.el.querySelector('[data-a="clear"]');c.style.display=(f==='due'||f==='ad')&&t[f]?'':'none';c.textContent=f==='due'?'기한 삭제하기':'날짜 삭제하기'}
 drawDP();DP.bk.classList.add('on');DP.el.classList.add('on');placeDP(anchor);hist()}
function placeDP(a){const el=DP.el;if(!a){el.style.left=(innerWidth-el.offsetWidth)/2+'px';el.style.top='120px';return}
 const r=a.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;let x=r.left,y=r.bottom+6;
 if(x+w>innerWidth-8)x=innerWidth-8-w;if(x<8)x=8;if(y+h>innerHeight-8)y=Math.max(8,r.top-6-h);
 el.style.left=x+'px';el.style.top=y+'px'}
function drawDP(){const y=DP.y,m=DP.m,t=T(DP.id),cur=t?iso(dv(dpV(t,DP.f))):'',todayS=iso(new Date());
 DP.el.querySelector('.dpt').textContent=y+'년 '+(m+1)+'월';
 const n0=new Date();DP.el.querySelector('[data-a="today"]').classList.toggle('away',y!==n0.getFullYear()||m!==n0.getMonth());
 const first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();let h='';
 for(let i=0;i<first;i++)h+='<span></span>';
 for(let d=1;d<=n;d++){const ds=y+'-'+p2(m+1)+'-'+p2(d),w=(first+d-1)%7;h+=`<button type="button" data-d="${d}" class="${w===0?'sun':w===6?'sat':''}${ds===todayS?' today':''}${ds===cur?' on':''}">${d}</button>`}
 for(let k=first+n;k<42;k++)h+='<span></span>';
 const g=DP.el.querySelector('.dpg');g.innerHTML=h;
 g.querySelectorAll('button').forEach(b=>b.onclick=()=>setDP(DP.y+'-'+p2(DP.m+1)+'-'+p2(+b.dataset.d)))}
/* 날짜 칸 · [오늘] 공통: 그 날짜를 넣고 닫기 */
function setDP(v){const t=T(DP.id);if(t&&DP.f==='sd'){closeDP();shMove(t.id,v);return}if(t&&DP.f==='qd'){const s=shOf(t);closeDP();if(s&&shQ(t)!==v){snap();t.off=difD(s.sd,v);render()}return}if(t&&(iso(dv(t[DP.f]))!==v||DP.f==='due'&&t.bo)){snap();t[DP.f]=v;if(DP.f==='due'){t.fx=0;delete t.bo}}closeDP();render();if(WB)WB.paint()}
function closeDP(){if(!DP||!DP.el.classList.contains('on'))return;DP.bk.classList.remove('on');DP.el.classList.remove('on');hist()}
document.addEventListener('scroll',()=>{if(DP&&DP.el.classList.contains('on'))closeDP()},true);addEventListener('resize',()=>{if(DP)closeDP()});
addEventListener('keydown',ev=>{if(ev.key==='Escape'&&DP&&DP.el.classList.contains('on')){ev.stopPropagation();closeDP()}},true);

/* ───────── 새 버전 처리 (수주 보드와 같은 규칙, 12/23 승훈 "뭘 시킨 게 없는데 왜 자꾸 업데이트창이 뜨냐, 한 번 뜨면 되지") ─────────
 ① 쓰는 중에 새 버전이 나오면 창 없이 톱니에 작은 점 + 메뉴에 [지금 바꾸기]
 ② 다음에 열 때 저절로: 새로 고침 · 1시간 넘게 안 보다 돌아옴 · 3시간 손 안 댐. 치던 글 · 열린 창 · 못 올린 자료가 있으면 안 바꿈
 ③ 바뀐 내역은 한 창으로 한 번, 하루 한 번까지(못 본 건 다음 날 모아서). 지난 건 톱니 > 업데이트 내역
 ④ ver.json need 가 지금 버전보다 높을 때만 화면을 막고 [업데이트]
 ⑤ 바꿔도 보던 건 · 탭 · 쪽 · 굴린 자리 그대로 */
var VN=null,vHid=document.hidden?Date.now():0,vAway=0,vAct=Date.now(),vHand=0;
function vNew(){return !!VN&&VN.build>BUILD}
function vDirty(){if(edit||WB||document.getElementById('cm')||inlEnd||(DP&&DP.el.classList.contains('on'))||document.getElementById('vbox'))return true;const m=document.getElementById('gmenu');if(m&&m.classList.contains('on'))return true;
 const a=document.activeElement;return !!a&&(a.isContentEditable||(/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.type!=='file'&&String(a.value||'').trim()!==''))}
function vGo(){try{save()}catch(e){}window.__vgo=1;try{sessionStorage.setItem('sr_back2',JSON.stringify({at:Date.now(),view,pg,tb,y:scrollY}))}catch(e){}
 setTimeout(()=>location.replace(location.pathname+'?v='+(VN?VN.build:BUILD)),80)}
function vList(from,to){let h='';for(let n=to;n>from;n--)if(NOTES[n])h+=`<div class="vv"><b>버전 ${n}</b><ol>${NOTES[n].map(t=>'<li>'+esc(t)+'</li>').join('')}</ol></div>`;return h}
function vBox(title,sub,html,btn,lock,onBtn){const d=document.createElement('div');d.id='vbox';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="vb"><strong>${esc(title)}</strong>${sub?`<span>${esc(sub)}</span>`:''}<div class="vn">${html}</div><button type="button" class="vok">${esc(btn)}</button></div>`;document.body.appendChild(d);
 const b=d.querySelector('.vok');const off=()=>{document.removeEventListener('keydown',key,true);d.remove();hist()};d.off=off;if(lock)d.dataset.lock=1;
 const key=e=>{if(e.isComposing||e.keyCode===229)return;if(lock){if(!d.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();b.focus()}return}if(e.key==='Escape'||e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();off()}};
 document.addEventListener('keydown',key,true);d.addEventListener('click',e=>{if(lock&&e.target!==b)return;if(e.target===d||e.target===b){if(onBtn)onBtn(b);else off()}});b.focus();hist();return d}
function vLog(){vBox('업데이트 내역','지금 버전 '+BUILD+(vNew()?' · 새 버전 '+VN.build+' 있음':''),vList(0,BUILD),'닫기')}
/* 지워진 할 일 찾기: 이 브라우저의 기록(sr_trash) + 드라이브의 예전 판들(구글이 30일까지 둠). 지금 없는 할 일만, 최근 것부터 */
function fBox(){const F=new Map(),KS=new Map(),box=vBox('지워진 할 일 찾기','지금은 없는 할 일을 최근 것부터 보여 드립니다. [되살리기]를 누르시면 있던 곳으로 돌아갑니다.','<div class="fb-s"></div><div class="fb-l"></div>','닫기');box.classList.add('fb');
 const say=(h)=>{const e=box.querySelector('.fb-s');if(e)e.innerHTML=h},cn=(D,c)=>{const x=D.find(v=>v.id===c)||S.cases.find(v=>v.id===c);return x?nm(x):'지워진 PO'},where=(D,t)=>t.c===TD?'오늘 일정':t.c===SH?'출하 달력':cn(D,t.c)+' · '+N(t.st)+' '+(ST[t.st]||[''])[0];
 const put=(t,at,w)=>{if(!t||t.id==null||t.c===AL||t.c===SD)return;if(t.c===SK){const k=String(t.p)+'|'+t.id,o=KS.get(k);if(!o||at>o.at)KS.set(k,{t,at});return}if(t.c===SH)t=Object.assign({},t,{t:`${md(dv(t.sd))} ${shNm(t)} 출하`});if(!T(t.t))return;const k=String(t.id),o=F.get(k);if(!o||at>o.at)F.set(k,{t,at,w,td:(o&&o.td)||t.c===TD});else if(t.c===TD)o.td=true},when=a=>{const d=new Date(a);return `${md(d)} ${p2(d.getHours())}:${p2(d.getMinutes())}`};
 const T=v=>String(v==null?'':v).trim();
 const draw=()=>{const e=box.querySelector('.fb-l');if(!e)return;const L=[...F.values()].map(o=>({o,now:S.tasks.find(x=>String(x.id)===String(o.t.id))})).filter(({o,now})=>!now||(o.td&&now.c!==TD)).sort((a,b)=>b.o.at-a.o.at);
  e.innerHTML=L.length?`<div class="fb-r fb-h"><span>번호</span><span>할 일</span><span>있던 곳</span><span>마지막 저장</span><span></span></div>`+L.map(({o,now},i)=>`<div class="fb-r"><span class="no">${i+1}</span><span>${esc(o.t.t)}${o.t.x?`<small>${esc(o.t.x)}</small>`:''}</span><span>${esc(now?'오늘 일정':o.w)}</span><span>${when(o.at)}</span>${now?`<span>지금은 ${esc(where([],now))}에 있습니다</span>`:`<button type="button" data-fb="${esc(o.t.id)}">되살리기</button>`}</div>`).join(''):'<div class="fb-e">찾은 것이 없습니다.</div>'};
 box.addEventListener('click',e=>{const b=e.target.closest('[data-fb]');if(b){const o=F.get(b.dataset.fb);if(!o||S.tasks.some(x=>String(x.id)===b.dataset.fb))return;snap();const t=Object.assign({},o.t);if(t.c===SH){t.t='';KS.forEach((o,k)=>{if(k.startsWith(t.id+'|')&&!S.tasks.some(x=>String(x.id)===String(o.t.id)))S.tasks.push(Object.assign({},o.t))})}else if(t.c!==TD&&!S.cases.some(c=>c.id===t.c)){t.c=TD;t.st=0}if(t.p!=null&&!S.tasks.some(x=>String(x.id)===String(t.p)))delete t.p;
   const k=S.tasks.findIndex(x=>x.c===t.c&&x.st===t.st);S.tasks.splice(k<0?S.tasks.length:k,0,t);render();draw();toastMsg(where([],t)+'에 되살렸습니다')}
  if(e.target.closest('[data-fbl]')){authGo('','login');wait(60)}});
 (LS.get(tk0(),[])||[]).forEach(r=>put(r.t,r.at,where([],r.t)));draw();
 const read=()=>{say('구글 드라이브의 예전 저장본을 확인하고 있습니다…');let n=0;findFile().then(([fid])=>fid?revs(fid).then(R=>{R=R.reverse();const one=()=>{const r=R[n++];if(!r||!box.isConnected)return;return revDoc(fid,r.id).then(D=>{if(okDoc(D))D.tasks.forEach(t=>put(t,Date.parse(r.modifiedTime)||0,where(D.cases,t)))},()=>{bad++}).then(()=>{say(`구글 드라이브의 예전 저장본을 확인하고 있습니다… ${Math.min(n,R.length)} / ${R.length}`);return one()})};let bad=0;
   return Promise.all([1,2,3,4,5,6].map(one)).then(()=>{draw();say(`예전 저장본 ${R.length}개를 확인했습니다${R.length?`(${when(Date.parse(R[R.length-1].modifiedTime))}부터)`:''}.${bad?` ${bad}개는 읽지 못했습니다.`:''}`)})}):say('구글 드라이브에 저장본이 없습니다.')).catch(()=>say('구글 드라이브를 읽지 못했습니다. 인터넷 연결을 확인하시고 다시 열어 주세요.'))};
 const wait=k=>{if(!box.isConnected)return;if(tokOK()){read();return}if(k>0){say('구글에 연결하고 있습니다…');setTimeout(()=>wait(k-1),500);return}say('구글 연결이 끊겨 예전 저장본을 아직 못 봤습니다. <button type="button" data-fbl="1">구글 다시 연결</button>')};
 if(signed())wait(8);else say('구글 로그인을 하지 않으셔서 이 브라우저에 남은 기록만 보여 드립니다.')}
function vOnce(){const t=iso(new Date()),has=S.cases.length>0||S.tasks.length>0;let s=LS.get('sr_seen',null);
 if(!s||typeof s!=='object')s={b:has?BUILD-1:BUILD,d:''};
 if(has&&s.d===t)return;
 const H=has?vList(s.b||0,BUILD):'';LS.set('sr_seen',{b:Math.max(s.b||0,BUILD),d:H?t:(s.d||'')});if(!H)return;
 vBox('새 버전으로 바뀌었습니다','바뀐 내용은 한 번만 보여 드립니다. 지난 내역은 톱니 > 업데이트 내역에서 볼 수 있습니다.',H,'확인')}
function vGate(){if(document.getElementById('vbox'))return;try{save()}catch(e){}
 vBox('새 버전으로 바꿔야 합니다','이번 버전은 자료 형식이 바뀌어 업데이트해야 계속 쓸 수 있습니다. 작성한 내용은 그대로 남습니다.','','업데이트',true,b=>{b.disabled=true;b.textContent='여는 중…';LS.set('sr_seen',{b:VN.build,d:iso(new Date())});vGo()})}
function vAuto(){if(!vNew()||vDirty()||(signed()&&pend))return;const t=Date.now(),gone=vHid?t-vHid:vHand?0:vAway;if(gone>=60*60000||t-vAct>=180*60000)vGo()}
function checkVer(){if(location.protocol!=='https:'&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))return;
 fetch('ver.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{if(!v||!(v.build>0))return;const was=vNew();VN=v;
  if((v.need||0)>BUILD){vGate();return}if(vNew()!==was)paintAcct();vAuto()}).catch(()=>{})}
['pointerdown','keydown','wheel','touchstart'].forEach(k=>addEventListener(k,()=>{vAct=Date.now();vHand=1},{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)vHid=Date.now();else{vAway=vHid?Date.now()-vHid:0;vHid=0;vHand=0;checkVer()}});
setInterval(checkVer,120000);addEventListener('focus',checkVer);
hInit();vOnce();checkVer();coHash();
}
