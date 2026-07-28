import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // AI Doctor Chatbot Endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { prompt, history = [], customApiKey } = req.body;

      if (!prompt) {
        return res.status(400).json({ error: "질문 내용이 없습니다." });
      }

      const apiKeyToUse = customApiKey || process.env.GEMINI_API_KEY;
      if (!apiKeyToUse) {
        return res.status(401).json({
          error: "API 키가 설정되지 않았습니다. 상단 API 설정이나 오른쪽 위 버튼에서 Google AI Studio API Key를 입력해주세요."
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKeyToUse,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const systemInstruction = `당신은 중학교 2학년 과학 단원 '사람의 소화'를 가르치는 따뜻하고 유쾌한 AI 선생님 '소화계 닥터'입니다.
다음 원칙을 철저히 지켜 학생들의 질문에 답변해주세요:
1. 눈높이 맞춤: 중학교 2학년(14~15세) 학생들이 이해하기 쉬운 단어와 일상 속 비유(예: 위는 강력한 믹서기와 가마솥, 소장 융털은 테니스 코트만큼 넓은 흡수 스펀지, 쓸개즙은 비누처럼 기름을 잘게 쪼개는 유화제 등)를 활용해주세요.
2. 정확한 과학적 개념:
   - 기계적 소화(꿈틀운동/연동운동, 분쇄/저작운동, 혼합운동)와 화학적 소화(소화 효소에 의한 분해)를 명확히 구분하여 설명하세요.
   - 3대 영양소와 최종 분해 산물: 탄수화물(녹말 -> 엿당 -> 포도당 / 아밀레이스, 탄수화물 분해효소), 단백질(단백질 -> 중간 단계 -> 아미노산 / 펩신, 트립신, 펩티다이스), 지방(지방 -> 지방산 + 모노글리세리드 / 쓸개즙의 유화 + 리파이스).
   - 쓸개즙은 간에서 생성되고 쓸개(담낭)에 저장되며, 소화 효소가 포함되어 있지 않고 지방을 부드럽게(유화) 만드는 기계적/보조적 소화 작용을 한다는 점을 강조하세요.
3. 톤앤매너: 친절하고 격려하는 어조로 ("좋은 질문이야!", "~라고 생각하면 쉬워!") 이모지(🧬, 🍔, 🧪, 💡, 🩺 등)를 적절히 섞어 지루하지 않게 3~4문단 이내로 명확하게 설명해주세요.
4. 마지막에는 학생이 호기심을 가질 만한 짧은 연관 질문이나 퀴즈를 1개 던져보세요.`;

      const contents = [
        ...history.map((msg: { role: string; content: string }) => ({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.content }],
        })),
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      return res.json({
        reply: response.text,
        timestamp: new Date().toISOString(),
      });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      return res.status(500).json({
        error: err?.message || "AI 챗봇 답변을 생성하는 중 오류가 발생했습니다.",
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 소화계 닥터 서버가 포트 ${PORT}에서 실행 중입니다: http://localhost:${PORT}`);
  });
}

startServer();
