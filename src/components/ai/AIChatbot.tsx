'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles, TrendingUp, HelpCircle, BarChart3, Coins } from 'lucide-react';
import { ChatMessage } from '@/lib/types';

const suggestions = [
  { icon: TrendingUp, text: 'Should I buy Bitcoin?', color: 'text-gold' },
  { icon: BarChart3, text: 'Analyze Solana', color: 'text-blue-400' },
  { icon: HelpCircle, text: 'Explain staking', color: 'text-green-400' },
  { icon: Coins, text: 'Predict trends', color: 'text-purple-400' },
];

const aiResponses: Record<string, string> = {
  'should i buy bitcoin': "Based on current market analysis, Bitcoin is showing strong support at $65K with resistance at $72K. The MACD indicates bullish momentum, RSI is at 58 (neutral), and institutional inflows remain strong. However, always DYOR and never invest more than you can afford to lose. Would you like me to analyze a specific price target?",
  'analyze solana': "Solana (SOL) is currently trading at $142.56 with a 5.67% gain in 24h. The network is showing exceptional strength with $10B+ TVL in DeFi, active addresses at all-time highs, and strong developer activity. Key support at $135, resistance at $155. The ecosystem growth is outpacing most competitors.",
  'explain staking': "Staking is the process of locking up your cryptocurrencies to support a blockchain network's operations (like validating transactions). In return, you earn rewards, typically 5-20% APY. It's like earning interest on a savings account, but for crypto. Popular staking coins include Ethereum, Solana, and Cardano.",
  'predict trends': "Market sentiment is currently bullish with a Fear & Greed Index of 72 (Greed). Key trends to watch: 1) Bitcoin ETF inflows at record highs, 2) Ethereum Layer 2 adoption accelerating, 3) AI + Crypto convergence, 4) Regulatory clarity improving. Short-term caution advised due to overbought conditions in some sectors.",
};

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '0', role: 'assistant', content: "Hello! I'm your AI crypto analyst. Ask me anything about the market!", timestamp: Date.now() },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    const userMessage: ChatMessage = { id: Date.now().toString(), role: 'user', content: text, timestamp: Date.now() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let response = "I'm analyzing the market data for you. Based on current trends, I'd recommend monitoring the key support levels. Is there a specific coin or metric you'd like me to analyze in more detail?";
      
      for (const [key, value] of Object.entries(aiResponses)) {
        if (lowerText.includes(key)) {
          response = value;
          break;
        }
      }

      const aiMessage: ChatMessage = { id: (Date.now() + 1).toString(), role: 'assistant', content: response, timestamp: Date.now() };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-[380px] h-[560px] glass rounded-2xl border border-white/10 shadow-2xl shadow-gold/10 flex flex-col z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                  <Bot size={18} className="text-dark" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">AI Analyst</h3>
                  <p className="text-xs text-muted">Powered by CryptoBase AI</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-lg hover:bg-white/5 text-muted hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${msg.role === 'user' ? 'bg-gold/20 border border-gold/10 text-white' : 'bg-white/5 text-white/90'}`}>
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white/5 rounded-2xl px-4 py-3">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 bg-gold/60 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                      <span className="w-2 h-2 bg-gold/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <span className="w-2 h-2 bg-gold/60 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                    </div>
                  </div>
                </motion.div>
              )}
              {messages.length === 1 && (
                <div className="pt-4">
                  <p className="text-xs text-muted mb-3 text-center">Suggestions</p>
                  <div className="grid grid-cols-1 gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s.text}
                        onClick={() => handleSend(s.text)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm text-left text-muted hover:text-white transition-all"
                      >
                        <s.icon size={16} className={s.color} />
                        {s.text}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-white/5">
              <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-2.5">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                  placeholder="Ask about any crypto..."
                  className="flex-1 bg-transparent text-sm text-white placeholder-muted focus:outline-none"
                />
                <button onClick={() => handleSend(input)} className="p-1.5 rounded-lg text-gold hover:bg-gold/10 transition-colors">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-gold to-gold-dark shadow-lg shadow-gold/20 flex items-center justify-center text-dark hover:shadow-xl hover:shadow-gold/30 transition-all"
      >
        {isOpen ? <X size={24} /> : <Bot size={24} />}
      </motion.button>
    </>
  );
}
