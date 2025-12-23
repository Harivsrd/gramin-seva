
import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

// Always create a fresh instance to ensure we use the latest injected environment variables.
// Following guidelines to use process.env.API_KEY directly and assuming it is valid.
const getAI = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY as string });
};

const SIMPLE_FORMAT_INSTRUCTION = "CRITICAL: You MUST respond ONLY in the requested language. Use short bullet points. Avoid long paragraphs. Use simple words for rural users.";

export const geminiService = {
  async getHealthAdvice(symptoms: string, language: Language) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User symptoms: "${symptoms}". Provide health advice in ${language} language. ${SIMPLE_FORMAT_INSTRUCTION}`,
      config: {
        systemInstruction: `You are a rural healthcare assistant. Provide simple, actionable advice. IMPORTANT: Always respond in the user's selected language (${language}).`,
      }
    });
    return response.text;
  },

  async getNearbyHospitals(lat: number, lng: number, language: Language, symptoms?: string) {
    const ai = getAI();
    
    let searchPrompt = `Search for the nearest 3-5 government hospitals or health centers. Respond in ${language}. For each hospital, try to find the address and contact number.`;
    if (symptoms) {
      searchPrompt = `Search for hospitals best for these symptoms: "${symptoms}" near my location. Respond in ${language}. List their Name, Address, and Phone Number clearly.`;
    }

    // Maps grounding is only supported in Gemini 2.5 series models.
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: searchPrompt,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: { latitude: lat, longitude: lng }
          }
        }
      }
    });
    
    const candidate = response.candidates?.[0];
    return {
      text: response.text,
      links: candidate?.groundingMetadata?.groundingChunks || []
    };
  },

  async getFarmerAdvice(query: string, language: Language) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Query: "${query}". Provide farming advice in ${language} language. ${SIMPLE_FORMAT_INSTRUCTION}`,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `You are an Indian agricultural expert. Respond ONLY in ${language}. Use bullet points for steps.`,
      }
    });
    return {
      text: response.text,
      links: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  },

  async getSchemeInfo(query: string, language: Language) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Find information about government schemes for: "${query}" in ${language} language. ${SIMPLE_FORMAT_INSTRUCTION}`,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `You are a government services guide. Respond ONLY in ${language}. Break down into: Benefits, Eligibility, and Documents.`,
      }
    });
    return {
      text: response.text,
      links: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  }
};
