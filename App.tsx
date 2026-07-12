import React, { useState, useEffect } from "react";
import { Sprout, CloudSun, Mic, BarChart3, Home, Globe } from "lucide-react";
import { translations, Language } from "./translations";
import { SustainabilityLog } from "./types";

// Import modular components
import Dashboard from "./components/Dashboard";
import CropScanner from "./components/CropScanner";
import WeatherPanel from "./components/WeatherPanel";
import VoiceAssistant from "./components/VoiceAssistant";
import SustainabilityTracker from "./components/SustainabilityTracker";

export default function App() {
  const [lang, setLang] = useState<Language>("en");
  const [activeTab, setActiveTab] = useState<string>("home");
  
  // Local state for sustainability logs
  const [logs, setLogs] = useState<SustainabilityLog[]>([]);

  // Selected translations set
  const t = translations[lang];

  // Initialize and seed logs from LocalStorage or seed default demo records on first load
  useEffect(() => {
    const savedLogs = localStorage.getItem("ecocrop_sust_logs");
    if (savedLogs) {
      try {
        setLogs(JSON.parse(savedLogs));
      } catch (e) {
        console.error("Failed to parse logs from localStorage", e);
        loadDefaultSeedLogs();
      }
    } else {
      loadDefaultSeedLogs();
    }
  }, []);

  const loadDefaultSeedLogs = () => {
    // Seed beautiful mock records to populate charts and streak metrics right away
    const defaultLogs: SustainabilityLog[] = [
      { date: "2026-07-08", waterSaved: 350, pesticideAvoided: 60 },
      { date: "2026-07-09", waterSaved: 420, pesticideAvoided: 80 },
      { date: "2026-07-10", waterSaved: 500, pesticideAvoided: 110 },
      { date: "2026-07-11", waterSaved: 580, pesticideAvoided: 120 },
      { date: "2026-07-12", waterSaved: 650, pesticideAvoided: 150 }
    ];
    setLogs(defaultLogs);
    localStorage.setItem("ecocrop_sust_logs", JSON.stringify(defaultLogs));
  };

  // Add new daily log entry
  const handleAddLog = (water: number, pesticide: number) => {
    const todayStr = new Date().toISOString().split("T")[0];
    
    // Check if entry already exists for today; if so, combine them
    const existingIndex = logs.findIndex((l) => l.date === todayStr);
    let updatedLogs = [...logs];
    
    if (existingIndex !== -1) {
      updatedLogs[existingIndex] = {
        date: todayStr,
        waterSaved: updatedLogs[existingIndex].waterSaved + water,
        pesticideAvoided: updatedLogs[existingIndex].pesticideAvoided + pesticide
      };
    } else {
      updatedLogs.push({
        date: todayStr,
        waterSaved: water,
        pesticideAvoided: pesticide
      });
    }

    setLogs(updatedLogs);
    localStorage.setItem("ecocrop_sust_logs", JSON.stringify(updatedLogs));
  };

  // Clear or reset database back to defaults
  const handleClearLogs = () => {
    setLogs([]);
    localStorage.removeItem("ecocrop_sust_logs");
  };

  // Compute total aggregates for parent injection
  const waterSavedTotal = logs.reduce((acc, log) => acc + log.waterSaved, 0);
  const pesticideAvoidedTotal = logs.reduce((acc, log) => acc + log.pesticideAvoided, 0);

  // Toggle Language
  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "ta" : "en"));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/60 to-[#f3f9f1] flex flex-col font-sans" id="app-root">
      
      {/* Top Professional Header Bar (Sticky) */}
      <header className="sticky top-0 z-40 bg-white/80 border-b border-green-100 backdrop-blur-md px-4 py-3 shadow-sm flex items-center justify-between" id="app-header">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab("home")}>
          <div className="rounded-xl bg-green-600 p-2 text-white shadow-inner">
            <Sprout className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-tight text-green-950 font-display">
              {t.title}
            </span>
            <span className="text-[9px] font-bold uppercase tracking-wider text-green-700 font-sans leading-none">
              {lang === "en" ? "Eco-Farming AI" : "இயற்கை விவசாய AI"}
            </span>
          </div>
        </div>

        {/* Global Multi-language Toggle Button (High Visibility) */}
        <button
          onClick={toggleLanguage}
          className="px-3 py-1.5 rounded-full bg-green-50 border border-green-150 text-green-800 hover:bg-green-100/60 hover:text-green-950 transition-colors text-xs font-bold font-display flex items-center space-x-1.5 cursor-pointer shadow-sm"
          id="language-toggle"
        >
          <Globe className="h-3.5 w-3.5" />
          <span>{t.languageSelect}</span>
        </button>
      </header>

      {/* Main Responsive Layout Body */}
      <main className="flex-1 px-4 pt-5 pb-24 overflow-y-auto" id="app-workspace">
        {activeTab === "home" && (
          <Dashboard
            t={t}
            lang={lang}
            onNavigate={(tab) => setActiveTab(tab)}
            waterSavedTotal={waterSavedTotal}
            pesticideAvoidedTotal={pesticideAvoidedTotal}
          />
        )}
        {activeTab === "scan" && (
          <CropScanner
            t={t}
            lang={lang}
          />
        )}
        {activeTab === "weather" && (
          <WeatherPanel
            t={t}
            lang={lang}
          />
        )}
        {activeTab === "assistant" && (
          <VoiceAssistant
            t={t}
            lang={lang}
          />
        )}
        {activeTab === "sustainability" && (
          <SustainabilityTracker
            t={t}
            lang={lang}
            logs={logs}
            onAddLog={handleAddLog}
            onClearLogs={handleClearLogs}
            waterSavedTotal={waterSavedTotal}
            pesticideAvoidedTotal={pesticideAvoidedTotal}
          />
        )}
      </main>

      {/* Responsive Footer / Mobile Sticky Bottom Nav Bar */}
      {/* (Meets Touch-target standards > 44px with comfortable spacing) */}
      <nav 
        className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 border-t border-green-100 backdrop-blur-md px-2 py-2 flex justify-around items-center shadow-lg"
        id="mobile-bottom-navigation"
      >
        {/* Nav: Home */}
        <button
          onClick={() => setActiveTab("home")}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all cursor-pointer min-h-[48px] min-w-[56px] ${
            activeTab === "home" 
              ? "bg-green-50 text-green-700 font-bold" 
              : "text-green-800/65 hover:text-green-850"
          }`}
          id="nav-home"
        >
          <Home className="h-5 w-5" />
          <span className="text-[9px] mt-1 font-semibold tracking-wide">
            {lang === "en" ? "Home" : "முகப்பு"}
          </span>
        </button>

        {/* Nav: Scan */}
        <button
          onClick={() => setActiveTab("scan")}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all cursor-pointer min-h-[48px] min-w-[56px] ${
            activeTab === "scan" 
              ? "bg-green-50 text-green-700 font-bold" 
              : "text-green-800/65 hover:text-green-850"
          }`}
          id="nav-scan"
        >
          <Sprout className="h-5 w-5" />
          <span className="text-[9px] mt-1 font-semibold tracking-wide">
            {lang === "en" ? "Scan Crop" : "பயிர் ஸ்கேன்"}
          </span>
        </button>

        {/* Nav: Weather */}
        <button
          onClick={() => setActiveTab("weather")}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all cursor-pointer min-h-[48px] min-w-[56px] ${
            activeTab === "weather" 
              ? "bg-green-50 text-green-700 font-bold" 
              : "text-green-800/65 hover:text-green-850"
          }`}
          id="nav-weather"
        >
          <CloudSun className="h-5 w-5" />
          <span className="text-[9px] mt-1 font-semibold tracking-wide">
            {lang === "en" ? "Weather" : "வானிலை"}
          </span>
        </button>

        {/* Nav: Assistant (Microphone Core) */}
        <button
          onClick={() => setActiveTab("assistant")}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all cursor-pointer min-h-[48px] min-w-[56px] ${
            activeTab === "assistant" 
              ? "bg-green-50 text-green-700 font-bold" 
              : "text-green-800/65 hover:text-green-850"
          }`}
          id="nav-assistant"
        >
          <Mic className="h-5 w-5" />
          <span className="text-[9px] mt-1 font-semibold tracking-wide">
            {lang === "en" ? "AI Ask" : "AI கேளுங்கள்"}
          </span>
        </button>

        {/* Nav: Sustainability */}
        <button
          onClick={() => setActiveTab("sustainability")}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all cursor-pointer min-h-[48px] min-w-[56px] ${
            activeTab === "sustainability" 
              ? "bg-green-50 text-green-700 font-bold" 
              : "text-green-800/65 hover:text-green-850"
          }`}
          id="nav-sustainability"
        >
          <BarChart3 className="h-5 w-5" />
          <span className="text-[9px] mt-1 font-semibold tracking-wide">
            {lang === "en" ? "Savings" : "சேமிப்பு"}
          </span>
        </button>
      </nav>
    </div>
  );
}
