/** @jsxRuntime classic */
import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Bot, Send, X, Clock, Building2, Sparkles } from 'lucide-react';
import { CramsAssistantService } from '../services/cramsAssistant';
import { ChatMessage } from '../types';

// Keep JSX type-checking available when the project does not provide the
// global JSX namespace through its React type declarations.
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elementName: string]: any;
    }
  }
}

export const CramsAssistantWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: "Hi! I'm CRAMS Assistant. Need to find an empty classroom or check if a room is free?\n\nAsk me time ranges like 'which rooms are free 2-5'!",
      timestamp: new Date(),
      quickReplies: [
        "Which rooms are available from 2 to 5?",
        "Which rooms are available now?",
        "Which rooms are available during A1?",
        "Is Room AB1-423 available?"
      ]
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSend = (userText?: string) => {
    const textToSend = userText || input;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!userText) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = CramsAssistantService.processMessage(textToSend);
      const botMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: response.replyText,
        timestamp: new Date(),
        quickReplies: response.quickReplies,
        results: response.results
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  const content = (
    <div 
      className="fixed bottom-6 right-6 z-[99999] font-sans pointer-events-auto"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 99999
      }}
    >
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#cf6dfc] to-[#9a64e8] text-white rounded-full shadow-lg shadow-[#cf6dfc]/40 transition-transform hover:scale-105 active:scale-95 border-2 border-[#fdfbd4] cursor-pointer"
          aria-label="Toggle assistant"
          title="Ask CRAMS AI Assistant"
        >
          <Bot className="w-5 h-5 text-[#fdfbd4]" />
        </button>
      )}

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="w-[90vw] sm:w-[420px] h-[560px] max-h-[calc(100vh-60px)] bg-white dark:bg-[#171524] rounded-xl shadow-2xl border border-[#bdb96a]/60 dark:border-[#38334e] flex flex-col overflow-hidden text-slate-900 dark:text-[#fdfbd4]">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#cf6dfc] via-[#b84fe5] to-[#8c52e8] p-3.5 text-white flex items-center justify-between border-b border-[#cf6dfc]/30">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#fdfbd4] text-[#8c52e8] flex items-center justify-center font-black shadow-xs">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-black text-xs tracking-wide text-white flex items-center gap-1.5">
                  <span>CRAMS Assistant</span>
                  <Sparkles className="w-3 h-3 text-[#fdfbd4]" />
                </h3>
                <p className="text-[10px] text-[#fdfbd4]/80">Live Campus Timetable Bot</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 bg-[#faf8e5]/40 dark:bg-[#13111d]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#cf6dfc] text-white font-medium rounded-br-none shadow-xs shadow-[#cf6dfc]/25'
                      : 'bg-[#fdfbd4] dark:bg-[#201d2e] text-slate-900 dark:text-[#fdfbd4] border border-[#bdb96a]/50 dark:border-[#38334e] rounded-bl-none shadow-xs'
                  }`}
                >
                  <div className="whitespace-pre-line font-normal">
                    {msg.text}
                  </div>

                  {/* Student Room Results Cards inside chat */}
                  {msg.results && msg.results.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {msg.results.map((room) => (
                        <div
                          key={room.roomNumber}
                          className="p-2.5 rounded-lg bg-white dark:bg-[#171524] border border-[#bdb96a]/50 dark:border-[#38334e] text-left"
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-bold text-xs text-slate-900 dark:text-[#fdfbd4] flex items-center space-x-1">
                              <Building2 className="w-3.5 h-3.5 text-[#cf6dfc]" />
                              <span>Room {room.roomNumber}</span>
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              room.status === 'Available'
                                ? 'bg-[#cf6dfc] text-white'
                                : 'bg-[#c1bfff]/30 text-[#302b70] dark:text-[#c1bfff]'
                            }`}>
                              {room.status}
                            </span>
                          </div>

                          <div className="text-[11px] text-[#5c582e] dark:text-[#bdb96a] space-y-0.5 font-medium">
                            {room.status === 'Available' ? (
                              <>
                                <p className="flex items-center space-x-1">
                                  <Clock className="w-3 h-3 text-[#bdb96a]" />
                                  <span><strong>Free From:</strong> {room.availableFrom}</span>
                                </p>
                                <p className="flex items-center space-x-1">
                                  <Clock className="w-3 h-3 text-[#cf6dfc]" />
                                  <span><strong>Free Until:</strong> {room.availableUntil}</span>
                                </p>
                              </>
                            ) : (
                              <>
                                <p className="flex items-center space-x-1">
                                  <Clock className="w-3 h-3 text-[#bdb96a]" />
                                  <span><strong>Class Ends:</strong> {room.currentClassEnd || 'N/A'}</span>
                                </p>
                                <p className="flex items-center space-x-1">
                                  <Clock className="w-3 h-3 text-[#cf6dfc]" />
                                  <span><strong>Next Free:</strong> {room.nextAvailableTime || room.availableFrom}</span>
                                </p>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Reply Pills */}
                {msg.quickReplies && msg.quickReplies.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.quickReplies.map((reply, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(reply)}
                        className="text-[11px] bg-white dark:bg-[#1b1928] hover:bg-[#c1bfff]/30 dark:hover:bg-[#c1bfff]/20 text-slate-800 dark:text-[#fdfbd4] border border-[#bdb96a]/50 dark:border-[#38334e] hover:border-[#cf6dfc] px-2.5 py-1 rounded-md transition-all font-semibold text-left shadow-xs cursor-pointer"
                      >
                        {reply}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center space-x-1.5 text-[#5c582e] dark:text-[#bdb96a] text-xs p-2">
                <span className="w-1.5 h-1.5 bg-[#cf6dfc] rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-[#cf6dfc] rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-[#cf6dfc] rounded-full animate-bounce [animation-delay:0.4s]" />
                <span className="text-[11px] font-semibold ml-1">Checking timetable...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-2.5 bg-white dark:bg-[#181624] border-t border-[#bdb96a]/40 dark:border-[#2d293d] flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask e.g. 'rooms free 2-5'..."
              className="flex-1 px-3 py-1.5 bg-[#fdfbd4]/40 dark:bg-[#201d2e] text-slate-900 dark:text-[#fdfbd4] border border-[#bdb96a]/50 dark:border-[#38334e] rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#cf6dfc] placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 bg-[#cf6dfc] hover:bg-[#b84fe5] text-white rounded-lg disabled:opacity-40 transition-colors shadow-xs cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }

  return content;
};
