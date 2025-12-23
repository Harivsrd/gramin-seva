
import React, { useState, useEffect } from 'react';
import { Language, AppState } from './types';
import { translations } from './translations';
import Dashboard from './components/Dashboard';
import Health from './components/Health';
import Agriculture from './components/Agriculture';
import Government from './components/Government';
import Emergency from './components/Emergency';
import VoiceAssistant from './components/VoiceAssistant';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    currentLanguage: Language.EN,
    currentView: 'home'
  });

  const t = translations[state.currentLanguage];

  const navigate = (view: AppState['currentView']) => {
    setState(prev => ({ ...prev, currentView: view }));
  };

  const changeLanguage = (lang: Language) => {
    setState(prev => ({ ...prev, currentLanguage: lang }));
  };

  const renderView = () => {
    switch (state.currentView) {
      case 'health': return <Health t={t} lang={state.currentLanguage} onBack={() => navigate('home')} />;
      case 'agri': return <Agriculture t={t} lang={state.currentLanguage} onBack={() => navigate('home')} />;
      case 'gov': return <Government t={t} lang={state.currentLanguage} onBack={() => navigate('home')} />;
      case 'emergency': return <Emergency t={t} lang={state.currentLanguage} onBack={() => navigate('home')} />;
      default: return <Dashboard t={t} navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-white shadow-xl relative overflow-hidden">
      {/* Top Header */}
      <header className="bg-emerald-600 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <i className="fas fa-landmark text-emerald-200"></i>
              {t.appName}
            </h1>
            <p className="text-xs text-emerald-100">{t.appTagline}</p>
          </div>
          <div className="flex gap-1">
            <button 
              onClick={() => changeLanguage(Language.EN)}
              className={`px-2 py-1 text-xs rounded border ${state.currentLanguage === Language.EN ? 'bg-white text-emerald-700' : 'border-emerald-400'}`}
            >EN</button>
            <button 
              onClick={() => changeLanguage(Language.HI)}
              className={`px-2 py-1 text-xs rounded border ${state.currentLanguage === Language.HI ? 'bg-white text-emerald-700' : 'border-emerald-400'}`}
            >हिन्दी</button>
            <button 
              onClick={() => changeLanguage(Language.TE)}
              className={`px-2 py-1 text-xs rounded border ${state.currentLanguage === Language.TE ? 'bg-white text-emerald-700' : 'border-emerald-400'}`}
            >తెలుగు</button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 pb-32">
        {renderView()}
      </main>

      {/* Voice Assistant Floating Interface */}
      <VoiceAssistant lang={state.currentLanguage} t={t} />

      {/* Bottom SOS Bar (always visible) */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white/80 backdrop-blur-md z-40">
        <button 
          onClick={() => navigate('emergency')}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl shadow-lg flex items-center justify-center gap-3 active:scale-95 transition-all"
        >
          <div className="bg-white/20 p-2 rounded-full animate-pulse">
            <i className="fas fa-phone-alt text-xl"></i>
          </div>
          <span className="text-lg">{t.sos_btn}</span>
        </button>
      </div>
    </div>
  );
};

export default App;
