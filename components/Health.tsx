
import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/gemini';
import { Language } from '../types';

interface HealthProps {
  t: any;
  lang: Language;
  onBack: () => void;
}

const Health: React.FC<HealthProps> = ({ t, lang, onBack }) => {
  const [symptoms, setSymptoms] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [hospitalText, setHospitalText] = useState('');
  const [error, setError] = useState('');

  // Clear results if language changes to ensure fresh localized results
  useEffect(() => {
    if (advice || hospitalText) {
      setAdvice('');
      setHospitalText('');
      setHospitals([]);
    }
  }, [lang]);

  const handleConsult = async () => {
    if (!symptoms) return;
    setLoading(true);
    setError('');
    try {
      const res = await geminiService.getHealthAdvice(symptoms, lang);
      setAdvice(res || '');
    } catch (err) {
      setError('Could not get advice. Please check your internet connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const findHospitals = () => {
    setError('');
    setLocationLoading(true);
    
    if (!navigator.geolocation) {
      setError("Your phone does not support location services.");
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setLoading(true);
        try {
          const res = await geminiService.getNearbyHospitals(
            pos.coords.latitude, 
            pos.coords.longitude, 
            lang, 
            symptoms
          );
          setHospitals(res.links);
          setHospitalText(res.text || '');
          if (res.links.length === 0 && !res.text) {
             setError("No hospitals found nearby.");
          }
        } catch (err) {
          setError("Error connecting to medical services. Please try again.");
          console.error(err);
        } finally {
          setLoading(false);
          setLocationLoading(false);
        }
      },
      (err) => {
        setLocationLoading(false);
        if (err.code === 1) {
          setError("Please allow location access to find nearby hospitals.");
        } else {
          setError("Could not find your location. Please check your GPS settings.");
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <div className="animate-fade-in pb-10">
      <button onClick={onBack} className="mb-4 flex items-center gap-2 text-blue-600 font-bold bg-blue-50 px-3 py-2 rounded-lg transition-colors active:bg-blue-100">
        <i className="fas fa-arrow-left"></i> {t.back}
      </button>

      <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 rounded-3xl shadow-lg mb-6 flex items-center gap-4">
        <div className="bg-white/20 p-3 rounded-2xl">
          <i className="fas fa-user-nurse text-3xl"></i>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{t.health}</h2>
          <p className="text-xs text-blue-100">Care advice in {lang === 'en' ? 'English' : lang === 'hi' ? 'Hindi' : 'Telugu'}</p>
        </div>
      </div>

      <div className="space-y-6">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl text-red-700 text-sm font-medium flex items-center gap-3">
            <i className="fas fa-exclamation-circle text-lg"></i>
            {error}
          </div>
        )}

        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 ring-4 ring-blue-50">
          <label className="block text-sm font-black text-gray-500 mb-3 uppercase tracking-widest">{t.health_placeholder}</label>
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            className="w-full border-2 border-blue-100 rounded-2xl p-4 focus:outline-none focus:border-blue-500 transition-all text-lg"
            rows={3}
            placeholder="e.g. Cough and cold"
          />
          <button
            onClick={handleConsult}
            disabled={loading || locationLoading}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all disabled:opacity-50"
          >
            {loading && !locationLoading ? <i className="fas fa-circle-notch fa-spin text-xl"></i> : <i className="fas fa-stethoscope text-xl"></i>}
            {loading ? 'Consulting...' : 'Get Local Advice'}
          </button>
        </div>

        {advice && (
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100 animate-slide-up">
            <div className="bg-blue-600 p-4 flex items-center justify-between">
              <h3 className="text-white font-black flex items-center gap-2">
                <i className="fas fa-comment-medical"></i> {t.health} Advice
              </h3>
              <button onClick={() => setAdvice('')} className="bg-white/20 text-white p-1 rounded-full">
                <i className="fas fa-times text-xs"></i>
              </button>
            </div>
            <div className="p-6">
              <div className="ai-response-text whitespace-pre-wrap text-gray-800">
                {advice}
              </div>
              <p className="mt-6 pt-4 border-t border-red-100 text-[10px] text-red-600 italic font-black text-center">
                NOT A DOCTOR. SEEK PROFESSIONAL HELP FOR SERIOUS CONDITIONS.
              </p>
            </div>
          </div>
        )}

        <div className="pt-2">
          <button
            onClick={findHospitals}
            disabled={locationLoading}
            className={`w-full bg-indigo-600 text-white font-black py-5 rounded-3xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 shadow-lg ${locationLoading ? 'opacity-70 cursor-wait' : 'hover:bg-indigo-700'}`}
          >
            <div className="flex items-center gap-3">
              {locationLoading ? (
                <i className="fas fa-location-arrow animate-pulse text-2xl"></i>
              ) : (
                <i className="fas fa-map-marked-alt text-2xl"></i>
              )}
              <span className="text-lg">{t.nearby_hospitals}</span>
            </div>
            {locationLoading && <span className="text-[10px] font-bold">Scanning specialized centers...</span>}
          </button>
        </div>

        {(hospitals.length > 0 || hospitalText) && (
          <div className="space-y-4 mt-4 animate-slide-up pb-10">
            <div className="flex items-center gap-2 px-1">
              <i className="fas fa-hospital-alt text-indigo-500"></i>
              <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Recommended Care Centers</span>
            </div>
            
            {hospitalText && (
              <div className="bg-indigo-50 p-5 rounded-3xl border border-indigo-100 text-sm text-gray-800 ai-response-text shadow-inner italic">
                {hospitalText}
              </div>
            )}
            
            <div className="grid grid-cols-1 gap-4">
              {hospitals.filter(h => h.maps).map((h, i) => (
                <div 
                  key={i} 
                  className="bg-white rounded-3xl border border-gray-100 shadow-md overflow-hidden flex flex-col"
                >
                  <div className="p-5 flex-1">
                    <div className="flex items-start justify-between">
                      <div className="bg-blue-50 p-3 rounded-2xl text-blue-600 mb-3">
                        <i className="fas fa-hospital text-xl"></i>
                      </div>
                      <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-2 py-1 rounded-full uppercase">Open</span>
                    </div>
                    
                    <h4 className="font-black text-gray-900 text-lg leading-tight mb-2">
                      {h.maps?.title || 'Health Center'}
                    </h4>
                    
                    {h.maps?.placeAnswerSources?.reviewSnippets?.[0] && (
                      <p className="text-xs text-gray-500 mb-3 line-clamp-2 leading-relaxed italic">
                        "{h.maps.placeAnswerSources.reviewSnippets[0].text}"
                      </p>
                    )}
                    
                    <div className="space-y-2 mt-4">
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <i className="fas fa-map-pin text-gray-400 w-4"></i>
                        <span className="truncate">Near your current location</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <i className="fas fa-phone-alt text-gray-400 w-4"></i>
                        <span>Contact at reception</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-3 flex gap-2 border-t border-gray-100">
                    <a 
                      href={h.maps?.uri} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex-1 bg-indigo-600 text-white py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-sm hover:bg-indigo-700 active:scale-95 transition-all"
                    >
                      <i className="fas fa-directions"></i>
                      Get Directions
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Health;
