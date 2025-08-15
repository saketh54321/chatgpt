'use client';
import { useEffect, useRef } from 'react';
import { useChat } from '@repo/ai/lib/react';
import { handleError } from '@repo/design-system/lib/utils';
import { SendIcon, UserIcon, BotIcon } from 'lucide-react';
import { Button } from '@repo/design-system/components/ui/button';
import { Input } from '@repo/design-system/components/ui/input';

export const Chatbot = () => {
  const { messages, input, handleInputChange, isLoading, handleSubmit } = useChat({
    onError: handleError,
    api: '/api/chat',
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BotIcon className="h-6 w-6 text-gray-600" />
              </div>
              <p className="text-xl font-medium">How can I help you today?</p>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            {messages.map((m, index) => (
              <div
                key={m.id}
                className={`border-b border-gray-100 ${
                  m.role === 'assistant' ? 'bg-gray-50/50' : ''
                }`}
              >
                <div className="flex gap-4 p-4 md:p-6">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    {m.role === 'user' ? (
                      <div className="w-8 h-8 bg-gray-900 rounded-sm flex items-center justify-center">
                        <UserIcon className="h-4 w-4 text-white" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 bg-green-500 rounded-sm flex items-center justify-center">
                        <BotIcon className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                  
                  {/* Message Content */}
                  <div className="flex-1 min-w-0">
                    <div className="prose prose-sm max-w-none text-gray-900 leading-7 whitespace-pre-wrap">
                      {m.content}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-100 bg-white">
        <div className="max-w-3xl mx-auto p-4">
          <form onSubmit={handleSubmit} className="relative">
            <div className="relative flex items-center">
              <Input
                placeholder="Message AI Agent..."
                value={input}
                onChange={handleInputChange}
                disabled={isLoading}
                className="w-full rounded-3xl border border-gray-200 bg-white pl-4 pr-12 py-3 text-gray-900 placeholder-gray-500 focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-300 resize-none shadow-sm"
              />
              <Button
                type="submit"
                disabled={isLoading || !input.trim()}
                className={`absolute right-2 w-8 h-8 rounded-full p-0 transition-colors ${
                  isLoading || !input.trim()
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
              >
                <SendIcon className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Footer text */}
            <div className="text-xs text-gray-500 text-center mt-3">
              AI Agent can make mistakes. Check important info.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};