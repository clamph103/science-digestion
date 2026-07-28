import React, { useState, useEffect } from 'react';
import { Key, X, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (key: string) => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose, onSave }) => {
  const [apiKeyInput, setApiKeyInput] = useState<string>('');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      const stored = localStorage.getItem('GEMINI_API_KEY') || '';
      setApiKeyInput(stored);
      setIsSaved(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    const trimmed = apiKeyInput.trim();
    localStorage.setItem('GEMINI_API_KEY', trimmed);
    onSave(trimmed);
    setIsSaved(true);
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  const handleRemove = () => {
    localStorage.removeItem('GEMINI_API_KEY');
    setApiKeyInput('');
    onSave('');
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* 모달 헤더 */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-500 text-slate-900 flex items-center justify-center shadow-sm">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Google AI Studio API Key 설정
              </h3>
              <p className="text-xs text-slate-500">소화계 닥터 AI 챗봇 활성화를 위한 설정</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 안내 멘트 */}
        <div className="space-y-3">
          <div className="p-4 bg-teal-50 rounded-2xl border border-teal-200 text-xs sm:text-sm text-teal-950 leading-relaxed font-medium flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-teal-900">안전한 로컬 저장 보장</p>
              <p className="mt-0.5 text-slate-700">
                입력하신 API Key는 외부 서버로 절대 유출되지 않으며, 현재 사용 중인 브라우저의 
                <strong> 로컬 스토리지(localStorage)</strong>에만 안전하게 저장됩니다.
              </p>
            </div>
          </div>

          <div className="text-xs text-slate-600 leading-relaxed space-y-1 pl-1 font-medium">
            <p>💡 아직 무료 API Key가 없으신가요?</p>
            <p>
              <a
                href="https://aistudio.google.com/"
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:text-blue-800 font-bold underline inline-flex items-center gap-1"
              >
                Google AI Studio 사이트 바로가기 <ExternalLink className="w-3 h-3" />
              </a>
              에서 구글 계정으로 로그인 후 [Create API key] 버튼을 클릭해 1분 만에 무료로 발급받을 수 있습니다.
            </p>
          </div>
        </div>

        {/* 입력 필드 */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
            🔑 API Key 입력 (예: AIzaSy...):
          </label>
          <input
            type="password"
            value={apiKeyInput}
            onChange={(e) => setApiKeyInput(e.target.value)}
            placeholder="AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
            className="w-full px-4 py-3.5 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 font-mono text-sm sm:text-base transition"
          />
        </div>

        {/* 저장 알림 메시지 */}
        {isSaved && (
          <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-950 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 justify-center animate-bounce">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>🎉 API Key가 성공적으로 저장되었습니다! 모달이 닫힙니다.</span>
          </div>
        )}

        {/* 버튼 액션 */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <button
            onClick={handleRemove}
            disabled={!apiKeyInput}
            className="px-4 py-2.5 text-xs sm:text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition disabled:opacity-30 cursor-pointer"
          >
            기존 키 삭제
          </button>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs sm:text-sm transition cursor-pointer"
            >
              닫기
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-extrabold rounded-xl text-xs sm:text-sm shadow transition cursor-pointer flex items-center gap-1.5"
            >
              <span>저장하기</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
