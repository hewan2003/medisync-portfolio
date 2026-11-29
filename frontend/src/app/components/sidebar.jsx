"use client";
import { API_BASE_URL } from "@/lib/api";

import { useState } from 'react';

export default function Sidebar({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    setIsLoading(true);

    // Create user message with unique ID
    const userMessageId = Date.now();
    const newUserMessage = {
      id: userMessageId,
      type: 'user',
      content: userMessage,
      timestamp: new Date()
    };
    
    // Add user message to chat immediately
    setMessages(prev => [...prev, newUserMessage]);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();

      if (response.ok) {
        // Add AI response to chat
        const aiMessage = {
          id: userMessageId + 1, // Use userMessageId + 1 for consistency
          type: 'ai',
          content: data.response,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        console.error('API Error:', data);
        // Add error message
        const errorMessage = {
          id: userMessageId + 1,
          type: 'error',
          content: data.detail || data.error || 'Sorry, something went wrong. Please try again.',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error('Network Error:', error);
      const errorMessage = {
        id: userMessageId + 1,
        type: 'error',
        content: 'Failed to send message. Please check your connection and make sure the backend is running.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleQuickAction = async (action) => {
    setInputValue(action);
    // Optionally auto-send quick actions
    // setTimeout(() => sendMessage(), 100);
  };

  return (
    <>
      {/* Toggle Button */}
      
      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 right-0 w-80 h-full bg-black text-white
          transform transition-transform duration-300 ease-in-out z-40
          ${isOpen ? " translate-x-0" : "translate-x-full"}
          overflow-y-auto flex flex-col
        `}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-700 flex-shrink-0">
          <h2 className="text-xl font-bold text-white">Copilot</h2>
          <p className="text-sm text-gray-400 mt-1">AI Assistant</p>
        </div>

        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="space-y-3">
              <div className="bg-black p-3 rounded-lg">
                <p className="text-sm text-gray-300">👋 Hi! I'm your AI assistant. How can I help you today?</p>
              </div>
              
              {/* Quick Actions */}
              <div className="space-y-2">
                <p className="text-xs text-gray-400 uppercase tracking-wide">Quick Actions</p>
                <button 
                  onClick={() => handleQuickAction("Create a summary of the current page")}
                  className="w-full text-left p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-sm"
                >
                  🔍 Create a summary
                </button>
                <button 
                  onClick={() => handleQuickAction("Monitor industry news")}
                  className="w-full text-left p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-sm"
                >
                  📊 Health Monitor
                </button>
                <button 
                  onClick={() => handleQuickAction("Help me write out of office replies")}
                  className="w-full text-left p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-sm"
                >
                  ✈️ Out of office replies
                </button>
              </div>
            </div>
          ) : (
            // Chat Messages
            <>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`
                      max-w-[85%] p-3 rounded-lg text-sm break-words
                      ${message.type === 'user' 
                        ? 'bg-blue-600 text-white ml-4' 
                        : message.type === 'error'
                        ? 'bg-red-600 text-white mr-4'
                        : 'bg-gray-800 text-gray-100 mr-4'
                      }
                    `}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              
              {/* Loading indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-800 text-gray-100 p-3 rounded-lg text-sm mr-4">
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                      <span>AI is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Chat Input - Fixed at bottom */}
        <div className="p-4 border-t border-gray-700 flex-shrink-0">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything..."
              disabled={isLoading}
              className="flex-1 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 disabled:opacity-50"
            />
            <button 
              onClick={sendMessage}
              disabled={!inputValue.trim() || isLoading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm transition-colors"
            >
              Send
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}