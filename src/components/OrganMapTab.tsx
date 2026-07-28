import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, Activity, Sparkles, Lightbulb, CheckCircle2, ChevronRight } from 'lucide-react';
import { ORGANS_DATA } from '../data/digestiveData';
import { OrganInfo } from '../types';

export const OrganMapTab: React.FC = () => {
  const [selectedOrganId, setSelectedOrganId] = useState<string>('mouth');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simStep, setSimStep] = useState<number>(0);
  const [simMessage, setSimMessage] = useState<string>('');

  const selectedOrgan = ORGANS_DATA.find((o) => o.id === selectedOrganId) || ORGANS_DATA[0];

  // 음식물 소화 시뮬레이션 좌표 및 단계
  const SIMULATION_STEPS = [
    { organId: 'mouth', x: 195, y: 85, title: '👅 1단계: 입 (저작 운동 & 아밀레이스)', msg: '이로 음식물을 잘게 씹고, 침 속 아밀레이스가 녹말을 엿당으로 분해합니다!' },
    { organId: 'esophagus', x: 195, y: 170, title: 'pre> 2단계: 식도 (꿈틀운동/연동운동)', msg: '식도 벽의 근육이 수축·이완하며 음식물을 위로 쭉쭉 밀어냅니다!' },
    { organId: 'stomach', x: 215, y: 265, title: '🫀 3단계: 위 (펩신 + 강력한 위산)', msg: '강력한 위산(염산) 살균과 함께 펩신 효소가 단백질을 처음으로 분해합니다!' },
    { organId: 'liver', x: 165, y: 275, title: '🫁 4단계: 십이지장 (간/쓸개즙 분비)', msg: '간에서 만들어져 쓸개에 저장된 쓸개즙이 나와 큰 지방 덩어리를 작게 유화시킵니다!' },
    { organId: 'pancreas', x: 225, y: 300, title: '🌽 5단계: 십이지장 (만능 이자액 분비)', msg: '이자에서 아밀레이스, 트립신, 리파이스가 쏟아져 나와 3대 영양소를 모두 분해합니다!' },
    { organId: 'small_intestine', x: 200, y: 350, title: '🌀 6단계: 소장 (최종 분해 & 융털 흡수)', msg: '소장 효소로 최종 분해 완료! 테니스장만큼 넓은 융털을 통해 포도당, 아미노산, 지방산을 흡수합니다!' },
    { organId: 'large_intestine', x: 140, y: 360, title: '🟤 7단계: 대장 (수분 흡수 & 대변 형성)', msg: '소화 효소는 없어요! 남은 수분을 쏙쏙 흡수하고 대변을 만들어 배출을 준비합니다!' }
  ];

  const startSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimStep(0);
    
    let current = 0;
    const runStep = (index: number) => {
      if (index >= SIMULATION_STEPS.length) {
        setSimMessage('🎉 음식물의 소화 여행 및 영양소 흡수가 완벽하게 종료되었습니다!');
        setTimeout(() => {
          setIsSimulating(false);
        }, 2000);
        return;
      }

      const stepData = SIMULATION_STEPS[index];
      setSelectedOrganId(stepData.organId);
      setSimStep(index);
      setSimMessage(stepData.msg);

      setTimeout(() => {
        runStep(index + 1);
      }, 2200);
    };

    runStep(0);
  };

  const stopSimulation = () => {
    setIsSimulating(false);
    setSimMessage('');
  };

  const currentSimData = isSimulating ? SIMULATION_STEPS[simStep] : null;

  return (
    <div className="space-y-6">
      {/* 상단 안내 & 시뮬레이션 컨트롤 배너 */}
      <div className="bg-gradient-to-r from-teal-50 via-emerald-50 to-cyan-50 border border-teal-200 rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-teal-900 flex items-center gap-2">
            🫀 인체 소화기관 인터랙티브 맵 & 소화 시뮬레이션
          </h2>
          <p className="text-sm text-teal-700 mt-1">
            왼쪽 다이어그램에서 소화기관을 클릭하거나 상단 버튼을 눌러 각 기관의 <strong>기계적 소화</strong>와 <strong>화학적 소화 효소</strong>를 확인하세요.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isSimulating ? (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={startSimulation}
              className="px-5 py-3 bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white font-extrabold rounded-xl shadow-md flex items-center gap-2 whitespace-nowrap transition cursor-pointer"
            >
              <Play className="w-5 h-5 fill-white" />
              🍔 음식물 소화 여행 시뮬레이션 시작
            </motion.button>
          ) : (
            <button
              onClick={stopSimulation}
              className="px-4 py-3 bg-slate-700 hover:bg-slate-800 text-white font-bold rounded-xl shadow flex items-center gap-2 transition"
            >
              <RotateCcw className="w-4 h-4" />
              시뮬레이션 중지
            </button>
          )}
        </div>
      </div>

      {/* 시뮬레이션 진행 중 실시간 상태 바 */}
      <AnimatePresence>
        {isSimulating && currentSimData && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl animate-bounce">🍔</span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-100 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 animate-pulse" />
                  실시간 소화 여행 중 ({simStep + 1} / {SIMULATION_STEPS.length}단계)
                </div>
                <h4 className="text-base sm:text-lg font-extrabold">{currentSimData.title}</h4>
                <p className="text-xs sm:text-sm text-white/90 font-medium mt-0.5">{simMessage}</p>
              </div>
            </div>
            <div className="w-full sm:w-48 bg-black/20 rounded-full h-3 overflow-hidden">
              <div
                className="bg-yellow-300 h-full transition-all duration-500 ease-out"
                style={{ width: `${((simStep + 1) / SIMULATION_STEPS.length) * 100}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 기관 빠른 선택 버튼 (Pill Bar) */}
      <div className="flex flex-wrap gap-2 justify-center py-1">
        {ORGANS_DATA.map((organ) => {
          const isSelected = selectedOrganId === organ.id;
          const isAlimentary = organ.category === '소화관';
          return (
            <button
              key={organ.id}
              onClick={() => {
                if (isSimulating) stopSimulation();
                setSelectedOrganId(organ.id);
              }}
              className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all flex items-center gap-1.5 shadow-sm cursor-pointer ${
                isSelected
                  ? isAlimentary
                    ? 'bg-rose-600 text-white border-rose-700 shadow-md scale-105'
                    : 'bg-amber-600 text-white border-amber-700 shadow-md scale-105'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
              }`}
            >
              <span>{organ.id === 'mouth' ? '👅' : organ.id === 'esophagus' ? 'pre>' : organ.id === 'stomach' ? '🫀' : organ.id === 'liver' ? '🫁' : organ.id === 'gallbladder' ? '🟢' : organ.id === 'pancreas' ? '🌽' : organ.id === 'small_intestine' ? '🌀' : '🟤'}</span>
              <span>{organ.name}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                isSelected
                  ? 'bg-white/20 text-white'
                  : isAlimentary
                  ? 'bg-rose-100 text-rose-700'
                  : 'bg-amber-100 text-amber-800'
              }`}>
                {organ.category}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2단 그리드: 왼쪽 SVG 다이어그램 / 오른쪽 상세 정보 카드 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* 왼쪽: SVG 인체 다이어그램 */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-md flex flex-col items-center justify-center relative min-h-[520px]">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <span>Human Digestive System Map</span>
            <span className="text-teal-600 font-semibold">(클릭하여 상세 관찰)</span>
          </div>

          {/* SVG 다이어그램 */}
          <div className="w-full max-w-[320px] relative flex justify-center">
            <svg viewBox="0 0 400 650" className="w-full h-auto drop-shadow-md overflow-visible select-none">
              {/* 인체 실루엣 배경 */}
              <path
                d="M 160 20 C 140 20 125 40 125 65 C 125 80 135 95 145 105 C 110 115 60 140 50 190 L 45 320 L 75 320 L 80 220 L 100 240 L 100 620 L 160 620 L 160 420 L 240 420 L 240 620 L 300 620 L 300 240 L 320 220 L 325 320 L 355 320 L 350 190 C 340 140 290 115 255 105 C 265 95 275 80 275 65 C 275 40 260 20 240 20 Z"
                fill="#f8fafc"
                stroke="#cbd5e1"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* 식도 (Esophagus) */}
              <path
                onClick={() => setSelectedOrganId('esophagus')}
                d="M 195 110 L 195 230"
                stroke="#f59e0b"
                strokeWidth="14"
                strokeLinecap="round"
                className={`cursor-pointer transition-all duration-300 ${
                  selectedOrganId === 'esophagus' ? 'opacity-100 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]' : 'opacity-40 hover:opacity-80'
                }`}
              />
              <text x="215" y="170" fill="#d97706" fontSize="12" fontWeight="bold">식도</text>

              {/* 간 (Liver) */}
              <path
                onClick={() => setSelectedOrganId('liver')}
                d="M 130 235 C 130 220 180 220 205 235 C 215 245 200 275 160 275 C 135 275 130 250 130 235 Z"
                fill="#991b1b"
                stroke="#7f1d1d"
                strokeWidth="2"
                className={`cursor-pointer transition-all duration-300 ${
                  selectedOrganId === 'liver' ? 'opacity-100 drop-shadow-[0_0_10px_rgba(153,27,27,0.8)]' : 'opacity-40 hover:opacity-80'
                }`}
              />
              <text x="145" y="255" fill="#ffffff" fontSize="12" fontWeight="bold">간</text>

              {/* 쓸개 (Gallbladder) */}
              <circle
                onClick={() => setSelectedOrganId('gallbladder')}
                cx="165"
                cy="280"
                r="10"
                fill="#059669"
                stroke="#047857"
                strokeWidth="2"
                className={`cursor-pointer transition-all duration-300 ${
                  selectedOrganId === 'gallbladder' ? 'opacity-100 scale-125 drop-shadow-[0_0_8px_rgba(5,150,105,0.9)]' : 'opacity-40 hover:opacity-80'
                }`}
              />
              <text x="125" y="295" fill="#059669" fontSize="11" fontWeight="bold">쓸개</text>

              {/* 위 (Stomach) */}
              <path
                onClick={() => setSelectedOrganId('stomach')}
                d="M 200 235 C 230 225 260 235 265 260 C 270 285 240 305 205 290 C 190 280 190 250 200 235 Z"
                fill="#ea580c"
                stroke="#c2410c"
                strokeWidth="2"
                className={`cursor-pointer transition-all duration-300 ${
                  selectedOrganId === 'stomach' ? 'opacity-100 drop-shadow-[0_0_10px_rgba(234,88,12,0.8)]' : 'opacity-40 hover:opacity-80'
                }`}
              />
              <text x="225" y="265" fill="#ffffff" fontSize="13" fontWeight="bold">위</text>

              {/* 이자 (Pancreas) */}
              <path
                onClick={() => setSelectedOrganId('pancreas')}
                d="M 190 295 C 210 290 240 295 250 305 C 230 315 200 310 190 295 Z"
                fill="#eab308"
                stroke="#ca8a04"
                strokeWidth="2"
                className={`cursor-pointer transition-all duration-300 ${
                  selectedOrganId === 'pancreas' ? 'opacity-100 drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]' : 'opacity-40 hover:opacity-80'
                }`}
              />
              <text x="255" y="305" fill="#b45309" fontSize="12" fontWeight="bold">이자</text>

              {/* 대장 (Large Intestine) */}
              <path
                onClick={() => setSelectedOrganId('large_intestine')}
                d="M 140 380 L 140 320 C 140 310 150 310 200 315 C 250 310 260 310 260 320 L 260 390 C 260 405 240 410 220 410 L 200 430"
                fill="none"
                stroke="#57534e"
                strokeWidth="24"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`cursor-pointer transition-all duration-300 ${
                  selectedOrganId === 'large_intestine' ? 'opacity-100 drop-shadow-[0_0_8px_rgba(87,83,78,0.8)]' : 'opacity-40 hover:opacity-80'
                }`}
              />
              <text x="270" y="360" fill="#44403c" fontSize="12" fontWeight="bold">대장</text>

              {/* 소장 (Small Intestine) */}
              <path
                onClick={() => setSelectedOrganId('small_intestine')}
                d="M 170 335 C 190 330 210 340 230 335 C 235 350 210 360 180 355 C 170 370 200 380 230 375 C 220 390 190 395 175 385"
                fill="none"
                stroke="#6366f1"
                strokeWidth="18"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`cursor-pointer transition-all duration-300 ${
                  selectedOrganId === 'small_intestine' ? 'opacity-100 drop-shadow-[0_0_10px_rgba(99,102,241,0.8)]' : 'opacity-40 hover:opacity-80'
                }`}
              />
              <text x="190" y="365" fill="#ffffff" fontSize="12" fontWeight="bold">소장</text>

              {/* 입 (Mouth) */}
              <circle
                onClick={() => setSelectedOrganId('mouth')}
                cx="195"
                cy="85"
                r="16"
                fill="#f43f5e"
                stroke="#e11d48"
                strokeWidth="2"
                className={`cursor-pointer transition-all duration-300 ${
                  selectedOrganId === 'mouth' ? 'opacity-100 scale-110 drop-shadow-[0_0_10px_rgba(244,63,94,0.9)]' : 'opacity-50 hover:opacity-80'
                }`}
              />
              <text x="220" y="90" fill="#e11d48" fontSize="13" fontWeight="bold">입 (침/아밀레이스)</text>

              {/* 시뮬레이션 음식물 알갱이 (Animated Bolus) */}
              {isSimulating && currentSimData && (
                <motion.circle
                  animate={{ cx: currentSimData.x, cy: currentSimData.y }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                  r="12"
                  fill="#facc15"
                  stroke="#b45309"
                  strokeWidth="3"
                  className="drop-shadow-lg z-50 pointer-events-none"
                />
              )}
            </svg>
          </div>

          {/* 범례 */}
          <div className="mt-4 flex gap-4 text-xs font-semibold text-slate-600 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
              소화관 (음식물이 지나가는 통로)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
              소화선 (소화액을 분비하는 기관)
            </span>
          </div>
        </div>

        {/* 오른쪽: 선택된 기관 상세 정보 카드 */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-lg min-h-[520px] flex flex-col justify-between relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedOrgan.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* 상단 타이틀 & 뱃지 */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                      selectedOrgan.category === '소화관'
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : 'bg-amber-100 text-amber-800 border border-amber-200'
                    }`}>
                      {selectedOrgan.category}
                    </span>
                    {selectedOrgan.pathOrder && (
                      <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-md">
                        경로 #{selectedOrgan.pathOrder}
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 flex items-center gap-2">
                    {selectedOrgan.name}
                    <span className="text-base font-normal text-slate-500">({selectedOrgan.engName})</span>
                  </h3>
                </div>

                <div className={`w-14 h-14 rounded-2xl ${selectedOrgan.bgLight} flex items-center justify-center text-3xl font-bold shadow-sm border`}>
                  {selectedOrgan.category === '소화관' ? '🔥' : '🧪'}
                </div>
              </div>

              {/* 기관 위치 설명 */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 flex items-center gap-2.5">
                <span className="text-lg">📍</span>
                <span>{selectedOrgan.locationDescription}</span>
              </div>

              {/* 기계적 소화 vs 화학적 소화 2단 섹션 */}
              <div className="space-y-4">
                {/* 기계적 소화 */}
                <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200 space-y-1.5">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-orange-800 flex items-center gap-1.5">
                    <span className="text-base">⚙️</span>
                    <span>기계적 소화 작용 (꿈틀운동/저작/혼합/유화)</span>
                  </h4>
                  <p className="text-sm text-slate-800 font-medium leading-relaxed">
                    {selectedOrgan.mechanicalDigestion}
                  </p>
                </div>

                {/* 화학적 소화 효소 */}
                <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-2.5">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-teal-800 flex items-center gap-1.5">
                    <span className="text-base">🧪</span>
                    <span>화학적 소화 효소 및 분해 작용</span>
                  </h4>
                  
                  {selectedOrgan.chemicalDigestion.length > 0 ? (
                    <div className="space-y-2">
                      {selectedOrgan.chemicalDigestion.map((chem, idx) => (
                        <div
                          key={idx}
                          className="p-3 bg-white rounded-xl border border-teal-100 shadow-sm text-sm space-y-1"
                        >
                          <div className="font-extrabold text-teal-900 flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-amber-500" />
                            <span>{chem.enzyme}</span>
                          </div>
                          <p className="text-slate-700 font-medium text-xs sm:text-sm leading-relaxed pl-5">
                            {chem.action}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 bg-white/60 rounded-xl border border-teal-100 text-sm text-slate-500 italic text-center">
                      ℹ️ 이 기관에서는 소화 효소가 분비되지 않아 화학적 소화가 일어나지 않습니다.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* 하단 Fun Fact 박스 */}
          <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-yellow-100 via-amber-50 to-yellow-100 border border-yellow-300 flex items-start gap-3 shadow-inner">
            <Lightbulb className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">소화계 닥터의 Science Fun Fact!</span>
              <p className="text-xs sm:text-sm font-bold text-amber-950 mt-0.5 leading-relaxed">
                {selectedOrgan.funFact}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
