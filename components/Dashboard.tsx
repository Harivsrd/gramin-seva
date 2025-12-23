
import React from 'react';
import { AppState } from '../types';

interface DashboardProps {
  t: any;
  navigate: (view: AppState['currentView']) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ t, navigate }) => {
  const cards = [
    { id: 'health', icon: 'fa-user-nurse', color: 'bg-blue-500', title: t.health },
    { id: 'agri', icon: 'fa-seedling', color: 'bg-amber-500', title: t.agri },
    { id: 'gov', icon: 'fa-file-invoice', color: 'bg-purple-500', title: t.gov },
    { id: 'emergency', icon: 'fa-ambulance', color: 'bg-rose-500', title: t.emergency },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 mb-6">
        <h2 className="text-xl font-semibold text-emerald-800 flex items-center gap-2">
          👋 {t.welcome}
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => navigate(card.id as AppState['currentView'])}
            className={`rural-card ${card.color} text-white p-6 rounded-3xl shadow-lg flex flex-col items-center justify-center gap-4 hover:brightness-110`}
          >
            <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center text-3xl">
              <i className={`fas ${card.icon}`}></i>
            </div>
            <span className="font-bold text-lg text-center leading-tight">
              {card.title}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="text-gray-500 font-medium mb-4 flex items-center gap-2">
          <i className="fas fa-info-circle"></i> Helpful Tips
        </h3>
        <div className="space-y-3">
          <div className="bg-white p-4 rounded-2xl border border-gray-100 flex items-start gap-3">
            <i className="fas fa-sun text-amber-500 mt-1"></i>
            <p className="text-sm text-gray-600">Today is a great day to check your crop health. Rain expected in evening.</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 flex items-start gap-3">
            <i className="fas fa-heart text-red-400 mt-1"></i>
            <p className="text-sm text-gray-600">Don't forget to wash hands before meals. Stay healthy!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
