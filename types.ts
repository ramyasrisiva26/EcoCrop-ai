export interface CropAnalysisResult {
  cropTypeEn: string;
  cropTypeTa: string;
  isHealthy: boolean;
  diseaseNameEn: string;
  diseaseNameTa: string;
  confidenceScore: number;
  symptomsEn: string[];
  symptomsTa: string[];
  causesEn: string[];
  causesTa: string[];
  treatmentEn: string[];
  treatmentTa: string[];
  ecoFriendlyEn: string[];
  ecoFriendlyTa: string[];
}

export interface WeatherData {
  temp: string;
  humidity: string;
  rainProb: string;
  windSpeed: string;
  conditionEn: string;
  conditionTa: string;
  alertsEn: string[];
  alertsTa: string[];
  recommendationsEn: string[];
  recommendationsTa: string[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
}

export interface SustainabilityLog {
  date: string; // YYYY-MM-DD
  waterSaved: number; // Liters
  pesticideAvoided: number; // Grams
}
