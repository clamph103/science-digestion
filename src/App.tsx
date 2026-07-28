/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * ============================================================================
 * [제약사항 및 실행 가이드: 중학교 2학년 과학 '인터랙티브 소화 과정 학습 웹앱']
 * ============================================================================
 * 
 * 이 웹 애플리케이션은 중학교 2학년 과학 '사람의 소화' 단원을 학습하기 위한 인터랙티브 교재입니다.
 * 학생과 과학교사가 언제 어디서나 쉽게 활용할 수 있도록 아래 배포 및 실행 안내를 단계별로 제공합니다.
 * 
 * ----------------------------------------------------------------------------
 * [단계 1] 단일 index.html 파일로 저장하여 브라우저에서 바로 열어보는 방법 (오프라인/USB 활용)
 * ----------------------------------------------------------------------------
 * 1. 이 웹 애플리케이션의 상단 네비게이션 또는 [📖 배포 가이드] 탭에서 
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
 * 4-A. [웹앱 내 입력법]: 웹 애플리케이션 상단의 '🔑 API Key 설정' 버튼을 누르고 복사한 키를 붙여넣으면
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

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { OrganMapTab } from './components/OrganMapTab';
import { EnzymeLabTab } from './components/EnzymeLabTab';
import { AiDoctorTab } from './components/AiDoctorTab';
import { QuizGameTab } from './components/QuizGameTab';
import { GuideTab } from './components/GuideTab';
import { ApiKeyModal } from './components/ApiKeyModal';
import { TabType } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('map');
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState<boolean>(false);
  const [hasCustomApiKey, setHasCustomApiKey] = useState<boolean>(false);

  useEffect(() => {
    const stored = localStorage.getItem('GEMINI_API_KEY');
    if (stored && stored.trim() !== '') {
      setHasCustomApiKey(true);
    }
  }, []);

  const handleSaveApiKey = (key: string) => {
    setHasCustomApiKey(key.trim() !== '');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* 상단 네비게이션 헤더 */}
      <Header
        currentTab={currentTab}
        onSelectTab={(tab) => setCurrentTab(tab)}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        hasCustomApiKey={hasCustomApiKey}
      />

      {/* 메인 컨텐츠 뷰어 */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 transition-all duration-300">
        {currentTab === 'map' && <OrganMapTab />}
        {currentTab === 'lab' && <EnzymeLabTab />}
        {currentTab === 'ai' && (
          <AiDoctorTab
            onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
            hasCustomApiKey={hasCustomApiKey}
          />
        )}
        {currentTab === 'quiz' && <QuizGameTab />}
        {currentTab === 'guide' && (
          <GuideTab onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)} />
        )}
      </main>

      {/* Google AI Studio API Key 설정 모달 */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        onSave={handleSaveApiKey}
      />

      {/* 하단 푸터 */}
      <footer className="bg-white text-slate-500 py-6 px-4 text-center text-xs space-y-2 border-t border-slate-200 shadow-sm">
        <div className="flex items-center justify-center gap-2 text-sm text-slate-700 font-semibold">
          <span>🧬 중학교 2학년 과학: 사람의 소화 단원 인터랙티브 교재</span>
        </div>
        <p className="text-slate-500 max-w-2xl mx-auto leading-relaxed">
          학생들의 과학적 호기심을 키우고 직관적인 인터랙션으로 소화 과정을 이해할 수 있도록 제작된 
          인터랙티브 웹 애플리케이션입니다. HTML5, Vanilla JS 호환, Tailwind CSS 및 Google Gemini AI 엔진을 탑재하였습니다.
        </p>
        <div className="pt-2 text-slate-400">
          <span>© 2026 Interactive Middle School Science Lab. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

