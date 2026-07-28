/**
 * ============================================================================
 * [제약사항 및 실행 가이드: 중학교 2학년 과학 '인터랙티브 소화 과정 학습 웹앱']
 * ============================================================================
 * 
 * 이 웹 애플리케이션은 중학교 2학년 과학 '사람의 소화' 단원을 학습하기 위한 인터랙티브 교재입니다.
 * 학생과 교사가 언제 어디서나 쉽게 활용할 수 있도록 아래 배포 및 실행 안내를 단계별로 제공합니다.
 * 
 * ----------------------------------------------------------------------------
 * [단계 1] 단일 index.html 파일로 저장하여 브라우저에서 바로 열어보는 방법 (오프라인/USB 활용)
 * ----------------------------------------------------------------------------
 * 1. 이 웹 애플리케이션의 우측 상단 메뉴 또는 [📖 배포 가이드] 탭에서 
 *    '📥 단일 index.html 파일 다운로드' 버튼을 클릭합니다.
 * 2. 다운로드된 `digestive-app-single.html` 파일을 컴퓨터 바탕화면이나 USB에 저장합니다.
 * 3. 별도의 웹 서버나 인터넷 연결 없이도, 저장된 `.html` 파일을 더블 클릭하면
 *    크롬(Chrome), 엣지(Edge), 사파리(Safari) 등 웹 브라우저에서 즉시 인터랙티브 앱이 실행됩니다.
 * 4. 학교 교실에 인터넷이 안 되거나 태블릿에 배포할 때 파일 하나만 공유하면 끝납니다!
 * 
 * ----------------------------------------------------------------------------
 * [단계 2] Google AI Studio에서 무료 API Key를 발급받아 코드에 입력하는 방법 (AI 챗봇 활성화)
 * ----------------------------------------------------------------------------
 * 1. 구글 계정으로 Google AI Studio(https://aistudio.google.com/)에 접속하여 로그인합니다.
 * 2. 좌측 상단의 [Get API key] -> [Create API key] 버튼을 클릭하여 무료 API 키를 생성합니다.
 * 3. 발급받은 API 키(`AIzaSy...`)를 복사합니다.
 * 4-A. [웹앱 내 입력법]: 웹 애플리케이션 우측 상단의 '🔑 API Key 설정' 버튼을 누르고 복사한 키를 붙여넣으면
 *      즉시 '소화계 닥터 AI 챗봇' 기능이 활성화됩니다. (브라우저 로컬 저장소에 안전하게 보관됨)
 * 4-B. [코드 직접 입력법]: 단일 HTML 파일을 메모장이나 VS Code로 열고, 상단 스크립트 부분의
 *      `const DEFAULT_API_KEY = "";` 따옴표 사이에 복사한 API 키를 붙여넣고 저장하면 
 *      모든 학생이 키 입력 없이 바로 AI 챗봇을 사용할 수 있습니다.
 * 
 * ----------------------------------------------------------------------------
 * [단계 3] GitHub Pages를 통해 학생들에게 URL 링크로 무료 배포하는 방법 (온라인 서비스)
 * ----------------------------------------------------------------------------
 * 1. GitHub(https://github.com/)에 로그인하고 우측 상단 [+] -> [New repository]를 클릭하여
 *    새 저장소(예: `middle-school-science-digestion`)를 생성합니다.
 * 2. 생성한 저장소에서 [Add file] -> [Upload files]를 선택한 후, 
 *    다운로드한 단일 HTML 파일의 이름을 `index.html`로 변경하여 업로드하고 [Commit changes]를 누릅니다.
 * 3. 저장소의 [Settings] 탭으로 이동 -> 좌측 메뉴에서 [Pages]를 선택합니다.
 * 4. 'Build and deployment' 섹션의 Branch를 `main` (또는 `master`), 폴더를 `/ (root)`로 선택하고 [Save]를 누릅니다.
 * 5. 약 1~2분 후 페이지 위에 배포 URL(예: `https://[내아이디].github.io/middle-school-science-digestion/`)이 표시됩니다.
 * 6. 이 링크를 카카오톡, 네이버 밴드, 구글 클래스룸 또는 QR 코드로 만들어 학생들에게 배포하면 언제든 무료로 접속할 수 있습니다!
 * ============================================================================
 */

import { OrganInfo, NutrientLab, QuizQuestion } from '../types';

export const ORGANS_DATA: OrganInfo[] = [
  {
    id: 'mouth',
    name: '입',
    engName: 'Mouth / Oral Cavity',
    category: '소화관',
    color: 'from-rose-500 to-red-600',
    bgLight: 'bg-rose-50 text-rose-900 border-rose-200',
    borderColor: 'border-rose-500',
    locationDescription: '소화관의 시작점! 이로 음식물을 씹고 혀로 섞어주는 곳입니다.',
    mechanicalDigestion: '이로 음식물을 잘게 부수는 저작 운동(분쇄)과 혀로 침과 음식물을 고르게 섞는 혼합 운동이 일어납니다.',
    chemicalDigestion: [
      {
        enzyme: '침 (아밀레이스)',
        action: '침샘에서 분비되는 소화 효소 아밀레이스가 녹말(탄수화물)을 엿당(이당류)으로 처음 분해합니다. 밥을 오래 씹으면 단맛이 나는 이유입니다!'
      }
    ],
    summary: '음식물을 잘게 부수고, 침 속의 아밀레이스로 녹말을 분해하기 시작합니다.',
    funFact: '사람은 하루에 약 1~1.5리터의 침을 흘린답니다! 페트병 한 병에 달하는 양이에요.',
    pathOrder: 1
  },
  {
    id: 'esophagus',
    name: '식도',
    engName: 'Esophagus',
    category: '소화관',
    color: 'from-amber-500 to-orange-600',
    bgLight: 'bg-amber-50 text-amber-900 border-amber-200',
    borderColor: 'border-amber-500',
    locationDescription: '입과 위를 연결하는 길이 약 25cm의 근육질 관입니다.',
    mechanicalDigestion: '식도 벽의 근육이 수축하고 이완하는 꿈틀운동(연동운동)을 통해 음식물을 아래쪽(위)으로 밀어냅니다.',
    chemicalDigestion: [],
    summary: '소화 효소는 나오지 않고, 꿈틀운동으로 음식물을 위로 운반하는 통로 역할을 합니다.',
    funFact: '식도의 꿈틀운동이 얼마나 강력한지, 물구나무를 서서 물을 마셔도 물이 위로 이동한답니다!',
    pathOrder: 2
  },
  {
    id: 'stomach',
    name: '위',
    engName: 'Stomach',
    category: '소화관',
    color: 'from-orange-500 to-red-600',
    bgLight: 'bg-orange-50 text-orange-900 border-orange-200',
    borderColor: 'border-orange-500',
    locationDescription: '배의 왼쪽 윗부분에 위치한 주머니 모양의 기관으로, 가장 크게 부풀어 오를 수 있습니다.',
    mechanicalDigestion: '강력한 꿈틀운동과 혼합운동으로 음식물과 위액을 골고루 섞어 죽 같은 상태(유미즙)로 만듭니다.',
    chemicalDigestion: [
      {
        enzyme: '펩신 + 위산(염산)',
        action: '위샘에서 분비되는 펩신이 단백질을 중간 단계 단백질로 분해합니다. 이때 강한 산성인 염산(위산)이 펩신의 작용을 돕고 음식물 속 세균을 살균합니다.'
      }
    ],
    summary: '강한 산성(위산) 환경에서 펩신이 단백질 소화를 시작하며 세균을 없애줍니다.',
    funFact: '위산은 금속도 녹일 만큼 강한 산성이지만, 위벽에서 끈적한 점액이 나와 위 자체를 안전하게 보호합니다!',
    pathOrder: 3
  },
  {
    id: 'liver',
    name: '간',
    engName: 'Liver',
    category: '소화선',
    color: 'from-red-700 to-amber-800',
    bgLight: 'bg-red-50 text-red-950 border-red-200',
    borderColor: 'border-red-700',
    locationDescription: '가슴 오른쪽 아래, 위장의 오른쪽 윗부분에 위치한 우리 몸에서 가장 큰 내부 기관입니다.',
    mechanicalDigestion: '지방의 소화를 돕는 쓸개즙(담즙)을 생성합니다. (※ 주의: 쓸개즙은 간에서 만들어집니다!)',
    chemicalDigestion: [
      {
        enzyme: '쓸개즙 (소화 효소 아님!)',
        action: '쓸개즙에는 소화 효소가 없습니다! 하지만 큰 지방 덩어리를 작은 지방 알갱이로 부수는 유화 작용을 하여 리파이스가 지방을 잘 분해할 수 있도록 돕습니다.'
      }
    ],
    summary: '쓸개즙을 생성하여 지방의 유화(기계적 소화)를 돕고 해독 및 영양소 저장 작용을 합니다.',
    funFact: '간은 70%가 손상되어도 스스로 재생할 수 있는 놀라운 슈퍼 기관이자 500가지 이상의 화학 작업을 수행합니다!',
    pathOrder: undefined
  },
  {
    id: 'gallbladder',
    name: '쓸개 (담낭)',
    engName: 'Gallbladder',
    category: '소화선',
    color: 'from-emerald-600 to-teal-700',
    bgLight: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    borderColor: 'border-emerald-600',
    locationDescription: '간의 바로 아래쪽에 붙어 있는 작은 청록색 주머니 모양 기관입니다.',
    mechanicalDigestion: '간에서 만들어진 쓸개즙을 농축하여 저장해 두었다가, 음식물이 소장(십이지장)으로 넘어오면 쓸개즙을 분비합니다.',
    chemicalDigestion: [
      {
        enzyme: '쓸개즙 저장 및 분비',
        action: '소화 효소는 없으며, 지방을 작은 방울로 쪼개는 비누 같은 유화제 역할을 합니다.'
      }
    ],
    summary: '간에서 만든 쓸개즙을 저장해 두었다가 십이지장으로 분비하여 지방 소화를 돕습니다.',
    funFact: '쓸개즙이 맹장이나 대변의 황갈색(똥색)을 만드는 주인공입니다! 적혈구가 분해된 황갈색 색소를 포함하고 있기 때문이죠.',
    pathOrder: undefined
  },
  {
    id: 'pancreas',
    name: '이자 (췌장)',
    engName: 'Pancreas',
    category: '소화선',
    color: 'from-yellow-500 to-amber-600',
    bgLight: 'bg-yellow-50 text-yellow-900 border-yellow-200',
    borderColor: 'border-yellow-500',
    locationDescription: '위의 뒤쪽 아래에 가로로 길게 누워 있는 나뭇잎 모양의 기관입니다.',
    mechanicalDigestion: '3대 영양소(탄수화물, 단백질, 지방)를 모두 분해하는 강력한 종합 소화액인 이자액을 만들어 소장(십이지장)으로 분비합니다.',
    chemicalDigestion: [
      {
        enzyme: '아밀레이스 (탄수화물 분해)',
        action: '입에서 미처 분해되지 못한 녹말을 엿당으로 분해합니다.'
      },
      {
        enzyme: '트립신 (단백질 분해)',
        action: '단백질과 중간 단계 단백질을 더 짧은 펩타이드(단백질 조각)로 분해합니다.'
      },
      {
        enzyme: '리파이스 (지방 분해)',
        action: '쓸개즙에 의해 유화된 지방을 최종 산물인 지방산과 모노글리세리드로 완벽하게 분해합니다.'
      }
    ],
    summary: '3대 영양소를 모두 분해하는 소화 효소(아밀레이스, 트립신, 리파이스)가 든 이자액을 분비합니다.',
    funFact: '이자는 소화액뿐만 아니라 혈당을 조절하는 인슐린 호르몬도 분비하는 만능 조절 센터입니다.',
    pathOrder: undefined
  },
  {
    id: 'small_intestine',
    name: '소장',
    engName: 'Small Intestine',
    category: '소화관',
    color: 'from-indigo-500 to-purple-600',
    bgLight: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    borderColor: 'border-indigo-500',
    locationDescription: '배의 중앙에 꼬불꼬불하게 뭉쳐 있는 관으로, 길이가 무려 6~7m에 달하는 가장 긴 소화관입니다.',
    mechanicalDigestion: '꿈틀운동과 분절운동(혼합운동)으로 소화액과 음식물을 섞으면서 아래로 이동시킵니다.',
    chemicalDigestion: [
      {
        enzyme: '이자액 + 소장 상피세포 소화 효소',
        action: '소장 안쪽 벽 상피세포에서 나오는 탄수화물 분해 효소(엿당->포도당)와 단백질 분해 효소(펩티다이스: 단백질 조각->아미노산)가 작용하여 모든 영양소의 소화를 완료합니다.'
      },
      {
        enzyme: '영양소 흡수 (융털)',
        action: '소화된 최종 산물(포도당, 아미노산 -> 모세혈관 / 지방산+모노글리세리드 -> 암죽관)이 소장 안쪽 벽의 융털을 통해 혈액으로 흡수됩니다.'
      }
    ],
    summary: '3대 영양소의 소화가 모두 완성되는 곳이며, 안쪽 벽의 융털을 통해 영양소의 대부분을 흡수합니다.',
    funFact: '소장 안쪽 벽의 수많은 주름과 융털을 모두 펴면 면적이 테니스 코트 1개(약 200㎡)만큼 넓어져 영양소를 순식간에 흡수합니다!',
    pathOrder: 4
  },
  {
    id: 'large_intestine',
    name: '대장',
    engName: 'Large Intestine',
    category: '소화관',
    color: 'from-stone-600 to-slate-700',
    bgLight: 'bg-stone-50 text-stone-900 border-stone-200',
    borderColor: 'border-stone-600',
    locationDescription: '소장의 테두리를 ㄷ자 모양으로 둘러싸고 있는 길이 약 1.5m, 굵기 약 5cm의 관입니다.',
    mechanicalDigestion: '꿈틀운동을 통해 남은 찌꺼기를 직장과 항문 쪽으로 이동시킵니다.',
    chemicalDigestion: [
      {
        enzyme: '소화 효소 분비 없음!',
        action: '대장에서는 소화 효소가 분비되지 않아 화학적 소화는 일어나지 않습니다. 대신 남은 물(수분)을 흡수하고 대장균 등 공생 세균이 섬유질을 분해하며 대변을 만듭니다.'
      }
    ],
    summary: '소화 효소가 나오지 않으며, 남은 음식물 찌꺼기에서 수분을 흡수하여 대변을 만듭니다.',
    funFact: '우리 대장 속에는 지구상 인구보다 훨씬 많은 무려 38조 마리 이상의 장내 미생물이 살고 있답니다!',
    pathOrder: 5
  }
];

export const NUTRIENT_LABS: NutrientLab[] = [
  {
    id: 'carbohydrate',
    name: '🍞 탄수화물 (녹말) 분해 실험실',
    icon: '🌾',
    initialForm: '녹말 (긴 포도당 사슬)',
    initialDesc: '밥, 빵, 감자 등에 들어있는 녹말은 거대한 육각형 포도당 알갱이들이 끈처럼 길게 연결된 고분자 물질이라 융털을 통과하지 못해요.',
    color: 'amber',
    finalProduct: '포도당 (단당류)',
    absorptionSite: '소장 융털의 모세혈관으로 흡수 🩸',
    steps: [
      {
        stepNum: 1,
        title: '1단계: 입 (침 속 아밀레이스)',
        location: '입 & 소장(이자액)',
        enzyme: '아밀레이스 (Amylase)',
        secretedFrom: '침샘 & 이자',
        resultForm: '엿당 (이당류 2개씩 짝꿍)',
        description: '침과 이자액 속에 들어있는 가위 효소인 아밀레이스가 긴 녹말 사슬을 2개씩 짝지은 엿당으로 싹둑 잘라줍니다.',
        moleculeColor: 'bg-amber-400 text-amber-950 border-amber-600'
      },
      {
        stepNum: 2,
        title: '2단계: 소장 (상피 세포 효소)',
        location: '소장 안쪽 벽',
        enzyme: '탄수화물 분해 효소 (말테이스 등)',
        secretedFrom: '소장 상피 세포',
        resultForm: '포도당 (단당류 1개 낱개)',
        description: '소장 안쪽 벽에서 나오는 탄수화물 분해 효소가 엿당을 아주 작은 낱개의 포도당 알갱이로 완벽히 쪼개어 혈관으로 흡수될 준비를 마칩니다!',
        moleculeColor: 'bg-yellow-300 text-yellow-950 border-yellow-500 font-bold'
      }
    ]
  },
  {
    id: 'protein',
    name: '🥩 단백질 분해 실험실',
    icon: '🍗',
    initialForm: '단백질 (복잡하게 엉킨 아미노산 사슬)',
    initialDesc: '고기, 생선, 두부, 계란에 많은 단백질은 20여 종의 아미노산들이 복잡하게 털실처럼 엉켜있는 덩어리입니다.',
    color: 'rose',
    finalProduct: '아미노산 (최종 기본 단위)',
    absorptionSite: '소장 융털의 모세혈관으로 흡수 🩸',
    steps: [
      {
        stepNum: 1,
        title: '1단계: 위 (펩신 + 염산)',
        location: '위장',
        enzyme: '펩신 (Pepsin) + 위산(염산)',
        secretedFrom: '위샘',
        resultForm: '중간 단계 단백질 (짧아진 사슬)',
        description: '강한 산성인 위산(염산)이 털실 뭉치 같은 단백질을 풀어주면, 펩신 효소가 큼직하게 듬성듬성 잘라 중간 단계 단백질로 만듭니다.',
        moleculeColor: 'bg-rose-400 text-rose-950 border-rose-600'
      },
      {
        stepNum: 2,
        title: '2단계: 소장 (이자액 트립신 & 소장 효소)',
        location: '소장',
        enzyme: '트립신(이자) & 펩티다이스(소장)',
        secretedFrom: '이자 & 소장 상피세포',
        resultForm: '아미노산 (낱개 구슬)',
        description: '이자액 속 트립신이 더 작게 자르고, 소장 상피세포의 단백질 분해효소(펩티다이스)가 최종적으로 낱개 구슬 같은 아미노산으로 분해합니다!',
        moleculeColor: 'bg-pink-300 text-pink-950 border-pink-500 font-bold'
      }
    ]
  },
  {
    id: 'fat',
    name: '🧈 지방 분해 실험실',
    icon: '🥑',
    initialForm: '큰 지방 덩어리',
    initialDesc: '참기름, 버터, 비계 등에 들어있는 지방은 물과 섞이지 않고 자기들끼리 뭉쳐 있는 큰 기름 덩어리입니다.',
    color: 'emerald',
    finalProduct: '지방산 + 모노글리세리드',
    absorptionSite: '소장 융털의 암죽관(림프관)으로 흡수 🟢',
    steps: [
      {
        stepNum: 1,
        title: '1단계: 십이지장 (쓸개즙의 유화 작용)',
        location: '소장 (십이지장)',
        enzyme: '쓸개즙 (※ 소화 효소 아님!)',
        secretedFrom: '간에서 생성 -> 쓸개 저장 후 분비',
        resultForm: '유화된 작은 지방 방울',
        description: '소화 효소는 아니지만 비누처럼 작동하는 쓸개즙이 뭉친 기름 덩어리를 수많은 작은 알갱이로 쪼개어 소화 효소와 닿는 면적을 넓혀줍니다.',
        moleculeColor: 'bg-emerald-400 text-emerald-950 border-emerald-600'
      },
      {
        stepNum: 2,
        title: '2단계: 소장 (이자액 속 리파이스)',
        location: '소장',
        enzyme: '리파이스 (Lipase)',
        secretedFrom: '이자액',
        resultForm: '지방산 + 모노글리세리드',
        description: '이자액에서 분비되는 강력한 지방 분해 효소인 리파이스가 유화된 지방을 지방산 2개와 모노글리세리드 1개로 완벽하게 분해합니다!',
        moleculeColor: 'bg-teal-300 text-teal-950 border-teal-500 font-bold'
      }
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    type: 'ox',
    category: '소화기관과 소화선',
    question: '쓸개즙(담즙) 속에는 강력한 지방 분해 소화 효소가 들어있다.',
    correctAnswer: false, // X
    explanation: '❌ 정답은 [X]입니다! 쓸개즙에는 소화 효소가 전혀 들어있지 않습니다. 단지 큰 지방 덩어리를 작은 방울로 쪼개주는 유화 작용(기계적 소화)만 돕습니다. 진짜 지방 분해 효소는 이자액 속의 [리파이스]입니다!'
  },
  {
    id: 2,
    type: 'ox',
    category: '소화 효소',
    question: '입에서 분비되는 침 속의 효소 [아밀레이스]는 녹말을 엿당으로 분해한다.',
    correctAnswer: true, // O
    explanation: '⭕ 정답은 [O]입니다! 침 속에 들어있는 아밀레이스는 탄수화물인 녹말을 엿당으로 분해합니다. 그래서 밥이나 빵을 입에서 오래 씹으면 엿당이 만들어져 단맛이 납니다.'
  },
  {
    id: 3,
    type: 'multiple',
    category: '위와 단백질 소화',
    question: '위장(위액)에서 분비되어 단백질을 처음으로 분해하는 소화 효소의 이름은 무엇인가요?',
    options: ['아밀레이스', '펩신', '리파이스', '트립신'],
    correctAnswer: '펩신',
    explanation: '💡 정답은 [펩신]입니다! 위샘에서 분비되는 펩신은 염산(위산)의 도움을 받아 단백질을 중간 단계 단백질로 분해합니다. 트립신과 리파이스는 이자액에 들어있습니다.'
  },
  {
    id: 4,
    type: 'multiple',
    category: '소화관의 순서',
    question: '우리가 섭취한 음식물이 이동하는 [소화관]의 경로로 가장 올바른 순서는 무엇인가요?',
    options: [
      '입 -> 식도 -> 위 -> 간 -> 소장 -> 대장',
      '입 -> 식도 -> 위 -> 소장 -> 대장 -> 항문',
      '입 -> 위 -> 식도 -> 쓸개 -> 소장 -> 대장',
      '입 -> 식도 -> 소장 -> 위 -> 이자 -> 대장'
    ],
    correctAnswer: '입 -> 식도 -> 위 -> 소장 -> 대장 -> 항문',
    explanation: '💡 정답은 [입 -> 식도 -> 위 -> 소장 -> 대장 -> 항문]입니다! 간, 쓸개, 이자는 음식물이 직접 통과하지 않고 소화액만 분비하는 [소화선] 기관이므로 소화관 순서에서 제외됩니다.'
  },
  {
    id: 5,
    type: 'ox',
    category: '영양소 흡수',
    question: '소장 안쪽 벽에 있는 수많은 융털 구조는 영양소와 닿는 표면적을 아주 넓게 만들어 영양소를 효과적으로 흡수한다.',
    correctAnswer: true,
    explanation: '⭕ 정답은 [O]입니다! 소장 안쪽 벽의 수많은 주름과 융털은 표면적을 테니스 코트만큼 극대화하여 분해된 포도당, 아미노산, 지방산 등을 빠르게 흡수합니다.'
  },
  {
    id: 6,
    type: 'multiple',
    category: '이자액의 비밀',
    question: '다음 중 3대 영양소(탄수화물, 단백질, 지방)를 모두 분해할 수 있는 소화 효소들이 한꺼번에 들어있는 소화액은 무엇인가요?',
    options: ['침', '위액', '쓸개즙', '이자액'],
    correctAnswer: '이자액',
    explanation: '💡 정답은 [이자액]입니다! 이자액에는 아밀레이스(탄수화물), 트립신(단백질), 리파이스(지방)가 모두 들어있어 3대 영양소를 모두 소화할 수 있는 강력한 종합 소화액입니다.'
  },
  {
    id: 7,
    type: 'multiple',
    category: '최종 분해 산물',
    question: '3대 영양소가 소장에서 최종적으로 분해된 형태(흡수 가능한 형태)로 올바르게 짝지어진 것은?',
    options: [
      '탄수화물 - 엿당 / 단백질 - 펩타이드 / 지방 - 지방 방울',
      '탄수화물 - 포도당 / 단백질 - 아미노산 / 지방 - 지방산 + 모노글리세리드',
      '탄수화물 - 설탕 / 단백질 - 요소 / 지방 - 글리세롤 + 리파이스',
      '탄수화물 - 아밀레이스 / 단백질 - 펩신 / 지방 - 쓸개즙'
    ],
    correctAnswer: '탄수화물 - 포도당 / 단백질 - 아미노산 / 지방 - 지방산 + 모노글리세리드',
    explanation: '💡 정답은 [탄수화물 - 포도당 / 단백질 - 아미노산 / 지방 - 지방산 + 모노글리세리드]입니다! 이 크기로 작아져야 소장 융털의 모세혈관과 암죽관을 통해 흡수될 수 있습니다.'
  },
  {
    id: 8,
    type: 'ox',
    category: '대장의 역할',
    question: '대장에서는 다양한 소화 효소가 많이 분비되어 남은 영양소의 화학적 소화가 가장 활발하게 일어난다.',
    correctAnswer: false, // X
    explanation: '❌ 정답은 [X]입니다! 대장에서는 소화 효소가 분비되지 않아 화학적 소화가 일어나지 않습니다. 대신 남은 수분을 흡수하고 대변을 만드는 역할을 합니다.'
  }
];

export const PRESET_AI_QUESTIONS = [
  "🤔 위에서는 왜 밥(탄수화물)이 소화되지 않나요?",
  "🫧 쓸개즙은 왜 소화 효소가 아니라고 하나요?",
  "🏸 소장 안쪽 벽에 있는 융털은 왜 테니스장만큼 넓은가요?",
  "💧 대장에서는 왜 소화 효소가 나오지 않나요?",
  "🍗 우리가 먹은 치킨(단백질+지방)은 어디어디를 거쳐 소화되나요?",
  "⚡ 이자액이 없으면 우리 몸은 어떻게 되나요?"
];
