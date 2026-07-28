import React from 'react';
import { Dna, Key, BookOpen, User, FlaskConical, Bot, Gamepad2 } from 'lucide-react';
import { TabType } from '../types';

interface HeaderProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  onOpenApiKeyModal: () => void;
  hasCustomApiKey: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  onOpenApiKeyModal,
  hasCustomApiKey
}) => {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-xl text-white shadow-sm font-bold">
            🧬
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
              중2 과학: 사람의 소화 탐험
              <span className="text-xs font-semibold px-2.5 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-full">
                Middle Sci 2
              </span>
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block">
              클릭하고 체험하며 배우는 기계적 소화와 화학적 소화 효소의 비밀
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap justify-center">
          <button
            onClick={onOpenApiKeyModal}
            className={`px-3.5 py-1.5 border ${
              hasCustomApiKey 
                ? 'bg-indigo-50 border-indigo-200 text-indigo-700 font-semibold' 
                : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700 font-medium'
            } rounded-full text-xs flex items-center gap-1.5 transition shadow-sm`}
            title="Google AI Studio 무료 API 키 입력 및 확인"
          >
            <Key className={`w-3.5 h-3.5 ${hasCustomApiKey ? 'text-indigo-600' : 'text-slate-500'}`} />
            {hasCustomApiKey ? '🔑 API 키 설정됨' : '🔑 API Key 설정'}
          </button>

          <button
            onClick={() => onSelectTab('guide')}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm transition"
          >
            <BookOpen className="w-3.5 h-3.5" />
            📖 배포 및 사용 가이드
          </button>

          <div className="h-8 w-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 shadow-sm hidden sm:flex" title="Javascript / TypeScript Engine">
            JS
          </div>
        </div>
      </div>

      {/* 탭 네비게이션 */}
      <div className="bg-slate-50/80 px-4 sm:px-6 border-t border-slate-200 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex gap-1.5 py-2">
          <button
            onClick={() => onSelectTab('map')}
            className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2.5 transition border ${
              currentTab === 'map'
                ? 'bg-white text-indigo-700 border-slate-200/80 shadow-sm'
                : 'text-slate-600 hover:bg-white/60 border-transparent hover:text-slate-900'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${currentTab === 'map' ? 'bg-indigo-600' : 'bg-slate-300'}`} />
            <User className={`w-4 h-4 ${currentTab === 'map' ? 'text-indigo-600' : 'text-slate-400'}`} />
            🫀 소화기관 탐색
          </button>

          <button
            onClick={() => onSelectTab('lab')}
            className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2.5 transition border ${
              currentTab === 'lab'
                ? 'bg-white text-indigo-700 border-slate-200/80 shadow-sm'
                : 'text-slate-600 hover:bg-white/60 border-transparent hover:text-slate-900'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${currentTab === 'lab' ? 'bg-indigo-600' : 'bg-slate-300'}`} />
            <FlaskConical className={`w-4 h-4 ${currentTab === 'lab' ? 'text-indigo-600' : 'text-slate-400'}`} />
            🧪 소화 효소 실험실
          </button>

          <button
            onClick={() => onSelectTab('ai')}
            className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2.5 transition border ${
              currentTab === 'ai'
                ? 'bg-white text-indigo-700 border-slate-200/80 shadow-sm'
                : 'text-slate-600 hover:bg-white/60 border-transparent hover:text-slate-900'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${currentTab === 'ai' ? 'bg-indigo-600' : 'bg-slate-300'}`} />
            <Bot className={`w-4 h-4 ${currentTab === 'ai' ? 'text-indigo-600' : 'text-slate-400'}`} />
            🤖 AI 소화계 닥터
          </button>

          <button
            onClick={() => onSelectTab('quiz')}
            className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2.5 transition border ${
              currentTab === 'quiz'
                ? 'bg-white text-indigo-700 border-slate-200/80 shadow-sm'
                : 'text-slate-600 hover:bg-white/60 border-transparent hover:text-slate-900'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${currentTab === 'quiz' ? 'bg-indigo-600' : 'bg-slate-300'}`} />
            <Gamepad2 className={`w-4 h-4 ${currentTab === 'quiz' ? 'text-indigo-600' : 'text-slate-400'}`} />
            🎮 소화 게임 & 퀴즈
          </button>

          <button
            onClick={() => onSelectTab('guide')}
            className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2.5 transition border ${
              currentTab === 'guide'
                ? 'bg-white text-indigo-700 border-slate-200/80 shadow-sm'
                : 'text-slate-600 hover:bg-white/60 border-transparent hover:text-slate-900'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${currentTab === 'guide' ? 'bg-indigo-600' : 'bg-slate-300'}`} />
            <BookOpen className={`w-4 h-4 ${currentTab === 'guide' ? 'text-indigo-600' : 'text-slate-400'}`} />
            📖 배포 가이드 & 다운로드
          </button>
        </div>
      </div>
    </header>
  );
};
