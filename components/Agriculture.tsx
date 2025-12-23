
import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/gemini';
import { Language } from '../types';

interface AgricultureProps {
  t: any;
  lang: Language;
  onBack: () => void;
}

const Agriculture: React.FC<AgricultureProps> = ({ t, lang, onBack }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [links, setLinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Clear results if language changes
  useEffect(() => {
    if (response) setResponse('');
  }, [lang]);

  const handleSearch = async (predefinedQuery?: string) => {
    const searchQuery = predefinedQuery || query;
    if (!searchQuery) return;
    setLoading(true);
    setResponse('');
    try {
      const res = await geminiService.getFarmerAdvice(searchQuery, lang);
      setResponse(res.text || '');
      setLinks(res.links || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in pb-12">
      <button onClick={onBack} className="mb-4 flex items-center gap-2 text-amber-700 font-bold bg-amber-50 px-3 py-2 rounded-lg">
        <i className="fas fa-arrow-left"></i> {t.back}
      </button>

      <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white p-6 rounded-3xl shadow-lg mb-6 flex items-center gap-4">
        <div className="bg-white/20 p-3 rounded-2xl">
          <i className="fas fa-seedling text-3xl"></i>
        </div>
        <h2 className="text-2xl font-bold">{t.agri}</h2>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 ring-4 ring-amber-50">
          <div className="relative">
            <input
              type="text"
              placeholder={t.agri_placeholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full border-2 border-amber-100 rounded-2xl p-4 pr-12 focus:outline-none focus:border-amber-500 text-lg transition-all"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-300">
               <i className="fas fa-search text-xl"></i>
            </div>
          </div>
          <button
            onClick={() => handleSearch()}
            disabled={loading}
            className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? <i className="fas fa-circle-notch fa-spin text-xl"></i> : <i className="fas fa-leaf text-xl"></i>}
            {loading ? 'Consulting Experts...' : 'Get Agricultural Advice'}
          </button>
        </div>

        {response && (
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-amber-100 animate-slide-up">
            <div className="bg-amber-50 p-4 border-b border-amber-100 flex items-center justify-between">
              <h3 className="font-black text-amber-800 flex items-center gap-2">
                <i className="fas fa-lightbulb text-amber-500"></i> Expert Advice
              </h3>
              <button onClick={() => setResponse('')} className="text-amber-400 hover:text-amber-600">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="p-6">
              <div className="ai-response-text whitespace-pre-wrap text-gray-700">
                {response}
              </div>
              
              {links.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <p className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
                    <i className="fas fa-link text-blue-500"></i> Reliable Sources:
                  </p>
                  <div className="flex flex-col gap-2">
                    {links.map((link, i) => (
                      link.web && (
                        <a key={i} href={link.web.uri} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 bg-blue-50 text-blue-700 rounded-xl border border-blue-100 hover:bg-blue-100 transition-colors">
                          <span className="text-sm font-bold truncate pr-4">{link.web.title || 'Official Source'}</span>
                          <i className="fas fa-external-link-alt text-xs"></i>
                        </a>
                      )
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {!response && !loading && (
          <div className="grid grid-cols-2 gap-3">
             <button onClick={() => handleSearch("Rice market prices today")} className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm text-sm font-bold text-gray-700 flex flex-col items-center gap-2 active:bg-amber-50">
                <i className="fas fa-coins text-amber-500 text-xl"></i>
                Market Prices
             </button>
             <button onClick={() => handleSearch("Organic pest control for vegetables")} className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm text-sm font-bold text-gray-700 flex flex-col items-center gap-2 active:bg-amber-50">
                <i className="fas fa-bug text-emerald-500 text-xl"></i>
                Pest Control
             </button>
          </div>
        )}

        <div className="bg-emerald-900 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-10 rotate-12">
            <i className="fas fa-chart-line text-8xl"></i>
          </div>
          <h3 className="font-black text-xl mb-4 flex items-center gap-2">
            <i className="fas fa-tags text-emerald-300"></i> Market Snapshot
          </h3>
          <div className="space-y-3 relative z-10">
            {[
              { name: 'Paddy', price: '₹2,650', unit: 'per quintal', trend: 'up' },
              { name: 'Maize', price: '₹2,100', unit: 'per quintal', trend: 'stable' },
              { name: 'Cotton', price: '₹7,200', unit: 'per quintal', trend: 'up' }
            ].map((crop, i) => (
              <div key={i} className="flex justify-between items-center p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                <div>
                  <span className="block font-bold text-emerald-50">{crop.name}</span>
                  <span className="text-[10px] uppercase tracking-widest text-emerald-200">{crop.unit}</span>
                </div>
                <div className="text-right">
                  <span className="block font-black text-lg">{crop.price}</span>
                  <i className={`fas ${crop.trend === 'up' ? 'fa-caret-up text-emerald-300' : 'fa-minus text-white/50'}`}></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agriculture;
