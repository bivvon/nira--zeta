"use client";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  MessageCircle, 
  Send, 
  X, 
  Bot, 
  User, 
  Loader2,
  Sparkles,
  Globe,
  Zap
} from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

/**
 * AI Chatbot component for Nira Vault
 * 
 * Provides AI-powered assistance for cross-chain lending questions
 * and integrates with backend Gemini AI API
 */
export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm Nira AI, your cross-chain lending assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Mock API call to backend Gemini AI
      // In production, this would call: https://nira-backend.vercel.app/api/chat
      const response = await simulateAIChat(inputValue);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, I'm having trouble connecting right now. Please try again later.",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const simulateAIChat = async (userInput: string): Promise<string> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const input = userInput.toLowerCase();
    
    // Mock responses based on common questions
    if (input.includes('deposit') || input.includes('how to deposit')) {
      return "To deposit USDC, navigate to the Vaults page and select your preferred chain (Ethereum, Arbitrum, Polygon, Base, or ZetaChain). Enter the amount and confirm the transaction. Your funds will be automatically deployed across the most optimal yield strategies.";
    }
    
    if (input.includes('withdraw') || input.includes('how to withdraw')) {
      return "You can withdraw your USDC from any vault at any time. Go to the Vaults page, select the vault you want to withdraw from, enter the amount, and confirm. Withdrawals are processed within a few minutes.";
    }
    
    if (input.includes('apy') || input.includes('yield') || input.includes('earn')) {
      return "Current APY varies by chain and strategy, typically ranging from 8-15%. ZetaChain vaults often offer higher yields due to cross-chain arbitrage opportunities. You can view real-time APY on the Cross-Chain Dashboard.";
    }
    
    if (input.includes('chain') || input.includes('blockchain') || input.includes('supported')) {
      return "Nira Vault supports USDC deposits from Ethereum, Arbitrum, Polygon, Base, and ZetaChain. Each chain offers different yield opportunities and gas costs. ZetaChain provides seamless cross-chain interoperability.";
    }
    
    if (input.includes('risk') || input.includes('safe') || input.includes('security')) {
      return "Nira Vault uses ZetaChain's Universal Smart Contracts which are audited and secure. Your funds are deployed across diversified strategies to minimize risk. We also maintain insurance coverage for additional protection.";
    }
    
    if (input.includes('optimize') || input.includes('ai') || input.includes('recommendation')) {
      return "Our AI optimization feature analyzes your portfolio across all chains and suggests rebalancing for maximum yields. You can access this on the Cross-Chain Dashboard. The AI considers gas costs, APY differences, and market conditions.";
    }
    
    if (input.includes('gas') || input.includes('fee') || input.includes('cost')) {
      return "Gas fees vary by chain. Ethereum typically has higher fees, while Arbitrum and Polygon offer lower costs. ZetaChain transactions are optimized for cost efficiency. You can view estimated gas costs before confirming transactions.";
    }
    
    return "I'm here to help with any questions about cross-chain lending, yield farming, or Nira Vault features. Feel free to ask about deposits, withdrawals, APY, supported chains, or portfolio optimization!";
  };

  const quickQuestions = [
    "How do I deposit USDC?",
    "What's the current APY?",
    "Which chains are supported?",
    "How does AI optimization work?"
  ];

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
    // Auto-send the quick question
    setTimeout(() => {
      setInputValue(question);
      handleSendMessage();
    }, 100);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-nira-gradient hover:opacity-90 text-white shadow-lg z-50 nira-glow"
        size="icon"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-card border border-border rounded-lg shadow-xl z-40 flex flex-col">
          {/* Header */}
          <CardHeader className="pb-3 border-b border-border">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bot className="w-5 h-5 text-primary" />
              Nira AI Assistant
              <Sparkles className="w-4 h-4 text-secondary" />
            </CardTitle>
          </CardHeader>

          {/* Messages */}
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-muted text-foreground'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {message.sender === 'bot' && (
                      <Bot className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    )}
                    <div className="text-sm">{message.text}</div>
                    {message.sender === 'user' && (
                      <User className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </CardContent>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-1">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="text-xs h-7 px-2"
                    onClick={() => handleQuickQuestion(question)}
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about cross-chain lending..."
                className="flex-1"
                disabled={isLoading}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                size="icon"
                className="bg-primary hover:bg-primary-600"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
