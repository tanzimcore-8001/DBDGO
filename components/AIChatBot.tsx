import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, Sparkles, Truck, Anchor, MapPin, ChevronRight, Minimize2, User, Trash2, Tag, Wallet } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { geminiService } from '../services/geminiService';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'text' | 'link';
  actionLink?: string;
}

const AIChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Default Greeting
  const defaultMessage: Message = {
    id: 1,
    text: "Hello! I'm **Ali**, your DBDGO assistant powered by TanzimCore. Ready to move? Just say **GO**!",
    sender: 'ai',
    timestamp: new Date()
  };

  const [messages, setMessages] = useState<Message[]>([defaultMessage]);

  // Context-Aware Suggestions
  const getSuggestions = () => {
    const path = location.pathname;
    if (path.includes('booking')) return [
        { label: "Check Rates", icon: Tag, text: "What are the current rates per mile?" },
        { label: "Coupons", icon: Sparkles, text: "Do you have any discount coupons?" },
        { label: "Wallet Bonus", icon: Wallet, text: "How much is the signup bonus?" }
    ];
    if (path.includes('port')) return [
        { label: "Import Drayage", icon: Anchor, text: "How do I book an Import Drayage?" },
        { label: "Terminals", icon: MapPin, text: "Which terminals do you serve?" }
    ];
    if (path.includes('tracking')) return [
        { label: "Track Shipment", icon: Truck, text: "How do I track my shipment?" },
        { label: "Live Update", icon: Sparkles, text: "Is the tracking real-time?" }
    ];
    // Default
    return [
        { label: "Track Shipment", icon: MapPin, text: "I want to track a shipment" },
        { label: "Book Truck", icon: Truck, text: "I need to book a truck" },
        { label: "Pricing", icon: Tag, text: "What is your pricing model?" },
    ];
  };

  const suggestions = getSuggestions();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSendMessage = async (textOverride?: string) => {
    const textToSend = textOverride || inputValue;
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: textToSend,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
        const stream = await geminiService.sendMessageStream(userMsg.text);
        
        let fullResponse = '';
        const modelMsgId = Date.now() + 1;
        
        // Add placeholder message
        setMessages(prev => [...prev, {
            id: modelMsgId,
            text: '',
            sender: 'ai',
            timestamp: new Date()
        }]);

        for await (const chunk of stream) {
            fullResponse += chunk;
            setMessages(prev => prev.map(msg => 
                msg.id === modelMsgId ? { ...msg, text: fullResponse } : msg
            ));
        }
    } catch (err) {
        console.error(err);
        setMessages(prev => [...prev, {
            id: Date.now() + 2,
            text: "Connection interrupted. Please try again.",
            sender: 'ai',
            timestamp: new Date()
        }]);
    } finally {
        setIsTyping(false);
    }
  };

  const handleClearChat = () => {
    geminiService.resetChat();
    setMessages([defaultMessage]);
  };

  // Parse Bold Text Helper
  const renderText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-black text-inherit">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-[60]"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`relative w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
            isOpen ? 'bg-slate-900' : 'bg-gradient-to-r from-orange-600 to-red-600'
          }`}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                <Minimize2 className="text-white" size={24} />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="relative"
              >
                <Sparkles className="text-white absolute -top-2 -right-2 animate-pulse" size={16} />
                <MessageSquare className="text-white" size={28} />
                {/* Notification Dot */}
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
        
        {/* Hover Tooltip */}
        <AnimatePresence>
          {isHovered && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="absolute right-20 top-1/2 -translate-y-1/2 bg-white px-4 py-2 rounded-xl shadow-xl border border-slate-100 whitespace-nowrap"
            >
              <p className="text-sm font-bold text-slate-800">Chat with Ali</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] bg-white rounded-[2rem] shadow-2xl border border-slate-200 z-[60] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-slate-900 p-5 text-white relative overflow-hidden shrink-0">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20"></div>
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500 rounded-full blur-[50px] opacity-30"></div>
              
              <div className="relative z-10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-red-600 p-0.5 shadow-lg shadow-orange-500/30">
                  <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center">
                    <User size={20} className="text-orange-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">Ali (DBDGO)</h3>
                  <p className="text-xs text-orange-200 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                    Powered by TanzimCore
                  </p>
                </div>
                <div className="ml-auto flex items-center gap-1">
                  <button 
                    onClick={handleClearChat}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-300 hover:text-white"
                    title="Clear Chat"
                  >
                    <Trash2 size={18} />
                  </button>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.sender === 'user' 
                      ? 'bg-orange-600 text-white rounded-br-none' 
                      : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                  }`}>
                    <p className="whitespace-pre-line">{renderText(msg.text)}</p>
                    {msg.type === 'link' && msg.actionLink && (
                      <button 
                        onClick={() => { navigate(msg.actionLink!); setIsOpen(false); }}
                        className="mt-3 bg-slate-50 hover:bg-slate-100 text-orange-600 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-colors border border-slate-200 w-full justify-between group"
                      >
                        Go to Page <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    )}
                    <span className={`text-[10px] block mt-2 ${msg.sender === 'user' ? 'text-orange-200' : 'text-slate-400'}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white p-4 rounded-2xl rounded-bl-none border border-slate-100 shadow-sm flex gap-1">
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Context Suggestions & Input */}
            <div className="bg-white border-t border-slate-100 p-4 shrink-0">
              
              {/* Dynamic Suggestions */}
              <div className="flex gap-2 overflow-x-auto pb-3 mb-2 scrollbar-hide">
                {suggestions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(action.text)}
                    className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full text-xs font-bold text-slate-600 whitespace-nowrap transition-colors"
                  >
                    <action.icon size={12} className="text-orange-600" />
                    {action.label}
                  </button>
                ))}
              </div>

              <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask Ali anything..."
                  className="w-full pl-4 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                />
                <button 
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-slate-900 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-orange-600 transition-colors"
                >
                  <Send size={16} />
                </button>
              </form>
              <div className="text-center mt-2">
                <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                  <Sparkles size={8} /> TanzimCore AI Engine
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatBot;
