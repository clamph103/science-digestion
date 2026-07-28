import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, Award, CheckCircle2, XCircle, RotateCcw, Sparkles, ArrowRight, Trophy } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/digestiveData';
import { QuizQuestion } from '../types';

export const QuizGameTab: React.FC = () => {
  // --- 게임 1: 순서 맞추기 상태 ---
  const [userPath, setUserPath] = useState<string[]>([]);
  const [pathFeedback, setPathFeedback] = useState<{ isCorrect: boolean; msg: string } | null>(null);

  const ALL_PATH_OPTIONS = [
    { name: '위', type: '소화관' },
    { name: '대장', type: '소화관' },
    { name: '간', type: '소화선 (함정!)' },
    { name: '입', type: '소화관' },
    { name: '소장', type: '소화관' },
    { name: '쓸개', type: '소화선 (함정!)' },
    { name: '식도', type: '소화관' },
    { name: '이자', type: '소화선 (함정!)' }
  ];

  const CORRECT_PATH = ['입', '식도', '위', '소장', '대장'];

  const handleAddPath = (organName: string) => {
    if (userPath.includes(organName)) return;
    setPathFeedback(null);
    setUserPath((prev) => [...prev, organName]);
  };

  const handleRemovePath = (index: number) => {
    setPathFeedback(null);
    setUserPath((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleCheckPath = () => {
    if (userPath.length === 0) {
      setPathFeedback({ isCorrect: false, msg: '먼저 기관 버튼들을 클릭하여 소화관 경로를 완성해 보세요!' });
      return;
    }

    // 함정(소화선) 포함 여부 체크
    const hasTrap = userPath.some((item) => ['간', '쓸개', '이자'].includes(item));
    if (hasTrap) {
      setPathFeedback({
        isCorrect: false,
        msg: '❌ 함정 발견! [간], [쓸개], [이자]는 음식물이 직접 통과하지 않고 소화액만 붓는 "소화선" 기관입니다. 음식물이 지나가는 "소화관"으로만 순서를 구성해 보세요!'
      });
      return;
    }

    const isCorrect = JSON.stringify(userPath) === JSON.stringify(CORRECT_PATH);
    if (isCorrect) {
      setPathFeedback({
        isCorrect: true,
        msg: '🎉 대정답입니다! 우리가 먹은 음식물은 [입 -> 식도 -> 위 -> 소장 -> 대장] 순서로 이동합니다. 완벽하게 이해하셨네요!'
      });
    } else {
      setPathFeedback({
        isCorrect: false,
        msg: '😅 순서가 조금 아쉽습니다! 힌트: 입에서 시작하여 식도를 거쳐 가장 부풀어 오르는 위, 그리고 6~7m 길이의 소장을 지난 후 대장으로 이동한답니다!'
      });
    }
  };

  const handleResetPath = () => {
    setUserPath([]);
    setPathFeedback(null);
  };

  // --- 게임 2: 미니 퀴즈 상태 ---
  const [currentQuizIdx, setCurrentQuizIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | boolean | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isQuizCompleted, setIsQuizCompleted] = useState<boolean>(false);

  const currentQuiz: QuizQuestion = QUIZ_QUESTIONS[currentQuizIdx];

  const handleSelectAnswer = (ans: string | boolean) => {
    if (isAnswered) return;
    setSelectedAnswer(ans);
    setIsAnswered(true);
    if (ans === currentQuiz.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuiz = () => {
    if (currentQuizIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQuizIdx((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setIsQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuizIdx(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsQuizCompleted(false);
  };

  return (
    <div className="space-y-6">
      {/* 상단 안내 배너 */}
      <div className="bg-gradient-to-r from-yellow-50 via-amber-50 to-orange-50 border border-yellow-200 rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-yellow-950 flex items-center gap-2">
            🎮 중2 과학 소화 마스터 미니 퀴즈 & 순서 게임
          </h2>
          <p className="text-sm text-yellow-800 mt-1">
            배운 내용을 게임과 퀴즈로 재미있게 확인하고, <strong>[🏆 소화 마스터 인증서]</strong>를 획득해 보세요!
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs font-extrabold px-3 py-1 bg-yellow-500 text-slate-900 rounded-full shadow-sm">
            총 {QUIZ_QUESTIONS.length}문제 제공
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* 왼쪽: 미니 게임 1 - 음식물 여행 순서 맞추기 */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-md space-y-6 flex flex-col justify-between min-h-[500px]">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
                🍔 음식물 여행 경로 순서 맞추기
              </h3>
              <span className="text-xs font-bold px-2.5 py-1 bg-teal-100 text-teal-800 rounded-lg">미니 게임 #1</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
              우리가 섭취한 음식물이 통과하는 <strong>소화관</strong>의 순서대로 아래 기관 버튼들을 클릭해 보세요!<br/>
              <span className="text-rose-600 font-semibold">(주의: 음식물이 직접 지나가지 않고 소화액만 붓는 '소화선' 기관은 제외해야 합니다!)</span>
            </p>

            {/* 선택 가능한 기관 옵션 */}
            <div className="mt-5 space-y-2">
              <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">💡 기관 선택 (클릭하여 경로에 추가):</span>
              <div className="flex flex-wrap gap-2">
                {ALL_PATH_OPTIONS.map((opt, idx) => {
                  const isSelected = userPath.includes(opt.name);
                  return (
                    <button
                      key={idx}
                      onClick={() => handleAddPath(opt.name)}
                      disabled={isSelected}
                      className={`px-3.5 py-2 rounded-xl font-extrabold text-xs sm:text-sm transition flex items-center gap-1.5 shadow-sm cursor-pointer ${
                        isSelected
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                          : opt.name === '간' || opt.name === '쓸개' || opt.name === '이자'
                          ? 'bg-red-50 hover:bg-red-100 border border-red-300 text-red-900'
                          : 'bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900'
                      }`}
                    >
                      <span>{opt.name}</span>
                      <span className="text-[10px] opacity-75">({opt.type.split(' ')[0]})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 사용자 경로 박스 */}
            <div className="mt-6 space-y-2">
              <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                🚩 구성한 이동 경로 (클릭하면 빼기 가능):
              </span>
              <div className="p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 min-h-[90px] flex items-center justify-start gap-2 flex-wrap">
                {userPath.length === 0 ? (
                  <span className="text-slate-400 text-sm italic">위의 버튼들을 순서대로 클릭하여 경로를 만드세요!</span>
                ) : (
                  userPath.map((organ, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      onClick={() => handleRemovePath(idx)}
                      className="px-3 py-1.5 bg-teal-600 hover:bg-rose-600 text-white font-bold rounded-xl text-xs sm:text-sm shadow flex items-center gap-1 cursor-pointer transition"
                      title="클릭하면 삭제됩니다"
                    >
                      <span>{idx + 1}. {organ}</span>
                      {idx < userPath.length - 1 && <ArrowRight className="w-3.5 h-3.5 ml-1 text-teal-200" />}
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            {/* 피드백 메시지 */}
            <AnimatePresence>
              {pathFeedback && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 p-4 rounded-2xl text-xs sm:text-sm font-semibold leading-relaxed border ${
                    pathFeedback.isCorrect
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                  }`}
                >
                  {pathFeedback.msg}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-3 pt-4 border-t border-slate-100 mt-4">
            <button
              onClick={handleCheckPath}
              className="flex-1 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-extrabold rounded-xl text-sm shadow transition cursor-pointer"
            >
              정답 검사하기
            </button>
            <button
              onClick={handleResetPath}
              className="px-5 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl text-sm transition cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              초기화
            </button>
          </div>
        </div>

        {/* 오른쪽: 미니 게임 2 - 중2 과학 소화 마스터 퀴즈 */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-md flex flex-col justify-between min-h-[500px]">
          {!isQuizCompleted ? (
            <div className="space-y-6">
              {/* 퀴즈 헤더 & 진행 바 */}
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-extrabold text-teal-600 bg-teal-50 px-2.5 py-1 rounded-lg">
                    {currentQuiz.category}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-400">
                      문제 {currentQuizIdx + 1} / {QUIZ_QUESTIONS.length}
                    </span>
                    <span className="text-xs font-extrabold px-3 py-1 bg-yellow-400 text-slate-900 rounded-full shadow-sm">
                      현재 점수: {score}점
                    </span>
                  </div>
                </div>

                {/* 질문 내용 */}
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-4 leading-relaxed">
                  Q{currentQuiz.id}. {currentQuiz.question}
                </h3>
              </div>

              {/* 답변 선택지 */}
              <div className="space-y-3 pt-2">
                {currentQuiz.type === 'ox' ? (
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => handleSelectAnswer(true)}
                      disabled={isAnswered}
                      className={`py-6 rounded-2xl font-extrabold text-2xl sm:text-3xl border-2 transition flex flex-col items-center gap-1 shadow-sm ${
                        isAnswered
                          ? currentQuiz.correctAnswer === true
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950 scale-[1.02]'
                            : selectedAnswer === true
                            ? 'bg-rose-50 border-rose-400 text-rose-900 opacity-75'
                            : 'bg-slate-50 border-slate-200 opacity-50'
                          : 'bg-blue-50/70 hover:bg-blue-100 border-blue-300 text-blue-900 cursor-pointer'
                      }`}
                    >
                      <span>⭕</span>
                      <span className="text-sm font-bold mt-1">맞다 (O)</span>
                    </button>

                    <button
                      onClick={() => handleSelectAnswer(false)}
                      disabled={isAnswered}
                      className={`py-6 rounded-2xl font-extrabold text-2xl sm:text-3xl border-2 transition flex flex-col items-center gap-1 shadow-sm ${
                        isAnswered
                          ? currentQuiz.correctAnswer === false
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950 scale-[1.02]'
                            : selectedAnswer === false
                            ? 'bg-rose-50 border-rose-400 text-rose-900 opacity-75'
                            : 'bg-slate-50 border-slate-200 opacity-50'
                          : 'bg-rose-50/70 hover:bg-rose-100 border-rose-300 text-rose-900 cursor-pointer'
                      }`}
                    >
                      <span>❌</span>
                      <span className="text-sm font-bold mt-1">틀리다 (X)</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {currentQuiz.options?.map((opt, idx) => {
                      const isThisCorrect = opt === currentQuiz.correctAnswer;
                      const isThisSelected = opt === selectedAnswer;

                      return (
                        <button
                          key={idx}
                          onClick={() => handleSelectAnswer(opt)}
                          disabled={isAnswered}
                          className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition flex items-center justify-between shadow-sm ${
                            isAnswered
                              ? isThisCorrect
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                                : isThisSelected
                                ? 'bg-rose-50 border-rose-400 text-rose-900 opacity-75'
                                : 'bg-slate-50 border-slate-200 text-slate-400'
                              : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800 cursor-pointer hover:border-teal-400'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs">
                              {idx + 1}
                            </span>
                            <span>{opt}</span>
                          </span>
                          {isAnswered && isThisCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                          {isAnswered && isThisSelected && !isThisCorrect && <XCircle className="w-5 h-5 text-rose-500" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 해설 및 다음 버튼 */}
              <AnimatePresence>
                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-2xl border space-y-3 shadow-md ${
                      selectedAnswer === currentQuiz.correctAnswer
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-rose-50 border-rose-300 text-rose-950'
                    }`}
                  >
                    <div className="font-extrabold text-base flex items-center gap-2">
                      {selectedAnswer === currentQuiz.correctAnswer ? (
                        <span className="flex items-center gap-1.5 text-emerald-800">
                          🎉 정답입니다! (+1점)
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-rose-800">
                          😅 아쉽지만 오답입니다! 정답은 [{currentQuiz.correctAnswer === true ? 'O' : currentQuiz.correctAnswer === false ? 'X' : currentQuiz.correctAnswer}] 입니다.
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm font-medium leading-relaxed bg-white/70 p-3 rounded-xl border">
                      {currentQuiz.explanation}
                    </p>
                    <button
                      onClick={handleNextQuiz}
                      className="w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-extrabold rounded-xl text-sm shadow transition cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span>{currentQuizIdx + 1 < QUIZ_QUESTIONS.length ? '다음 문제 풀기' : '퀴즈 결과 및 인증서 확인'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            /* 완료 시: 소화 마스터 인증서 화면 */
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-6 space-y-6 flex flex-col items-center justify-center h-full"
            >
              <div className="w-20 h-20 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center text-4xl shadow-md mx-auto animate-bounce border-2 border-yellow-300">
                <Trophy className="w-10 h-10 text-yellow-600 fill-yellow-400" />
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">CERTIFICATE OF MASTERY</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  🏆 중2 과학 소화 마스터 인증서
                </h3>
              </div>

              <div className="p-6 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 border-2 border-amber-300 rounded-3xl max-w-md w-full shadow-inner space-y-3">
                <p className="text-sm text-slate-700 font-semibold">
                  위 학생은 중학교 2학년 과학 <strong>'사람의 소화'</strong> 단원의 기계적 소화, 화학적 효소 분해 및 소화기관 경로를 
                  완벽하게 학습하여 우수한 성적을 거두었으므로 이 인증서를 수여합니다.
                </p>
                <div className="text-3xl font-extrabold text-amber-900 py-2 border-y border-amber-200/60">
                  최고 성적: {score}점 / {QUIZ_QUESTIONS.length}점 만점
                </div>
                <div className="text-xs text-amber-800 font-bold flex items-center justify-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>Google AI Studio & 소화계 닥터 인증</span>
                </div>
              </div>

              <button
                onClick={handleRestartQuiz}
                className="px-8 py-3.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-extrabold rounded-2xl shadow-lg transition cursor-pointer flex items-center gap-2 transform hover:scale-105"
              >
                <RotateCcw className="w-4 h-4" />
                <span>퀴즈 다시 도전하기</span>
              </button>
            </motion.div>
          )}
        </div>

      </div>
    </div>
  );
};
