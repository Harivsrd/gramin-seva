
import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';
import { GoogleGenAI, Modality } from '@google/genai';

interface VoiceAssistantProps {
  lang: Language;
  t: any;
}

const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ lang, t }) => {
  const [isListening, setIsListening] = useState(false);
  const [response, setResponse] = useState('');
  const [showPanel, setShowPanel] = useState(false);
  
  // Audio Decoding Utilities implemented manually according to guidelines
  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  };

  const decodeAudioData = async (
    data: Uint8Array,
    ctx: AudioContext,
    sampleRate: number,
    numChannels: number,
  ): Promise<AudioBuffer> => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  };

  const toggleAssistant = () => {
    setShowPanel(!showPanel);
    setResponse('');
  };

  const handleSpeak = async () => {
    setIsListening(true);
    setResponse("Thinking...");
    
    try {
      // Create a fresh instance using process.env.API_KEY directly
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Say in ${lang} language: "Hello! I am your Gramin Seva assistant. How can I help you today?"`;
      
      const res = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
        },
      });

      const base64Audio = res.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        setResponse("Assistant is speaking...");
        const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
        const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContext, 24000, 1);
        const source = outputAudioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(outputAudioContext.destination);
        source.start();
        source.onended = () => {
           setResponse("Ready for your command.");
           setIsListening(false);
        };
      }
    } catch (err) {
      console.error(err);
      setIsListening(false);
      setResponse("Sorry, I couldn't understand.");
    }
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-24 right-4 z-50">
        <button
          onClick={toggleAssistant}
          className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all ${showPanel ? 'bg-red-500 rotate-45' : 'bg-emerald-500'}`}
        >
          <i className={`fas ${showPanel ? 'fa-plus' : 'fa-microphone'} text-2xl text-white`}></i>
        </button>
      </div>

      {/* Assistant Panel */}
      {showPanel && (
        <div className="fixed inset-0 bg-emerald-900/40 backdrop-blur-sm z-40 flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-sm rounded-3xl p-8 shadow-2xl flex flex-col items-center gap-6">
            <h3 className="text-xl font-bold text-gray-800">{t.voiceTitle}</h3>
            
            <button
              onClick={handleSpeak}
              className={`w-32 h-32 rounded-full flex items-center justify-center border-8 transition-all ${isListening ? 'border-emerald-500 bg-emerald-50' : 'border-gray-100 bg-white'}`}
            >
              <div className={`w-20 h-20 rounded-full flex items-center justify-center ${isListening ? 'bg-emerald-500 animate-pulse' : 'bg-emerald-100'}`}>
                <i className={`fas fa-microphone text-3xl ${isListening ? 'text-white' : 'text-emerald-500'}`}></i>
              </div>
            </button>

            <p className="text-center text-gray-600 font-medium">
              {response || "Speak now to ask about doctors, farming, or schemes."}
            </p>

            <button
              onClick={() => setShowPanel(false)}
              className="mt-4 text-emerald-600 font-bold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default VoiceAssistant;
