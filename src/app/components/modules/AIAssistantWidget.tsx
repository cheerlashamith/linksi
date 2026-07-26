import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, Bot, Maximize2, Paperclip } from 'lucide-react';
import { Card } from '../ui/Card';
import { useAuth } from '../../contexts/AuthContext';

export const AIAssistantWidget = () => {
  const { user } = useAuth();
  
  const getSuggestions = (role: string | undefined) => {
    switch (role) {
      case 'student':
        return ['Match jobs to my skills', 'Review my resume', 'Find internships', 'Mock interview', 'Salary insights'];
      case 'tpo':
        return ['Find top recruiters', 'Student placement stats', 'Schedule placement drive', 'Identify skill gaps', 'Automated outreach'];
      case 'trainer':
        return ['Suggest training modules', 'View student progress', 'Latest industry skills', 'Create assessments', 'Review batch performance'];
      case 'hod':
        return ['Department performance', 'Curriculum vs Industry', 'Alumni placement stats', 'Top performing students', 'Identify focus areas'];
      default:
        return ['How can you help?', 'Show features'];
    }
  };
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: string, text: string}[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    const handleToggle = () => setIsOpen(prev => !prev);
    window.addEventListener('open-ai-assistant', handleOpen);
    window.addEventListener('toggle-ai-assistant', handleToggle);
    return () => {
      window.removeEventListener('open-ai-assistant', handleOpen);
      window.removeEventListener('toggle-ai-assistant', handleToggle);
    };
  }, []);

  useEffect(() => {
    let initialMessage = '';
    
    switch (user?.role) {
      case 'student':
        initialMessage = 'Hi there! I am your career AI assistant. I found some highly relevant jobs on LinkedIn through my AI search which have a 95% success rate for candidates with your exact skill set. Want me to show them to you?';
        break;
      case 'tpo':
        initialMessage = 'Hello! I am your Placement AI. I have run an AI search across LinkedIn and identified 15 top recruiters actively seeking the skills your current batch possesses. Shall we begin scheduling placement drives with a 95% targeted success rate?';
        break;
      case 'trainer':
        initialMessage = 'Hi! I am your Training AI. By analyzing the latest LinkedIn hiring trends, I noticed a few skill gaps in your current batch. I have prepared tailored training modules that can boost their placement success rate to 95%. Would you like to review them?';
        break;
      case 'hod':
        initialMessage = 'Welcome! I am your Department AI. I have compiled a predictive analysis comparing your department\'s performance against real-time LinkedIn industry demands. Our data suggests a few strategic tweaks could push your placement success rate to 95%. Shall we dive in?';
        break;
      default:
        initialMessage = 'Hi there! I am your AI assistant. How can I help you today?';
    }
    
    setMessages([{ role: 'ai', text: initialMessage }]);
  }, [user?.role]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', text: input }]);
    setInput('');
    setTimeout(() => {
      let aiResponse = 'I am currently processing your request through our AI models. More actionable insights will be available shortly!';
      if (user?.role === 'student') aiResponse = 'Excellent! I am fetching the application links from LinkedIn and tailoring your resume to match the job descriptions. Stand by!';
      if (user?.role === 'tpo') aiResponse = 'Great. I am generating automated outreach emails to these recruiters referencing our top-performing students. Sending previews to your inbox now.';
      if (user?.role === 'trainer') aiResponse = 'Understood. I am adding these specialized training modules to your dashboard. You can assign them to the batch immediately.';
      if (user?.role === 'hod') aiResponse = 'Generating the department comparative report now. I will highlight the specific curriculum adjustments needed to meet these industry trends.';
      
      setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    }, 1000);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-16 right-0 sm:right-4 bottom-4 z-[9999] w-full sm:w-[450px] flex flex-col"
          >
            <Card className="flex-1 flex flex-col overflow-hidden shadow-2xl border-0 rounded-none sm:rounded-2xl bg-[#FDFBF9]">
              {/* Header */}
              <div className="bg-[#7c1933] p-4 flex items-start justify-between text-white flex-shrink-0 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg leading-tight">SASI AI Assistant</h3>
                    <div className="flex items-center gap-1.5 mt-1">
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <p className="text-xs text-white/80 font-medium">Online · Powered by Kumuda</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 relative z-10">
                  <button className="hover:bg-white/10 p-2 rounded-xl transition-colors bg-white/5">
                    <Maximize2 className="w-4 h-4 text-white/90" />
                  </button>
                  <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-xl transition-colors bg-white/5">
                    <X className="w-4 h-4 text-white/90" />
                  </button>
                </div>
              </div>
              
              {/* Preset Pills */}
              <div className="flex flex-wrap gap-2 p-4 bg-[#FDFBF9] flex-shrink-0 border-b border-gray-100">
                {getSuggestions(user?.role).map((pill, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setInput(pill)}
                    className="px-3 py-1.5 rounded-full border border-[#7c1933]/30 text-[#7c1933] text-sm font-medium hover:bg-[#7c1933]/5 transition-colors bg-white shadow-sm"
                  >
                    {pill}
                  </button>
                ))}
              </div>

              {/* Chat Body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-[#FDFBF9]">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} group`}>
                    {msg.role !== 'user' && (
                      <div className="w-8 h-8 rounded-xl bg-[#7c1933] flex items-center justify-center flex-shrink-0 mt-auto mr-2 shadow-md z-10">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div 
                      className={`max-w-[75%] p-4 rounded-2xl text-[15px] shadow-sm relative ${
                        msg.role === 'user' 
                          ? 'bg-[#7c1933] text-white rounded-br-sm' 
                          : 'bg-white text-gray-800 rounded-bl-sm border border-gray-100 shadow-md'
                      }`}
                    >
                      {msg.role !== 'user' ? (
                        <div>
                          <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
                          <span className="text-[10px] text-gray-400 absolute bottom-1 right-3 mt-1 block text-right">11:27 PM</span>
                        </div>
                      ) : (
                        <div>
                          <p className="leading-relaxed">{msg.text}</p>
                          <span className="text-[10px] text-white/70 absolute bottom-1 right-3 mt-1 block text-right">11:28 PM</span>
                        </div>
                      )}
                    </div>
                    {msg.role === 'user' && (
                      <div className="w-8 h-8 rounded-full bg-[#E2E8F0] flex items-center justify-center flex-shrink-0 mt-auto ml-2 shadow-sm z-10">
                        <span className="text-xs font-bold text-gray-600">{user?.name?.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'RS'}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              {/* Input Area */}
              <div className="p-4 bg-[#FDFBF9] flex-shrink-0">
                <div className="relative flex items-center bg-white border border-gray-200 rounded-2xl shadow-sm focus-within:border-[#7c1933]/50 focus-within:ring-2 focus-within:ring-[#7c1933]/10 transition-all p-1">
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask me anything... (Shift+Enter for new line)"
                    className="flex-1 bg-transparent border-none focus:ring-0 text-[15px] py-3 placeholder:text-gray-400"
                  />
                  <button 
                    onClick={handleSend}
                    className="p-2 text-gray-300 hover:text-[#7c1933] transition-colors mr-1"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-center text-[11px] text-gray-400 mt-3 font-medium">
                  SASI AI may produce inaccurate info • Always verify with official records
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
