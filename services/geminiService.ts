
import { GoogleGenAI, Type } from "@google/genai";
import { StockData } from "../types";

export const fetchStockAnalysis = async (symbol: string): Promise<StockData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const prompt = `Analyze the stock symbol: ${symbol.toUpperCase()}.
  I need a detailed report including:
  1. The last 12 weeks of closing prices (one data point per week).
  2. The last 12 fiscal quarters of revenue, net profit, and P/E ratio.
  
  Please provide the data accurately. Use Google Search to find the latest available figures.
  
  Format the response ONLY as a valid JSON object matching this structure:
  {
    "companyName": "string",
    "symbol": "string",
    "currentPrice": number,
    "currency": "string",
    "priceHistory": [{"date": "YYYY-MM-DD", "price": number}],
    "financials": [{"quarter": "Q# YYYY", "revenue": number, "profit": number, "peRatio": number}]
  }
  Note: Revenue and Profit should be in the reporting currency (e.g., USD). For Revenue/Profit, provide the raw numbers (e.g., in millions or billions as per standard reporting).
  If you use search grounding, ensure the numbers are extracted from the grounded results.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      // We'll parse the text output since googleSearch usually returns text even if we ask for JSON
      // But we will try to extract the JSON block.
    },
  });

  const text = response.text || "";
  
  // Extract JSON from potential markdown code blocks
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Could not parse data from model response.");
  }

  try {
    const rawData = JSON.parse(jsonMatch[0]);
    
    // Extract grounding sources
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => ({
        title: chunk.web?.title || "Source",
        uri: chunk.web?.uri || "#"
      })) || [];

    return {
      ...rawData,
      sources
    };
  } catch (err) {
    console.error("JSON Parse Error:", err);
    throw new Error("Failed to process stock information.");
  }
};
