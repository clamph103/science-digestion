export type TabType = 'map' | 'lab' | 'ai' | 'quiz' | 'guide';

export interface OrganInfo {
  id: string;
  name: string;
  engName: string;
  category: '소화관' | '소화선'; // 소화관(음식물이 지나는 통로) vs 소화선(소화액 분비 기관)
  color: string;
  bgLight: string;
  borderColor: string;
  locationDescription: string;
  mechanicalDigestion: string;
  chemicalDigestion: {
    enzyme: string;
    action: string;
  }[];
  summary: string;
  funFact: string;
  pathOrder?: number; // 1: 입, 2: 식도, 3: 위, 4: 소장, 5: 대장 (간, 쓸개, 이자는 undefined)
}

export interface NutrientLab {
  id: 'carbohydrate' | 'protein' | 'fat';
  name: string;
  icon: string;
  initialForm: string;
  initialDesc: string;
  color: string;
  steps: {
    stepNum: number;
    title: string;
    location: string;
    enzyme: string;
    secretedFrom: string;
    resultForm: string;
    description: string;
    moleculeColor: string;
  }[];
  finalProduct: string;
  absorptionSite: string; // 소장 융털의 모세혈관 or 암죽관
}

export interface QuizQuestion {
  id: number;
  type: 'ox' | 'multiple';
  question: string;
  options?: string[];
  correctAnswer: string | boolean;
  explanation: string;
  category: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}
