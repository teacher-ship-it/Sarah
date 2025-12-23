import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';
import { Bot, User, BookCheck } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isBot = message.role === 'model';

  return (
    <div className={`flex w-full mb-6 ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        
        {/* Avatar */}
        <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center shadow-sm mx-3 
          ${isBot ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
          {isBot ? <Bot size={20} /> : <User size={20} />}
        </div>

        {/* Bubble Content */}
        <div className={`relative px-6 py-5 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed
          ${isBot 
            ? 'bg-white border border-slate-100 text-slate-800 rounded-tl-none' 
            : 'bg-indigo-600 text-white rounded-tr-none'
          }`}>
          
          {isBot && (
            <div className="absolute -top-3 left-4 bg-indigo-50 text-indigo-700 text-xs px-2 py-0.5 rounded-full border border-indigo-100 flex items-center gap-1">
              <BookCheck size={12} />
              <span>Tuteur DAEU</span>
            </div>
          )}

          <div className={`prose ${isBot ? 'prose-slate' : 'prose-invert'} max-w-none prose-p:my-2 prose-ul:my-2 prose-li:my-0.5`}>
            <ReactMarkdown
              components={{
                h1: ({node, ...props}) => <h1 className="text-lg font-bold mt-4 mb-2" {...props} />,
                h2: ({node, ...props}) => <h2 className="text-base font-bold mt-3 mb-2 uppercase tracking-wide opacity-80" {...props} />,
                h3: ({node, ...props}) => <h3 className="text-sm font-bold mt-2 mb-1 text-indigo-500" {...props} />,
                ul: ({node, ...props}) => <ul className="list-disc pl-4 space-y-1" {...props} />,
                li: ({node, ...props}) => <li className="" {...props} />,
                strong: ({node, ...props}) => <strong className="font-bold" {...props} />,
                blockquote: ({node, ...props}) => (
                  <blockquote className="border-l-4 border-indigo-300 pl-4 italic my-4 bg-slate-50 p-2 rounded-r text-slate-600" {...props} />
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
          
          <div className={`text-[10px] mt-2 opacity-60 text-right ${isBot ? 'text-slate-400' : 'text-indigo-200'}`}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
};