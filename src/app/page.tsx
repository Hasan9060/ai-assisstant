"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState([
    {
      role: "assistant",
      content: "Hey, I'm Shabana Malik, your AI English tutor! How can I assist you in improving your English skills today?",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [message, loading]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [input]);

  const callGetResponse = async () => {
    if (!input.trim()) return;

    setLoading(true);
    const userInput = input.trim();

    setMessage((prevMessages) => [
      ...prevMessages,
      { role: "user", content: userInput },
    ]);
    setInput("");
    console.log("Calling OpenAI...");

    try {
      const response = await fetch("/api", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userInput }),
      });

      const data = await response.json();
      const { output } = data;
      console.log("OpenAI replied...", output.content);

      setMessage((prevMessages) => [...prevMessages, output]);
    } catch (error) {
      console.error("Error:", error);
      setMessage((prevMessages) => [
        ...prevMessages,
        { 
          role: "assistant", 
          content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment." 
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const submit = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (input.trim()) {
        callGetResponse();
      }
    }
  };

  const handleSubmit = () => {
    if (input.trim()) {
      callGetResponse();
    }
  };

  const clearChat = () => {
    setMessage([
      {
        role: "assistant",
        content: "Hey, I'm Shabana Malik, your AI English tutor! How can I assist you in improving your English skills today?",
      },
    ]);
  };

  return (
    <main className="flex flex-col h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 overflow-hidden">
      {/* Enhanced Header */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-gray-200/60 px-4 py-4 shadow-sm relative z-10">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div>
                <Image src="/logo.png" width={56} height={56} alt="logo"/>
              </div>
            </div>
            <div>
              <h1 className="font-bold text-xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Vectonix
              </h1>
              <p className="text-sm text-gray-600 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                AI English Tutor - Online
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={clearChat}
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Clear Chat
            </button>
            
            <button className="p-3 hover:bg-gray-100 rounded-2xl transition-all duration-200 active:scale-95">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Messages Container */}
      <div className="flex-1 overflow-y-auto bg-transparent relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-50/50 via-transparent to-blue-50/50"></div>
        
        <div className="relative max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 h-full">
          <div className="space-y-6">
            {message.map((e, index) => (
              <div
                key={`${e.role}-${index}`}
                className={`flex gap-4 group ${
                  e.role === 'assistant' ? 'justify-start' : 'justify-end'
                }`}
              >
                {e.role === 'assistant' && (
                  <div className="flex flex-col items-center gap-2 flex-shrink-0">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/20 transition-transform group-hover:scale-105">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="text-xs text-gray-500 font-medium">Vectonix</span>
                  </div>
                )}
                
                <div className={`max-w-[75%] lg:max-w-[70%] ${
                  e.role === 'assistant' ? 'order-2' : 'order-1'
                }`}>
                  <div className={`relative rounded-3xl px-6 py-4 shadow-lg transition-all duration-300 group-hover:shadow-xl ${
                    e.role === 'assistant' 
                      ? 'bg-white/90 backdrop-blur-sm border border-white/80 shadow-green-100/50' 
                      : 'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-blue-500/25'
                  }`}>
                    {/* Message content */}
                    {e.role === 'assistant' ? (
                      <div className="prose prose-sm max-w-none">
                        <ReactMarkdown
                          components={{
                            p: ({ children }) => (
                              <p className="mb-3 last:mb-0 text-gray-800 leading-relaxed">{children}</p>
                            ),
                            ul: ({ children }) => (
                              <ul className="mb-3 ml-4 list-disc space-y-1 text-gray-800">{children}</ul>
                            ),
                            ol: ({ children }) => (
                              <ol className="mb-3 ml-4 list-decimal space-y-1 text-gray-800">{children}</ol>
                            ),
                            li: ({ children }) => (
                              <li className="text-gray-800">{children}</li>
                            ),
                            strong: ({ children }) => (
                              <strong className="font-semibold text-gray-900 bg-yellow-100 px-1 rounded">{children}</strong>
                            ),
                            em: ({ children }) => (
                              <em className="italic text-gray-700">{children}</em>
                            ),
                            h1: ({ children }) => (
                              <h1 className="text-lg font-bold mb-3 text-gray-900 border-l-4 border-green-500 pl-3 bg-green-50/50 py-1 rounded-r-lg">{children}</h1>
                            ),
                            h2: ({ children }) => (
                              <h2 className="text-base font-bold mb-2 text-gray-900 border-b border-gray-200 pb-1">{children}</h2>
                            ),
                            h3: ({ children }) => (
                              <h3 className="text-sm font-bold mb-2 text-gray-900">{children}</h3>
                            ),
                            code: ({ children }) => (
                              <code className="bg-gray-100 px-2 py-1 rounded-lg text-sm border border-gray-300 text-gray-700 font-mono">
                                {children}
                              </code>
                            ),
                            blockquote: ({ children }) => (
                              <blockquote className="border-l-4 border-green-500 pl-4 my-3 text-gray-600 italic bg-green-50/30 py-2 rounded-r-lg">
                                {children}
                              </blockquote>
                            ),
                          }}
                        >
                          {e.content}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <div className="text-white leading-relaxed text-[15px]">{e.content}</div>
                    )}
                    
                    {/* Decorative corner */}
                    <div className={`absolute -bottom-2 -right-2 w-6 h-6 rounded-full ${
                      e.role === 'assistant' ? 'bg-green-500/20' : 'bg-blue-500/30'
                    }`}></div>
                  </div>
                  
                  {/* Timestamp */}
                  <div className={`text-xs text-gray-400 mt-2 px-2 ${
                    e.role === 'assistant' ? 'text-left' : 'text-right'
                  }`}>
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                {e.role === 'user' && (
                  <div className="flex flex-col items-center gap-2 flex-shrink-0 order-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20 transition-transform group-hover:scale-105">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <span className="text-xs text-gray-500 font-medium">You</span>
                  </div>
                )}
              </div>
            ))}
            
            {/* Enhanced Loading Indicator */}
            {loading && (
              <div className="flex gap-4 group justify-start">
                <div className="flex flex-col items-center gap-2 flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/20">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-xs text-gray-500 font-medium">Shabana</span>
                </div>
                <div className="bg-white/90 backdrop-blur-sm border border-white/80 rounded-3xl px-6 py-4 shadow-lg shadow-green-100/50 max-w-[75%] lg:max-w-[70%]">
                  <div className="flex items-center gap-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                    </div>
                    <span className="text-sm text-gray-600 font-medium">Shabana is typing...</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Enhanced Input Area */}
      <div className="bg-white/80 backdrop-blur-lg border-t border-gray-200/60 px-4 py-6 shadow-lg relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-end gap-4">
            <div className="flex-1 relative">
              <div className="relative">
                <textarea
                  ref={textareaRef}
                  placeholder="Message Shabana Malik... (Press Enter to send, Shift+Enter for new line)"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={submit}
                  className="w-full min-h-[3.5rem] max-h-32 bg-white border border-gray-300/80 rounded-2xl px-5 py-4 pr-16 text-gray-900 placeholder-gray-500 resize-none focus:outline-none focus:ring-3 focus:ring-green-500/20 focus:border-green-500 transition-all duration-300 shadow-inner scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent"
                  rows={1}
                />
                <div className="absolute right-4 bottom-3 flex items-center gap-2">
                  <button 
                    onClick={() => setInput('')}
                    className={`p-1.5 text-gray-400 hover:text-gray-600 transition-all duration-200 rounded-lg hover:bg-gray-100 ${
                      input ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  
                  <button 
                    onClick={handleSubmit}
                    disabled={!input.trim()}
                    className="p-2 text-gray-400 hover:text-green-600 disabled:hover:text-gray-400 transition-all duration-200 rounded-lg hover:bg-green-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Input actions */}
              <div className="flex items-center justify-between mt-3 px-2">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <button className="flex items-center gap-1 hover:text-gray-700 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                    Attach
                  </button>
                  
                  <button className="flex items-center gap-1 hover:text-gray-700 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Emoji
                  </button>
                </div>
                
                <div className="text-xs text-gray-400">
                  {input.length}/2000
                </div>
              </div>
            </div>
            
            <button
              onClick={handleSubmit}
              disabled={!input.trim()}
              className="bg-gradient-to-br from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white p-4 rounded-2xl shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center min-w-[4rem] h-14 group"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <svg 
                  className="w-6 h-6 transform group-hover:translate-x-0.5 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                </svg>
              )}
            </button>
          </div>
          
          {/* Footer */}
          <div className="flex items-center justify-center gap-4 mt-6 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>AI English Tutor</span>
              </div>
              <span>•</span>
              <span>Always learning</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                </svg>
                Powered by Vectonix
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}