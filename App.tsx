
import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { FEATURES } from './constants';
import type { SelectedFeatures } from './types';
import InputSection from './components/InputSection';
import FeatureButton from './components/FeatureButton';
import PromptOutput from './components/PromptOutput';

const App: React.FC = () => {
  const [productIdea, setProductIdea] = useState<string>('');
  const [motivation, setMotivation] = useState<string>('');
  const [problem, setProblem] = useState<string>('');
  const [selectedFeatures, setSelectedFeatures] = useState<SelectedFeatures>({});
  const [generatedPrd, setGeneratedPrd] = useState<string>('');
  const [loadingState, setLoadingState] = useState<'optimizing' | 'generating' | null>(null);

  const handleFeatureToggle = useCallback((featureId: string) => {
    setSelectedFeatures(prev => ({
      ...prev,
      [featureId]: !prev[featureId]
    }));
  }, []);

  const handleOptimizeDescriptions = useCallback(async () => {
    if (!productIdea && !motivation && !problem) {
      alert("請至少填寫一個欄位以進行優化！");
      return;
    }
    setLoadingState('optimizing');
    setGeneratedPrd(''); // Clear previous PRD
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const optimizationPrompt = `
        As an expert product manager fluent in Traditional Chinese, your task is to refine a user's initial product ideas into a clear, professional, and compelling format for a Product Requirements Document (PRD).

        **CRITICAL INSTRUCTIONS:**
        1.  Analyze the provided text, which is in Traditional Chinese.
        2.  Rewrite and enhance the following three sections, maintaining the original core meaning.
        3.  **YOUR RESPONSE MUST BE ENTIRELY IN TRADITIONAL CHINESE.** Do not translate to English or any other language. The output language must match the input language.
        4.  If a field is empty, return an empty string for that field in the JSON output.

        **User's Input (in Traditional Chinese):**
        *   **Product Idea:** "${productIdea}"
        *   **Motivation:** "${motivation}"
        *   **Problem to Solve:** "${problem}"

        Please provide the refined text in the specified JSON format, ensuring all text is in Traditional Chinese.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: optimizationPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              idea: { type: Type.STRING },
              motivation: { type: Type.STRING },
              problem: { type: Type.STRING },
            },
            required: ['idea', 'motivation', 'problem'],
          },
        },
      });

      const resultJson = JSON.parse(response.text);
      setProductIdea(resultJson.idea || productIdea);
      setMotivation(resultJson.motivation || motivation);
      setProblem(resultJson.problem || problem);

    } catch (error) {
      console.error("Error optimizing descriptions:", error);
      alert("優化描述時發生錯誤，請稍後再試。");
    } finally {
      setLoadingState(null);
    }
  }, [productIdea, motivation, problem]);

  const handleGeneratePrd = useCallback(async () => {
    if (!productIdea || !motivation || !problem) {
      alert("請填寫所有核心資訊欄位！");
      return;
    }
    setLoadingState('generating');
    setGeneratedPrd('');

    const featurePrompts = FEATURES
      .filter(feature => selectedFeatures[feature.id])
      .map(feature => `- ${feature.promptText}`)
      .join('\n');

    const metaPrompt = `
# 智慧化產品規格書 (PRD) 生成提示詞

**你的角色：**
你是一位世界級的資深產品經理，擁有豐富的經驗，能夠洞察產品核心並撰寫出卓越的 PRD。

**你的任務：**
你的核心任務是為我生成一份專業、完整且結構清晰的產品規格書（PRD）。
**關鍵不同點在於：** 你不能使用一成不變的制式模板。你必須先深度分析我提供的「產品核心資訊」，然後基於你的專業判斷，為這個「特定」的產品「量身打造」最適合的 PRD 架構，最後再填寫內容。

---

## 產品核心資訊

*   **產品點子：** ${productIdea}
*   **發想動機：** ${motivation}
*   **要解決的問題：** ${problem}

---

## 你的執行步驟

**第一步：深度分析**
仔細思考上述的「產品核心資訊」。評估這個產品的複雜度、目標客群的輪廓，以及它所要解決的問題的本質。

**第二步：客製化 PRD 架構**
基於你的分析，設計一個最能清晰闡述此產品的 PRD 架構。這個架構應該包含所有必要的章節，但每個章節的深度和重點都應根據產品本身的特性來調整。例如：
*   一個簡單的工具 App，其核心功能章節可能著重於條列式的功能點。
*   一個複雜的社群平台，其核心功能章節則需要包含詳細的使用者故事 (User Story) 和驗收標準 (Acceptance Criteria)。

**必要章節應至少包含：**
1.  **總覽 (Overview):** 包含產品願景、背景、解決方案等。
2.  **目標客群 (Target Audience):** 詳細描述使用者畫像。
3.  **核心功能 (Core Features for MVP):**
    *   **主動發想：** 這是最重要的部分。請你主動發想並條列出 3-5 個 **能直接且精準解決用戶痛點** 的關鍵核心功能。這些功能必須是實現產品核心價值所不可或缺的，並構成最小可行產品 (MVP) 的基礎。
    *   **詳細闡述：** 為你提出的每個核心功能，撰寫具體的使用者故事和驗收標準。
4.  **設計與使用者體驗原則 (Design & UX Principles):** 根據產品性質提出設計方向。
5.  **成功指標 (Success Metrics):** 定義如何衡量產品成功。
6.  **未來規劃 (Future Roadmap):** 簡述 MVP 之後的可能方向。

**第三步：填充內容**
在設計好架構後，將「產品核心資訊」擴展成詳細的內容，填充到你設計的每個章節中。你的文字應該專業、精準，並能啟發開發與設計團隊。

${featurePrompts ? `## 額外功能要求\n\n除了核心功能外，請將以下功能考量，無縫地整合到你設計的 PRD 架構中（例如放在「核心功能」或「未來規劃」章節）：\n${featurePrompts}` : ''}

---

## 最終產出要求

*   **格式：** 請使用 Markdown 格式輸出。
*   **品質：** 產出的 PRD 必須邏輯清晰、結構完整，且內容完全是為我提供的產品核心資訊所量身打造的。
`;

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: metaPrompt.trim(),
      });
      setGeneratedPrd(response.text);
    } catch (error) {
      console.error("Error generating PRD:", error);
      alert("生成產品規格書時發生錯誤，請稍後再試。");
    } finally {
        setLoadingState(null);
    }
  }, [productIdea, motivation, problem, selectedFeatures]);

  const isFormIncomplete = !productIdea || !motivation || !problem;
  const isOptimizing = loadingState === 'optimizing';
  const isGenerating = loadingState === 'generating';

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <main className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800">
            產品規格書提示詞生成器
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            輸入您的產品構想，讓我們為您打造一份專業的 AI 提示詞，生成完美的產品規格書 (PRD)。
          </p>
        </header>

        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2 border-l-4 border-indigo-500 pl-4">核心資訊</h2>
            <p className="text-gray-500 mb-6 pl-5">請提供您產品的核心概念，這是生成提示詞的基礎。</p>
            <div className="space-y-6">
              <InputSection
                id="product-idea"
                label="1. 產品點子"
                placeholder="一句話描述你的產品是什麼？（例如：一個能自動生成旅遊行程的 App）"
                value={productIdea}
                onChange={(e) => setProductIdea(e.target.value)}
                rows={2}
              />
              <InputSection
                id="motivation"
                label="2. 發想動機"
                placeholder="為什麼想做這個產品？你看到了什麼樣的機會或缺口？（例如：市面上沒有能快速根據個人喜好調整行程的工具）"
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                rows={3}
              />
              <InputSection
                id="problem"
                label="3. 要解決的問題"
                placeholder="這個產品主要為誰解決了什麼痛點？（例如：使用者在規劃旅遊時，需要花大量時間搜尋資料和比較行程，且難以客製化）"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <div className="text-center py-2">
            <button
              onClick={handleOptimizeDescriptions}
              disabled={!!loadingState}
              className="px-6 py-3 text-md font-semibold text-white bg-teal-600 rounded-lg shadow-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-all duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center mx-auto"
            >
              {isOptimizing ? (
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              )}
              {isOptimizing ? '優化中...' : '一鍵優化描述'}
            </button>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2 border-l-4 border-indigo-500 pl-4">新增功能</h2>
            <p className="text-gray-500 mb-6 pl-5">點擊按鈕，將常見功能需求加入您的提示詞中。</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {FEATURES.map(feature => (
                <FeatureButton
                  key={feature.id}
                  feature={feature}
                  isSelected={!!selectedFeatures[feature.id]}
                  onClick={() => handleFeatureToggle(feature.id)}
                />
              ))}
            </div>
          </div>
          
          <div className="pt-4 flex justify-center">
            <button
              onClick={handleGeneratePrd}
              disabled={isFormIncomplete || !!loadingState}
              className="w-full sm:w-auto px-12 py-4 text-lg font-bold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center"
            >
              {isGenerating && (
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
              {isGenerating ? '生成中...' : '生成產品規格書'}
            </button>
          </div>

          {generatedPrd && <PromptOutput content={generatedPrd} title="生成的產品規格書" />}
        </div>
      </main>
      <footer className="text-center mt-12 text-gray-500 text-sm">
        <p>Powered by Gemini, React & Tailwind CSS</p>
      </footer>
    </div>
  );
};

export default App;
