/**
 * 포트폴리오 데이터 정의 파일
 * 프로젝트 추가 시 projects 배열에 동일 형식으로 객체를 추가하면 카드와 모달에 자동 반영됩니다.
 */

window.PORTFOLIO_DATA = {
  skills: [
    {
      group: "Web Frontend",
      note: "주력 분야",
      items: [
        { name: "JavaScript (ES6+)", level: "core" },
        { name: "React", level: "core" },
        { name: "Vue", level: "learning" },
        { name: "HTML5 / CSS3", level: "core" },
        { name: "Bootstrap", level: "used" }
      ]
    },
    {
      group: "Web Backend & Database",
      note: "API · CRUD · 데이터 모델링",
      items: [
        { name: "Node.js / Express", level: "core" },
        { name: "Python", level: "core" },
        { name: "SQL (SQLite / RDBMS)", level: "core" },
        { name: "Django", level: "learning" },
        { name: "EJS", level: "used" },
        { name: "IndexedDB", level: "used" }
      ]
    },
    {
      group: "App & Desktop & Embedded",
      note: "다양한 도메인 구현 경험",
      items: [
        { name: "Kotlin / Java (Android)", level: "core" },
        { name: "Processing (Java)", level: "used" },
        { name: "React Native", level: "learning" },
        { name: "Python (PyQt5 / PyQt4 / CLI)", level: "used" },
        { name: "Selenium / BeautifulSoup4", level: "used" },
        { name: "TCP Socket / Threading", level: "used" },
        { name: "C# (.NET / Unity)", level: "learning" },
        { name: "C (Arduino)", level: "learning" }
      ]
    },
    {
      group: "Tools & Workflow",
      note: "버전 관리 및 배포",
      items: [
        { name: "Git / GitHub", level: "core" },
        { name: "GitHub Pages", level: "used" },
        { name: "Firebase Hosting", level: "used" }
      ]
    }
  ],

  projects: [
    {
      id: "algorithm-visualizer",
      category: "algorithm",
      categoryLabel: "PROCESSING · ALGORITHM",
      period: "2026.09 ~ 2026.11",
      title: "자료구조·알고리즘 시각화 아카이브 (Algorithm Visualizer)",
      subtitle: "Processing(Java)으로 정렬·균형 트리(RB/B-Tree)·스택 계산기·DP·BFS/DFS·MST 동작을 애니메이션으로 시각화",
      summary:
        "정렬, 트리, 스택, 동적 계획법(DP), 그래프 탐색, 최소 신장 트리(MST)까지 주요 자료구조와 알고리즘의 내부 동작을 콘솔 출력에 그치지 않고 Processing 그래픽 캔버스 위 단계별 애니메이션과 대화형 제어 UI로 시각화한 학습 아카이브입니다.",
      role: "알고리즘 구현 및 Processing 시각화 UI 설계",
      stack: ["Processing 4", "Java", "Data Structures", "Algorithms"],
      workflow: [
        "SortAnimation · Array: 6가지 정렬(선택·버블·삽입·퀵·병합·힙) 비교/스왑 과정과 단계별 막대 이동을 애니메이션으로 재생",
        "BinarySearchTree: Red-Black Tree 및 B-Tree 모드를 전환하며 마우스 클릭 삽입/삭제와 순회 결과 시각화",
        "Infix → Postfix 계산기 & DP 돌 놓기: java.util.Stack 수식 변환·연산과 4가지 패턴 DP 테이블 채우기 과정을 단계별 제어로 확인",
        "BFS / DFS · MST: 무작위 그래프 위 탐색 방문 순서 애니메이션 및 Kruskal(Union-Find 사이클 판별)·Prim 최소 신장 트리 도출"
      ],
      highlights: [
        "6종 정렬 애니메이션부터 RB-Tree / B-Tree, Stack 수식 변환, DP 돌 놓기, BFS/DFS, Kruskal/Prim MST까지 7개 핵심 주제 구현",
        "속도 조절(a/s, ↑/↓), 단계별 진행(→), 모드 전환(1/2) 및 DP 테이블 셀 클릭 점프 등 인터랙티브 학습 제어 지원",
        "모든 시각화 주제의 실제 실행 과정을 GIF 6종 및 콘솔 캡처 PNG 6종으로 기록"
      ],
      screenshots: [
        {
          src: "https://raw.githubusercontent.com/sleepycode03/algorithm-visualizer/main/assets/sort-animation.gif",
          label: "정렬 애니메이션 (SortAnimation)"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/algorithm-visualizer/main/assets/balanced-trees.gif",
          label: "균형 트리 (RB-Tree · B-Tree)"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/algorithm-visualizer/main/assets/infix-postfix-calculator.gif",
          label: "스택 중위→후위 수식 계산기"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/algorithm-visualizer/main/assets/pebble-placement-dp.gif",
          label: "DP 돌 놓기 문제 시각화"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/algorithm-visualizer/main/assets/bfs-dfs-traversal.gif",
          label: "그래프 BFS / DFS 탐색"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/algorithm-visualizer/main/assets/mst-kruskal-prim.gif",
          label: "최소 신장 트리 (Kruskal · Prim MST)"
        }
      ],
      repoUrl: "https://github.com/sleepycode03/algorithm-visualizer",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "pet-diary-site",
      category: "web",
      categoryLabel: "WEB · REACT",
      period: "2023.12.19",
      title: "반려동물 성장 일지 웹 (Pet Diary)",
      subtitle: "React와 브라우저 내 IndexedDB를 활용해 서버 없이 일지와 체중 변화를 기록·시각화하는 성장 일지 SPA",
      summary:
        "별도의 백엔드 서버 없이 브라우저 내장 IndexedDB(DiaryDB)를 활용해 반려동물의 사진, 일지, 체중 기록을 로컬에 영속 저장하고 Recharts로 시각화하는 React SPA입니다.",
      role: "웹 프론트엔드 및 클라이언트 DB 설계·구현",
      stack: ["React 18", "React Router v6", "IndexedDB", "Recharts", "Bootstrap Icons", "Firebase Hosting"],
      workflow: [
        "앱 실행 시 DiaryDB(버전 2)를 열어 post · user 오브젝트 스토어를 초기화하고 샘플 일지와 프로필 데이터를 적재",
        "Home(/)에서 post 스토어 전체를 읽어 카드 목록을 출력하고 App 상태(post)와 동기화",
        "작성(/Create) · 수정(/Update/:id) 화면에서 업로드한 이미지를 FileReader.readAsDataURL로 변환해 날짜·체중(g)·본문과 함께 저장",
        "상단 프로필 팝업(UserInforPop)에서 post의 날짜별 체중 데이터를 정렬(최근 30건)하여 Recharts 라인 차트로 시각화"
      ],
      highlights: [
        "IndexedDB(DiaryDB)에 사용자 정보와 성장 일지, 이미지 데이터를 저장·조회·수정·삭제하는 DBControler 모듈 구현",
        "React Router v6 기반 목록(Home), 작성(Create), 상세(Detail), 수정(Update) 라우팅 및 프로필 수정 팝업 구성",
        "일지 데이터(post)의 날짜·체중(weight)을 연동해 자동 스케일링되는 Recharts 체중 변화 그래프 구현"
      ],
      screenshots: [
        {
          src: "https://raw.githubusercontent.com/sleepycode03/pet-diary-site/main/screenshots/home.png",
          label: "메인 일지 목록"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/pet-diary-site/main/screenshots/create.png",
          label: "일지 작성"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/pet-diary-site/main/screenshots/chart.png",
          label: "프로필 · 체중 그래프"
        }
      ],
      repoUrl: "https://github.com/sleepycode03/pet-diary-site",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "disaster-safety",
      category: "web",
      categoryLabel: "WEB · STATIC",
      period: "2023.06.21",
      title: "재난 안전 매뉴얼 웹 페이지 (DisasterSafety)",
      subtitle: "화재·지진·태풍·전시상황 등 재난 유형별 정의와 대처 요령을 정리한 반응형 정적 웹 사이트",
      summary:
        "긴급 재난 상황에서 필요한 행동 요령을 빠르게 찾아볼 수 있도록 화재·지진·전시상황·태풍 4가지 주제를 멀티 페이지 정적 웹으로 구성한 정보 안내 사이트입니다.",
      role: "UI 구조 설계 및 정적 웹 페이지 구현",
      stack: ["HTML5", "CSS3", "Bootstrap 5.2"],
      workflow: [
        "상단 고정 다크 내비게이션 바(navbar)를 통해 화재·지진·전시상황·태풍 4개 페이지로 즉시 이동",
        "모바일·태블릿 화면 폭에서는 Bootstrap navbar-toggler 버튼으로 햄버거 메뉴 전환",
        "각 페이지 본문을 Bootstrap Accordion 패널로 구성해 항목별 정의·원인·행동 요령을 접고 펼치며 탐색"
      ],
      highlights: [
        "화재(index.html), 지진(earthquake.html), 태풍(typhoon.html), 전시상황(war.html) 4개 핵심 카테고리 페이지 구조화",
        "Bootstrap Accordion 컴포넌트를 적용해 대량의 안전 수칙 문구를 계층별로 읽기 쉽게 정리",
        "배너 이미지와 커스텀 CSS(style.css)를 조합한 반응형 레이아웃 적용"
      ],
      screenshots: [
        {
          src: "https://raw.githubusercontent.com/sleepycode03/DisasterSafety/main/screenshots/fire.png",
          label: "화재 안내 페이지"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/DisasterSafety/main/screenshots/earthquake.png",
          label: "지진 안내 페이지"
        }
      ],
      repoUrl: "https://github.com/sleepycode03/DisasterSafety",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "crud-project",
      category: "web",
      categoryLabel: "WEB · EXPRESS · SQL",
      period: "2023.06.01",
      title: "Express & SQLite3 게시판 웹 (CRUD Project)",
      subtitle: "Node.js, Express, EJS, SQLite3 기반으로 게시글 작성·조회·수정·삭제·검색을 구현한 SSR 게시판",
      summary:
        "웹 백엔드의 요청-응답 흐름과 관계형 DB 연동을 익히기 위해 Express 서버, SQLite3 파일 DB(database.db), EJS 템플릿 엔진을 연결해 구축한 서버 사이드 렌더링 게시판입니다.",
      role: "백엔드 라우팅, SQLite3 연동 및 EJS 뷰 구현",
      stack: ["Node.js", "Express 4", "SQLite3", "EJS", "Body-Parser", "Morgan"],
      workflow: [
        "서버 시작 시 database.db를 연결하고 morgan 로거, 정적 파일(public/), body-parser 미들웨어를 등록",
        "GET / 요청 시 post 테이블 전체를 조회해 views/index.ejs로 목록 렌더링",
        "GET/POST /create · /modify/:id · /delete/:id 라우트에서 SQLite3 INSERT/UPDATE/DELETE 실행 후 /로 리다이렉트",
        "GET /read/:id에서 단건 상세 조회, POST /search에서 제목·본문 LIKE 키워드 검색 결과(search_result.ejs) 반환"
      ],
      highlights: [
        "Express 라우터를 통한 전체 게시판 CRUD 및 키워드 검색 엔드포인트 설계·구현",
        "제목 미입력 시 기본값('빈 제목') 처리 등 입력 예외 상황을 고려한 분기 처리 적용",
        "EJS 템플릿(5개 뷰)과 정적 리소스(public/) 분리 구성"
      ],
      screenshots: [
        {
          src: "https://raw.githubusercontent.com/sleepycode03/CRUD_project/master/screenshots/list.png",
          label: "게시글 목록"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/CRUD_project/master/screenshots/create.png",
          label: "게시글 작성"
        }
      ],
      repoUrl: "https://github.com/sleepycode03/CRUD_project",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "android-image-classifier",
      category: "app",
      categoryLabel: "ANDROID · KOTLIN",
      period: "2020.01.26",
      title: "Android 이미지 자동 분류 앱 (고독한 짤 분류기)",
      subtitle: "포그라운드 알림바에서 폴더를 전환하며 카카오톡 저장 이미지를 백그라운드로 자동 분류하는 Android 네이티브 앱",
      summary:
        "초기 PhoneGap(Cordova) 프로토타입에서 파일 접근과 알림바 제어 제약을 겪은 뒤, Android 네이티브(Kotlin + Java + SQLite)로 재설계해 완성한 이미지 자동 분류 앱입니다.",
      role: "앱 기획, UI · SQLite · 포그라운드 서비스 단독 구현",
      stack: ["Kotlin", "Java", "Android SDK", "SQLite", "RecyclerView", "ForegroundService"],
      workflow: [
        "FileExplorer 액티비티에서 대상 폴더를 선택해 katalkimage.db(SQLite)에 저장하고 RecyclerView로 표시",
        "START 버튼 클릭 시 NotiService 포그라운드 서비스가 커스텀 RemoteViews 상단 알림바를 실행",
        "알림바 내 좌/우 화살표 BroadcastReceiver를 눌러 앱 전환 없이 즉시 저장 대상 폴더 변경",
        "백그라운드 folder_filtering_thread가 Pictures/KakaoTalk 경로를 감시해 새 이미지를 선택된 폴더로 자동 이동"
      ],
      highlights: [
        "하이브리드(PhoneGap) 프로토타입의 로컬 파일·알림 제어 한계를 Android 네이티브(Kotlin/Java) 전환으로 해결",
        "RemoteViews 커스텀 알림바와 BroadcastReceiver를 연동한 백그라운드 실시간 폴더 전환 UI 구현",
        "SQLiteOpenHelper 기반 폴더 DB 관리 및 FileExplorer 액티비티 직접 구현"
      ],
      screenshots: [
        {
          src: "https://raw.githubusercontent.com/sleepycode03/android-image-classifier/main/screenshots/main.png",
          label: "메인 · 필터 실행 화면"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/android-image-classifier/main/screenshots/explorer.png",
          label: "내장 파일 탐색기"
        }
      ],
      repoUrl: "https://github.com/sleepycode03/android-image-classifier",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "vlive-comment-explorer",
      category: "python",
      categoryLabel: "PYTHON · CRAWLER · GUI",
      period: "2019.02.19",
      title: "V LIVE 댓글 탐색기 (vlive-comment-explorer)",
      subtitle: "Selenium과 BeautifulSoup4로 댓글을 수집·검색·리포트 추출하고 PyQt5 GUI까지 확장한 Python 탐색 도구",
      summary:
        "동적 웹페이지의 대량 댓글을 Headless Chrome으로 수집해 chat_list.txt로 저장한 뒤, 키워드·작성자 검색 및 유저별 리포트를 추출하는 도구입니다. 초기 CLI에서 진행률 바와 분할 리스트를 갖춘 PyQt5 GUI 버전까지 확장했습니다.",
      role: "크롤링, DOM 최적화, CLI 및 PyQt5 GUI 단독 구현",
      stack: ["Python 3", "Selenium", "BeautifulSoup4", "PyQt5"],
      workflow: [
        "영상 URL 입력 후 Headless Chrome으로 페이지네이션 버튼을 반복 클릭하며 전체 댓글 로딩",
        "BeautifulSoup4로 닉네임·내용·이모티콘 URL·작성 시각을 파싱해 chat_list.txt 저장",
        "CLI 메뉴 및 PyQt5 분할 QListWidget에서 키워드 검색, 작성자 검색, 유저별 리포트(.txt) 생성 실행"
      ],
      highlights: [
        "대량 댓글 로딩 시 이미 처리한 댓글 DOM 노드를 hide() 처리해 브라우저 렌더링 부하 완화",
        "초기 CLI 버전(v1)에 이어 QProgressBar·분할 QListWidget을 갖춘 PyQt5 GUI 버전(v2)으로 확장",
        "실제 영상 기준 댓글 1,000건(약 1분) · 10,000건(약 40~50분) 수집 소요 시간 실측 검증"
      ],
      screenshots: [
        {
          src: "https://raw.githubusercontent.com/sleepycode03/vlive-comment-explorer/master/screenshots/main.png",
          label: "URL 연결 초기 화면"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/vlive-comment-explorer/master/screenshots/search.png",
          label: "댓글 수집 · 키워드 검색"
        }
      ],
      repoUrl: "https://github.com/sleepycode03/vlive-comment-explorer",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "solve-secret",
      category: "python",
      categoryLabel: "PYTHON · GUI",
      period: "2019.02.11",
      title: "암호화·복호화 GUI 프로그램 (SolveSecret)",
      subtitle: "Python 3와 PyQt4로 제작한 사용자 정의 치환 키 기반 평문 암호화 및 암호문 복호화 데스크톱 프로그램",
      summary:
        "사용자 정의 치환(Substitution) 키 테이블을 등록·관리하면서 평문을 암호화하거나 암호문을 복호화할 수 있는 PyQt4 데스크톱 GUI 프로그램(Secret Master)입니다.",
      role: "GUI 화면 구성 및 치환 암·복호화 로직 단독 구현",
      stack: ["Python 3", "PyQt4"],
      workflow: [
        "메인 화면(MyDialog)에서 암호문 복호화 또는 평문 암호화 모드 선택",
        "필요 시 Modify key list → addKey(subKey 서브 윈도우)에서 '원본:치환' 형식으로 새 키 등록 및 형식 검증",
        "입력창(QTextEdit)에 문장을 넣고 Start 클릭 시 등록된 모든 키 테이블을 순회해 치환 결과를 QListWidget에 출력"
      ],
      highlights: [
        "QMainWindow 단일 창 내 상태 변수(MainWindowState) 기반 화면 전환 및 뒤로가기 흐름 구현",
        "기본 시저 치환 키 외 다수의 사용자 정의 키를 추가·조회·선택 삭제·전체 삭제하는 관리 UI 구성",
        "subKey 서브 윈도우 입력 포맷 검증 및 QMessageBox 오류 알림 처리"
      ],
      screenshots: [
        {
          src: "https://raw.githubusercontent.com/sleepycode03/SolveSecret/master/screenshots/main.png",
          label: "메인 화면"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/SolveSecret/master/screenshots/encrypt.png",
          label: "평문 암호화 실행"
        }
      ],
      repoUrl: "https://github.com/sleepycode03/SolveSecret",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "modify-music-title",
      category: "python",
      categoryLabel: "PYTHON · CLI · GUI",
      period: "2018.12.22",
      title: "음악 파일명 일괄 정리 도구 (modify_music_title)",
      subtitle: "폴더 내 음악 파일명 정리 CLI에서 PyQt5 GUI와 eyed3 ID3 메타데이터 기반 변환까지 확장한 Python 도구",
      summary:
        "공백·트랙 번호·아티스트/제목 순서가 제각각인 다수의 음악 파일 이름을 일괄 정리하기 위해 만든 도구입니다. 초기 CLI 버전에서 폴더 선택·트리 미리보기·eyed3 ID3 태그 연동을 지원하는 PyQt5 GUI 버전으로 확장했습니다.",
      role: "파일 일괄 처리 CLI 및 PyQt5 GUI 단독 구현",
      stack: ["Python 3", "PyQt5", "eyed3", "os"],
      workflow: [
        "CLI에서는 대상 폴더 경로 입력 후 공백 삽입 / 앞부분 자르기 / 아티스트·제목 순서 전환 3가지 모드 실행",
        "PyQt5 GUI에서는 QFileDialog로 폴더를 선택하면 eyed3로 읽은 제목·아티스트 태그를 QTreeWidget에 표시",
        "Mode 1~4(ID3 메타데이터 기반 자동 생성 포함) 변경 결과를 트리에서 미리본 뒤 일괄 이름 변경 적용"
      ],
      highlights: [
        "os.listdir 및 os.rename을 활용한 폴더 단위 다중 파일명 일괄 변환 구현",
        "CLI 버전(v1)을 PyQt5 + eyed3 ID3 태그 연동 GUI 버전(v2)으로 고도화해 변경 전후 미리보기 제공",
        "공백 삽입 · 트랙 번호 제거 · 순서 전환 · 메타데이터 기반 생성까지 4가지 정리 모드 지원"
      ],
      screenshots: [
        {
          src: "https://raw.githubusercontent.com/sleepycode03/modify_music_title/master/screenshots/cli.png",
          label: "v1. CLI 실행 화면"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/modify_music_title/master/screenshots/gui.png",
          label: "v2. PyQt5 GUI 실행 화면"
        }
      ],
      repoUrl: "https://github.com/sleepycode03/modify_music_title",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "python-socket-chat",
      category: "python",
      categoryLabel: "PYTHON · SOCKET · GUI",
      period: "2018.02.13",
      title: "Python 소켓 GUI 채팅 (MiniTalk)",
      subtitle: "Python TCP 소켓·스레딩과 PyQt4 GUI를 결합해 1:1 실시간 채팅을 구현한 데스크톱 프로그램",
      summary:
        "네트워크 소켓 통신과 멀티스레딩 원리를 익히기 위해 Python 표준 socket·threading 모듈과 PyQt4 GUI를 연동해 제작한 서버/클라이언트 1:1 채팅 프로그램입니다.",
      role: "TCP 소켓 서버·클라이언트 및 PyQt4 GUI 단독 구현",
      stack: ["Python 3", "PyQt4", "TCP Socket", "Threading", "select"],
      workflow: [
        "chat_server.py 실행 시 포트 10000에서 TCP 소켓 연결을 대기",
        "chat_client.py가 127.0.0.1:10000으로 접속하면 양쪽에서 백그라운드 수신 스레드 시작",
        "입력창에서 메시지를 전송하면 상대방 QListWidget 대화 목록에 실시간 반영(선택 삭제·전체 삭제 지원)"
      ],
      highlights: [
        "GUI 이벤트 루프가 멈추지 않도록 별도 수신 스레드로 소켓 데이터를 비동기 수신 처리",
        "서버(chat_server.py)와 클라이언트(chat_client.py) 양측 GUI 및 도움말·대화 내역 관리 기능 구현"
      ],
      screenshots: [
        {
          src: "https://raw.githubusercontent.com/sleepycode03/python-socket-chat/main/screenshots/lobby.png",
          label: "초기 대기 화면"
        },
        {
          src: "https://raw.githubusercontent.com/sleepycode03/python-socket-chat/main/screenshots/chat.png",
          label: "서버 · 클라이언트 1:1 채팅"
        }
      ],
      repoUrl: "https://github.com/sleepycode03/python-socket-chat",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "hangman-game",
      category: "python",
      categoryLabel: "PYTHON · CLI",
      period: "2017.12.27",
      title: "행맨 게임 (Hangman Game)",
      subtitle: "Python 표준 라이브러리만 사용해 7단계 ASCII 아트와 입력 검증을 구현한 터미널 단어 추리 게임",
      summary:
        "외부 패키지 없이 Python 기본 문법과 random.randint만으로 단어 추리 루프, 단계별 ASCII 그래픽, 사용자 입력 예외 검사를 구현한 콘솔 행맨 게임입니다.",
      role: "게임 루프 및 입력 검증 로직 단독 구현",
      stack: ["Python 3", "random"],
      workflow: [
        "word()로 내장 영단어 목록에서 1개 단어를 무작위 선택하고 blank()로 '-' 마스킹 문자열 생성",
        "guess()에서 1글자 영문 소문자 여부 및 이미 틀렸거나 맞힌 글자 중복 입력을 차단",
        "포함 여부에 따라 '-'를 알파벳으로 치환하거나 HangmanImage 단계를 올려 7단계 ASCII 아트 출력",
        "6회 오답(패배) 또는 전체 글자 완성(승리) 시 결과 출력 후 재시작 여부 확인"
      ],
      highlights: [
        "오답 횟수에 따라 단계별로 그려지는 7단계 ASCII 행맨 그래픽 구현",
        "입력 길이·문자 종류·중복 입력(오답/정답 모두)까지 세분화해 예외 처리",
        "외부 라이브러리 없이 표준 라이브러리만으로 완결된 콘솔 게임 루프 구성"
      ],
      screenshots: [
        {
          src: "https://raw.githubusercontent.com/sleepycode03/hangman-game/master/screenshots/cli.png",
          label: "CLI 실행 화면"
        }
      ],
      repoUrl: "https://github.com/sleepycode03/hangman-game",
      repoLabel: "GitHub 저장소"
    }
  ],

  experiences: [
    {
      period: "재학 중 · 2028.02 졸업 예정",
      title: "동서대학교 소프트웨어학과 소프트웨어전공",
      role: "학부 과정 (108학점 이수)",
      desc: "데이터베이스, 컴퓨터네트워크, 객체지향프로그래밍, 소프트웨어공학 등 전공 이수"
    },
    {
      period: "실무 경험",
      title: "(주)삼쩜일사",
      role: "카미봇파이(Kamibot Pi) 홈페이지 제작 아르바이트",
      desc: "제품 안내 웹 페이지 구성 및 화면 구현",
      url: "https://kamibot.com/",
      urlLabel: "kamibot.com"
    }
  ]
};
