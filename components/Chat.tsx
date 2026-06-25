import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';
import { generateChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

export const Chat: React.FC = () => {
  const { chat, addMessage } = useStore();
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [chat, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 't' && !isOpen) {
        e.preventDefault();
        setIsOpen(true);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: ChatMessage = { sender: 'Aylan', text: input };
    addMessage(userMsg);
    setInput('');
    
    setIsTyping(true);

    const history = chat.slice(-5).map(c => `${c.sender}: ${c.text}`);
    const response = await generateChatResponse(userMsg.text, history);
    
    setIsTyping(false);
    addMessage({ sender: response.speaker, text: response.text });
  };

  // Render simplified chat hint when closed
  if (!isOpen) {
    return (
      <div className="fixed bottom-24 left-4 z-30 pointer-events-none flex flex-col gap-1 max-w-[400px]">
        <div className="text-white/50 text-sm bg-black/30 px-2 py-1 rounded inline-block backdrop-blur-[2px]">
           Press <span className="text-white font-bold text-shadow">[T]</span> to chat
        </div>
        {/* Show last 3 messages fading out */}
        <div className="flex flex-col justify-end gap-1 opacity-80 mask-linear-fade">
            {chat.slice(-3).map((msg, idx) => (
                <div key={idx} className="bg-black/40 text-white px-2 py-1 rounded text-sm text-shadow-sm border-l-2 border-transparent">
                     <span className={`font-bold ${
                        msg.sender === 'Aimane' ? 'text-orange-400' : 
                        msg.sender === 'Anir' ? 'text-blue-400' : 
                        msg.sender === 'System' ? 'text-yellow-400' : 'text-green-400'
                    }`}>{msg.sender}:</span> {msg.text}
                </div>
            ))}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm" onClick={() => setIsOpen(false)}>
      <div className="w-[600px] h-[60vh] bg-gray-900/95 border-2 border-gray-600 shadow-2xl flex flex-col rounded-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="bg-gray-800 p-2 border-b border-gray-700 flex justify-between items-center">
            <span className="font-bold text-gray-200 tracking-wider">SERVER CHAT</span>
            <span className="text-xs text-gray-500">ESC to close</span>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-black/20">
            {chat.map((msg, idx) => (
            <div key={idx} className={`text-base flex gap-2 ${msg.sender === 'Aylan' ? 'flex-row-reverse' : ''}`}>
                <div className={`flex-shrink-0 w-8 h-8 flex items-center justify-center font-bold rounded border-2 ${
                     msg.sender === 'Aimane' ? 'bg-orange-900/50 border-orange-500 text-orange-400' : 
                     msg.sender === 'Anir' ? 'bg-blue-900/50 border-blue-500 text-blue-400' : 
                     msg.sender === 'System' ? 'bg-yellow-900/50 border-yellow-500 text-yellow-400' : 
                     'bg-green-900/50 border-green-500 text-green-400'
                }`}>
                    {msg.sender[0]}
                </div>
                <div className={`max-w-[80%] px-3 py-1.5 rounded border ${
                     msg.sender === 'Aylan' ? 'bg-green-900/20 border-green-800/50 rounded-tr-none' : 'bg-gray-800/50 border-gray-700 rounded-tl-none'
                }`}>
                    <div className="text-xs opacity-50 mb-0.5 font-bold">{msg.sender}</div>
                    <div className="text-gray-100 leading-snug text-shadow-sm">{msg.text}</div>
                </div>
            </div>
            ))}
            {isTyping && (
                <div className="flex gap-2">
                   <div className="w-8 h-8"></div>
                   <div className="text-xs text-gray-400 italic animate-pulse">Aimane and Anir are typing...</div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="p-2 bg-gray-800 border-t border-gray-700 flex gap-2">
          <input
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-black/50 border border-gray-600 rounded px-3 py-3 text-white focus:outline-none focus:border-blue-500 focus:bg-black/70 font-mono placeholder-gray-500"
            placeholder="Type a message..."
          />
          <button type="submit" className="bg-blue-700 hover:bg-blue-600 text-white px-6 py-2 rounded font-bold border-b-4 border-blue-900 hover:border-blue-800 active:border-b-0 active:translate-y-1 transition-all uppercase">
            Send
          </button>
        </form>
      </div>
    </div>
  );
};