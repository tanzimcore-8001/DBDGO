import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { geminiService } from '../services/geminiService';
import { ChatMessage } from '../types';
import { MessageCircle, X, Send, Truck, Anchor, MapPin, Tag, Wallet, Clock, FileText, Sparkles } from 'lucide-react';

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'Hi! I\'m **Ali**. How can I help you move today? Just say **GO**!', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Context-Aware Suggestions
  const getSuggestions = () => {
    const path = location.pathname;
    if (path.includes('dashboard')) return [
        { label: "Booking History", icon: Clock, text: "Show my booking history" },
        { label: "Check Wallet", icon: Wallet, text: "What's my wallet balance?" },
        { label: "Get Invoice", icon: FileText, text: "How do I download an invoice?" }
    ];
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
  }, [messages, isOpen, isThinking]);

  const handleSend = async (textOverride?: string) => {
    const userText = textOverride || input;
    if (!userText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: userText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    try {
      const stream = await geminiService.sendMessageStream(userMsg.text);
      
      let fullResponse = '';
      const modelMsgId = (Date.now() + 1).toString();
      
      setMessages(prev => [...prev, {
        id: modelMsgId,
        role: 'model',
        text: '',
        timestamp: Date.now()
      }]);

      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => prev.map(msg => 
          msg.id === modelMsgId ? { ...msg, text: fullResponse } : msg
        ));
      }

      // After stream is complete, check for a navigation action
      try {
        const potentialAction = JSON.parse(fullResponse);
        if (potentialAction.action === 'START_BOOKING' && potentialAction.payload) {
          // It's an action! Navigate and remove the JSON message from chat.
          setMessages(prev => prev.filter(msg => msg.id !== modelMsgId));
          navigate('/booking', { state: potentialAction.payload });
          setIsOpen(false); // Close chat after navigating
        }
      } catch (e) {
        // Not a JSON action, just a regular text response. Do nothing.
      }

    } catch (err) {
      console.error(err);
    } finally {
      setIsThinking(false);
    }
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
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-80 md:w-96 mb-4 flex flex-col overflow-hidden animate-slide-up h-[500px]">
          {/* Header */}
          <div className="bg-slate-900 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-full">
                <Truck size={18} />
              </div>
              <div>
                <h3 className="font-bold">Ali AI</h3>
                <p className="text-xs text-slate-300">Always Online</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4 no-scrollbar">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-sm whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-orange-600 text-white rounded-br-none'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
                  }`}
                >
                  {renderText(msg.text)}
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none p-3 shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-slate-100">
            {/* Contextual Suggestions */}
            <div className="flex gap-2 overflow-x-auto pb-3 mb-3 scrollbar-hide">
              {suggestions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(action.text)}
                  className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-3 py-1.5 rounded-full text-xs font-bold text-slate-600 whitespace-nowrap transition-colors"
                >
                  <action.icon size={12} className="text-orange-600" />
                  {action.label}
                </button>
              ))}
            </div>
            
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Ali anything..."
                className="flex-1 bg-slate-100 border-0 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isThinking}
                className="bg-orange-600 text-white p-2 rounded-full hover:bg-orange-700 disabled:opacity-50 transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
        >
          <MessageCircle size={28} />
        </button>
      )}
    </div>
  );
};