import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FlaskConical, Play, RotateCcw, Sparkles, CheckCircle2, HelpCircle, Lightbulb, ChevronRight } from 'lucide-react';
import { NUTRIENT_LABS } from '../data/digestiveData';

export const EnzymeLabTab: React.FC = () => {
  const [selectedLabId, setSelectedLabId] = useState<'carbohydrate' | 'protein' | 'fat'>('carbohydrate');
  const [currentStep, setCurrentStep] = useState<number>(0); // 0: 최초 상태, 1: 1단계 분해, 2: 2단계 최종 분해
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const selectedLab = NUTRIENT_LABS.find((l) => l.id === selectedLabId) || NUTRIENT_LABS[0];

  const handleStepAdvance = (step: number) => {
    if (isAnimating || currentStep === step) return;
    setIsAnimating(true);
    setCurrentStep(step);
    setTimeout(() => {
      setIsAnimating(false);
    }, 600);
  };

  const handleReset = () => {
    setCurrentStep(0);
  };

  return (
    <div className="space-y-6">
      {/* 상단 안내 배너 */}
      <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 border border-amber-200 rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-amber-950 flex items-center gap-2">
            🧪 3대 영양소 분해 효소 시뮬레이션 실험실
          </h2>
          <p className="text-sm text-amber-800 mt-1">
            우리가 섭취한 탄수화물, 단백질, 지방이 소화 효소 가위를 만나 최종적으로 어떻게 쪼개지는지 실험해 보세요!
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-white hover:bg-amber-100 border border-amber-300 text-amber-900 font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            실험 초기화
          </button>
        </div>
      </div>

      {/* 영양소 선택 탭 버튼 */}
      <div className="flex flex-wrap gap-2.5 border-b border-slate-200 pb-4 justify-center sm:justify-start">
        {NUTRIENT_LABS.map((lab) => {
          const isSelected = selectedLab.id === lab.id;
          return (
            <button
              key={lab.id}
              onClick={() => {
                setSelectedLabId(lab.id);
                setCurrentStep(0);
              }}
              className={`px-5 py-3 rounded-2xl font-extrabold text-sm flex items-center gap-2.5 transition transform cursor-pointer ${
                isSelected
                  ? 'bg-amber-500 text-white shadow-md scale-105 border border-amber-600'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 hover:border-slate-300'
              }`}
            >
              <span className="text-xl">{lab.icon}</span>
              <span>{lab.name.split(' (')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* 메인 실험실 카드 */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-md space-y-8">
        
        {/* 실험실 헤더 */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{selectedLab.icon}</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{selectedLab.name}</h3>
            </div>
            <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">{selectedLab.initialDesc}</p>
          </div>

          <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 flex flex-col items-start sm:items-end">
            <span className="text-xs font-bold text-emerald-800 uppercase">최종 흡수 장소 및 산물</span>
            <span className="text-sm font-extrabold text-emerald-950 mt-0.5">{selectedLab.finalProduct}</span>
            <span className="text-xs text-emerald-700 font-semibold mt-0.5">{selectedLab.absorptionSite}</span>
          </div>
        </div>

        {/* 인터랙티브 효소 투입 버튼 바 */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs sm:text-sm font-extrabold text-slate-700 flex items-center gap-2">
            <span>⚡ 단계별 소화 효소 투입하기:</span>
            <span className="text-amber-600 font-semibold">(버튼을 눌러 분해 과정을 시각화하세요)</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => handleStepAdvance(0)}
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 ${
                currentStep === 0
                  ? 'bg-slate-800 text-white shadow'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
              }`}
            >
              🧶 최초 상태
            </button>

            <ChevronRight className="w-4 h-4 text-slate-400 hidden sm:block" />

            <button
              onClick={() => handleStepAdvance(1)}
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 ${
                currentStep === 1
                  ? 'bg-amber-600 text-white shadow-md scale-105'
                  : 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              1단계 효소 투입!
            </button>

            <ChevronRight className="w-4 h-4 text-slate-400 hidden sm:block" />

            <button
              onClick={() => handleStepAdvance(2)}
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 ${
                currentStep === 2
                  ? 'bg-emerald-600 text-white shadow-md scale-105'
                  : 'bg-emerald-100 text-emerald-950 border border-emerald-300 hover:bg-emerald-200'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              2단계 최종 분해 완료!
            </button>
          </div>
        </div>

        {/* 3단계 시각화 스테이지 (Framer Motion 분해 애니메이션) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch pt-2">
          
          {/* STAGE 0: 최초 고분자 상태 */}
          <div className={`p-5 rounded-3xl border-2 transition-all flex flex-col justify-between relative ${
            currentStep === 0 ? 'bg-slate-800 text-white border-slate-900 shadow-lg scale-[1.02]' : 'bg-slate-50 text-slate-800 border-slate-200 opacity-70'
          }`}>
            <div>
              <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider mb-3">
                <span className={currentStep === 0 ? 'text-amber-400' : 'text-slate-500'}>STAGE 0. 최초 섭취 상태</span>
                <span className="px-2 py-0.5 rounded bg-rose-500 text-white font-bold text-[10px]">융털 흡수 불가 ❌</span>
              </div>
              <h4 className="text-lg font-extrabold">{selectedLab.initialForm}</h4>

              {/* 시각적 애니메이션 알갱이 표시 */}
              <div className="my-6 py-6 bg-black/10 rounded-2xl flex items-center justify-center gap-1 overflow-hidden min-h-[120px]">
                <motion.div
                  animate={{ scale: currentStep === 0 ? [1, 1.05, 1] : 1 }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="flex items-center justify-center gap-0.5 px-3 py-2 bg-rose-500/90 text-white font-extrabold rounded-full text-xs shadow-inner"
                >
                  <span>⬡</span><span>—</span><span>⬡</span><span>—</span><span>⬡</span><span>—</span><span>⬡</span>
                </motion.div>
              </div>
              <p className={`text-xs leading-relaxed ${currentStep === 0 ? 'text-slate-200' : 'text-slate-600'}`}>
                분자 크기가 너무 커서 소장 안쪽 벽의 융털 모세혈관이나 암죽관으로 절대 들어갈 수 없습니다.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 text-center">
              <span className="text-xs font-bold text-amber-300">💡 소화 효소의 가위질이 필요해요!</span>
            </div>
          </div>

          {/* STAGE 1: 1단계 분해 과정 */}
          <div className={`p-5 rounded-3xl border-2 transition-all flex flex-col justify-between relative ${
            currentStep === 1 ? 'bg-amber-50 text-amber-950 border-amber-500 shadow-lg scale-[1.03]' : 'bg-slate-50 text-slate-800 border-slate-200 opacity-70'
          }`}>
            {currentStep === 1 && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-600 text-white text-xs font-extrabold rounded-full shadow animate-pulse">
                ⚡ 효소 작용 진행 중
              </span>
            )}
            <div>
              <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider mb-3">
                <span className="text-amber-700">STAGE 1. 중간 분해 과정</span>
                <span className="px-2 py-0.5 rounded bg-amber-200 text-amber-900 font-bold text-[10px]">
                  {selectedLab.steps[0].location}
                </span>
              </div>
              <h4 className="text-lg font-extrabold text-slate-900">{selectedLab.steps[0].resultForm}</h4>

              {/* 시각적 분해 애니메이션 알갱이 */}
              <div className="my-6 py-6 bg-amber-100/60 rounded-2xl flex items-center justify-center gap-3 overflow-hidden min-h-[120px]">
                <AnimatePresence>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="flex gap-2"
                  >
                    <span className="px-3 py-1.5 bg-amber-500 text-white font-extrabold rounded-full text-xs shadow">⬡—⬡</span>
                    <span className="text-base animate-pulse">✂️</span>
                    <span className="px-3 py-1.5 bg-amber-500 text-white font-extrabold rounded-full text-xs shadow">⬡—⬡</span>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-extrabold text-amber-800 bg-amber-100/80 px-2.5 py-1 rounded-lg inline-block">
                  가위 효소: {selectedLab.steps[0].enzyme} ({selectedLab.steps[0].secretedFrom})
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {selectedLab.steps[0].description}
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-amber-200 text-center">
              <span className="text-xs font-bold text-amber-800">아직 모세혈관에 흡수되기엔 조금 커요!</span>
            </div>
          </div>

          {/* STAGE 2: 최종 분해 완료 상태 */}
          <div className={`p-5 rounded-3xl border-2 transition-all flex flex-col justify-between relative ${
            currentStep === 2 ? 'bg-emerald-50 text-emerald-950 border-emerald-600 shadow-xl scale-[1.04]' : 'bg-slate-50 text-slate-800 border-slate-200 opacity-70'
          }`}>
            {currentStep === 2 && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-emerald-600 text-white text-xs font-extrabold rounded-full shadow animate-bounce">
                🎉 최종 흡수 가능 형태 완성!
              </span>
            )}
            <div>
              <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider mb-3">
                <span className="text-emerald-700">STAGE 2. 최종 소화 완성</span>
                <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[10px]">
                  소장 융털 흡수 ⭕
                </span>
              </div>
              <h4 className="text-lg font-extrabold text-emerald-950">{selectedLab.finalProduct}</h4>

              {/* 시각적 최종 낱개 알갱이 애니메이션 */}
              <div className="my-6 py-6 bg-emerald-100/60 rounded-2xl flex items-center justify-center gap-2 overflow-hidden min-h-[120px] flex-wrap px-4">
                <AnimatePresence>
                  {['⬡ 포도당', '⬡ 포도당', '⬡ 포도당', '⬡ 포도당'].map((item, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: idx * 0.1, duration: 0.3 }}
                      className="px-2.5 py-1.5 bg-emerald-600 text-white font-bold rounded-full text-xs shadow-md flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3 text-yellow-300" />
                      <span>{selectedLab.finalProduct.split(' ')[0]}</span>
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-extrabold text-emerald-900 bg-emerald-200/80 px-2.5 py-1 rounded-lg inline-block">
                  최종 효소: {selectedLab.steps[1].enzyme} ({selectedLab.steps[1].secretedFrom})
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {selectedLab.steps[1].description}
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-emerald-300 text-center">
              <span className="text-xs font-extrabold text-emerald-900">
                🩸 {selectedLab.absorptionSite}
              </span>
            </div>
          </div>

        </div>

        {/* 중2 과학 시험 필수 체크 포인트! (왜 쓸개즙은 효소가 아닌가?) */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-teal-900 via-slate-900 to-indigo-950 text-white shadow-lg space-y-3">
          <div className="flex items-center gap-2 text-yellow-400 font-extrabold text-base sm:text-lg">
            <HelpCircle className="w-5 h-5" />
            <span>중2 과학 시험 단골 문제: "왜 쓸개즙은 소화 효소가 아니라고 할까요?"</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium pl-7">
            소화 효소는 화학 결합을 직접 가위처럼 끊어 분자의 성질을 바꾸는 <strong>'화학적 소화'</strong>를 합니다.<br/>
            하지만 <strong>쓸개즙(담즙)</strong>에는 가위 효소가 전혀 들어있지 않아요! 단지 참기름과 물을 섞을 때 비누를 넣는 것처럼 
            큰 지방 덩어리를 잘게 부숴주는 <strong>'유화 작용(기계적 소화)'</strong>만 돕기 때문입니다. 
            진짜 지방을 화학적으로 분해하는 효소는 이자액 속에 든 <strong>'리파이스'</strong>입니다!
          </p>
        </div>

      </div>
    </div>
  );
};
