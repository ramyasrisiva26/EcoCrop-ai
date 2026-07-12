import React, { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Send, Volume2, VolumeX, RefreshCw, Sparkles, Sprout, ArrowRight } from "lucide-react";
import { Language, TranslationSet } from "../translations";
import { ChatMessage } from "../types";

interface VoiceAssistantProps {
  t: TranslationSet;
  lang: Language;
}

export default function VoiceAssistant({ t, lang }: VoiceAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: lang === "en" 
        ? "Hello! I am EcoCrop AI, your sustainable agriculture expert. Ask me about crop health, organic pest remedies, soil nutrients, or general farming techniques. Speak or type below!"
        : "வணக்கம்! நான் ஈக்கோகிராப் AI, உங்களின் இயற்கை விவசாய நிபுணர். பயிர் பாதுகாப்பு, இயற்கை பூச்சி விரட்டிகள், மண் ஊட்டச்சத்துக்கள் அல்லது பொதுவான விவசாய முறைகள் பற்றி என்னிடம் கேளுங்கள். கீழே பேசவும் அல்லது தட்டச்சு செய்யவும்!",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Clean up Speech Synthesis on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  // Initialize Speech Recognition
  const toggleListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert(lang === "en" 
        ? "Voice recognition is not supported in this browser. Please use the text input below." 
        : "இந்த உலாவியில் குரல் அறிதல் ஆதரிக்கப்படவில்லை. கீழே உள்ள உரை உள்ளீட்டைப் பயன்படுத்தவும்.");
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    setIsListening(true);
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    
    recognition.continuous = false;
    // Match recognition language with currently selected app language
    recognition.lang = lang === "ta" ? "ta-IN" : "en-IN"; 
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      const speechToText = event.results[0][0].transcript;
      setInputText(speechToText);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Submit query to chat API
  const handleSend = async (textToSend: string) => {
    const queryText = textToSend.trim();
    if (!queryText) return;

    setInputText("");
    setIsListening(false);
    
    // Add User message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: queryText,
      timestamp: new Date()
    };
    
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Map previous messages to format expected by Express API
      const history = messages.slice(-6).map((m) => ({
        sender: m.sender,
        text: m.text
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: queryText,
          history,
          language: lang
        })
      });

      const result = await response.json();
      if (result.success && result.text) {
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: result.text,
          timestamp: new Date()
        };
        setMessages((prev) => [...prev, botMsg]);
        
        // Auto-read aloud the AI's response to keep voice assistant experience fully interactive!
        speakText(result.text, botMsg.id);
      } else {
        throw new Error(result.error || "No response text");
      }
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: "bot",
        text: lang === "en" 
          ? "I'm having a bit of trouble connecting to my servers right now. To control sugarcane stem borer organically: spray diluted Neem oil (1500 ppm) or release Trichogramma chilonis egg parasitoids. Please try typing again shortly!" 
          : "தற்போது எனது சேவையகங்களுடன் இணைப்பதில் சிக்கல் உள்ளது. கரும்பில் தண்டு துளைப்பானைக் கட்டுப்படுத்த: நீர்த்த வேப்ப எண்ணெயை (1500 ppm) தெளிக்கவும் அல்லது ட்ரைகோகிரம்மா முட்டை ஒட்டுண்ணிகளை வெளியிடவும். சிறிது நேரத்தில் மீண்டும் முயற்சிக்கவும்!",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Text-To-Speech (Speech Synthesis) supporting Tamil/English
  const speakText = (text: string, msgId: string) => {
    if (!window.speechSynthesis) return;

    // If already speaking this message, cancel it (toggle off)
    if (speakingMsgId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    // Stop anything currently speaking
    window.speechSynthesis.cancel();

    // Clean markdown stars out of speech text
    const cleanText = text.replace(/[*#`_\-]/g, " ").substring(0, 450); // safety size limit

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = lang === "ta" ? "ta-IN" : "en-US";
    
    // Try to find native Tamil voice on system
    if (lang === "ta") {
      const voices = window.speechSynthesis.getVoices();
      const tamilVoice = voices.find((v) => v.lang.startsWith("ta") || v.name.includes("Tamil"));
      if (tamilVoice) {
        utterance.voice = tamilVoice;
      }
    }

    utterance.onend = () => {
      setSpeakingMsgId(null);
    };

    utterance.onerror = () => {
      setSpeakingMsgId(null);
    };

    setSpeakingMsgId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis?.cancel();
    setSpeakingMsgId(null);
  };

  const clearChatHistory = () => {
    stopSpeaking();
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: lang === "en" 
          ? "Ready for your next questions! Feel free to ask about companion planting, dynamic composting, water scheduling, or leaf spots."
          : "அடுத்த கேள்விகளுக்குத் தயார்! ஊடுபயிர் முறை, உரம் தயாரித்தல், நீர்ப்பாசன அட்டவணை அல்லது இலைப் புள்ளிகள் பற்றி தாராளமாகக் கேளுங்கள்.",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="flex flex-col h-[74vh] max-w-md mx-auto relative pb-4" id="assistant-panel">
      
      {/* Small header metadata */}
      <div className="flex items-center justify-between border-b border-green-100 pb-2 mb-3 bg-white/40 sticky top-0 z-10 backdrop-blur-md px-1">
        <div className="flex items-center space-x-1.5 text-green-800">
          <Sprout className="h-4.5 w-4.5 text-green-600" />
          <h3 className="text-xs font-bold font-display uppercase tracking-wider">{t.assistantTitle}</h3>
        </div>
        <button 
          onClick={clearChatHistory}
          className="text-[10px] font-semibold text-green-700 bg-green-50 px-2 py-1 rounded-lg border border-green-100/50 hover:bg-green-100 cursor-pointer"
        >
          {t.clearChat}
        </button>
      </div>

      {/* Chat scroll workspace */}
      <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 scrollbar-thin" id="chat-scroller">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-3.5 text-xs shadow-sm leading-relaxed ${
                msg.sender === "user"
                  ? "bg-green-700 text-white rounded-br-none"
                  : "bg-white text-green-950 border border-green-100 rounded-bl-none"
              }`}
            >
              <div className="whitespace-pre-line font-medium">{msg.text}</div>

              {/* Bot controls (Read Aloud) */}
              {msg.sender === "bot" && (
                <div className="mt-2.5 pt-1.5 border-t border-green-50 flex items-center justify-between">
                  <span className="text-[9px] text-green-500 font-semibold uppercase tracking-wider font-mono">
                    EcoCrop Expert
                  </span>
                  <button
                    onClick={() => speakText(msg.text, msg.id)}
                    className={`p-1.5 rounded-lg border text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                      speakingMsgId === msg.id
                        ? "bg-red-50 text-red-600 border-red-100"
                        : "bg-green-50 text-green-700 border-green-100 hover:bg-green-100"
                    }`}
                  >
                    {speakingMsgId === msg.id ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5" />
                        {t.stopReading}
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5" />
                        {lang === "en" ? "Read Aloud" : "வாசி"}
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center space-x-2 p-3 bg-white border border-green-100 rounded-2xl max-w-[150px] animate-pulse">
            <RefreshCw className="h-4 w-4 animate-spin text-green-600" />
            <span className="text-xs text-green-800 font-semibold">{lang === "en" ? "AI thinking..." : "AI யோசிக்கிறது..."}</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions Grid (Only show when there are fewer user entries to prevent clutter) */}
      {messages.filter(m => m.sender === "user").length === 0 && (
        <div className="pt-2 pb-3 space-y-1.5" id="suggested-questions">
          <h4 className="text-[10px] font-extrabold text-green-800 uppercase tracking-wider pl-1 flex items-center gap-1 font-display">
            <Sparkles className="h-3.5 w-3.5 text-yellow-500" />
            {t.suggestedQuestionsTitle}
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {t.suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="p-2 text-left rounded-xl border border-green-100 bg-white hover:bg-green-50/60 hover:border-green-200 text-[10px] font-semibold text-green-950 leading-relaxed transition-all cursor-pointer flex items-center justify-between group"
              >
                <span className="line-clamp-2">{q}</span>
                <ArrowRight className="h-3.5 w-3.5 text-green-400 group-hover:translate-x-0.5 shrink-0 transition-transform ml-1" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Voice Assistant Mic Control Panel */}
      <div className="mt-2 bg-white/70 rounded-3xl p-3 border border-green-100 shadow-sm space-y-3" id="assistant-controls">
        
        {/* Large Microphone Circle */}
        <div className="flex flex-col items-center justify-center py-1">
          <button
            onClick={toggleListening}
            className={`h-16 w-16 rounded-full flex items-center justify-center transition-all shadow-md cursor-pointer ${
              isListening
                ? "bg-red-500 text-white mic-pulsing scale-105"
                : "bg-green-700 text-white hover:bg-green-800"
            }`}
            title={t.micTapPrompt}
          >
            {isListening ? <Mic className="h-7 w-7" /> : <Mic className="h-7 w-7" />}
          </button>
          <span className="text-[10px] font-bold text-green-800 uppercase mt-2 tracking-wider">
            {isListening ? t.micListening : t.micTapPrompt}
          </span>
        </div>

        {/* Text fallback row */}
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend(inputText)}
            placeholder={t.textFallbackPlaceholder}
            className="flex-1 px-3 py-2 text-xs font-semibold rounded-xl border border-green-150 text-green-950 focus:outline-none focus:border-green-500 bg-green-50/10"
          />
          <button
            onClick={() => handleSend(inputText)}
            className="p-2.5 bg-green-700 hover:bg-green-800 text-white rounded-xl shadow-md transition-colors cursor-pointer"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
