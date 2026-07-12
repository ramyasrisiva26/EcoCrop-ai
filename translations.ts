export type Language = "en" | "ta";

export interface TranslationSet {
  title: string;
  subtitle: string;
  welcomeFarmer: string;
  home: string;
  scanCrop: string;
  weatherAdvisory: string;
  aiAssistant: string;
  sustainability: string;
  languageSelect: string;
  tagline: string;
  
  // Dashboard Home
  quickAccess: string;
  scanCropDesc: string;
  weatherDesc: string;
  aiAssistantDesc: string;
  sustainabilityDesc: string;
  dailyTipTitle: string;
  dailyTips: string[];

  // Scan Crop Disease Detection
  scanTitle: string;
  scanSubtitle: string;
  uploadPrompt: string;
  dragDropPrompt: string;
  cameraPrompt: string;
  capturePrompt: string;
  analyzeBtn: string;
  analyzingText: string;
  healthyStatus: string;
  diseasedStatus: string;
  confidence: string;
  cropDetected: string;
  symptoms: string;
  causes: string;
  treatments: string;
  organicTreatments: string;
  resetScan: string;

  // Weather Advisory
  weatherTitle: string;
  weatherSubtitle: string;
  temp: string;
  humidity: string;
  rainProbability: string;
  windSpeed: string;
  currentAlerts: string;
  farmingAdvice: string;
  fetchWeatherBtn: string;
  loadingWeather: string;
  noAlerts: string;
  locationLabel: string;
  locationPlaceholder: string;

  // AI Assistant (Voice)
  assistantTitle: string;
  assistantSubtitle: string;
  micTapPrompt: string;
  micListening: string;
  textFallbackPlaceholder: string;
  askBtn: string;
  readingAloud: string;
  stopReading: string;
  suggestedQuestionsTitle: string;
  suggestedQuestions: string[];
  clearChat: string;

  // Sustainability Dashboard
  sustTitle: string;
  sustSubtitle: string;
  waterSavings: string;
  waterSavingsDesc: string;
  pesticideReduction: string;
  pesticideReductionDesc: string;
  chemicalFreeDays: string;
  chemicalFreeDaysDesc: string;
  organicYield: string;
  organicYieldDesc: string;
  sustainabilityScore: string;
  environmentalImpact: string;
  impactMetrics: {
    soilHealth: string;
    carbonOffset: string;
    biodiversity: string;
  };
  addLogTitle: string;
  addLogSuccess: string;
  waterSavedInput: string;
  pesticideAvoidedInput: string;
  logSustBtn: string;
}

export const translations: Record<Language, TranslationSet> = {
  en: {
    title: "EcoCrop AI",
    subtitle: "Your Sustainable Farming Companion",
    welcomeFarmer: "Welcome, Eco Farmer!",
    home: "Home",
    scanCrop: "Scan Crop",
    weatherAdvisory: "Weather Advisory",
    aiAssistant: "Ask EcoCrop AI",
    sustainability: "Sustainability",
    languageSelect: "தமிழ்",
    tagline: "Empowering farmers with instant, localized, eco-friendly crop advice.",
    
    // Dashboard Home
    quickAccess: "Quick Access Actions",
    scanCropDesc: "Identify crop diseases instantly & get organic treatments.",
    weatherDesc: "Farming recommendations based on real-time localized weather.",
    aiAssistantDesc: "Speak or type to receive expert agricultural support.",
    sustainabilityDesc: "Track your resource savings and eco-friendly impact.",
    dailyTipTitle: "Today's Green Tip",
    dailyTips: [
      "Spraying diluted Neem oil (3%) is an excellent eco-friendly deterrent for leaf-mining caterpillars.",
      "Incorporate green manure crops like Sunnhemp or Dhaincha to enrich soil nitrogen naturally.",
      "Drip irrigation saves up to 40% more water and prevents fungal leaf diseases by keeping foliage dry.",
      "Encourage ladybugs and hoverflies in your fields—they are natural predators of destructive aphids.",
      "Intercropping marigolds with tomatoes naturally repels harmful root-knot nematodes."
    ],

    // Scan Crop Disease Detection
    scanTitle: "AI Crop Disease Detection",
    scanSubtitle: "Capture or upload an image of a diseased crop leaf to get instant ecological treatment.",
    uploadPrompt: "Upload Leaf Image",
    dragDropPrompt: "Drag and drop leaf photo here or browse files",
    cameraPrompt: "Use Phone Camera",
    capturePrompt: "Capture Photo",
    analyzeBtn: "Analyze Leaf with AI",
    analyzingText: "EcoCrop AI is analyzing symptoms...",
    healthyStatus: "Healthy Crop",
    diseasedStatus: "Disease Detected",
    confidence: "AI Confidence",
    cropDetected: "Crop Detected",
    symptoms: "Visible Symptoms",
    causes: "Causes of Infection",
    treatments: "Standard Treatment",
    organicTreatments: "🌿 Organic & Eco-Friendly Treatment",
    resetScan: "Scan Another Leaf",

    // Weather Advisory
    weatherTitle: "Weather-Based Advisory",
    weatherSubtitle: "Real-time weather data and tailored action alerts for sustainable cultivation.",
    temp: "Temperature",
    humidity: "Humidity",
    rainProbability: "Rain Probability",
    windSpeed: "Wind Speed",
    currentAlerts: "Active Weather Warnings",
    farmingAdvice: "Today's Farming Recommendations",
    fetchWeatherBtn: "Get Grounded Advisory",
    loadingWeather: "Fetching real-time local advisory...",
    noAlerts: "No hazardous weather alerts. Ideal for general field operations.",
    locationLabel: "Farming Location",
    locationPlaceholder: "Enter town/district, e.g., Coimbatore, TN",

    // AI Assistant (Voice)
    assistantTitle: "EcoCrop Voice Assistant",
    assistantSubtitle: "Tap the microphone and ask your questions in Tamil or English.",
    micTapPrompt: "Tap the microphone to ask your crop questions",
    micListening: "Listening closely... Speak now",
    textFallbackPlaceholder: "Type your farming query here...",
    askBtn: "Send Query",
    readingAloud: "Speaking response aloud...",
    stopReading: "Stop Voice",
    suggestedQuestionsTitle: "Suggested Farming Questions",
    suggestedQuestions: [
      "How do I prepare organic Panchagavya fertilizer?",
      "What are the best companion crops for organic rice cultivation?",
      "How to control stem borer in sugarcane organically?",
      "What is the recommended drip irrigation schedule for maize?"
    ],
    clearChat: "Clear Conversation",

    // Sustainability Dashboard
    sustTitle: "Sustainability Dashboard",
    sustSubtitle: "Measure your environmental contribution and track resource-efficiency.",
    waterSavings: "Water Saved",
    waterSavingsDesc: "Liters of irrigation water saved through smart drip scheduling.",
    pesticideReduction: "Pesticide Avoided",
    pesticideReductionDesc: "Grams of toxic chemical pesticide replaced with bio-controls.",
    chemicalFreeDays: "Chemical-Free Streak",
    chemicalFreeDaysDesc: "Consecutive days farming purely with organic methods.",
    organicYield: "Est. Eco-Friendly Yield",
    organicYieldDesc: "Kilograms of certified chemical-free harvested crop.",
    sustainabilityScore: "Eco-Farming Index",
    environmentalImpact: "Environmental Impact Assessment",
    impactMetrics: {
      soilHealth: "Soil Biodiversity Index",
      carbonOffset: "Soil Carbon Retained (kg CO2e)",
      biodiversity: "Beneficial Insect Count Increase"
    },
    addLogTitle: "Log Today's Eco-Farming Activities",
    addLogSuccess: "Activity logged successfully! Thank you for protecting our ecosystem.",
    waterSavedInput: "Irrigation water saved today (Liters)",
    pesticideAvoidedInput: "Chemical pesticides avoided today (Grams)",
    logSustBtn: "Save Activity Log"
  },
  ta: {
    title: "ஈக்கோகிராப் AI",
    subtitle: "உங்கள் இயற்கை விவசாய வழிகாட்டி",
    welcomeFarmer: "வணக்கம், இயற்கை விவசாயியே!",
    home: "முகப்பு",
    scanCrop: "பயிர் ஸ்கேன்",
    weatherAdvisory: "வானிலை ஆலோசனை",
    aiAssistant: "AI-யிடம் கேளுங்கள்",
    sustainability: "நிலைத்தன்மை",
    languageSelect: "English",
    tagline: "விவசாயிகளுக்கு உடனடி, உள்ளூர் சார்ந்த, சுற்றுச்சூழல் நட்பு பயிர் ஆலோசனைகளை வழங்குதல்.",
    
    // Dashboard Home
    quickAccess: "விரைவான செயல்கள்",
    scanCropDesc: "பயிர் நோய்களைக் கண்டறிந்து, இயற்கை வழிகளில் தீர்வு காணுங்கள்.",
    weatherDesc: "உள்ளூர் வானிலைக்கு ஏற்ப விவசாயப் பரிந்துரைகள் மற்றும் எச்சரிக்கைகள்.",
    aiAssistantDesc: "விவசாய சந்தேகங்களுக்கு தமிழ்/ஆங்கிலத்தில் பேசி அல்லது தட்டச்சு செய்து உதவி பெறுங்கள்.",
    sustainabilityDesc: "உங்கள் நீர்ச் சேமிப்பு மற்றும் இயற்கை வேளாண் தாக்கத்தை கண்காணிக்கவும்.",
    dailyTipTitle: "இன்றைய பசுமைக்குறிப்பு",
    dailyTips: [
      "நீர்த்த வேப்ப எண்ணெய் (3%) தெளிப்பது இலை துளைக்கும் புழுக்களை கட்டுப்படுத்த சிறந்த இயற்கை வழிமுறையாகும்.",
      "மண்ணின் தழைச்சத்து அளவை இயற்கை முறையில் அதிகரிக்க சணப்பை அல்லது தக்கைப்பூண்டு பயிரிடவும்.",
      "சொட்டு நீர் பாசனம் 40% வரை தண்ணீரை சேமிக்கிறது மற்றும் இலைகளில் ஈரப்பதம் தேங்காமல் பூஞ்சை நோய்களை தடுக்கிறது.",
      "உங்கள் வயலில் பொன்வண்டுகள் மற்றும் தேனீக்களை ஊக்குவிக்கவும் - இவை பயிர்களை அழிக்கும் அசுவினிகளின் இயற்கை எதிரிகள்.",
      "தக்காளிப் பயிருடன் சாமந்திப்பூவை ஊடுபயிராக பயிரிடுவது மண்ணில் உள்ள வேர் முடிச்சு நூற்புழுக்களை இயற்கை முறையில் தடுக்கும்."
    ],

    // Scan Crop Disease Detection
    scanTitle: "AI பயிர் நோய் கண்டறிதல்",
    scanSubtitle: "நோயுற்ற பயிர் இலையின் படத்தை பதிவேற்றவும் அல்லது புகைப்படம் எடுக்கவும்.",
    uploadPrompt: "இலை படத்தை பதிவேற்றவும்",
    dragDropPrompt: "இலை புகைப்படத்தை இங்கே இழுத்து விடவும் அல்லது கோப்புகளைத் தேடவும்",
    cameraPrompt: "கேமரா பயன்படுத்தவும்",
    capturePrompt: "புகைப்படம் எடுக்கவும்",
    analyzeBtn: "AI மூலம் இலை பகுப்பாய்வு செய்க",
    analyzingText: "ஈக்கோகிராப் AI அறிகுறிகளை பகுப்பாய்வு செய்கிறது...",
    healthyStatus: "ஆரோக்கியமான பயிர்",
    diseasedStatus: "நோய் கண்டறியப்பட்டுள்ளது",
    confidence: "AI துல்லியம்",
    cropDetected: "கண்டறியப்பட்ட பயிர்",
    symptoms: "தென்படும் அறிகுறிகள்",
    causes: "தொற்றின் காரணங்கள்",
    treatments: "நிலையான சிகிச்சை முறை",
    organicTreatments: "🌿 இயற்கை மற்றும் சூழல் நட்பு தீர்வு",
    resetScan: "மற்றொரு இலையை ஸ்கேன் செய்க",

    // Weather Advisory
    weatherTitle: "வானிலை சார்ந்த விவசாய ஆலோசனை",
    weatherSubtitle: "சூழல் விவசாயத்திற்கான நேரடி வானிலை தகவல்கள் மற்றும் தனிப்பயனாக்கப்பட்ட செயல்பாட்டு எச்சரிக்கைகள்.",
    temp: "வெப்பநிலை",
    humidity: "ஈரப்பதம்",
    rainProbability: "மழைக்கான வாய்ப்பு",
    windSpeed: "காற்றின் வேகம்",
    currentAlerts: "தீவிர வானிலை எச்சரிக்கைகள்",
    farmingAdvice: "இன்றைய விவசாய பரிந்துரைகள்",
    fetchWeatherBtn: "நேரடி ஆலோசனையை பெறுக",
    loadingWeather: "நேரடி உள்ளூர் ஆலோசனையை பெறுகிறது...",
    noAlerts: "அபாயகரமான வானிலை எச்சரிக்கைகள் எதுவும் இல்லை. பொதுவான விவசாய பணிகளுக்கு ஏற்றது.",
    locationLabel: "விவசாய இருப்பிடம்",
    locationPlaceholder: "ஊர் அல்லது மாவட்டத்தை உள்ளிடவும், எ.கா. கோயம்புத்தூர், தமிழ்நாடு",

    // AI Assistant (Voice)
    assistantTitle: "ஈக்கோகிராப் குரல் உதவியாளர்",
    assistantSubtitle: "மைக்ரோஃபோனைத் தட்டி உங்கள் விவசாயக் கேள்விகளை தமிழ் அல்லது ஆங்கிலத்தில் கேளுங்கள்.",
    micTapPrompt: "கேள்வி கேட்க மைக்ரோஃபோனை தட்டவும்",
    micListening: "கேட்டுக்கொண்டிருக்கிறது... இப்போது பேசுங்கள்",
    textFallbackPlaceholder: "விவசாய சந்தேகங்களை இங்கே தட்டச்சு செய்யவும்...",
    askBtn: "கேள்வி அனுப்பு",
    readingAloud: "பதிலை சத்தமாக வாசிக்கிறது...",
    stopReading: "ஒலியை நிறுத்து",
    suggestedQuestionsTitle: "பரிந்துரைக்கப்பட்ட விவசாயக் கேள்விகள்",
    suggestedQuestions: [
      "இயற்கை பஞ்சகவ்யா உரம் தயாரிப்பது எப்படி?",
      "இயற்கை நெல் சாகுபடிக்கு சிறந்த ஊடுபயிர்கள் யாவை?",
      "கரும்பில் தண்டு துளைப்பானை இயற்கை முறையில் கட்டுப்படுத்துவது எப்படி?",
      "சோளத்திற்கான சொட்டு நீர் பாசன அட்டவணை என்ன?"
    ],
    clearChat: "உரையாடலை அழிக்கவும்",

    // Sustainability Dashboard
    sustTitle: "சூழல் நிலைத்தன்மை டாஷ்போர்டு",
    sustSubtitle: "சுற்றுச்சூழலுக்கான உங்கள் பங்களிப்பை அளவிட்டு, வளங்களின் சேமிப்பைக் கண்காணிக்கவும்.",
    waterSavings: "சேமிக்கப்பட்ட நீர்",
    waterSavingsDesc: "சொட்டு நீர் பாசன மேலாண்மை மூலம் சேமிக்கப்பட்ட நீரின் அளவு (லிட்டரில்).",
    pesticideReduction: "தவிர்க்கப்பட்ட பூச்சிக்கொல்லி",
    pesticideReductionDesc: "இரசாயன பூச்சிக்கொல்லிகளுக்கு பதிலாக பயன்படுத்தப்பட்ட உயிரியல் கட்டுப்பாட்டு அளவு (கிராமில்).",
    chemicalFreeDays: "இரசாயனமற்ற விவசாய நாட்கள்",
    chemicalFreeDaysDesc: "முற்றிலும் இயற்கை வேளாண்மை முறைகளைப் பயன்படுத்தி தொடர்ச்சியாக விவசாயம் செய்த நாட்கள்.",
    organicYield: "மதிப்பிடப்பட்ட சூழல் நட்பு மகசூல்",
    organicYieldDesc: "இரசாயனப் பயன்பாடின்றி அறுவடை செய்யப்பட்ட சான்றளிக்கப்பட்ட பயிரின் எடை (கிலோவில்).",
    sustainabilityScore: "இயற்கை விவசாய குறியீடு",
    environmentalImpact: "சுற்றுச்சூழல் தாக்க மதிப்பீடு",
    impactMetrics: {
      soilHealth: "மண் பல்லுயிர்ப் பெருக்கக் குறியீடு",
      carbonOffset: "மண்ணில் தக்கவைக்கப்பட்ட கார்பன் (kg CO2e)",
      biodiversity: "நன்மை செய்யும் பூச்சிகளின் எண்ணிக்கை அதிகரிப்பு"
    },
    addLogTitle: "இன்றைய இயற்கை விவசாய செயல்பாடுகளைப் பதிவுசெய்க",
    addLogSuccess: "செயல்பாடு வெற்றிகரமாக பதிவு செய்யப்பட்டது! நமது சுற்றுச்சூழல் அமைப்பைப் பாதுகாத்ததற்கு நன்றி.",
    waterSavedInput: "இன்று சேமிக்கப்பட்ட பாசன நீர் (லிட்டரில்)",
    pesticideAvoidedInput: "இன்று தவிர்க்கப்பட்ட இரசாயனப் பூச்சிக்கொல்லிகள் (கிராமில்)",
    logSustBtn: "செயல்பாட்டைப் பதிவுசெய்"
  }
};
