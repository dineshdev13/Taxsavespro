
import React, { useState, useRef, useEffect } from 'react';
import { createChatSession } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Hello! I'm your AI Tax Expert. How can I help you optimize your taxes today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  useEffect(() => {
    chatSessionRef.current = createChatSession();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      role: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await chatSessionRef.current.sendMessage({ message: inputText });
      const modelMsg: ChatMessage = {
        role: 'model',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        role: 'model',
        text: "I encountered an error. Please try again later.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-full flex-col bg-white dark:bg-background-dark">
      <header className="h-16 flex items-center justify-between px-6 border-b border-primary/10 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
            <span className="material-icons-round">smart_toy</span>
          </div>
          <div>
            <h2 className="font-bold">AI Tax Expert</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-[10px] text-slate-500 font-medium">Online & Ready to Help</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-400 hover:text-primary transition-colors"><span className="material-icons-round">share</span></button>
          <button className="p-2 text-slate-400 hover:text-primary transition-colors"><span className="material-icons-round">print</span></button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide" ref={scrollRef}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 max-w-4xl ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
            <div className={`w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center ${msg.role === 'model' ? 'bg-primary/10 text-primary' : 'bg-slate-200'}`}>
              <span className="material-icons-round">{msg.role === 'model' ? 'smart_toy' : 'person'}</span>
            </div>
            <div className={`p-4 rounded-2xl shadow-sm ${msg.role === 'model' ? 'bg-primary/5 border border-primary/10 rounded-tl-none' : 'bg-primary text-white rounded-tr-none'}`}>
              <div className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</div>
              <p className={`text-[10px] mt-2 ${msg.role === 'user' ? 'text-white/70 text-right' : 'text-slate-500'}`}>{msg.timestamp}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-4 items-center mr-auto">
            <div className="w-10 h-10 flex-shrink-0 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <span className="material-icons-round">smart_toy</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-4 py-3 rounded-full">
              <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-pulse"></span>
              <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-pulse delay-75"></span>
              <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-pulse delay-150"></span>
              <span className="text-xs font-medium text-slate-400 ml-2 italic">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-primary/10 bg-white/50 dark:bg-background-dark/50 backdrop-blur-md">
        <div className="max-w-4xl mx-auto relative">
          <div className="flex items-end gap-3 bg-white dark:bg-slate-800 border border-primary/20 rounded-2xl p-2 shadow-xl shadow-primary/5">
            <button className="p-2 text-slate-400 hover:text-primary transition-colors"><span className="material-icons-round">add_circle_outline</span></button>
            <textarea 
              className="flex-1 border-none focus:ring-0 bg-transparent py-2.5 text-sm resize-none scrollbar-hide dark:text-white" 
              placeholder="Ask anything about taxes..." 
              rows={1}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); }}}
            />
            <div className="flex items-center gap-1">
              <button className="bg-primary text-white p-2.5 rounded-xl hover:scale-105 transition-transform flex items-center justify-center shadow-lg shadow-primary/30" onClick={handleSendMessage}>
                <span className="material-icons-round">send</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
