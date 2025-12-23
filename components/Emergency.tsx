
import React, { useState } from 'react';
import { Language } from '../types';

interface EmergencyProps {
  t: any;
  lang: Language;
  onBack: () => void;
}

const Emergency: React.FC<EmergencyProps> = ({ t, lang, onBack }) => {
  const [sosActive, setSosActive] = useState(false);

  const handleSos = () => {
    setSosActive(true);
    // Simulate location sharing
    setTimeout(() => {
      alert("Emergency Help Triggered! Location shared with local police and family.");
      setSosActive(false);
    }, 2000);
  };

  const contacts = [
    { name: 'Police', number: '100', icon: 'fa-shield-alt' },
    { name: 'Ambulance', number: '108', icon: 'fa-ambulance' },
    { name: 'Women Helpline', number: '1091', icon: 'fa-female' },
    { name: 'Fire', number: '101', icon: 'fa-fire-extinguisher' },
  ];

  return (
    <div className="animate-fade-in">
      <button onClick={onBack} className="mb-4 flex items-center gap-2 text-red-600 font-medium">
        <i className="fas fa-arrow-left"></i> {t.back}
      </button>

      <div className="bg-red-600 text-white p-6 rounded-3xl shadow-lg mb-6 flex items-center gap-4">
        <i className="fas fa-bell text-4xl animate-bounce"></i>
        <h2 className="text-2xl font-bold">{t.emergency}</h2>
      </div>

      <div className="space-y-4">
        <button
          onClick={handleSos}
          disabled={sosActive}
          className={`w-full py-10 rounded-full flex flex-col items-center justify-center gap-4 shadow-2xl transition-all border-8 border-red-100 ${sosActive ? 'bg-red-200' : 'bg-red-600 active:scale-95'}`}
        >
          <div className="bg-white p-6 rounded-full text-red-600">
            <i className={`fas fa-power-off text-5xl ${sosActive ? 'animate-ping' : ''}`}></i>
          </div>
          <span className="text-white text-xl font-black uppercase tracking-widest">
            {sosActive ? 'SENDING SOS...' : 'ACTIVATE SOS'}
          </span>
        </button>

        <div className="grid grid-cols-1 gap-3 mt-6">
          {contacts.map((contact, i) => (
            <a
              key={i}
              href={`tel:${contact.number}`}
              className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:bg-red-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center text-red-600">
                  <i className={`fas ${contact.icon} text-xl`}></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{contact.name}</h4>
                  <p className="text-lg font-black text-red-600">{contact.number}</p>
                </div>
              </div>
              <div className="bg-emerald-500 text-white p-3 rounded-full">
                <i className="fas fa-phone-alt"></i>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Emergency;
