'use client';

import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User, ChevronUp, ChevronDown } from 'lucide-react';
import { getCurrentDateTime, getRelativeTimeDescription, getTimeBasedGreeting } from '@/lib/dateTimeUtils';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'suggestion' | 'help';
}

interface QuickAction {
  label: string;
  action: string;
  description: string;
}

const GEMINI_API_KEY = "AIzaSyDL8x-DrPVjKzzG35w9Ngdmvm2wPrm7XCQ";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const quickActions: QuickAction[] = [
    {
      label: "Register for Workshop",
      action: "How do I register for the workshop?",
      description: "Get step-by-step registration guide"
    },
    {
      label: "Payment Help",
      action: "I need help with payment",
      description: "Payment issues and solutions"
    },
    {
      label: "Workshop Details",
      action: "Tell me about the workshop",
      description: "Complete workshop information"
    },
    {
      label: "Certificate Info",
      action: "Will I get a certificate?",
      description: "Certification details"
    }
  ];

  const websiteContext = `
You are a friendly and knowledgeable assistant for Level 360 - Skill to Agency Blueprint Workshop. You have complete knowledge about the workshop and website.

IMPORTANT: Always provide specific, helpful answers based on the information below. Never give generic responses.

WORKSHOP DETAILS:
- Name: Level 360 - Skill to Agency Blueprint Workshop
- Schedule: Every Sunday at 10:30 AM IST
- Duration: 1+ hours 
- Format: 100% Live (not recorded)
- Price: ₹15 (special offer, regular price ₹1499)
- Certificate: Yes, certified by Level 360 co-founders Saketh & Ashrith

WHAT YOU'LL LEARN:
- How to convert your skills into a profitable business quickly
- Work 10x faster using cutting-edge technology
- Build your dream business in days, not years
- Monetize your skills effectively
- Turn imagination into reality
- Join a community of ambitious professionals

MENTORS:
- Saketh Muthyapuwar: AIML Specialist from Institute of Aeronautical Engineering
- Ashrith Sai: Mechanical Engineer from Institute of Aeronautical Engineering

REGISTRATION PROCESS:
1. Click "Register Now" button
2. Fill the registration form
3. Complete payment of ₹15
4. Receive confirmation email
5. Join live workshop on Sunday 10:30 AM

NEXT WORKSHOP DATE:
- Every Sunday at 10:30 AM
- If today is Sunday, next workshop is today at 10:30 AM
- Otherwise, next workshop is the coming Sunday at 10:30 AM

BENEFITS:
- Learn to monetize your skills
- Build business with cutting-edge tech
- Join ambitious professional community
- Get certified by industry experts
- Lifetime access to workshop materials

CONTACT:
- Email: level360@gmail.com
- Phone: +91 83411 26169

WEBSITE NAVIGATION:
- Home: Main landing page with all details
- Register: Registration form
- Payment: Payment processing
- Payment Success: Confirmation page
- Admin: Admin dashboard

When users ask questions, provide specific, detailed answers based on this information. If they introduce themselves, greet them personally. Always be encouraging and helpful.
`;

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: Message = {
        id: '1',
        content: "Hi! I'm your Level 360 assistant. I'm here to help you navigate the website and answer any questions about the workshop. What would you like to know?",
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (message: string, isQuickAction = false) => {
    if (!message.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: message,
      sender: 'user',
      timestamp: new Date(),
      type: isQuickAction ? 'suggestion' : 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `${websiteContext}\n\nUser Question: ${message}\n\nProvide a helpful, specific response based on the website context. Keep it concise but informative.`
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          }
        }),
      });

      const data = await response.json();
      const botResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || 
        "I'm here to help! Could you please rephrase your question or let me know what specific information you need?";

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponse,
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I apologize, I'm having trouble connecting. Please try again or contact us at level360@gmail.com for immediate assistance.",
        sender: 'bot',
        timestamp: new Date(),
        type: 'help'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (action: string) => {
    sendMessage(action, true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputMessage);
  };

  return (
    <>
      {/* Chat Widget Button */}
          <div className="fixed bottom-6 right-6 z-50">
            {!isOpen && (
              <Button
                onClick={() => setIsOpen(true)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full p-5 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
              >
                <MessageCircle className="w-8 h-8" />
              </Button>
            )}
          </div>

      {/* Chat Window */}
      {isOpen && (
        <div className={cn(
          "fixed bottom-4 right-4 z-50 transition-all duration-300 max-w-full",
          isMinimized ? "w-[calc(100%-2rem)] max-w-[320px] h-14" : "w-[calc(100%-2rem)] max-w-[320px] sm:w-80 sm:max-w-none md:w-96 h-[400px] sm:h-96 md:h-[500px]"
        )}>
          <Card className="h-full flex flex-col shadow-2xl border-0">
            {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3 flex items-center justify-between mt-0">
          <div className="flex items-center space-x-2">
            <Bot className="w-6 h-6 flex-shrink-0" />
            <span className="font-semibold text-sm truncate">Level 360 Assistant</span>
          </div>
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="text-white hover:text-white/80 p-1 h-auto"
                >
                  {isMinimized ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:text-white/80 p-1 h-auto"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Quick Actions */}
                <div className="bg-gray-50 p-2 border-b">
                  <p className="text-xs text-gray-600 mb-2 px-2">Quick help:</p>
                  <div className="flex flex-wrap gap-1">
                    {quickActions.slice(0, 3).map((action, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickAction(action.action)}
                        className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full hover:bg-purple-200 transition-colors"
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4" ref={scrollAreaRef}>
                  <div className="space-y-3">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={cn(
                          "flex items-start space-x-2",
                          message.sender === 'user' ? "justify-end" : "justify-start"
                        )}
                      >
                        {message.sender === 'bot' && (
                          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                            <Bot className="w-3 h-3 text-white" />
                          </div>
                        )}
                        <div
                          className={cn(
                            "max-w-[70%] rounded-lg px-3 py-2 text-sm",
                            message.sender === 'user'
                              ? "bg-purple-600 text-white"
                              : "bg-gray-100 text-gray-800"
                          )}
                        >
                          <p className="whitespace-pre-wrap">{message.content}</p>
                          <p className="text-xs opacity-70 mt-1">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                        {message.sender === 'user' && (
                          <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0">
                            <User className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                          <Bot className="w-3 h-3 text-white" />
                        </div>
                        <div className="bg-gray-100 rounded-lg px-3 py-2">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Input */}
                <form onSubmit={handleSubmit} className="p-3 border-t">
                  <div className="flex items-center space-x-2">
                    <Input
                      type="text"
                      placeholder="Ask anything about Level 360..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      className="flex-1 text-sm"
                      disabled={isLoading}
                    />
                    <Button
                      type="submit"
                      size="sm"
                      disabled={isLoading || !inputMessage.trim()}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </form>
              </>
            )}
          </Card>
        </div>
      )}
    </>
  );
}
