import React, { useState } from "react";
import { Sprout, CloudSun, Mic, BarChart3, BookOpen, ChevronRight, Award, ShieldAlert } from "lucide-react";
import { Language, TranslationSet } from "../translations";

interface DashboardProps {
  t: TranslationSet;
  lang: Language;
  onNavigate: (tab: string) => void;
  waterSavedTotal: number;
  pesticideAvoidedTotal: number;
}

export default function Dashboard({
  t,
  lang,
  onNavigate,
  waterSavedTotal,
  pesticideAvoidedTotal,
}: DashboardProps) {
  const [tipIndex, setTipIndex] = useState(0);

  const rotateTip = () => {
    setTipIndex((prev) => (prev + 1) % t.dailyTips.length);
  };

  return (
    <div className="space-y-6 max-w-md mx-auto pb-10" id="dashboard-home">
      {/* Welcome & Farmer Hero Card */}
      <div 
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-700 via-green-800 to-emerald-900 p-6 text-white shadow-xl border border-green-600/30"
        id="welcome-card"
      >
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-40 w-40 rounded-full bg-white/5 blur-xl"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-32 w-32 rounded-full bg-emerald-500/10 blur-xl"></div>
        
        <div className="relative z-10 space-y-4">
          <div className="flex items-center space-x-2">
            <div className="rounded-xl bg-white/10 p-2 backdrop-blur-md">
              <Sprout className="h-6 w-6 text-green-300" />
            </div>
            <span className="text-sm font-semibold tracking-wide uppercase text-green-200">
              {t.title}
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-bold font-display tracking-tight leading-tight">
              {t.welcomeFarmer}
            </h1>
            <p className="text-sm text-green-100/90 leading-relaxed font-sans">
              {t.tagline}
            </p>
          </div>

          {/* Core ecological achievements banner */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm border border-white/5">
              <span className="block text-[11px] text-green-200 font-medium uppercase tracking-wider">
                {t.waterSavings}
              </span>
              <span className="text-base font-bold font-mono text-green-100">
                {waterSavedTotal.toLocaleString()} L
              </span>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm border border-white/5">
              <span className="block text-[11px] text-green-200 font-medium uppercase tracking-wider">
                {t.pesticideReduction}
              </span>
              <span className="text-base font-bold font-mono text-green-100">
                {pesticideAvoidedTotal.toLocaleString()} g
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Green Tip Widget */}
      <div 
        className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm hover:border-green-200 transition-all duration-300"
        id="daily-tip-card"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2 text-green-700">
            <BookOpen className="h-5 w-5 text-green-600 shrink-0" />
            <h3 className="font-bold text-sm tracking-tight font-display">
              {t.dailyTipTitle}
            </h3>
          </div>
          <button 
            onClick={rotateTip}
            className="text-xs font-semibold text-green-600 hover:text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-100 transition-colors cursor-pointer"
          >
            {lang === "en" ? "Next Tip" : "அடுத்த குறிப்பு"}
          </button>
        </div>
        <p className="mt-3 text-sm text-green-900 leading-relaxed italic">
          "{t.dailyTips[tipIndex]}"
        </p>
      </div>

      {/* Quick Access Grid */}
      <div className="space-y-3" id="quick-actions-section">
        <h2 className="text-base font-bold font-display text-green-900 tracking-tight pl-1">
          {t.quickAccess}
        </h2>

        <div className="grid grid-cols-1 gap-3">
          {/* Action: Scan Crop */}
          <button
            onClick={() => onNavigate("scan")}
            className="flex items-center justify-between rounded-2xl border border-green-100 bg-white p-4 text-left shadow-sm hover:shadow-md hover:border-green-200 transition-all duration-200 group w-full cursor-pointer"
            id="action-scan"
          >
            <div className="flex items-center space-x-4">
              <div className="rounded-2xl bg-green-100 p-3 text-green-700 group-hover:scale-105 transition-transform duration-200">
                <Sprout className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-green-900 leading-snug">{t.scanCrop}</h3>
                <p className="text-xs text-green-700/80 mt-0.5 line-clamp-1">{t.scanCropDesc}</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-green-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Action: Weather Advisor */}
          <button
            onClick={() => onNavigate("weather")}
            className="flex items-center justify-between rounded-2xl border border-green-100 bg-white p-4 text-left shadow-sm hover:shadow-md hover:border-green-200 transition-all duration-200 group w-full cursor-pointer"
            id="action-weather"
          >
            <div className="flex items-center space-x-4">
              <div className="rounded-2xl bg-amber-100 p-3 text-amber-700 group-hover:scale-105 transition-transform duration-200">
                <CloudSun className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-green-900 leading-snug">{t.weatherAdvisory}</h3>
                <p className="text-xs text-green-700/80 mt-0.5 line-clamp-1">{t.weatherDesc}</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-green-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Action: AI Consulting */}
          <button
            onClick={() => onNavigate("assistant")}
            className="flex items-center justify-between rounded-2xl border border-green-100 bg-white p-4 text-left shadow-sm hover:shadow-md hover:border-green-200 transition-all duration-200 group w-full cursor-pointer"
            id="action-assistant"
          >
            <div className="flex items-center space-x-4">
              <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700 group-hover:scale-105 transition-transform duration-200">
                <Mic className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-green-900 leading-snug">{t.aiAssistant}</h3>
                <p className="text-xs text-green-700/80 mt-0.5 line-clamp-1">{t.aiAssistantDesc}</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-green-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Action: Sustainability Dashboard */}
          <button
            onClick={() => onNavigate("sustainability")}
            className="flex items-center justify-between rounded-2xl border border-green-100 bg-white p-4 text-left shadow-sm hover:shadow-md hover:border-green-200 transition-all duration-200 group w-full cursor-pointer"
            id="action-sustainability"
          >
            <div className="flex items-center space-x-4">
              <div className="rounded-2xl bg-indigo-100 p-3 text-indigo-700 group-hover:scale-105 transition-transform duration-200">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-green-900 leading-snug">{t.sustainability}</h3>
                <p className="text-xs text-green-700/80 mt-0.5 line-clamp-1">{t.sustainabilityDesc}</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-green-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Sustainable Certification and Bio-Farming Trust Banner */}
      <div className="rounded-2xl bg-green-50/50 border border-green-100/60 p-4 flex items-start space-x-3 shadow-inner">
        <Award className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-green-900">
            {lang === "en" ? "Verified Organic Guidelines" : "சரிபார்க்கப்பட்ட இயற்கை நெறிமுறைகள்"}
          </h4>
          <p className="text-xs text-green-700/90 leading-relaxed">
            {lang === "en" 
              ? "All recommended treatments prioritize certified biological solutions, minimizing active chemical toxins to preserve pollinators and enrich long-term soil carbon." 
              : "பரிந்துரைக்கப்படும் அனைத்து தீர்வுகளும் சான்றளிக்கப்பட்ட உயிரியல் முறைகளை அடிப்படையாகக் கொண்டவை. இது மண்ணின் கரிம கார்பனைப் பெருக்கவும், நன்மை செய்யும் பூச்சிகளைப் பாதுகாக்கவும் உதவுகிறது."}
          </p>
        </div>
      </div>
    </div>
  );
}
