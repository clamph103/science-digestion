import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, Key, User, AlertCircle, MessageSquare, RefreshCw } from 'lucide-react';
import { PRESET_AI_QUESTIONS } from '../data/digestiveData';
import { ChatMessage } from '../types';

interface AiDoctorTabProps {
  onOpenApiKeyModal: () => void;
  hasCustomApiKey: boolean;
}

export const AiDoctorTab: React.FC<AiDoctorTabProps> = ({
  onOpenApiKeyModal,
  hasCustomApiKey
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: `안녕! 나는 너희들의 소화 호기심을 속 시원히 해결해 줄 **'소화계 닥터'** 선생님이야! 🩺✨\n\n중학교 2학년 과학 '사람의 소화' 단원을 공부하다가 헷갈리는 게 있거나, 소화기관 및 3대 영양소 효소에 대해 궁금한 점이 있다면 무엇이든 물어봐. 위장을 강력한 믹서기나 가마솥으로 비유하듯이 쉽고 재밌게 설명해줄게!\n\n💡 아래 추천 질문을 클릭하거나 직접 질문을 입력해봐!`,
      timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputPrompt.trim();
    if (!textToSend || isLoading) return;

    setErrorMessage('');
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    if (!customText) setInputPrompt('');
    setIsLoading(true);

    try {
      // 로컬 스토리지에 사용자 커스텀 API Key가 있는지 확인
      const storedKey = localStorage.getItem('GEMINI_API_KEY') || '';

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: textToSend,
          history: messages
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, content: m.content })),
          customApiKey: storedKey
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || '답변을 생성하지 못했습니다. API 키나 네트워크 상태를 확인해주세요.');
      }

      const aiReply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiReply]);
    } catch (err: any) {
      console.error('Chat Error:', err);
      setErrorMessage(err.message || 'AI 답변을 불러오는 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-' + Date.now(),
        role: 'model',
        content: `대화가 초기화되었습니다! 🩺✨\n새롭게 궁금한 점이 생겼다면 언제든 말씀해 주세요.`,
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setErrorMessage('');
  };

  return (
    <div className="space-y-6">
      {/* 상단 안내 배너 */}
      <div className="bg-gradient-to-r from-cyan-50 via-blue-50 to-indigo-50 border border-cyan-200 rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-950 flex items-center gap-2">
            🤖 Gemini AI 기반 '소화계 닥터' Q&A 챗봇
          </h2>
          <p className="text-sm text-cyan-800 mt-1">
            "위에서는 왜 밥이 소화 안 돼요?", "쓸개즙은 효소가 맞나요?" 중학교 2학년 눈높이에 맞게 무엇이든 친절하게 답해 드립니다!
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap justify-end">
          <button
            onClick={onOpenApiKeyModal}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 shadow-sm transition ${
              hasCustomApiKey
                ? 'bg-yellow-100 text-yellow-900 border-yellow-300 hover:bg-yellow-200'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
            }`}
          >
            <Key className="w-3.5 h-3.5 text-yellow-600" />
            <span>{hasCustomApiKey ? '🔑 API 키 연결됨 (변경)' : '🔑 API Key 입력/설정'}</span>
          </button>
          <button
            onClick={handleClearChat}
            className="px-3.5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            대화 초기화
          </button>
        </div>
      </div>

      {/* 추천 질문 칩 (Preset Chips) */}
      <div className="space-y-2">
        <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>💡 자주 묻는 질문 클릭해보기 (클릭 즉시 질문이 전송됩니다):</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESET_AI_QUESTIONS.map((question, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(question)}
              disabled={isLoading}
              className="px-3.5 py-2 bg-white hover:bg-cyan-50 hover:border-cyan-400 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-cyan-900 transition shadow-sm cursor-pointer disabled:opacity-50 text-left"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* 채팅 창 영역 */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-md flex flex-col h-[520px] overflow-hidden relative">
        
        {/* 메시지 목록 */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg) => {
            const isModel = msg.role === 'model';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isModel ? 'justify-start' : 'justify-end'}`}
              >
                {isModel && (
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center text-xl shadow-sm flex-shrink-0 mt-0.5">
                    🩺
                  </div>
                )}

                <div
                  className={`p-4 rounded-2xl max-w-[85%] sm:max-w-[78%] shadow-sm ${
                    isModel
                      ? 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-none font-medium text-sm sm:text-base leading-relaxed'
                      : 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-tr-none font-medium text-sm sm:text-base leading-relaxed'
                  }`}
                >
                  <div className="whitespace-pre-line break-words">
                    {msg.content}
                  </div>
                  <div
                    className={`text-[10px] mt-2 font-semibold text-right ${
                      isModel ? 'text-slate-400' : 'text-teal-100'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>

                {!isModel && (
                  <div className="w-10 h-10 rounded-2xl bg-slate-200 text-slate-700 flex items-center justify-center text-sm font-extrabold flex-shrink-0 mt-0.5">
                    학생
                  </div>
                )}
              </div>
            );
          })}

          {/* 로딩 표시 */}
          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center text-xl shadow-sm flex-shrink-0">
                🩺
              </div>
              <div className="bg-white text-slate-600 p-4 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm text-sm font-semibold flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-cyan-600 animate-ping"></div>
                <span>소화계 닥터 선생님이 열심히 답변을 생각하는 중...</span>
              </div>
            </div>
          )}

          {/* 에러 알림 */}
          {errorMessage && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 text-rose-950 text-sm font-semibold flex items-start gap-2.5 shadow-sm">
              <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold">오류가 발생했습니다:</p>
                <p className="mt-0.5">{errorMessage}</p>
                <button
                  onClick={onOpenApiKeyModal}
                  className="mt-2 text-xs font-bold underline text-rose-700 hover:text-rose-900"
                >
                  👉 API Key 설정 다시 확인하기
                </button>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* 메시지 입력 바 */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder="예: 쓸개즙은 왜 소화효소가 아니라고 하나요? (Enter로 전송)"
            disabled={isLoading}
            className="flex-1 px-4 py-3.5 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm sm:text-base disabled:bg-slate-100 transition"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputPrompt.trim() || isLoading}
            className="px-6 py-3.5 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 disabled:opacity-40 text-white font-extrabold rounded-2xl shadow transition flex items-center gap-2 cursor-pointer"
          >
            <span className="hidden sm:inline">질문하기</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
