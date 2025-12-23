import React, { useState, useRef, useEffect } from 'react';
import { Send, Menu, X, GraduationCap, Loader2, Sparkles } from 'lucide-react';
import { Message, ChatState } from './types';
import { sendMessageToGemini } from './services/geminiService';
import { ChapterList } from './components/ChapterList';
import { MessageBubble } from './components/MessageBubble';

export default function App() {
  const [chatState, setChatState] = useState<ChatState>({
    messages: [
      {
        id: 'welcome',
        role: 'model',
        content: `**Bienvenue dans votre espace de tutorat DAEU Français.**

Je suis votre professeur expert. Mon rôle est de vous guider à travers le programme (Français Scientifique et Littéraire) avec la rigueur et la méthodologie du cycle de Kolb.

*Comment puis-je vous aider aujourd'hui ?* Vous pouvez choisir un thème dans le menu ou me poser une question précise sur le manuel.`,
        timestamp: Date.now(),
      },
    ],
    isLoading: false,
    error: null,
  });

  const [input, setInput] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatState.messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || chatState.isLoading) return;

    // Add User Message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setChatState((prev) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null,
    }));
    setInput('');
    if (window.innerWidth < 768) setIsSidebarOpen(false);

    try {
      // API Call
      const responseText = await sendMessageToGemini(text);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: responseText,
        timestamp: Date.now(),
      };

      setChatState((prev) => ({
        ...prev,
        messages: [...prev.messages, botMessage],
        isLoading: false,
      }));
    } catch (err) {
      setChatState((prev) => ({
        ...prev,
        isLoading: false,
        error: "Une erreur est survenue lors de la communication avec le tuteur. Veuillez vérifier votre connexion ou votre clé API.",
      }));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(input);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden relative">
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Curriculum */}
      <aside 
        className={`
          fixed md:relative z-30 w-72 h-full bg-slate-100 border-r border-slate-200 transform transition-transform duration-300 ease-in-out flex flex-col
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="p-5 border-b border-slate-200 bg-white flex justify-between items-center">
          <div className="flex items-center gap-2 text-indigo-700 font-serif font-bold">
            <GraduationCap size={24} />
            <span>DAEU Français</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-slate-500">
            <X size={20} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          <ChapterList onSelectChapter={handleSendMessage} />
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 text-xs text-slate-500 text-center">
          Basé sur "Maîtriser le Français DAEU B"
          <br/>Méthode Kolb & Sweller
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col h-full relative">
        
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center px-4 md:px-6 justify-between flex-shrink-0 z-10 shadow-sm">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg md:hidden"
          >
            <Menu size={24} />
          </button>
          
          <div className="flex flex-col items-center md:items-start mx-auto md:mx-0">
            <h1 className="text-sm md:text-base font-bold text-slate-800 flex items-center gap-2">
              Tuteur Expert <span className="bg-indigo-100 text-indigo-700 text-[10px] px-2 py-0.5 rounded-full font-normal">IA</span>
            </h1>
          </div>
          <div className="w-8"></div> {/* Spacer for balance */}
        </header>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50/50">
          <div className="max-w-3xl mx-auto">
            {chatState.messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            
            {chatState.isLoading && (
              <div className="flex items-center gap-3 text-slate-400 text-sm ml-14 mb-6">
                <Loader2 className="animate-spin text-indigo-500" size={18} />
                <span className="animate-pulse">Analyse pédagogique en cours...</span>
              </div>
            )}
            
            {chatState.error && (
              <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg mb-4 text-sm text-center">
                {chatState.error}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-slate-200 p-4 md:p-6 flex-shrink-0">
          <div className="max-w-3xl mx-auto relative">
            <div className="relative flex items-end gap-2 bg-slate-50 border border-slate-300 rounded-2xl shadow-sm focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-400 transition-all p-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Posez votre question sur le cours..."
                className="w-full bg-transparent border-0 focus:ring-0 text-slate-700 placeholder:text-slate-400 resize-none max-h-32 min-h-[44px] py-2.5 px-3"
                rows={1}
                style={{ height: 'auto', minHeight: '44px' }}
                // Auto-resize trick
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = 'auto';
                  target.style.height = target.scrollHeight + 'px';
                }}
              />
              <button
                onClick={() => handleSendMessage(input)}
                disabled={!input.trim() || chatState.isLoading}
                className={`p-2.5 rounded-xl mb-0.5 transition-all duration-200 flex-shrink-0
                  ${input.trim() && !chatState.isLoading 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md transform hover:scale-105' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
              >
                {chatState.isLoading ? <Sparkles size={20} className="animate-pulse" /> : <Send size={20} />}
              </button>
            </div>
            <p className="text-center text-[10px] text-slate-400 mt-2">
              Le tuteur répond uniquement sur la base du manuel DAEU B fourni.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
}