/**
 * 포트폴리오 데이터 정의 파일
 * 추후 TF라이프 계정 등 다른 계정의 프로젝트를 추가할 때는
 * PROJECTS 배열에 동일 형식으로 객체를 추가하면 자동으로 렌더링됩니다.
 */

window.PORTFOLIO_DATA = {
  skills: [
    {
      group: "Web Frontend",
      note: "주력 분야",
      items: [
        { name: "JavaScript (ES6+)", primary: true },
        { name: "React", primary: true },
        { name: "Vue", primary: false },
        { name: "HTML5 / CSS3", primary: true },
        { name: "Bootstrap", primary: false }
      ]
    },
    {
      group: "Web Backend & Database",
      note: "API · CRUD · 데이터 모델링",
      items: [
        { name: "Node.js / Express", primary: true },
        { name: "Python / Django", primary: true },
        { name: "SQL (SQLite / RDBMS)", primary: true },
        { name: "EJS", primary: false },
        { name: "IndexedDB", primary: false }
      ]
    },
    {
      group: "App & Desktop & Embedded",
      note: "다양한 도메인 구현 경험",
      items: [
        { name: "Kotlin (Android)", primary: false },
        { name: "React Native", primary: false },
        { name: "Python (PyQt4 / CLI)", primary: false },
        { name: "Selenium / BeautifulSoup4", primary: false },
        { name: "C# (.NET / Unity)", primary: false },
        { name: "Java", primary: false },
        { name: "C (Arduino)", primary: false }
      ]
    },
    {
      group: "Tools & Workflow",
      note: "버전 관리 및 배포",
      items: [
        { name: "Git / GitHub", primary: true },
        { name: "GitHub Pages", primary: false },
        { name: "Firebase Hosting", primary: false }
      ]
    }
  ],

  projects: [
    {
      id: "pet-diary-site",
      category: "web",
      categoryLabel: "WEB · REACT",
      period: "최초 개발 2023.12.19",
      title: "반려동물 성장 일지 웹 (Pet Diary)",
      subtitle: "React와 브라우저 내 IndexedDB를 활용해 서버 없이 일지와 체중 변화를 기록·시각화하는 성장 일지 SPA",
      summary:
        "반려동물의 일상과 성장 과정을 날짜별로 기록하고 체중 변화를 한눈에 확인할 수 있도록 만든 React 기반 웹 애플리케이션입니다. 별도 백엔드 없이도 데이터가 유지되도록 브라우저의 IndexedDB를 직접 설계·연동했습니다.",
      role: "웹 프론트엔드 및 클라이언트 DB 설계·구현",
      stack: ["React 18", "React Router v6", "IndexedDB", "Recharts", "Firebase Hosting"],
      highlights: [
        "IndexedDB(DiaryDB)에 사용자 정보와 성장 일지, 이미지 Blob 데이터를 저장·조회하는 DB 컨트롤러 구현",
        "일지 목록(Home), 작성(Create), 상세(Detail), 수정(Update) 페이지 라우팅 및 프로필 설정 팝업 구성",
        "Recharts를 활용해 일지에 기록된 날짜별 몸무게 데이터를 연동한 체중 변화 그래프 구현",
        "프론트엔드 화면 흐름과 입력값 예외 처리를 반복 점검하며 사용성 개선"
      ],
      repoUrl: "https://github.com/sleepycode03/pet-diary-site",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "crud-project",
      category: "web",
      categoryLabel: "WEB · EXPRESS · SQL",
      period: "최초 개발 2023.06.01",
      title: "Express & SQLite3 게시판 웹 (CRUD Project)",
      subtitle: "Node.js, Express, EJS, SQLite3 기반으로 게시글 작성·조회·수정·삭제의 전체 흐름을 직접 구축한 서버 사이드 웹",
      summary:
        "웹 백엔드의 기본 동작 원리와 데이터베이스 연동을 익히기 위해 Express 서버와 SQLite3를 직접 연결하여 만든 게시판 웹 애플리케이션입니다.",
      role: "백엔드 라우팅, SQLite3 연동 및 EJS 뷰 구현",
      stack: ["Node.js", "Express", "SQLite3", "EJS", "Morgan"],
      highlights: [
        "Express 라우터를 통해 목록 조회(/), 작성(/create), 상세 조회(/read/:id), 수정(/modify/:id) 등 CRUD 엔드포인트 구성",
        "SQLite3(database.db)와 post 테이블을 연동하여 영속적인 게시글 저장 및 조회 구현",
        "빈 제목 입력 시 기본값 처리 등 입력 예외 상황을 고려한 분기 처리 적용",
        "EJS 템플릿 엔진과 정적 리소스(public)를 분리하여 서버 사이드 렌더링 구조 정리"
      ],
      repoUrl: "https://github.com/sleepycode03/CRUD_project",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "disaster-safety",
      category: "web",
      categoryLabel: "WEB · STATIC",
      period: "최초 개발 2023.06.21",
      title: "재난 안전 매뉴얼 웹 페이지 (DisasterSafety)",
      subtitle: "화재·지진·태풍·전시상황 등 재난 유형별 정의와 대처 요령을 정리한 반응형 정적 웹 사이트",
      summary:
        "긴급 상황에서 필요한 재난별 행동 요령을 빠르게 찾아볼 수 있도록 구성한 정적 웹 사이트입니다. 카테고리별 페이지와 아코디언 UI를 적용해 정보 탐색 효율을 높였습니다.",
      role: "UI 구조 설계 및 정적 웹 페이지 구현",
      stack: ["HTML5", "CSS3", "Bootstrap 5"],
      highlights: [
        "화재, 지진, 전시상황, 태풍 4개 핵심 카테고리로 상단 네비게이션 구조화",
        "Bootstrap Accordion 컴포넌트를 활용해 대량의 안내 문구를 접고 펼칠 수 있도록 구성",
        "모바일과 데스크톱 환경 모두에서 읽기 편한 반응형 레이아웃 적용"
      ],
      repoUrl: "https://github.com/sleepycode03/DisasterSafety",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "kamibot-pi-web",
      category: "experience",
      categoryLabel: "WORK · WEB",
      period: "실무 아르바이트",
      title: "(주)삼쩜일사 카미봇파이(Kamibot Pi) 홈페이지 제작",
      subtitle: "실제 기업 제품 소개 및 안내를 목적으로 진행한 홈페이지 제작 실무 경험",
      summary:
        "(주)삼쩜일사에서 진행한 카미봇파이 홈페이지 제작 아르바이트를 통해 실제 서비스 대상 웹 페이지 구성과 요구사항 반영 과정을 경험했습니다.",
      role: "홈페이지 제작 아르바이트 참여",
      stack: ["HTML5", "CSS3", "JavaScript", "Web UI"],
      highlights: [
        "제품 특성과 전달하고자 하는 핵심 정보가 명확히 보이도록 페이지 구성 및 화면 구현",
        "실제 외부 공개 목적의 웹 페이지를 제작하며 사용자 관점의 시인성과 레이아웃 완성도 점검"
      ],
      repoUrl: null,
      repoLabel: null
    },
    {
      id: "solve-secret",
      category: "python",
      categoryLabel: "PYTHON · GUI",
      period: "최초 개발 2019.07.22",
      title: "암호화·복호화 GUI 프로그램 (SolveSecret)",
      subtitle: "Python 3와 PyQt4로 제작한 치환 키 기반 평문 암호화 및 암호문 복호화 데스크톱 프로그램",
      summary:
        "PyQt4(QMainWindow)를 사용해 평문 암호화, 암호문 복호화, 사용자 정의 치환 키 관리 기능을 GUI로 구현한 데스크톱 프로그램(Secret Master)입니다.",
      role: "GUI 화면 구성 및 암·복호화 로직 단독 구현",
      stack: ["Python 3", "PyQt4"],
      highlights: [
        "평문 암호화 및 암호문 복호화 모드 전환 UI와 입력/결과 화면 구성",
        "치환 키 리스트 조회, 추가(subKey 서브 윈도우), 선택 삭제 및 전체 삭제 기능 구현",
        "배경·잠금 아이콘 이미지 리소스를 적용한 데스크톱 윈도우 인터페이스 제작"
      ],
      repoUrl: "https://github.com/sleepycode03/SolveSecret",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "vlive-comment-explorer",
      category: "python",
      categoryLabel: "PYTHON · CRAWLER",
      period: "최초 개발 2019.08.14",
      title: "V LIVE 댓글 탐색기 (vlive-comment-explorer)",
      subtitle: "Selenium과 BeautifulSoup4로 V LIVE 영상 댓글을 수집·검색하고 유저별 리포트를 생성하는 Python CLI 도구",
      summary:
        "동적 웹페이지의 대량 댓글을 수집해 로컬 파일(chat_list.txt)로 저장한 뒤, 키워드·작성자 검색 및 유저별 텍스트 리포트 추출까지 처리할 수 있도록 만든 Python 크롤링·탐색 도구입니다. (대상 서비스 종료에 따른 아카이브 프로젝트)",
      role: "크롤링, 검색 및 리포트 생성 로직 단독 구현",
      stack: ["Python 3", "Selenium", "BeautifulSoup4"],
      highlights: [
        "Headless Chrome으로 댓글 페이지네이션을 순회하며 닉네임·내용·이모티콘·작성 시각 수집",
        "대량 댓글 로딩 시 이미 로드된 댓글 DOM 노드를 hide() 처리해 브라우저 렌더링 부하 완화",
        "최초 1회 수집 후 메모리 내 데이터에서 키워드 검색, 작성자 검색, 유저별 리포트 파일 생성 지원"
      ],
      repoUrl: "https://github.com/sleepycode03/vlive-comment-explorer",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "modify-music-title",
      category: "python",
      categoryLabel: "PYTHON · CLI",
      period: "최초 개발 2019.12.27",
      title: "음악 파일명 일괄 정리 도구 (modify_music_title)",
      subtitle: "지정한 폴더 내 음악 파일 이름의 구분자 공백 추가, 앞부분 자르기, 아티스트-제목 순서 변경을 수행하는 Python CLI 도구",
      summary:
        "폴더 안에 모여 있는 다수의 음악 파일 이름을 반복 작업 없이 규칙에 맞게 일괄 정리하기 위해 만든 Python 콘솔 유틸리티입니다.",
      role: "파일 일괄 처리 CLI 로직 단독 구현",
      stack: ["Python 3", "os"],
      highlights: [
        "os.listdir 및 os.rename을 활용한 폴더 단위 파일명 일괄 변경 기능 구현",
        "'-' 구분자 앞뒤 공백 삽입, 지정 글자 수만큼 앞부분 제거, 아티스트-제목 순서 맞바꾸기 3가지 모드 제공",
        "잘못된 명령 입력 처리 및 작업 완료 후 재실행 여부 확인 루프 구성"
      ],
      repoUrl: "https://github.com/sleepycode03/modify_music_title",
      repoLabel: "GitHub 저장소"
    },
    {
      id: "self-made-hangman",
      category: "python",
      categoryLabel: "PYTHON · CLI",
      period: "최초 개발 2019.12.27",
      title: "행맨 콘솔 게임 (self_made_hangman)",
      subtitle: "Python 표준 라이브러리만 사용해 7단계 ASCII 아트와 입력 검증을 구현한 터미널 단어 추리 게임",
      summary:
        "외부 라이브러리 없이 Python 기본 문법과 random 모듈만으로 구현한 텍스트 기반 행맨(Hangman) 게임입니다.",
      role: "게임 루프 및 입력 검증 로직 단독 구현",
      stack: ["Python 3"],
      highlights: [
        "오답 횟수(최대 6회)에 따라 7단계 ASCII 행맨 그래픽 출력",
        "한 글자 영문 소문자 여부, 이미 틀린 글자, 이미 맞힌 글자 중복 입력 검사 구현",
        "승리·패배 판정 시 정답 공개 및 재시작 선택 기능 제공"
      ],
      repoUrl: "https://github.com/sleepycode03/self_made_hangman",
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
      desc: "제품 안내 웹 페이지 구성 및 화면 구현"
    }
  ]
};
