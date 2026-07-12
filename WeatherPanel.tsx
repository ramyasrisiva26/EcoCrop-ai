import React, { useState, useEffect } from "react";
import { CloudRain, Wind, Thermometer, Droplets, AlertOctagon, Info, RefreshCw, Navigation } from "lucide-react";
import { Language, TranslationSet } from "../translations";
import { WeatherData } from "../types";

interface WeatherPanelProps {
  t: TranslationSet;
  lang: Language;
}

export default function WeatherPanel({ t, lang }: WeatherPanelProps) {
  const [location, setLocation] = useState("Coimbatore, Tamil Nadu, India");
  const [isLoading, setIsLoading] = useState(false);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Auto-fetch weather advisory on first load
  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/weather", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ location }),
      });

      const result = await response.json();
      if (result.success && result.data) {
        setWeatherData(result.data);
      } else {
        throw new Error(result.error || "Failed to fetch weather.");
      }
    } catch (err: any) {
      console.error(err);
      setError(lang === "en" 
        ? "Could not update weather data. Displaying standard agricultural guidelines for the season." 
        : "வானிலை தரவைப் புதுப்பிக்க முடியவில்லை. பருவத்திற்கான பொதுவான விவசாய வழிகாட்டுதல்கள் காட்டப்படுகின்றன.");
      
      // Fallback data in case server is offline or busy
      setWeatherData({
        temp: "31°C",
        humidity: "68%",
        rainProb: "25%",
        windSpeed: "12 km/h",
        conditionEn: "Intermittent Sun & Clouds",
        conditionTa: "இடைவெளியில் சூரியன் மற்றும் மேகம்",
        alertsEn: [],
        alertsTa: [],
        recommendationsEn: [
          "Maintain soil moisture for flowering crops with light evening sprinkler irrigation.",
          "Good conditions for applying organic weed compost or manual tilling.",
          "Monitor cotton and groundnut pods for root aphids or early leaf rot."
        ],
        recommendationsTa: [
          "மாலை நேர லேசான தெளிப்பு நீர் பாசனம் மூலம் பூக்கும் பயிர்களின் ஈரப்பதத்தை பராமரிக்கவும்.",
          "இயற்கை களை உரம் இடுவதற்கும் அல்லது கைகளால் உழுவதற்கும் ஏற்ற சூழல்.",
          "பருத்தி மற்றும் நிலக்கடலை காய்களில் வேர் அசுவினி அல்லது இலை அழுகல் உள்ளதா என கண்காணிக்கவும்."
        ]
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (location.trim()) {
      fetchWeather();
    }
  };

  return (
    <div className="space-y-5 max-w-md mx-auto pb-10" id="weather-advisory-panel">
      
      {/* Header Title */}
      <div className="space-y-1 text-center">
        <h2 className="text-xl font-extrabold font-display text-green-900 tracking-tight flex items-center justify-center gap-1.5">
          <CloudRain className="h-5.5 w-5.5 text-green-600 animate-bounce" />
          {t.weatherTitle}
        </h2>
        <p className="text-xs text-green-700/90 leading-relaxed max-w-xs mx-auto">
          {t.weatherSubtitle}
        </p>
      </div>

      {/* Location Input Form */}
      <form 
        onSubmit={handleLocationSubmit}
        className="rounded-2xl border border-green-100 bg-white p-4 shadow-sm space-y-3"
      >
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold tracking-wider text-green-800/80 flex items-center gap-1 pl-0.5">
            <Navigation className="h-3 w-3 text-green-600" />
            {t.locationLabel}
          </label>
          <div className="relative">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder={t.locationPlaceholder}
              className="w-full pl-3 pr-20 py-2.5 rounded-xl border border-green-150 text-xs font-medium text-green-950 focus:outline-none focus:border-green-500 bg-green-50/20"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-green-700 hover:bg-green-800 disabled:bg-green-600/50 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center"
            >
              {isLoading ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : (lang === "en" ? "Update" : "புதுப்பி")}
            </button>
          </div>
        </div>
      </form>

      {/* Main Advisory Metrics */}
      {weatherData && (
        <div className="space-y-4 animate-fade-in">
          
          {/* General Weather Indicator Box */}
          <div className="rounded-3xl bg-gradient-to-br from-green-800 to-emerald-950 p-5 text-white shadow-md border border-green-700/20 text-center space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-green-200">
              {lang === "en" ? "Today's Local Forecast" : "இன்றைய உள்ளூர் வானிலை"}
            </span>
            <h3 className="text-xl font-bold font-display leading-tight">
              {lang === "en" ? weatherData.conditionEn : weatherData.conditionTa}
            </h3>
            <p className="text-xs text-green-200/90 font-mono italic">
              {location}
            </p>
          </div>

          {/* Grid Cards of weather parameters */}
          <div className="grid grid-cols-2 gap-3">
            {/* Temp */}
            <div className="rounded-2xl border border-green-100 bg-white p-3.5 flex items-center space-x-3 shadow-sm hover:border-green-200 transition-colors">
              <div className="rounded-xl bg-orange-50 p-2 text-orange-600">
                <Thermometer className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-green-800/80 block uppercase tracking-wider font-semibold">{t.temp}</span>
                <span className="font-bold text-sm text-green-950 font-mono leading-none">{weatherData.temp}</span>
              </div>
            </div>

            {/* Humidity */}
            <div className="rounded-2xl border border-green-100 bg-white p-3.5 flex items-center space-x-3 shadow-sm hover:border-green-200 transition-colors">
              <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
                <Droplets className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-green-800/80 block uppercase tracking-wider font-semibold">{t.humidity}</span>
                <span className="font-bold text-sm text-green-950 font-mono leading-none">{weatherData.humidity}</span>
              </div>
            </div>

            {/* Rain Prob */}
            <div className="rounded-2xl border border-green-100 bg-white p-3.5 flex items-center space-x-3 shadow-sm hover:border-green-200 transition-colors">
              <div className="rounded-xl bg-sky-50 p-2 text-sky-600">
                <CloudRain className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-green-800/80 block uppercase tracking-wider font-semibold">
                  {lang === "en" ? "Rain Probability" : "மழை வாய்ப்பு"}
                </span>
                <span className="font-bold text-sm text-green-950 font-mono leading-none">{weatherData.rainProb}</span>
              </div>
            </div>

            {/* Wind Speed */}
            <div className="rounded-2xl border border-green-100 bg-white p-3.5 flex items-center space-x-3 shadow-sm hover:border-green-200 transition-colors">
              <div className="rounded-xl bg-teal-50 p-2 text-teal-600">
                <Wind className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-green-800/80 block uppercase tracking-wider font-semibold">{t.windSpeed}</span>
                <span className="font-bold text-sm text-green-950 font-mono leading-none">{weatherData.windSpeed}</span>
              </div>
            </div>
          </div>

          {/* Active Alerts section */}
          <div className="rounded-2xl border border-green-100 bg-white p-4.5 shadow-sm">
            <h4 className="text-xs font-bold text-green-900 uppercase tracking-wider mb-2 flex items-center gap-1.5 pl-0.5 font-display">
              <AlertOctagon className="h-4.5 w-4.5 text-amber-500" />
              {t.currentAlerts}
            </h4>

            {(lang === "en" ? weatherData.alertsEn : weatherData.alertsTa).length > 0 ? (
              <div className="space-y-2">
                {(lang === "en" ? weatherData.alertsEn : weatherData.alertsTa).map((alert, i) => (
                  <div key={i} className="bg-red-50 text-red-800 border border-red-200 p-2.5 rounded-xl text-xs font-semibold leading-relaxed">
                    🚨 {alert}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-green-700/90 leading-relaxed italic bg-green-50/50 p-2.5 rounded-xl border border-green-100/30">
                {t.noAlerts}
              </p>
            )}
          </div>

          {/* Farming Advisory Box */}
          <div className="rounded-2xl border border-green-200 bg-gradient-to-br from-green-50/70 to-emerald-50/50 p-4.5 shadow-sm">
            <h4 className="text-xs font-extrabold text-green-800 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-display">
              <Info className="h-4.5 w-4.5 text-green-600" />
              {t.farmingAdvice}
            </h4>
            
            <div className="space-y-2.5">
              {(lang === "en" ? weatherData.recommendationsEn : weatherData.recommendationsTa).map((advice, i) => (
                <div key={i} className="flex items-start space-x-2.5">
                  <div className="h-5 w-5 rounded-full bg-green-100 border border-green-200 text-[10px] font-bold text-green-800 flex items-center justify-center shrink-0 mt-0.5 font-mono">
                    {i + 1}
                  </div>
                  <p className="text-xs text-green-950 font-medium leading-relaxed">
                    {advice}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
