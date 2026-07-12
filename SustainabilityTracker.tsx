import React, { useState } from "react";
import { BarChart3, Droplet, Sparkles, Shield, Award, Plus, Trash2, Check, TrendingUp } from "lucide-react";
import { Language, TranslationSet } from "../translations";
import { SustainabilityLog } from "../types";

interface SustainabilityTrackerProps {
  t: TranslationSet;
  lang: Language;
  logs: SustainabilityLog[];
  onAddLog: (water: number, pesticide: number) => void;
  onClearLogs: () => void;
  waterSavedTotal: number;
  pesticideAvoidedTotal: number;
}

export default function SustainabilityTracker({
  t,
  lang,
  logs,
  onAddLog,
  onClearLogs,
  waterSavedTotal,
  pesticideAvoidedTotal,
}: SustainabilityTrackerProps) {
  const [waterInput, setWaterInput] = useState("");
  const [pestInput, setPestInput] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [validationError, setValidationError] = useState("");

  // Cumulative helper stats
  const chemicalFreeStreak = logs.length > 0 ? logs.length * 3 + 7 : 0; // standard starting base
  const estimatedOrganicYield = logs.reduce((acc, log) => acc + (log.waterSaved * 0.15) + (log.pesticideAvoided * 2), 150);

  // Dynamic Eco-Farming score calculation
  const ecoFarmingScore = Math.min(
    100,
    Math.round(
      (waterSavedTotal > 0 ? 30 : 0) +
      (pesticideAvoidedTotal > 0 ? 30 : 0) +
      Math.min(40, logs.length * 8)
    ) || 45
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");
    setShowSuccess(false);

    const waterVal = parseFloat(waterInput);
    const pestVal = parseFloat(pestInput);

    if (isNaN(waterVal) || isNaN(pestVal) || waterVal < 0 || pestVal < 0) {
      setValidationError(lang === "en" ? "Please enter valid non-negative numbers." : "தயவுசெய்து சரியான நேர்மறை எண்களை உள்ளிடவும்.");
      return;
    }

    onAddLog(waterVal, pestVal);
    setWaterInput("");
    setPestInput("");
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
    }, 4000);
  };

  // Pre-calculate coordinates for the weekly Water Bar Chart
  // Taking maximum of last 5 logs for display
  const lastFiveLogs = logs.slice(-5);
  const maxWaterInLogs = Math.max(...lastFiveLogs.map(l => l.waterSaved), 100);

  // Pre-calculate points for the weekly Pesticide reduction Area/Line Chart
  const maxPestInLogs = Math.max(...lastFiveLogs.map(l => l.pesticideAvoided), 50);

  return (
    <div className="space-y-6 max-w-md mx-auto pb-10" id="sustainability-dashboard">
      
      {/* Title Header */}
      <div className="space-y-1 text-center">
        <h2 className="text-xl font-extrabold font-display text-green-900 tracking-tight flex items-center justify-center gap-1.5">
          <BarChart3 className="h-5.5 w-5.5 text-green-600 animate-pulse" />
          {t.sustTitle}
        </h2>
        <p className="text-xs text-green-700/90 leading-relaxed max-w-xs mx-auto">
          {t.sustSubtitle}
        </p>
      </div>

      {/* Bento-Style Cumulative Metrics */}
      <div className="grid grid-cols-2 gap-3" id="bento-metrics-grid">
        
        {/* Total Water Saved */}
        <div className="rounded-2xl border border-green-100 bg-white p-4 shadow-sm space-y-2 hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-extrabold text-green-700/80 tracking-wider">
              {t.waterSavings}
            </span>
            <div className="rounded-lg bg-green-50 p-1.5 text-green-600">
              <Droplet className="h-4 w-4" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xl font-black font-mono text-green-950 block">
              {waterSavedTotal.toLocaleString()} L
            </span>
            <span className="text-[10px] text-green-700 block leading-relaxed">
              {t.waterSavingsDesc}
            </span>
          </div>
        </div>

        {/* Total Pesticide Avoided */}
        <div className="rounded-2xl border border-green-100 bg-white p-4 shadow-sm space-y-2 hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-extrabold text-green-700/80 tracking-wider">
              {t.pesticideReduction}
            </span>
            <div className="rounded-lg bg-green-50 p-1.5 text-green-600">
              <Shield className="h-4 w-4" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xl font-black font-mono text-green-950 block">
              {pesticideAvoidedTotal.toLocaleString()} g
            </span>
            <span className="text-[10px] text-green-700 block leading-relaxed">
              {t.pesticideReductionDesc}
            </span>
          </div>
        </div>

        {/* Streak */}
        <div className="rounded-2xl border border-green-100 bg-white p-4 shadow-sm space-y-2 hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-extrabold text-green-700/80 tracking-wider">
              {t.chemicalFreeDays}
            </span>
            <div className="rounded-lg bg-green-50 p-1.5 text-green-600">
              <Sparkles className="h-4 w-4" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xl font-black font-mono text-green-950 block">
              {chemicalFreeStreak} {lang === "en" ? "Days" : "நாட்கள்"}
            </span>
            <span className="text-[10px] text-green-700 block leading-relaxed">
              {t.chemicalFreeDaysDesc}
            </span>
          </div>
        </div>

        {/* Est Yield */}
        <div className="rounded-2xl border border-green-100 bg-white p-4 shadow-sm space-y-2 hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-extrabold text-green-700/80 tracking-wider">
              {t.organicYield}
            </span>
            <div className="rounded-lg bg-green-50 p-1.5 text-green-600">
              <Award className="h-4 w-4" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xl font-black font-mono text-green-950 block">
              {estimatedOrganicYield.toFixed(0)} kg
            </span>
            <span className="text-[10px] text-green-700 block leading-relaxed">
              {t.organicYieldDesc}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Animated SVG Eco-Farming Index Gauge */}
      <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm text-center space-y-4">
        <h3 className="text-xs font-extrabold text-green-900 uppercase tracking-wider font-display">
          {t.sustainabilityScore}
        </h3>
        <div className="relative flex items-center justify-center">
          <svg className="w-40 h-24" viewBox="0 0 100 60">
            {/* Background semi-circle */}
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Filled progress semi-circle */}
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke="#16a34a"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${(ecoFarmingScore / 100) * 126} 126`}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          {/* Centered score text */}
          <div className="absolute inset-x-0 bottom-3 text-center">
            <span className="text-2xl font-black font-mono text-green-950 block leading-none">
              {ecoFarmingScore}%
            </span>
            <span className="text-[9px] text-green-600/90 font-bold uppercase tracking-widest mt-1 block">
              {ecoFarmingScore >= 80 
                ? (lang === "en" ? "Platinum Farmer" : "பியூடி உழவர்") 
                : ecoFarmingScore >= 60 
                  ? (lang === "en" ? "Gold Eco ulaver" : "தங்க உழவர்") 
                  : (lang === "en" ? "Eco Beginner" : "இயற்கை உழவர்")}
            </span>
          </div>
        </div>
      </div>

      {/* Weekly Progress Custom SVG Charts Panel (Displayed when logs exist) */}
      {logs.length > 0 && (
        <div className="space-y-4" id="historical-svg-charts">
          
          {/* Chart 1: Water Savings bar chart */}
          <div className="rounded-2xl border border-green-100 bg-white p-4.5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-extrabold text-green-900 uppercase tracking-wider pl-0.5 font-display flex items-center gap-1">
                <TrendingUp className="h-4 w-4 text-green-600" />
                {lang === "en" ? "Water Savings Trend (Liters)" : "நீர் சேமிப்பு போக்கு (லிட்டர்)"}
              </h4>
            </div>
            
            {/* SVG custom bar chart */}
            <div className="w-full">
              <svg className="w-full h-28" viewBox="0 0 200 100">
                {/* Horizontal gridlines */}
                <line x1="20" y1="20" x2="190" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="20" y1="50" x2="190" y2="50" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="20" y1="80" x2="190" y2="80" stroke="#e2e8f0" strokeWidth="1.5" />

                {/* Bars */}
                {lastFiveLogs.map((log, index) => {
                  const barWidth = 14;
                  const x = 32 + index * 32;
                  const barHeight = (log.waterSaved / maxWaterInLogs) * 60;
                  const y = 80 - barHeight;
                  const dayNum = log.date.split("-")[2];

                  return (
                    <g key={index} className="group cursor-help">
                      <title>{log.waterSaved} Liters on {log.date}</title>
                      {/* Bar shadow */}
                      <rect
                        x={x}
                        y={y}
                        width={barWidth}
                        height={barHeight}
                        fill="#bbf7d0"
                        rx="3"
                        className="opacity-40 group-hover:opacity-60 transition-opacity"
                      />
                      {/* Primary Bar */}
                      <rect
                        x={x}
                        y={y}
                        width={barWidth}
                        height={barHeight}
                        fill="#16a34a"
                        rx="3"
                        className="group-hover:fill-green-700 transition-colors"
                      />
                      {/* Label under bar (Day) */}
                      <text
                        x={x + barWidth / 2}
                        y="92"
                        textAnchor="middle"
                        fontSize="8"
                        fontWeight="bold"
                        fill="#475569"
                        fontFamily="monospace"
                      >
                        {dayNum}
                      </text>
                      {/* Value over bar */}
                      <text
                        x={x + barWidth / 2}
                        y={y - 4}
                        textAnchor="middle"
                        fontSize="8"
                        fontWeight="extrabold"
                        fill="#15803d"
                        fontFamily="monospace"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {log.waterSaved}
                      </text>
                    </g>
                  );
                })}
                
                {/* Left vertical axis labels */}
                <text x="5" y="24" fontSize="7" fontWeight="bold" fill="#94a3b8" fontFamily="monospace">Max</text>
                <text x="5" y="83" fontSize="7" fontWeight="bold" fill="#94a3b8" fontFamily="monospace">0</text>
              </svg>
            </div>
          </div>

          {/* Chart 2: Pesticide avoidance area chart */}
          <div className="rounded-2xl border border-green-100 bg-white p-4.5 shadow-sm space-y-3">
            <h4 className="text-[10px] font-extrabold text-green-900 uppercase tracking-wider pl-0.5 font-display flex items-center gap-1">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
              {lang === "en" ? "Pesticides Replaced (Grams)" : "தவிர்க்கப்பட்ட பூச்சிக்கொல்லி (கிராம்)"}
            </h4>

            {/* SVG line / area path */}
            <div className="w-full">
              <svg className="w-full h-28" viewBox="0 0 200 100">
                <line x1="20" y1="20" x2="190" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="20" y1="50" x2="190" y2="50" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="20" y1="80" x2="190" y2="80" stroke="#e2e8f0" strokeWidth="1.5" />

                {/* Draw line and area */}
                {(() => {
                  if (lastFiveLogs.length < 2) return null;
                  
                  // Calculate point coordinates
                  const points = lastFiveLogs.map((log, index) => {
                    const x = 32 + index * 32 + 7; // centered offset
                    const valHeight = (log.pesticideAvoided / maxPestInLogs) * 60;
                    const y = 80 - valHeight;
                    return { x, y, val: log.pesticideAvoided, date: log.date };
                  });

                  // Build SVG path
                  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
                  const areaPath = `${linePath} L ${points[points.length - 1].x} 80 L ${points[0].x} 80 Z`;

                  return (
                    <g>
                      {/* Area background fill */}
                      <path d={areaPath} fill="url(#pest-grad)" opacity="0.15" />
                      
                      {/* Gradient defs */}
                      <defs>
                        <linearGradient id="pest-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#059669" />
                          <stop offset="100%" stopColor="#ffffff" />
                        </linearGradient>
                      </defs>

                      {/* Line */}
                      <path d={linePath} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />

                      {/* Points */}
                      {points.map((p, index) => (
                        <g key={index} className="group cursor-help">
                          <title>{p.val} grams on {p.date}</title>
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="4"
                            fill="#059669"
                            stroke="#ffffff"
                            strokeWidth="1.5"
                            className="group-hover:r-5 transition-all duration-200"
                          />
                          {/* Label under point */}
                          <text
                            x={p.x}
                            y="92"
                            textAnchor="middle"
                            fontSize="8"
                            fontWeight="bold"
                            fill="#475569"
                            fontFamily="monospace"
                          >
                            {p.date.split("-")[2]}
                          </text>
                        </g>
                      ))}
                    </g>
                  );
                })()}

                <text x="5" y="24" fontSize="7" fontWeight="bold" fill="#94a3b8" fontFamily="monospace">Max</text>
                <text x="5" y="83" fontSize="7" fontWeight="bold" fill="#94a3b8" fontFamily="monospace">0</text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Form: Log Today's Activity */}
      <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm space-y-4">
        <h3 className="text-xs font-extrabold text-green-900 uppercase tracking-wider font-display flex items-center gap-1.5 pl-0.5">
          <Plus className="h-4.5 w-4.5 text-green-600" />
          {t.addLogTitle}
        </h3>

        {validationError && (
          <p className="text-[11px] text-red-700 bg-red-50 border border-red-100 px-3 py-1.5 rounded-xl font-bold animate-shake">
            ⚠️ {validationError}
          </p>
        )}

        {showSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-800 p-3 rounded-xl text-xs font-semibold flex items-start space-x-2 animate-bounce">
            <Check className="h-4.5 w-4.5 text-green-600 shrink-0 mt-0.5" />
            <span>{t.addLogSuccess}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Water Saved Input */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-wider text-green-800 pl-0.5">
              {t.waterSavedInput}
            </label>
            <input
              type="number"
              value={waterInput}
              onChange={(e) => setWaterInput(e.target.value)}
              placeholder="e.g. 450"
              className="w-full px-3 py-2.5 rounded-xl border border-green-150 text-xs font-semibold text-green-950 focus:outline-none focus:border-green-500 bg-green-50/10"
            />
          </div>

          {/* Pesticide Replaced Input */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-wider text-green-800 pl-0.5">
              {t.pesticideAvoidedInput}
            </label>
            <input
              type="number"
              value={pestInput}
              onChange={(e) => setPestInput(e.target.value)}
              placeholder="e.g. 75"
              className="w-full px-3 py-2.5 rounded-xl border border-green-150 text-xs font-semibold text-green-950 focus:outline-none focus:border-green-500 bg-green-50/10"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-green-700 hover:bg-green-800 text-white text-xs font-extrabold uppercase tracking-widest rounded-2xl shadow-md transition-colors cursor-pointer font-display"
          >
            {t.logSustBtn}
          </button>
        </form>
      </div>

      {/* Clear Logs Option */}
      {logs.length > 0 && (
        <div className="pt-2 text-center">
          <button
            onClick={onClearLogs}
            className="text-[10px] font-bold text-red-600/70 hover:text-red-700 hover:underline inline-flex items-center gap-1 cursor-pointer bg-red-50/30 hover:bg-red-50 px-3 py-1.5 rounded-xl border border-red-100/20"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {lang === "en" ? "Reset Historical Savings Logs" : "சேமிப்பு வரலாற்றை மீட்டமை"}
          </button>
        </div>
      )}
    </div>
  );
}
