
export enum Language {
  EN = 'en',
  HI = 'hi',
  TE = 'te'
}

export interface AppState {
  currentLanguage: Language;
  currentView: 'home' | 'health' | 'agri' | 'gov' | 'emergency';
}

export interface Hospital {
  name: string;
  distance: string;
  contact: string;
}

export interface CropPrice {
  name: string;
  price: string;
  trend: 'up' | 'down' | 'stable';
}
