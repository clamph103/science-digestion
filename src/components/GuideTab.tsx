import React, { useState } from 'react';
import { Download, BookOpen, Key, Share2, CheckCircle2, FileCode, ExternalLink, Copy, Check } from 'lucide-react';
import { getStandaloneHtmlContent } from '../utils/generateStandaloneHtml';

interface GuideTabProps {
  onOpenApiKeyModal: () => void;
}

export const GuideTab: React.FC<GuideTabProps> = ({ onOpenApiKeyModal }) => {
  const [copiedStep, setCopiedStep] = useState<number | null>(null);

  const handleDownloadStandalone = () => {
    try {
      const storedKey = localStorage.getItem('GEMINI_API_KEY') || '';
      const htmlContent = getStandaloneHtmlContent(storedKey);
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'digestive-app-single.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      alert('파일 다운로드 중 오류가 발생했습니다. 브라우저의 저장 권한을 확인해주세요.');
    }
  };

  const copyToClipboard = (text: string, step: number) => {
    navigator.clipboard.writeText(text);
    setCopiedStep(step);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* 상단 가이드 히어로 배너 */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-600 text-white rounded-full font-bold text-xs shadow-sm mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>중학교 2학년 과학 교사 & 학생 필수 가이드</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            📖 '인터랙티브 소화 과정 학습 웹앱' 실행 & 무료 배포 완벽 가이드
          </h2>
          <p className="text-slate-300 mt-3 text-sm sm:text-base leading-relaxed">
            인터넷이 안 되는 실습실이나 태블릿, 교실 스마트 TV, 학생들의 집까지! 
            <strong> 100% 무료로 언제 어디서든 바로 실행하고 공유</strong>할 수 있는 3가지 완벽 배포 솔루션을 확인하세요.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={handleDownloadStandalone}
              className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg flex items-center gap-2 transition cursor-pointer"
            >
              <Download className="w-5 h-5" />
              📥 단일 index.html 파일 다운로드 (오프라인/USB 수업용)
            </button>
            <button
              onClick={onOpenApiKeyModal}
              className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold rounded-2xl transition flex items-center gap-2 cursor-pointer"
            >
              <Key className="w-4 h-4 text-indigo-400" />
              🔑 AI Studio API Key 설정 바로가기
            </button>
          </div>
        </div>
      </div>

      {/* 3대 핵심 배포 가이드 카드 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        
        {/* 가이드 1: 단일 HTML 파일 활용 */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-md flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-extrabold text-xl shadow-sm">
              1
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <FileCode className="w-5 h-5 text-amber-600" />
              단일 index.html 파일로 오프라인 실행
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              별도의 서버나 복잡한 Node.js 설치 없이, HTML/CSS/JS 및 과학 학습 데이터가 <strong>하나의 `.html` 파일로 통합</strong>되어 저장됩니다.
            </p>
            
            <div className="bg-amber-50/70 p-3.5 rounded-2xl border border-amber-200 text-xs text-amber-950 space-y-1.5 font-medium">
              <div className="font-bold flex items-center gap-1.5 text-amber-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>수업 활용 추천 TIP:</span>
              </div>
              <ul className="list-disc list-inside space-y-1 pl-1 text-slate-700">
                <li>위에 있는 желтый [📥 단일 index.html 다운로드] 버튼을 누르세요.</li>
                <li>저장된 파일을 USB에 담아 학생 태블릿이나 교사용 PC로 복사하세요.</li>
                <li>인터넷 연결이 안 되어도 파일 더블클릭 시 크롬/엣지에서 100% 정상 작동합니다!</li>
              </ul>
            </div>
          </div>

          <button
            onClick={handleDownloadStandalone}
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs sm:text-sm shadow transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            파일 다운로드 (digestive-app-single.html)
          </button>
        </div>

        {/* 가이드 2: Google AI Studio API Key 발급 */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-md flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-100 text-cyan-800 flex items-center justify-center font-extrabold text-xl shadow-sm">
              2
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Key className="w-5 h-5 text-cyan-600" />
              Google AI Studio 무료 API Key 연결
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              구글 Gemini의 강력한 추론 능력을 탑재한 <strong>'소화계 닥터 Q&A'</strong> 챗봇을 활성화하기 위한 1분 설정법입니다.
            </p>

            <div className="bg-cyan-50/70 p-3.5 rounded-2xl border border-cyan-200 text-xs text-cyan-950 space-y-2 font-medium">
              <div className="font-bold text-cyan-900">✨ 3단계 무료 발급 방법:</div>
              <ol className="list-decimal list-inside space-y-1 pl-1 text-slate-700">
                <li>
                  <a
                    href="https://aistudio.google.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 font-bold underline inline-flex items-center gap-0.5 hover:text-blue-800"
                  >
                    aistudio.google.com <ExternalLink className="w-3 h-3" />
                  </a>
                  에 구글 계정으로 로그인합니다.
                </li>
                <li>좌측 상단 <strong>[Get API key] &rarr; [Create API key]</strong> 버튼을 누릅니다.</li>
                <li>생성된 <code class="bg-slate-200 px-1 py-0.5 rounded text-rose-600 font-mono">AIzaSy...</code> 키를 복사합니다.</li>
              </ol>
            </div>
          </div>

          <button
            onClick={onOpenApiKeyModal}
            className="w-full py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Key className="w-4 h-4 text-yellow-300" />
            웹앱에 API 키 붙여넣기
          </button>
        </div>

        {/* 가이드 3: GitHub Pages 무료 온라인 배포 */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-md flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center font-extrabold text-xl shadow-sm">
              3
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-purple-600" />
              GitHub Pages로 URL 평생 무료 배포
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              다운로드한 단일 HTML 파일을 깃허브에 올리면, 학생들에게 <strong>카카오톡이나 QR 코드 URL 링크</strong>로 쉽게 공유할 수 있습니다.
            </p>

            <div className="bg-purple-50/70 p-3.5 rounded-2xl border border-purple-200 text-xs text-purple-950 space-y-1.5 font-medium">
              <div className="font-bold text-purple-900">🚀 GitHub Pages 배포 절차:</div>
              <ol className="list-decimal list-inside space-y-1 pl-1 text-slate-700">
                <li>GitHub에서 새 Repository 생성 (예: <code class="font-mono bg-slate-200 px-1 rounded">science-digestion</code>)</li>
                <li>다운로드한 파일을 <code class="font-mono bg-rose-100 text-rose-700 px-1 rounded font-bold">index.html</code>로 이름 변경 후 업로드 & Commit</li>
                <li>저장소 <strong>[Settings &rarr; Pages]</strong> 메뉴로 이동</li>
                <li>Branch를 <code class="font-mono font-bold">main</code> (또는 master), Folder를 <code class="font-mono font-bold">/ (root)</code> 선택 후 Save!</li>
              </ol>
            </div>
          </div>

          <div className="p-3 bg-slate-100 rounded-xl text-center text-xs font-bold text-slate-600">
            ✅ 약 1~2분 후 평생 무료 접속 URL 생성 완료!
          </div>
        </div>

      </div>

      {/* 코드 상단 주석 전문 확인 박스 */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-md space-y-4">
        <div className="flex items-center justify-between border-b pb-4">
          <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            📝 [제약사항 준수] 소스 코드 상단 단계별 배포/실행 주석 원문
          </h3>
          <button
            onClick={() => copyToClipboard(`/**
 * ============================================================================
 * [제약사항 및 실행 가이드: 중학교 2학년 과학 '인터랙티브 소화 과정 학습 웹앱']
 * ============================================================================
 * 
 * 1. 단일 index.html 파일 저장 및 브라우저 실행 방법
 * - 이 앱에서 [📥 단일 index.html 다운로드]를 클릭하여 파일을 저장합니다.
 * - 인터넷이 안 되어도 크롬/엣지에서 더블클릭만 하면 즉시 학습 앱이 실행됩니다.
 * 
 * 2. Google AI Studio 무료 API Key 발급 및 설정 방법
 * - https://aistudio.google.com/ 에 접속하여 무료 API 키를 생성합니다.
 * - 우측 상단 '🔑 API Key 설정'에 키를 붙여넣으면 소화계 닥터 AI가 즉시 활성화됩니다.
 * 
 * 3. GitHub Pages를 통한 무료 URL 배포 방법
 * - GitHub 저장소를 만들고 다운로드한 파일을 index.html로 업로드합니다.
 * - [Settings -> Pages]에서 main 브랜치를 선택하여 Save하면 무료 접속 링크가 생성됩니다!
 * ============================================================================
 */`, 999)}
            className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            {copiedStep === 999 ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedStep === 999 ? '복사 완료!' : '주석 텍스트 복사'}</span>
          </button>
        </div>
        
        <pre className="p-4 bg-slate-900 text-emerald-400 rounded-2xl text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
{`/**
 * ============================================================================
 * [제약사항 및 실행 가이드: 중학교 2학년 과학 '인터랙티브 소화 과정 학습 웹앱']
 * ============================================================================
 * 
 * 1. 단일 index.html 파일 저장 및 브라우저 실행 방법 (오프라인 수업/USB 활용)
 * - 우측 상단 메뉴 또는 [📖 배포 가이드] 탭에서 '📥 단일 index.html 파일 다운로드' 버튼을 클릭합니다.
 * - 다운로드된 파일을 바탕화면이나 USB에 저장한 후 더블 클릭하면 브라우저에서 즉시 실행됩니다.
 * 
 * 2. Google AI Studio 무료 API Key 발급 및 설정 방법 (AI 챗봇 활성화)
 * - https://aistudio.google.com/ 에 접속하여 무료 API Key를 생성 및 복사합니다.
 * - 웹앱 내부 우측 상단의 '🔑 API Key 설정' 버튼을 누르고 복사한 키를 붙여넣으면 활성화됩니다.
 * 
 * 3. GitHub Pages를 통해 학생들에게 URL 링크로 무료 배포하는 방법
 * - GitHub에 새 저장소를 생성하고 다운로드한 단일 파일을 index.html로 업로드합니다.
 * - [Settings -> Pages]에서 Branch를 main으로 설정하고 Save하면 1~2분 후 URL이 생성됩니다.
 * ============================================================================
 */`}
        </pre>
      </div>
    </div>
  );
};
