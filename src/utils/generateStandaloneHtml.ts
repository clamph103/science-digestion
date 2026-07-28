/**
 * 단일 index.html 파일 생성 유틸리티
 * GitHub Pages 배포 또는 오프라인/USB 수업 활용을 위해 HTML+CSS+JS를 하나로 묶은 단일 파일 문자열을 생성합니다.
 */
export function getStandaloneHtmlContent(customApiKey = ""): string {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <!--
    ============================================================================
    [제약사항 및 실행 가이드: 중학교 2학년 과학 '인터랙티브 소화 과정 학습 웹앱']
    ============================================================================
    
    이 단일 HTML 파일은 중학교 2학년 과학 '사람의 소화' 단원을 위한 인터랙티브 웹 애플리케이션입니다.
    별도의 복잡한 설치나 서버 없이 웹 브라우저에서 바로 실행하거나 무료로 온라인 배포할 수 있습니다.
    
    ----------------------------------------------------------------------------
    [단계 1] 단일 index.html 파일로 저장하여 브라우저에서 바로 열어보는 방법
    ----------------------------------------------------------------------------
    1. 이 파일(digestive-app-single.html)을 컴퓨터 바탕화면이나 USB 등에 저장합니다.
    2. 인터넷이 연결되지 않은 컴퓨터나 태블릿에서도 크롬(Chrome), 엣지(Edge), 사파리(Safari)로
       이 파일을 더블 클릭하면 즉시 인터랙티브 소화 학습 앱이 실행됩니다.
    
    ----------------------------------------------------------------------------
    [단계 2] Google AI Studio에서 무료 API Key를 발급받아 코드에 입력하는 방법
    ----------------------------------------------------------------------------
    1. 구글 계정으로 https://aistudio.google.com/ 에 접속합니다.
    2. 좌측 상단의 [Get API key] -> [Create API key] 버튼을 클릭하여 무료 API 키를 발급받습니다.
    3. 발급받은 API 키('AIzaSy...')를 복사합니다.
    4. 방법 A (웹앱 내부 입력): 앱 상단의 '🔑 API Key 설정' 버튼을 누르고 키를 붙여넣으면 즉시 챗봇이 활성화됩니다.
    5. 방법 B (코드에 직접 고정): 이 HTML 파일 코드를 메모장으로 열고, 아래 스크립트 영역의 
       \`const DEFAULT_API_KEY = "";\` 쌍따옴표 사이에 발급받은 키를 넣고 저장하면 
       학생들이 키를 입력하지 않아도 바로 AI 소화계 닥터를 사용할 수 있습니다!
    
    ----------------------------------------------------------------------------
    [단계 3] GitHub Pages를 통해 학생들에게 URL 링크로 무료 배포하는 방법
    ----------------------------------------------------------------------------
    1. https://github.com 에 접속 및 로그인 후 [New repository]를 클릭하여 새 저장소를 만듭니다.
    2. 생성된 저장소에서 [Add file] -> [Upload files]를 선택하고, 
       이 파일의 이름을 'index.html'로 변경하여 업로드 후 [Commit changes]를 누릅니다.
    3. 저장소의 [Settings] -> [Pages] 메뉴로 이동합니다.
    4. Build and deployment에서 Branch를 'main'(또는 master), 폴더를 '/ (root)'로 선택 후 [Save]합니다.
    5. 1~2분 후 화면 상단에 배포 URL(예: https://내아이디.github.io/저장소이름/)이 생성됩니다.
    6. 이 링크를 카카오톡, 구글 클래스룸, QR 코드로 학생들에게 공유하면 무료 스마트 수업 완성!
    ============================================================================
  -->
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>🔬 중2 과학: 인터랙티브 소화 과정 학습 웹앱 (단일 HTML 에디션)</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- FontAwesome / Lucide Icons CDN -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
  <style>
    @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
    body { font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, Roboto, sans-serif; }
    .animate-pulse-slow { animation: pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
    .transition-all-300 { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
    /* 커스텀 스크롤바 */
    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: #f1f5f9; rounded: 4px; }
    ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
  </style>
</head>
<body class="bg-slate-50 text-slate-800 min-h-screen flex flex-col">

  <!-- 상단 네비게이션 헤더 -->
  <header class="bg-gradient-to-r from-teal-700 via-emerald-700 to-cyan-800 text-white shadow-lg sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 py-3 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl shadow-inner border border-white/30">
          🧬
        </div>
        <div>
          <h1 class="text-lg sm:text-xl font-bold tracking-tight flex items-center gap-2">
            중학교 2학년 과학: 사람의 소화 탐험
            <span class="text-xs font-medium px-2 py-0.5 bg-yellow-400 text-slate-900 rounded-full">인터랙티브 웹앱</span>
          </h1>
          <p class="text-xs text-emerald-100 hidden sm:block">클릭하고 체험하며 배우는 기계적 소화와 화학적 소화 효소의 비밀</p>
        </div>
      </div>
      <div class="flex items-center gap-2 flex-wrap justify-center">
        <button onclick="openApiKeyModal()" class="px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/30 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition">
          <i class="fa-solid fa-key text-yellow-300"></i> API Key 설정
        </button>
        <button onclick="switchTab('guide')" class="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-300 text-slate-900 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow transition">
          <i class="fa-solid fa-book-open"></i> 배포 및 사용 가이드
        </button>
      </div>
    </div>
    <!-- 메인 탭 네비게이션 -->
    <div class="bg-black/15 px-4 sm:px-6 overflow-x-auto">
      <div class="max-w-7xl mx-auto flex gap-1 sm:gap-2 border-t border-white/10 pt-2 pb-1">
        <button id="btn-tab-map" onclick="switchTab('map')" class="tab-btn px-4 py-2 rounded-t-xl font-bold text-sm flex items-center gap-2 bg-white text-teal-900 shadow-sm transition">
          <i class="fa-solid fa-person text-teal-600"></i> 소화기관 탐색
        </button>
        <button id="btn-tab-lab" onclick="switchTab('lab')" class="tab-btn px-4 py-2 rounded-t-xl font-semibold text-sm flex items-center gap-2 text-white/80 hover:bg-white/10 transition">
          <i class="fa-solid fa-flask text-amber-300"></i> 소화 효소 실험실
        </button>
        <button id="btn-tab-ai" onclick="switchTab('ai')" class="tab-btn px-4 py-2 rounded-t-xl font-semibold text-sm flex items-center gap-2 text-white/80 hover:bg-white/10 transition">
          <i class="fa-solid fa-robot text-cyan-300"></i> AI 소화계 닥터
        </button>
        <button id="btn-tab-quiz" onclick="switchTab('quiz')" class="tab-btn px-4 py-2 rounded-t-xl font-semibold text-sm flex items-center gap-2 text-white/80 hover:bg-white/10 transition">
          <i class="fa-solid fa-gamepad text-yellow-300"></i> 소화 게임 & 퀴즈
        </button>
      </div>
    </div>
  </header>

  <!-- 메인 컨텐츠 영역 -->
  <main class="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">

    <!-- TAB 1: 소화기관 탐색 맵 -->
    <section id="view-map" class="tab-view block space-y-6">
      <div class="bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200 rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-bold text-teal-900 flex items-center gap-2">
            🫀 인체 소화기관 인터랙티브 맵
          </h2>
          <p class="text-sm text-teal-700 mt-1">
            왼쪽 인체 윤곽선 다이어그램에서 소화기관을 클릭하거나, 아래 버튼을 눌러 각 기관의 기계적 소화와 화학적 소화 효소 작용을 확인하세요!
          </p>
        </div>
        <button onclick="startBolusSimulation()" id="btn-sim-start" class="px-5 py-3 bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 text-white font-bold rounded-xl shadow-md flex items-center gap-2 whitespace-nowrap transition transform hover:-translate-y-0.5">
          <i class="fa-solid fa-play"></i> 🍔 음식물 소화 시뮬레이션 시작
        </button>
      </div>

      <!-- 기관 빠른 선택 버튼 -->
      <div class="flex flex-wrap gap-2 justify-center py-1">
        <button onclick="selectOrgan('mouth')" id="pill-mouth" class="organ-pill px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-rose-400 bg-rose-500 text-white shadow-sm transition">
          👅 입 (Mouth)
        </button>
        <button onclick="selectOrgan('esophagus')" id="pill-esophagus" class="organ-pill px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-amber-300 bg-white text-amber-800 hover:bg-amber-50 shadow-sm transition">
          pre> 식도 (Esophagus)
        </button>
        <button onclick="selectOrgan('stomach')" id="pill-stomach" class="organ-pill px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-orange-300 bg-white text-orange-800 hover:bg-orange-50 shadow-sm transition">
          🫀 위 (Stomach)
        </button>
        <button onclick="selectOrgan('liver')" id="pill-liver" class="organ-pill px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-red-300 bg-white text-red-900 hover:bg-red-50 shadow-sm transition">
          🫁 간 (Liver) [소화선]
        </button>
        <button onclick="selectOrgan('gallbladder')" id="pill-gallbladder" class="organ-pill px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50 shadow-sm transition">
          🟢 쓸개 (Gallbladder) [소화선]
        </button>
        <button onclick="selectOrgan('pancreas')" id="pill-pancreas" class="organ-pill px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-yellow-300 bg-white text-yellow-800 hover:bg-yellow-50 shadow-sm transition">
          🌽 이자 (Pancreas) [소화선]
        </button>
        <button onclick="selectOrgan('small_intestine')" id="pill-small_intestine" class="organ-pill px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-indigo-300 bg-white text-indigo-800 hover:bg-indigo-50 shadow-sm transition">
          🌀 소장 (Small Intestine)
        </button>
        <button onclick="selectOrgan('large_intestine')" id="pill-large_intestine" class="organ-pill px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-stone-300 bg-white text-stone-800 hover:bg-stone-50 shadow-sm transition">
          🟤 대장 (Large Intestine)
        </button>
      </div>

      <!-- 다이어그램 + 카드 레이아웃 -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- 왼쪽: SVG 인체 다이어그램 -->
        <div class="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-md flex flex-col items-center justify-center relative min-h-[500px]">
          <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Human Digestive System Diagram</div>
          <svg viewBox="0 0 400 650" class="w-full max-w-[320px] h-auto drop-shadow-md overflow-visible">
            <!-- 인체 윤곽선 실루엣 -->
            <path d="M 160 20 C 140 20 125 40 125 65 C 125 80 135 95 145 105 C 110 115 60 140 50 190 L 45 320 L 75 320 L 80 220 L 100 240 L 100 620 L 160 620 L 160 420 L 240 420 L 240 620 L 300 620 L 300 240 L 320 220 L 325 320 L 355 320 L 350 190 C 340 140 290 115 255 105 C 265 95 275 80 275 65 C 275 40 260 20 240 20 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
            
            <!-- 식도 (Esophagus) -->
            <path id="svg-esophagus" onclick="selectOrgan('esophagus')" d="M 195 110 L 195 230" stroke="#f59e0b" stroke-width="14" stroke-linecap="round" class="cursor-pointer hover:opacity-80 transition" />
            <text x="215" y="170" fill="#d97706" font-size="12" font-weight="bold">식도</text>

            <!-- 간 (Liver) -->
            <path id="svg-liver" onclick="selectOrgan('liver')" d="M 130 235 C 130 220 180 220 205 235 C 215 245 200 275 160 275 C 135 275 130 250 130 235 Z" fill="#991b1b" stroke="#7f1d1d" stroke-width="2" class="cursor-pointer hover:opacity-80 transition" />
            <text x="145" y="255" fill="#ffffff" font-size="12" font-weight="bold">간</text>

            <!-- 쓸개 (Gallbladder) -->
            <circle id="svg-gallbladder" onclick="selectOrgan('gallbladder')" cx="165" cy="280" r="10" fill="#059669" stroke="#047857" stroke-width="2" class="cursor-pointer hover:scale-125 transition" />
            <text x="135" y="295" fill="#059669" font-size="11" font-weight="bold">쓸개</text>

            <!-- 위 (Stomach) -->
            <path id="svg-stomach" onclick="selectOrgan('stomach')" d="M 200 235 C 230 225 260 235 265 260 C 270 285 240 305 205 290 C 190 280 190 250 200 235 Z" fill="#ea580c" stroke="#c2410c" stroke-width="2" class="cursor-pointer hover:opacity-80 transition" />
            <text x="225" y="265" fill="#ffffff" font-size="13" font-weight="bold">위</text>

            <!-- 이자 (Pancreas) -->
            <path id="svg-pancreas" onclick="selectOrgan('pancreas')" d="M 190 295 C 210 290 240 295 250 305 C 230 315 200 310 190 295 Z" fill="#eab308" stroke="#ca8a04" stroke-width="2" class="cursor-pointer hover:opacity-80 transition" />
            <text x="255" y="305" fill="#b45309" font-size="12" font-weight="bold">이자</text>

            <!-- 대장 (Large Intestine) -->
            <path id="svg-large_intestine" onclick="selectOrgan('large_intestine')" d="M 140 380 L 140 320 C 140 310 150 310 200 315 C 250 310 260 310 260 320 L 260 390 C 260 405 240 410 220 410 L 200 430" fill="none" stroke="#57534e" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" class="cursor-pointer hover:opacity-80 transition" />
            <text x="270" y="360" fill="#44403c" font-size="12" font-weight="bold">대장</text>

            <!-- 소장 (Small Intestine) -->
            <path id="svg-small_intestine" onclick="selectOrgan('small_intestine')" d="M 170 335 C 190 330 210 340 230 335 C 235 350 210 360 180 355 C 170 370 200 380 230 375 C 220 390 190 395 175 385" fill="none" stroke="#6366f1" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" class="cursor-pointer hover:opacity-80 transition" />
            <text x="190" y="365" fill="#ffffff" font-size="12" font-weight="bold">소장</text>

            <!-- 입 (Mouth) -->
            <circle id="svg-mouth" onclick="selectOrgan('mouth')" cx="195" cy="85" r="16" fill="#f43f5e" stroke="#e11d48" stroke-width="2" class="cursor-pointer hover:scale-110 transition animate-pulse-slow" />
            <text x="220" y="90" fill="#e11d48" font-size="13" font-weight="bold">입 (침/아밀레이스)</text>

            <!-- 시뮬레이션 이동 음식물 알갱이 (Bolus) -->
            <circle id="sim-bolus" cx="195" cy="85" r="10" fill="#facc15" stroke="#b45309" stroke-width="3" class="hidden drop-shadow-lg transition-all duration-700 ease-in-out z-50" />
          </svg>
          <div class="mt-4 flex gap-4 text-xs font-semibold text-slate-600">
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-rose-500 inline-block"></span> 소화관 (음식물 이동)</span>
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-amber-500 inline-block"></span> 소화선 (소화액 분비)</span>
          </div>
        </div>

        <!-- 오른쪽: 선택된 기관 상세 정보 카드 -->
        <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-lg min-h-[500px] flex flex-col justify-between" id="organ-detail-card">
          <!-- JS에서 동적 렌더링 됨 -->
        </div>
      </div>
    </section>

    <!-- TAB 2: 소화 효소 실험실 -->
    <section id="view-lab" class="tab-view hidden space-y-6">
      <div class="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 sm:p-6 shadow-sm">
        <h2 class="text-xl sm:text-2xl font-bold text-amber-900 flex items-center gap-2">
          🧪 3대 영양소 분해 효소 시뮬레이션 실험실
        </h2>
        <p class="text-sm text-amber-800 mt-1">
          우리가 먹은 밥(탄수화물), 고기(단백질), 참기름(지방)이 소화 효소를 만나 어떻게 잘게 분해되는지 단계별로 확인해보세요!
        </p>
      </div>

      <div class="flex gap-2 border-b border-slate-200 pb-3">
        <button onclick="selectLab('carbohydrate')" id="lab-btn-carb" class="lab-btn px-5 py-2.5 rounded-xl font-bold text-sm bg-amber-500 text-white shadow-sm flex items-center gap-2">
          🍞 탄수화물 (녹말)
        </button>
        <button onclick="selectLab('protein')" id="lab-btn-prot" class="lab-btn px-5 py-2.5 rounded-xl font-bold text-sm bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-2">
          🥩 단백질
        </button>
        <button onclick="selectLab('fat')" id="lab-btn-fat" class="lab-btn px-5 py-2.5 rounded-xl font-bold text-sm bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-2">
          🧈 지방
        </button>
      </div>

      <div id="lab-content" class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-md">
        <!-- JS에서 동적 렌더링 됨 -->
      </div>
    </section>

    <!-- TAB 3: AI 소화계 닥터 Q&A -->
    <section id="view-ai" class="tab-view hidden space-y-6">
      <div class="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-bold text-cyan-950 flex items-center gap-2">
            🤖 Gemini AI 소화계 닥터 Q&A 챗봇
          </h2>
          <p class="text-sm text-cyan-800 mt-1">
            "위에서는 왜 밥이 소화 안 돼요?", "쓸개즙은 효소가 맞나요?" 중학교 2학년 눈높이에 맞게 무엇이든 물어보세요!
          </p>
        </div>
        <div class="text-right">
          <span class="text-xs font-semibold px-3 py-1 bg-cyan-600 text-white rounded-full">Google Gemini AI Engine</span>
        </div>
      </div>

      <!-- 추천 질문 칩 -->
      <div class="space-y-2">
        <label class="text-xs font-bold text-slate-500 uppercase tracking-wider">💡 자주 묻는 질문 클릭해보기:</label>
        <div class="flex flex-wrap gap-2">
          <button onclick="askAiQuestion('🤔 위에서는 왜 밥(탄수화물)이 소화되지 않나요?')" class="px-3 py-1.5 bg-white hover:bg-cyan-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:text-cyan-800 transition">
            🤔 위에서는 왜 밥(탄수화물)이 소화되지 않나요?
          </button>
          <button onclick="askAiQuestion('🫧 쓸개즙은 왜 소화 효소가 아니라고 하나요?')" class="px-3 py-1.5 bg-white hover:bg-cyan-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:text-cyan-800 transition">
            🫧 쓸개즙은 왜 소화 효소가 아니라고 하나요?
          </button>
          <button onclick="askAiQuestion('🏸 소장 안쪽 벽에 있는 융털은 왜 테니스장만큼 넓은가요?')" class="px-3 py-1.5 bg-white hover:bg-cyan-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:text-cyan-800 transition">
            🏸 소장 안쪽 벽 융털은 왜 그렇게 넓은가요?
          </button>
          <button onclick="askAiQuestion('🍗 우리가 먹은 치킨(단백질+지방)은 어디어디를 거쳐 소화되나요?')" class="px-3 py-1.5 bg-white hover:bg-cyan-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:text-cyan-800 transition">
            🍗 치킨(단백질+지방) 소화 과정 알려주세요!
          </button>
        </div>
      </div>

      <!-- 채팅 대화창 -->
      <div class="bg-white rounded-3xl border border-slate-200 shadow-md flex flex-col h-[500px]">
        <div id="chat-messages" class="flex-1 p-6 overflow-y-auto space-y-4">
          <div class="flex items-start gap-3">
            <div class="w-9 h-9 rounded-full bg-cyan-100 text-cyan-800 flex items-center justify-center text-lg font-bold flex-shrink-0">🩺</div>
            <div class="bg-slate-100 text-slate-800 p-4 rounded-2xl rounded-tl-none max-w-[80%] text-sm sm:text-base leading-relaxed">
              안녕! 나는 너희들의 소화 궁금증을 해결해 줄 <strong>'소화계 닥터'</strong> 선생님이야! 🩺✨<br/>
              소화기관이나 3대 영양소의 소화 효소에 대해 궁금한 점이 있다면 무엇이든 물어봐. 쉽고 재밌게 비유해서 설명해줄게!
            </div>
          </div>
        </div>
        <div class="p-4 border-t border-slate-100 bg-slate-50 rounded-b-3xl flex gap-2">
          <input type="text" id="ai-input" onkeypress="if(event.key==='Enter') sendAiMessage()" placeholder="예: 대장에서는 왜 소화효소가 나오지 않나요?" class="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm" />
          <button onclick="sendAiMessage()" id="btn-send-ai" class="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-xl shadow transition flex items-center gap-2">
            <span>질문하기</span> <i class="fa-solid fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </section>

    <!-- TAB 4: 게임 & 미니 퀴즈 -->
    <section id="view-quiz" class="tab-view hidden space-y-6">
      <div class="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 rounded-2xl p-4 sm:p-6 shadow-sm">
        <h2 class="text-xl sm:text-2xl font-bold text-yellow-950 flex items-center gap-2">
          🎮 중2 과학 소화 마스터 미니 퀴즈 & 순서 게임
        </h2>
        <p class="text-sm text-yellow-800 mt-1">
          배운 내용을 게임과 퀴즈로 재미있게 확인하고, 100점 만점에 도전하여 <strong>[🏆 소화 마스터 인증서]</strong>를 획득해보세요!
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- 미니 게임: 소화 순서 맞추기 -->
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-md flex flex-col justify-between">
          <div>
            <h3 class="text-lg font-bold text-slate-800 flex items-center gap-2 mb-2">
              🍔 음식물 여행 경로 순서 맞추기
            </h3>
            <p class="text-xs text-slate-500 mb-4">
              우리가 섭취한 음식물이 통과하는 소화관의 순서를 올바르게 클릭하여 나열해보세요! (간/쓸개/이자는 소화액만 붓는 소화선입니다)
            </p>
            <div id="path-game-options" class="flex flex-wrap gap-2 mb-4">
              <button onclick="addToPath('위')" class="px-3 py-2 bg-orange-100 hover:bg-orange-200 text-orange-900 font-bold rounded-lg text-sm transition">위</button>
              <button onclick="addToPath('대장')" class="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-900 font-bold rounded-lg text-sm transition">대장</button>
              <button onclick="addToPath('입')" class="px-3 py-2 bg-rose-100 hover:bg-rose-200 text-rose-900 font-bold rounded-lg text-sm transition">입</button>
              <button onclick="addToPath('소장')" class="px-3 py-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-bold rounded-lg text-sm transition">소장</button>
              <button onclick="addToPath('식도')" class="px-3 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold rounded-lg text-sm transition">식도</button>
            </div>
            <div class="p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 min-h-[80px] flex items-center justify-center gap-2 flex-wrap" id="path-game-result">
              <span class="text-slate-400 text-sm">위의 기관들을 순서대로 눌러보세요!</span>
            </div>
          </div>
          <div class="flex gap-2 mt-4">
            <button onclick="checkPathGame()" class="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm transition shadow">정답 확인</button>
            <button onclick="resetPathGame()" class="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl text-sm transition">초기화</button>
          </div>
        </div>

        <!-- 미니 퀴즈 진행 상태 -->
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-md flex flex-col justify-between" id="quiz-container">
          <!-- JS 동적 렌더링 -->
        </div>
      </div>
    </section>

    <!-- TAB 5: 배포 및 사용 가이드 -->
    <section id="view-guide" class="tab-view hidden space-y-6">
      <div class="bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <h2 class="text-2xl sm:text-3xl font-extrabold flex items-center gap-3">
          📖 중학교 2학년 과학 '소화 과정 웹앱' 사용 & 배포 가이드
        </h2>
        <p class="text-indigo-200 mt-2 text-sm sm:text-base">
          선생님과 학생들이 스마트 기기, 태블릿, PC 어디서든 무료로 학습할 수 있는 3가지 완벽 배포 방법 안내입니다.
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <button onclick="downloadStandaloneHtml()" class="px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-extrabold rounded-xl shadow-lg flex items-center gap-2 transform transition hover:scale-105">
            <i class="fa-solid fa-download"></i> 📥 단일 index.html 파일 다운로드 (오프라인/배포용)
          </button>
          <button onclick="openApiKeyModal()" class="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-xl transition flex items-center gap-2">
            <i class="fa-solid fa-key text-yellow-300"></i> AI Studio API Key 설정법 보기
          </button>
        </div>
      </div>

      <!-- 가이드 내용 3단계 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
          <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-lg">1</div>
          <h3 class="font-bold text-lg text-slate-800">단일 HTML 파일로 실행 (오프라인 수업)</h3>
          <p class="text-sm text-slate-600 leading-relaxed">
            위에 있는 <strong>'📥 단일 index.html 파일 다운로드'</strong> 버튼을 누르면 이 모든 앱 코드가 하나로 통합된 파일이 저장됩니다.<br/>
            인터넷이 안 되는 학교 실습실이나 USB에서도 더블 클릭만 하면 즉시 실행됩니다!
          </p>
        </div>
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
          <div class="w-10 h-10 rounded-xl bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold text-lg">2</div>
          <h3 class="font-bold text-lg text-slate-800">Google AI Studio 무료 API Key 연결</h3>
          <p class="text-sm text-slate-600 leading-relaxed">
            Google AI Studio(aistudio.google.com)에서 무료 API Key를 생성합니다.<br/>
            우측 상단 <strong>'🔑 API Key 설정'</strong>에 넣으면 Gemini 기반 '소화계 닥터 챗봇'이 학생들의 모든 호기심을 실시간으로 해결해 줍니다!
          </p>
        </div>
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
          <div class="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-lg">3</div>
          <h3 class="font-bold text-lg text-slate-800">GitHub Pages URL 무료 배포</h3>
          <p class="text-sm text-slate-600 leading-relaxed">
            GitHub에 새 저장소를 만들고 다운로드한 단일 파일을 <code class="bg-slate-100 px-1 py-0.5 rounded text-rose-600 font-mono">index.html</code>로 업로드하세요.<br/>
            [Settings -> Pages]에서 배포를 켜면 URL 링크가 생성되어 카카오톡이나 QR 코드로 전체 학생에게 배포할 수 있습니다!
          </p>
        </div>
      </div>
    </section>

  </main>

  <!-- API Key 설정 모달 -->
  <div id="api-modal" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 hidden flex items-center justify-center p-4">
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b pb-3">
        <h3 class="text-lg font-bold text-slate-800 flex items-center gap-2">
          🔑 Google AI Studio API Key 설정
        </h3>
        <button onclick="closeApiKeyModal()" class="text-slate-400 hover:text-slate-600 font-bold text-xl">&times;</button>
      </div>
      <p class="text-xs text-slate-600 leading-relaxed">
        Google AI Studio에서 발급받은 무료 API Key를 입력하면 'AI 소화계 닥터'가 즉시 활성화됩니다.<br/>
        입력된 키는 브라우저 내부 로컬 저장소(localStorage)에만 안전하게 저장됩니다.
      </p>
      <div>
        <input type="password" id="input-api-key" placeholder="AIzaSy..." class="w-full px-4 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none font-mono" />
      </div>
      <div class="flex gap-2 justify-end pt-2">
        <button onclick="closeApiKeyModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm font-semibold">취소</button>
        <button onclick="saveApiKey()" class="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-sm shadow">저장하기</button>
      </div>
    </div>
  </div>

  <footer class="bg-slate-900 text-slate-400 py-6 px-4 text-center text-xs space-y-1">
    <p>© 중학교 2학년 과학 '사람의 소화' 단원 인터랙티브 학습 교재 (AI Studio 에디션)</p>
    <p class="text-slate-500">HTML5 + Vanilla JS + Tailwind CSS + Google Gemini AI Powered</p>
  </footer>

  <script>
    // ==========================================
    // 기본 데이터 및 전역 상태 관리
    // ==========================================
    const DEFAULT_API_KEY = "${customApiKey}"; // 코드 고정 시 여기에 키 입력 가능
    let currentApiKey = localStorage.getItem("GEMINI_API_KEY") || DEFAULT_API_KEY;
    let currentOrgan = "mouth";
    let currentLab = "carbohydrate";
    let currentQuizIndex = 0;
    let quizScore = 0;
    let userPath = [];
    const CORRECT_PATH = ["입", "식도", "위", "소장", "대장"];

    const ORGANS = {
      mouth: {
        name: "입", eng: "Mouth", cat: "소화관", color: "rose", bg: "bg-rose-50 text-rose-950 border-rose-200",
        loc: "소화관의 시작점으로 이로 씹고 혀로 섞어주는 곳입니다.",
        mech: "이로 음식물을 잘게 부수는 저작 운동과 혀로 침과 섞는 혼합 운동이 일어납니다.",
        chem: [{ enz: "침 속 아밀레이스", act: "녹말(탄수화물)을 엿당으로 처음 분해합니다. 밥을 오래 씹으면 단맛이 나는 이유입니다!" }],
        fact: "사람은 하루에 약 1~1.5리터의 침을 흘린답니다!"
      },
      esophagus: {
        name: "식도", eng: "Esophagus", cat: "소화관", color: "amber", bg: "bg-amber-50 text-amber-950 border-amber-200",
        loc: "입과 위를 연결하는 길이 약 25cm의 근육질 관입니다.",
        mech: "식도 근육이 수축·이완하는 꿈틀운동(연동운동)으로 음식물을 위로 밀어냅니다.",
        chem: [],
        fact: "물구나무를 서서 물을 마셔도 식도의 꿈틀운동 덕분에 위로 넘어간답니다!"
      },
      stomach: {
        name: "위", eng: "Stomach", cat: "소화관", color: "orange", bg: "bg-orange-50 text-orange-950 border-orange-200",
        loc: "배의 왼쪽 윗부분에 위치한 주머니 모양 기관으로 가장 크게 부풀어 오릅니다.",
        mech: "강력한 꿈틀운동으로 음식물과 위액을 골고루 섞어 죽 같은 상태로 만듭니다.",
        chem: [{ enz: "펩신 + 위산(염산)", act: "펩신이 단백질을 중간 단계 단백질로 분해합니다. 강한 산성인 위산이 펩신 작용을 돕고 살균합니다." }],
        fact: "위산은 금속도 녹일 만큼 강하지만, 위벽의 끈적한 점액이 위 자체를 안전하게 보호합니다!"
      },
      liver: {
        name: "간", eng: "Liver", cat: "소화선", color: "red", bg: "bg-red-50 text-red-950 border-red-200",
        loc: "가슴 오른쪽 아래에 위치한 우리 몸에서 가장 큰 내부 기관입니다.",
        mech: "지방의 소화를 돕는 쓸개즙(담즙)을 생성합니다. (※ 쓸개즙은 간에서 만들어집니다!)",
        chem: [{ enz: "쓸개즙 (소화 효소 아님!)", act: "소화 효소는 없지만 큰 지방 덩어리를 작은 방울로 쪼개는 유화 작용을 하여 리파이스의 작용을 돕습니다." }],
        fact: "간은 70%가 손상되어도 스스로 재생할 수 있는 슈퍼 기관입니다!"
      },
      gallbladder: {
        name: "쓸개 (담낭)", eng: "Gallbladder", cat: "소화선", color: "emerald", bg: "bg-emerald-50 text-emerald-950 border-emerald-200",
        loc: "간 바로 아래쪽에 붙어 있는 작은 청록색 주머니입니다.",
        mech: "간에서 만든 쓸개즙을 저장·농축해 두었다가 십이지장으로 분비합니다.",
        chem: [{ enz: "쓸개즙 저장 및 분비", act: "소화 효소는 없으며 지방을 부드럽게 만드는 유화제 역할을 합니다." }],
        fact: "대변의 황갈색(똥색)은 쓸개즙 속 색소 때문이랍니다!"
      },
      pancreas: {
        name: "이자 (췌장)", eng: "Pancreas", cat: "소화선", color: "yellow", bg: "bg-yellow-50 text-yellow-950 border-yellow-200",
        loc: "위의 뒤쪽 아래에 가로로 길게 누워 있는 나뭇잎 모양 기관입니다.",
        mech: "3대 영양소를 모두 분해하는 강력한 종합 소화액(이자액)을 만들어 소장으로 분비합니다.",
        chem: [
          { enz: "아밀레이스", act: "미처 분해되지 못한 녹말을 엿당으로 분해합니다." },
          { enz: "트립신", act: "단백질을 더 짧은 단백질 조각으로 분해합니다." },
          { enz: "리파이스", act: "유화된 지방을 지방산과 모노글리세리드로 최종 분해합니다." }
        ],
        fact: "이자는 소화액뿐 아니라 혈당을 조절하는 인슐린도 분비하는 조절 센터입니다."
      },
      small_intestine: {
        name: "소장", eng: "Small Intestine", cat: "소화관", color: "indigo", bg: "bg-indigo-50 text-indigo-950 border-indigo-200",
        loc: "배 중앙에 꼬불꼬불하게 뭉쳐 있는 6~7m 길이의 가장 긴 소화관입니다.",
        mech: "꿈틀운동과 분절운동으로 소화액과 음식물을 섞고 이동시킵니다.",
        chem: [
          { enz: "탄수화물/단백질 분해효소", act: "소장 상피세포에서 나오는 효소가 엿당을 포도당으로, 단백질 조각을 아미노산으로 최종 분해합니다." },
          { enz: "영양소 흡수 (융털)", act: "분해된 포도당, 아미노산(모세혈관)과 지방산+모노글리세리드(암죽관)가 융털을 통해 흡수됩니다." }
        ],
        fact: "소장 안쪽 벽 융털을 모두 펴면 면적이 테니스 코트 1개만큼 넓어집니다!"
      },
      large_intestine: {
        name: "대장", eng: "Large Intestine", cat: "소화관", color: "stone", bg: "bg-stone-50 text-stone-950 border-stone-200",
        loc: "소장의 테두리를 ㄷ자 모양으로 둘러싸고 있는 약 1.5m의 관입니다.",
        mech: "꿈틀운동으로 남은 찌꺼기를 항문 쪽으로 이동시킵니다.",
        chem: [{ enz: "소화 효소 분비 없음!", act: "소화 효소가 분비되지 않아 화학적 소화는 없으며, 남은 수분을 흡수하고 대변을 만듭니다." }],
        fact: "우리 대장 속에는 무려 38조 마리 이상의 장내 미생물이 살고 있답니다!"
      }
    };

    const LABS = {
      carbohydrate: {
        title: "🍞 탄수화물 (녹말) 분해 실험실",
        initial: "녹말 (긴 포도당 사슬)",
        final: "포도당 (단당류 -> 모세혈관 흡수)",
        desc: "밥이나 빵 속 녹말은 거대한 고분자라서 소장 융털을 통과하지 못해요. 가위 효소들이 단계별로 싹둑 잘라줍니다!",
        steps: [
          { name: "1단계: 입 / 이자액 (아밀레이스)", detail: "침과 이자액 속 아밀레이스가 긴 녹말 사슬을 2개씩 짝지은 엿당으로 자릅니다." },
          { name: "2단계: 소장 벽 (탄수화물 분해효소)", detail: "소장 상피세포 효소가 엿당을 낱개의 포도당 알갱이로 완벽히 쪼개어 혈관으로 흡수합니다!" }
        ]
      },
      protein: {
        title: "🥩 단백질 분해 실험실",
        initial: "단백질 (엉킨 아미노산 사슬)",
        final: "아미노산 (최종 단위 -> 모세혈관 흡수)",
        desc: "고기나 계란 속 단백질은 복잡하게 엉킨 털실 뭉치 같아요. 위산과 3가지 효소가 협동하여 낱개 구슬로 만듭니다.",
        steps: [
          { name: "1단계: 위장 (펩신 + 위산)", detail: "강한 산성인 위산이 단백질을 풀어주면 펩신이 큼직하게 잘라 중간 단계 단백질로 만듭니다." },
          { name: "2단계: 이자액(트립신) & 소장(펩티다이스)", detail: "트립신과 소장 효소가 협동하여 낱개 구슬 같은 아미노산으로 최종 분해합니다!" }
        ]
      },
      fat: {
        title: "🧈 지방 분해 실험실",
        initial: "큰 지방 덩어리",
        final: "지방산 + 모노글리세리드 (암죽관 흡수)",
        desc: "물과 섞이지 않는 기름 덩어리입니다. 쓸개즙이 비누처럼 부드럽게 유화시킨 후 리파이스가 분해합니다.",
        steps: [
          { name: "1단계: 소장/십이지장 (쓸개즙의 유화)", detail: "소화 효소는 아니지만 쓸개즙이 큰 기름 덩어리를 수많은 작은 방울로 쪼개어 면적을 넓힙니다." },
          { name: "2단계: 이자액 (리파이스)", detail: "이자액 속 리파이스가 유화된 지방을 지방산 2개와 모노글리세리드 1개로 완벽 분해합니다!" }
        ]
      }
    };

    const QUIZZES = [
      { q: "쓸개즙 속에는 강력한 지방 분해 소화 효소가 들어있다.", ox: false, exp: "❌ 쓸개즙에는 소화 효소가 없습니다! 지방을 작은 알갱이로 부수는 유화 작용만 돕습니다." },
      { q: "침 속의 소화 효소 [아밀레이스]는 녹말을 엿당으로 분해한다.", ox: true, exp: "⭕ 맞습니다! 밥을 입에서 오래 씹으면 아밀레이스 덕분에 엿당이 만들어져 단맛이 납니다." },
      { q: "위액에서 분비되어 단백질을 처음으로 분해하는 소화 효소의 이름은?", opts: ["아밀레이스", "펩신", "리파이스", "트립신"], ans: "펩신", exp: "💡 위샘에서 나오는 펩신이 위산의 도움을 받아 단백질 소화를 시작합니다!" },
      { q: "음식물이 지나가는 [소화관]의 올바른 순서는?", opts: ["입 -> 식도 -> 위 -> 간 -> 소장 -> 대장", "입 -> 식도 -> 위 -> 소장 -> 대장 -> 항문", "입 -> 식도 -> 소장 -> 위 -> 대장"], ans: "입 -> 식도 -> 위 -> 소장 -> 대장 -> 항문", exp: "💡 간, 쓸개, 이자는 음식물이 직접 통과하지 않는 소화선 기관입니다." },
      { q: "소장 안쪽 벽의 융털은 표면적을 아주 넓게 만들어 영양소를 빠르게 흡수한다.", ox: true, exp: "⭕ 맞습니다! 소장 융털을 모두 펴면 테니스 코트만큼 넓어집니다." }
    ];

    // ==========================================
    // UI 로직 및 이벤트 컨트롤러
    // ==========================================
    function switchTab(tabId) {
      document.querySelectorAll(".tab-view").forEach(el => el.classList.add("hidden"));
      document.getElementById("view-" + tabId).classList.remove("hidden");
      document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.className = "tab-btn px-4 py-2 rounded-t-xl font-semibold text-sm flex items-center gap-2 text-white/80 hover:bg-white/10 transition";
      });
      const activeBtn = document.getElementById("btn-tab-" + tabId);
      if(activeBtn) {
        activeBtn.className = "tab-btn px-4 py-2 rounded-t-xl font-bold text-sm flex items-center gap-2 bg-white text-teal-900 shadow-sm transition";
      }
      if(tabId === "map") selectOrgan(currentOrgan);
      if(tabId === "lab") selectLab(currentLab);
      if(tabId === "quiz") renderQuiz();
    }

    function selectOrgan(organId) {
      currentOrgan = organId;
      const data = ORGANS[organId];
      if(!data) return;

      // 버튼 스타일 업데이트
      document.querySelectorAll(".organ-pill").forEach(btn => {
        btn.className = "organ-pill px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border bg-white text-slate-700 hover:bg-slate-100 shadow-sm transition";
      });
      const activePill = document.getElementById("pill-" + organId);
      if(activePill) activePill.className = "organ-pill px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border bg-teal-600 text-white shadow-md transition scale-105";

      // SVG 하이라이트
      ["svg-esophagus", "svg-liver", "svg-gallbladder", "svg-stomach", "svg-pancreas", "svg-small_intestine", "svg-large_intestine", "svg-mouth"].forEach(id => {
        const el = document.getElementById(id);
        if(el) el.style.opacity = "0.4";
      });
      const targetSvg = document.getElementById("svg-" + organId);
      if(targetSvg) targetSvg.style.opacity = "1";

      // 상세 카드 렌더링
      const card = document.getElementById("organ-detail-card");
      card.innerHTML = \`
        <div>
          <div class="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <span class="px-2.5 py-1 rounded-full text-xs font-extrabold \${data.cat==='소화관'?'bg-rose-100 text-rose-800':'bg-amber-100 text-amber-800'}">\${data.cat}</span>
              <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">\${data.name} <span class="text-base font-normal text-slate-500">\${data.eng}</span></h3>
            </div>
            <div class="w-12 h-12 rounded-2xl \${data.bg} flex items-center justify-center text-2xl font-bold shadow-sm">\${data.cat==='소화관'?'🔥':'🧪'}</div>
          </div>
          <p class="text-sm font-semibold text-slate-700 mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200">\${data.loc}</p>
          
          <div class="mt-5 space-y-4">
            <div class="p-4 rounded-2xl bg-orange-50/70 border border-orange-200">
              <h4 class="text-xs font-bold uppercase tracking-wider text-orange-800 flex items-center gap-1.5"><i class="fa-solid fa-gears"></i> 기계적 소화</h4>
              <p class="text-sm text-slate-800 mt-1 font-medium">\${data.mech}</p>
            </div>
            
            <div class="p-4 rounded-2xl bg-teal-50/70 border border-teal-200">
              <h4 class="text-xs font-bold uppercase tracking-wider text-teal-800 flex items-center gap-1.5"><i class="fa-solid fa-flask"></i> 화학적 소화 효소 작용</h4>
              \${data.chem.length > 0 ? data.chem.map(c => \`
                <div class="mt-2 p-2.5 bg-white rounded-xl border border-teal-100 text-sm">
                  <span class="font-bold text-teal-900">\${c.enz}:</span> <span class="text-slate-700">\${c.act}</span>
                </div>
              \`).join('') : '<p class="text-sm text-slate-500 mt-1 italic">이 기관에서는 소화 효소가 분비되지 않습니다.</p>'}
            </div>
          </div>
        </div>
        <div class="mt-6 p-4 rounded-2xl bg-gradient-to-r from-yellow-100 to-amber-100 border border-yellow-300 flex items-start gap-3">
          <span class="text-xl">💡</span>
          <p class="text-xs sm:text-sm font-semibold text-amber-950"><strong>소화계 닥터의 Fun Fact:</strong> \${data.fact}</p>
        </div>
      \`;
    }

    // 음식물 시뮬레이션
    function startBolusSimulation() {
      const bolus = document.getElementById("sim-bolus");
      const btn = document.getElementById("btn-sim-start");
      if(!bolus) return;
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 음식물 소화 여행 중...';
      bolus.classList.remove("hidden");
      
      const steps = [
        { id: "mouth", x: 195, y: 85, time: 0 },
        { id: "esophagus", x: 195, y: 170, time: 1000 },
        { id: "stomach", x: 215, y: 265, time: 2000 },
        { id: "small_intestine", x: 200, y: 350, time: 3500 },
        { id: "large_intestine", x: 140, y: 360, time: 5000 }
      ];

      steps.forEach((st, i) => {
        setTimeout(() => {
          bolus.setAttribute("cx", st.x);
          bolus.setAttribute("cy", st.y);
          selectOrgan(st.id);
          if(i === steps.length - 1) {
            setTimeout(() => {
              bolus.classList.add("hidden");
              btn.disabled = false;
              btn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> 시뮬레이션 다시 보기';
            }, 1200);
          }
        }, st.time);
      });
    }

    function selectLab(labId) {
      currentLab = labId;
      const data = LABS[labId];
      if(!data) return;
      
      document.querySelectorAll(".lab-btn").forEach(btn => {
        btn.className = "lab-btn px-5 py-2.5 rounded-xl font-bold text-sm bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-2 transition";
      });
      const activeBtn = document.getElementById("lab-btn-" + labId.substring(0,4));
      if(activeBtn) activeBtn.className = "lab-btn px-5 py-2.5 rounded-xl font-bold text-sm bg-amber-500 text-white shadow-sm flex items-center gap-2 transition scale-105";

      const container = document.getElementById("lab-content");
      container.innerHTML = \`
        <div class="border-b border-slate-200 pb-4">
          <h3 class="text-2xl font-extrabold text-slate-900">\${data.title}</h3>
          <p class="text-sm text-slate-600 mt-1">\${data.desc}</p>
        </div>
        <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col justify-between">
            <div>
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">최초 상태</span>
              <div class="text-3xl my-3">🧶</div>
              <h4 class="font-extrabold text-slate-800 text-base">\${data.initial}</h4>
            </div>
            <span class="text-xs px-2.5 py-1 bg-rose-100 text-rose-800 rounded-full font-bold mt-3">융털 통과 불가 ❌</span>
          </div>
          \${data.steps.map(st => \`
            <div class="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 text-center flex flex-col justify-between relative">
              <div class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-amber-500 text-white text-xs font-extrabold rounded-full shadow-sm">\${st.name.split(':')[0]}</div>
              <div class="mt-2">
                <span class="text-xs font-bold text-amber-900">\${st.name.split(':')[1]}</span>
                <div class="text-3xl my-3 animate-bounce">✂️</div>
                <p class="text-xs font-semibold text-slate-700 leading-relaxed">\${st.detail}</p>
              </div>
              <span class="text-xs px-2.5 py-1 bg-amber-200 text-amber-900 rounded-full font-bold mt-3">소화 효소 작용 중 ⚡</span>
            </div>
          \`).join('')}
          <div class="p-5 rounded-2xl bg-emerald-50 border border-emerald-300 text-center flex flex-col justify-between">
            <div>
              <span class="text-xs font-bold text-emerald-600 uppercase tracking-wider">최종 분해 산물</span>
              <div class="text-3xl my-3">💎</div>
              <h4 class="font-extrabold text-emerald-950 text-base">\${data.final}</h4>
            </div>
            <span class="text-xs px-2.5 py-1 bg-emerald-600 text-white rounded-full font-bold mt-3">소장 융털 흡수 성공 ⭕</span>
          </div>
        </div>
      \`;
    }

    // AI 챗봇 로직
    async function sendAiMessage() {
      const input = document.getElementById("ai-input");
      const text = input.value.trim();
      if(!text) return;
      input.value = "";
      
      const chat = document.getElementById("chat-messages");
      chat.innerHTML += \`
        <div class="flex items-start gap-3 justify-end">
          <div class="bg-cyan-600 text-white p-4 rounded-2xl rounded-tr-none max-w-[80%] text-sm sm:text-base font-medium shadow-sm">\${text}</div>
          <div class="w-9 h-9 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-sm font-bold flex-shrink-0">나</div>
        </div>
        <div id="ai-loading" class="flex items-start gap-3">
          <div class="w-9 h-9 rounded-full bg-cyan-100 text-cyan-800 flex items-center justify-center text-lg font-bold flex-shrink-0">🩺</div>
          <div class="bg-slate-100 text-slate-500 p-4 rounded-2xl rounded-tl-none text-sm animate-pulse flex items-center gap-2">
            <i class="fa-solid fa-spinner fa-spin"></i> 소화계 닥터 선생님이 열심히 답변을 생각하는 중...
          </div>
        </div>
      \`;
      chat.scrollTop = chat.scrollHeight;

      if(!currentApiKey) {
        document.getElementById("ai-loading")?.remove();
        chat.innerHTML += \`
          <div class="flex items-start gap-3">
            <div class="w-9 h-9 rounded-full bg-rose-100 text-rose-800 flex items-center justify-center text-lg font-bold flex-shrink-0">⚠️</div>
            <div class="bg-rose-50 text-rose-900 border border-rose-200 p-4 rounded-2xl rounded-tl-none max-w-[80%] text-sm leading-relaxed font-semibold">
              API Key가 설정되지 않았습니다! 상단 '🔑 API Key 설정' 버튼을 누르고 Google AI Studio 무료 API Key를 입력해주세요.
            </div>
          </div>
        \`;
        chat.scrollTop = chat.scrollHeight;
        return;
      }

      try {
        const sysPrompt = "당신은 중학교 2학년 과학 '사람의 소화' 단원을 가르치는 다정하고 재미있는 AI 선생님 '소화계 닥터'입니다. 학생들의 질문에 쉽고 직관적인 비유(위는 믹서기, 융털은 테니스장 등)를 섞어 친절하게 3~4문단 이내로 설명해주세요. 쓸개즙은 소화효소가 없다는 점 등 중2 핵심 개념을 정확히 알려주세요.";
        
        const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=" + currentApiKey, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: sysPrompt }] },
            contents: [{ parts: [{ text: text }] }]
          })
        });
        
        const data = await res.json();
        document.getElementById("ai-loading")?.remove();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "미안해, 답변을 생성하지 못했어. 다시 한 번 질문해 줄래?";
        
        chat.innerHTML += \`
          <div class="flex items-start gap-3">
            <div class="w-9 h-9 rounded-full bg-cyan-100 text-cyan-800 flex items-center justify-center text-lg font-bold flex-shrink-0">🩺</div>
            <div class="bg-slate-100 text-slate-800 p-4 rounded-2xl rounded-tl-none max-w-[85%] text-sm sm:text-base leading-relaxed whitespace-pre-line">\${reply}</div>
          </div>
        \`;
      } catch(e) {
        document.getElementById("ai-loading")?.remove();
        chat.innerHTML += \`
          <div class="flex items-start gap-3">
            <div class="w-9 h-9 rounded-full bg-rose-100 text-rose-800 flex items-center justify-center text-lg font-bold flex-shrink-0">❌</div>
            <div class="bg-rose-50 text-rose-900 border border-rose-200 p-4 rounded-2xl rounded-tl-none max-w-[80%] text-sm font-semibold">
              오류가 발생했습니다: \${e.message || '네트워크 확인 후 다시 시도해주세요.'}
            </div>
          </div>
        \`;
      }
      chat.scrollTop = chat.scrollHeight;
    }

    function askAiQuestion(q) {
      document.getElementById("ai-input").value = q;
      sendAiMessage();
    }

    // 미니 게임 및 퀴즈 로직
    function addToPath(organ) {
      if(userPath.includes(organ)) return;
      userPath.push(organ);
      const resEl = document.getElementById("path-game-result");
      resEl.innerHTML = userPath.map((o, idx) => \`
        <span class="px-3 py-1.5 bg-teal-600 text-white font-bold rounded-xl text-sm shadow flex items-center gap-1">
          \${idx+1}. \${o} \${idx < 4 ? '<i class="fa-solid fa-arrow-right text-xs ml-1 text-teal-200"></i>' : ''}
        </span>
      \`).join('');
    }

    function checkPathGame() {
      if(userPath.length === 0) { alert("먼저 기관을 클릭하여 경로를 만들어보세요!"); return; }
      const isCorrect = JSON.stringify(userPath) === JSON.stringify(CORRECT_PATH);
      if(isCorrect) {
        alert("🎉 대정답! 음식물이 지나가는 통로(소화관)는 [입 -> 식도 -> 위 -> 소장 -> 대장]이 맞습니다! 완벽해요!");
      } else {
        alert("😅 아쉽지만 틀렸어요! 힌트: 입에서 시작해 식도를 거쳐 가장 부풀어 오르는 위, 그리고 테니스장만큼 넓은 소장을 지나 대장으로 이동한답니다!");
      }
    }

    function resetPathGame() {
      userPath = [];
      document.getElementById("path-game-result").innerHTML = '<span class="text-slate-400 text-sm">위의 기관들을 순서대로 눌러보세요!</span>';
    }

    function renderQuiz() {
      const q = QUIZZES[currentQuizIndex];
      const container = document.getElementById("quiz-container");
      if(currentQuizIndex >= QUIZZES.length) {
        container.innerHTML = \`
          <div class="text-center py-6 space-y-4">
            <div class="text-6xl animate-bounce">🏆</div>
            <h3 class="text-2xl font-extrabold text-slate-900">중2 과학 소화 마스터 인증서</h3>
            <p class="text-sm text-slate-600">축하합니다! 총 \${QUIZZES.length}문항 중 <strong>\${quizScore}문항</strong>을 맞추셨습니다!</p>
            <div class="p-4 bg-gradient-to-r from-yellow-100 to-amber-100 border border-yellow-300 rounded-2xl text-amber-950 font-bold text-sm">
              👑 당신은 '사람의 소화' 단원을 완벽하게 마스터한 과학 천재입니다!
            </div>
            <button onclick="currentQuizIndex=0; quizScore=0; renderQuiz();" class="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl shadow transition">퀴즈 다시 도전하기</button>
          </div>
        \`;
        return;
      }

      container.innerHTML = \`
        <div>
          <div class="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Question \${currentQuizIndex+1} of \${QUIZZES.length}</span>
            <span class="text-teal-600 font-extrabold">점수: \${quizScore}점</span>
          </div>
          <h3 class="text-lg font-bold text-slate-800 leading-snug mb-6">\${q.q}</h3>
          
          \${q.opts ? \`
            <div class="space-y-2">
              \${q.opts.map(opt => \`
                <button onclick="answerQuiz('\${opt}')" class="w-full text-left p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-teal-500 font-semibold text-sm text-slate-700 transition flex items-center justify-between">
                  <span>\${opt}</span><i class="fa-solid fa-chevron-right text-slate-300"></i>
                </button>
              \`).join('')}
            </div>
          \` : \`
            <div class="grid grid-cols-2 gap-4">
              <button onclick="answerQuiz(true)" class="py-4 rounded-2xl bg-blue-50 hover:bg-blue-100 border-2 border-blue-300 text-blue-900 font-extrabold text-2xl shadow-sm transition flex flex-col items-center gap-1">
                <span>⭕</span><span class="text-sm font-bold">맞다 (O)</span>
              </button>
              <button onclick="answerQuiz(false)" class="py-4 rounded-2xl bg-rose-50 hover:bg-rose-100 border-2 border-rose-300 text-rose-900 font-extrabold text-2xl shadow-sm transition flex flex-col items-center gap-1">
                <span>❌</span><span class="text-sm font-bold">틀리다 (X)</span>
              </button>
            </div>
          \`}
        </div>
        <div id="quiz-feedback" class="mt-4 hidden"></div>
      \`;
    }

    function answerQuiz(userAns) {
      const q = QUIZZES[currentQuizIndex];
      const isCorrect = (q.opts ? userAns === q.ans : userAns === q.ox);
      if(isCorrect) quizScore++;
      
      const fb = document.getElementById("quiz-feedback");
      fb.classList.remove("hidden");
      fb.innerHTML = \`
        <div class="p-4 rounded-2xl \${isCorrect ? 'bg-emerald-50 border border-emerald-300 text-emerald-950' : 'bg-rose-50 border border-rose-300 text-rose-950'} space-y-2">
          <div class="font-extrabold text-base flex items-center gap-2">
            \${isCorrect ? '🎉 정답입니다!' : '😅 아쉽지만 오답입니다!'}
          </div>
          <p class="text-xs sm:text-sm font-medium leading-relaxed">\${q.exp}</p>
          <button onclick="currentQuizIndex++; renderQuiz();" class="mt-2 px-5 py-2 \${isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'} text-white font-bold rounded-xl text-xs transition shadow">
            다음 문제 풀기 &rarr;
          </button>
        </div>
      \`;
    }

    // 모달 및 설정 유틸
    function openApiKeyModal() {
      document.getElementById("input-api-key").value = currentApiKey;
      document.getElementById("api-modal").classList.remove("hidden");
    }
    function closeApiKeyModal() {
      document.getElementById("api-modal").classList.add("hidden");
    }
    function saveApiKey() {
      const val = document.getElementById("input-api-key").value.trim();
      currentApiKey = val;
      localStorage.setItem("GEMINI_API_KEY", val);
      closeApiKeyModal();
      alert("🔑 API Key가 저장되었습니다! 이제 AI 소화계 닥터를 사용할 수 있습니다.");
    }
    function downloadStandaloneHtml() {
      alert("현재 페이지가 이미 단일 HTML 오프라인 에디션입니다! 브라우저의 [파일 -> 다른 이름으로 저장(Ctrl+S)]을 누르시거나 이 파일을 그대로 USB에 담아 학생들에게 배포하시면 됩니다.");
    }

    // 초기 실행
    window.onload = () => {
      selectOrgan("mouth");
    };
  </script>
</body>
</html>`;
}
