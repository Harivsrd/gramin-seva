
import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/gemini';
import { Language } from '../types';

interface GovernmentProps {
  t: any;
  lang: Language;
  onBack: () => void;
}

const Government: React.FC<GovernmentProps> = ({ t, lang, onBack }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [links, setLinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Clear results if language changes
  useEffect(() => {
    if (response) {
      setResponse('');
      setLinks([]);
    }
  }, [lang]);

  const handleSearch = async (predefinedQuery?: string) => {
    const searchQuery = predefinedQuery || query;
    if (!searchQuery) return;
    setLoading(true);
    setResponse('');
    setLinks([]);
    try {
      const res = await geminiService.getSchemeInfo(searchQuery, lang);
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
      <button onClick={onBack} className="mb-4 flex items-center gap-2 text-purple-700 font-bold bg-purple-50 px-3 py-2 rounded-lg">
        <i className="fas fa-arrow-left"></i> {t.back}
      </button>

      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white p-6 rounded-3xl shadow-lg mb-6 flex items-center gap-4">
        <div className="bg-white/20 p-3 rounded-2xl">
          <i className="fas fa-landmark text-3xl"></i>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{t.gov}</h2>
          <p className="text-xs text-purple-100">Help in {lang === 'te' ? 'Telugu' : lang === 'hi' ? 'Hindi' : 'English'}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 ring-4 ring-purple-50">
          <label className="block text-sm font-black text-gray-500 mb-2 uppercase tracking-widest">Search Scheme or Need</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder={t.gov_placeholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 border-2 border-purple-100 rounded-2xl p-4 focus:outline-none focus:border-purple-500 text-lg"
            />
          </div>
          <button
            onClick={() => handleSearch()}
            disabled={loading}
            className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? <i className="fas fa-circle-notch fa-spin text-xl"></i> : <i className="fas fa-search-dollar text-xl"></i>}
            {loading ? 'Searching...' : 'Check My Eligibility'}
          </button>
        </div>

        {response && (
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-purple-100 animate-slide-up">
            <div className="bg-purple-600 p-5 flex items-center justify-between">
              <h3 className="text-white font-black text-lg flex items-center gap-2">
                <i className="fas fa-id-card"></i> Scheme Breakdown
              </h3>
              <button onClick={() => {setResponse(''); setLinks([]);}} className="bg-white/20 text-white p-2 rounded-full">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="p-6">
              <div className="ai-response-text whitespace-pre-wrap text-gray-800 leading-relaxed">
                {response}
              </div>

              {/* Display grounding links as required by Google Search guidelines */}
              {links.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <p className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
                    <i className="fas fa-link text-blue-500"></i> Reliable Sources:
                  </p>
                  <div className="flex flex-col gap-2">
                    {links.map((link, i) => (
                      link.web && (
                        <a 
                          key={i} 
                          href={link.web.uri} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex items-center justify-between p-3 bg-blue-50 text-blue-700 rounded-xl border border-blue-100 hover:bg-blue-100 transition-colors"
                        >
                          <span className="text-sm font-bold truncate pr-4">{link.web.title || 'Official Source'}</span>
                          <i className="fas fa-external-link-alt text-xs"></i>
                        </a>
                      )
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex items-start gap-4">
                 <div className="bg-emerald-500 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                    <i className="fas fa-check"></i>
                 </div>
                 <div>
                    <h4 className="font-black text-emerald-800">Next Step:</h4>
                    <p className="text-sm text-emerald-700">Apply at your nearest Common Service Center (CSC).</p>
                 </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          {[
            { name: 'PM-KISAN', icon: 'fa-tractor', color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { name: 'Awas Yojana', icon: 'fa-home', color: 'text-orange-600', bg: 'bg-orange-50' },
            { name: 'MNREGA', icon: 'fa-tools', color: 'text-blue-600', bg: 'bg-blue-50' },
            { name: 'Ujjwala', icon: 'fa-fire', color: 'text-rose-600', bg: 'bg-rose-50' }
          ].map((scheme, i) => (
            <button 
              key={i} 
              onClick={() => {setQuery(scheme.name); handleSearch(scheme.name);}} 
              className={`${scheme.bg} p-6 rounded-3xl border-2 border-transparent hover:border-purple-300 flex flex-col items-center gap-3 transition-all active:scale-95 group`}
            >
              <div className={`${scheme.color} text-3xl group-hover:scale-110 transition-transform`}>
                <i className={`fas ${scheme.icon}`}></i>
              </div>
              <span className="font-black text-gray-800">{scheme.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Government;
