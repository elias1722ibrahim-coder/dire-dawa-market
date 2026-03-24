import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, User, Bot, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! Welcome to our modern market. How can I assist you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const { language } = useLanguage();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(input, language),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (text: string, lang: 'en' | 'am') => {
    const query = text.toLowerCase();
    if (lang === 'en') {
      if (query.includes('price') || query.includes('cost')) return 'All prices are updated live on our cards. Check them out!';
      if (query.includes('delivery')) return 'We calculate delivery fees based on distance. You can set your distance in the Delivery menu!';
      if (query.includes('payment')) return 'We exclusively accept Telebirr and E-Birr via 0915151722.';
      return "I am here to help with pricing, delivery, or payments (Telebirr/E-Birr).";
    } else {
      if (query.includes('ዋጋ')) return 'ሁሉም ዋጋዎች በየካርዱ ላይ በዝርዝር ተቀምጠዋል።';
      if (query.includes('ማድረሻ') || query.includes('ዴሊቨሪ')) return 'የማድረሻ ክፍያ እንደ ርቀቱ ይለያያል። የማድረሻ ሜኑ ላይ ርቀቱን መምረጥ ይችላሉ።';
      if (query.includes('ክፍያ')) return 'ክፍያ የምንቀበለው በቴሌ-ብር እና በኢ-ብር በ 0915151722 ብቻ ነው።';
      return 'ስለ ዋጋ፣ ማድረሻ ወይም ክፍያ (ቴሌ-ብር/ኢ-ብር) ጥያቄ ካለዎት ይጠይቁኝ!';
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-[60] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-[350px] sm:w-[400px] bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden mb-6 flex flex-col h-[550px]"
          >
            {/* Header */}
            <div className="bg-gray-900 p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                  <Bot size={22} />
                </div>
                <div>
                  <h4 className="font-black text-sm uppercase tracking-wider">Fresh Market Bot</h4>
                  <div className="flex items-center gap-1.5">
                     <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Online & Active</p>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="bg-white/10 hover:bg-white/20 p-2.5 rounded-2xl transition-all">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#fafafa]">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all ${msg.sender === 'user' ? 'bg-gray-900 text-white' : 'bg-white text-emerald-600 border border-gray-100 shadow-sm'}`}>
                      {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`p-4 rounded-[1.5rem] text-sm font-medium leading-relaxed ${msg.sender === 'user' ? 'bg-emerald-600 text-white rounded-tr-none shadow-lg shadow-emerald-100' : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none shadow-sm'}`}>
                      {msg.text}
                      <p className={`text-[9px] mt-2 font-bold opacity-40 ${msg.sender === 'user' ? 'text-white' : 'text-gray-400'}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-6 bg-white border-t border-gray-50 flex gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={language === 'en' ? 'Ask anything...' : 'ጥያቄዎን እዚህ ይጻፉ...'}
                  className="w-full bg-gray-50 border border-transparent rounded-[1.5rem] pl-5 pr-12 py-4 text-sm font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
                <button
                  onClick={handleSend}
                  className="absolute right-2 top-2 bg-gray-900 text-white p-3 rounded-2xl hover:bg-black transition-all shadow-md"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-gray-900 text-white rounded-[2rem] flex items-center justify-center shadow-2xl hover:bg-black transition-all border-4 border-white relative group"
      >
        <MessageCircle size={30} />
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white animate-bounce" />
        <div className="absolute -inset-2 bg-emerald-500/10 rounded-[2.5rem] -z-10 group-hover:scale-110 transition-transform" />
      </motion.button>
    </div>
  );
}