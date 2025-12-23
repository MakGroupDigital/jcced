
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const GenAIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Bonjour ! Je suis l\'assistant numérique JCCED. Comment puis-je vous aider dans votre parcours entrepreneurial en RDC aujourd\'hui ?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: 'You are an official digital advisor for JCCED-RDC (Jeune Chambre de Commerce de la RDC). Your goal is to help young Congolese entrepreneurs with business advice, information about JCCED services, and economic trends in DRC. Speak in a professional, encouraging, and institutional French tone.',
        },
      });

      const aiText = response.text || "Désolé, je rencontre une difficulté technique. Veuillez réessayer plus tard.";
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "Erreur lors de la connexion au cerveau numérique JCCED." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-2xl ${
          isOpen ? 'bg-[#CE1021] rotate-90' : 'bg-[#007FFF] hover:bg-[#0047AB]'
        }`}
      >
        {isOpen ? <X className="text-white" size={28} /> : <MessageSquare className="text-white" size={28} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#F7D031] rounded-full flex items-center justify-center text-[10px] font-bold animate-bounce">1</span>
        )}
      </button>

      {/* Chat Window */}
      <div className={`absolute bottom-20 right-0 w-[350px] md:w-[400px] glass-dark rounded-[2.5rem] border border-white/10 shadow-2xl transition-all duration-500 origin-bottom-right ${
        isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-10 pointer-events-none'
      }`}>
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-blue-600/20 rounded-t-[2.5rem]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#007FFF] flex items-center justify-center text-white">
              <Bot size={28} />
            </div>
            <div>
              <h4 className="text-white font-bold">Conseiller IA</h4>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] text-white/60 font-black uppercase tracking-widest">En ligne</span>
              </div>
            </div>
          </div>
          <Sparkles className="text-[#F7D031]" size={20} />
        </div>

        <div 
          ref={scrollRef}
          className="h-[350px] overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-white/10"
        >
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-[#007FFF] text-white rounded-tr-none' 
                  : 'bg-white/10 text-white/90 rounded-tl-none border border-white/5'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none border border-white/5 flex gap-1">
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce delay-100"></span>
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce delay-200"></span>
              </div>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="relative">
            <input 
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Posez votre question..."
              className="w-full bg-white/5 border border-white/10 py-4 pl-6 pr-14 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-[#007FFF]/40 transition-all text-sm"
            />
            <button 
              onClick={handleSend}
              disabled={isTyping}
              className="absolute right-2 top-2 w-10 h-10 bg-[#007FFF] rounded-xl flex items-center justify-center text-white hover:bg-[#0047AB] transition-all disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-[10px] text-center mt-4 text-white/30 font-medium">
            Alimenté par Gemini 3.0 Flash • Digital Renaissance RDC
          </p>
        </div>
      </div>
    </div>
  );
};

export default GenAIAssistant;
