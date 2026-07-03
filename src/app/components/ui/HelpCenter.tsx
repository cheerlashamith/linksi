import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HelpCircle, 
  X, 
  Search, 
  Book, 
  MessageCircle, 
  Mail,
  ChevronRight,
  CheckCircle,
  Play
} from 'lucide-react';
import { Button } from './Button';
import { Input } from './Input';
import { Card } from './Card';

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQ[] = [
  {
    category: 'Getting Started',
    question: 'How do I update my profile?',
    answer: 'Navigate to the Profile section from the sidebar, click Edit Profile, make your changes, and click Save. Your profile will be updated instantly.'
  },
  {
    category: 'Getting Started',
    question: 'How do I apply for jobs?',
    answer: 'Go to the Jobs section, browse available positions, click on a job you\'re interested in, and click the Apply button. Make sure your resume is up to date!'
  },
  {
    category: 'Applications',
    question: 'How can I track my applications?',
    answer: 'Use the Application Tracker (Kanban board) to see all your applications organized by stage: Applied, Screening, Interview, and Offer.'
  },
  {
    category: 'Applications',
    question: 'Can I withdraw an application?',
    answer: 'Yes, go to Application Tracker, find the application you want to withdraw, click the menu button, and select Delete.'
  },
  {
    category: 'Resume',
    question: 'How does the AI Resume Builder work?',
    answer: 'The AI Resume Builder analyzes your profile and creates an ATS-friendly resume. It provides suggestions for improvement and gives you a score based on industry standards.'
  },
  {
    category: 'Messages',
    question: 'How do I message an admin?',
    answer: 'Go to the Messages/Notifications section, click Compose, select an admin from the list, and send your message. You\'ll get a response within 24 hours.'
  },
  {
    category: 'Technical',
    question: 'What browsers are supported?',
    answer: 'Linksi works best on Chrome, Firefox, Safari, and Edge (latest versions). Make sure JavaScript is enabled for full functionality.'
  },
  {
    category: 'Technical',
    question: 'How do I enable dark mode?',
    answer: 'Click the theme toggle button in the navigation bar to switch between light and dark modes. Your preference will be saved automatically.'
  },
];

export const HelpCenter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(faqs.map(faq => faq.category)))];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* Help Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-[9996] w-14 h-14 bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-hover))] text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
        title="Help & Support"
        aria-label="Open Help Center"
      >
        <HelpCircle className="w-6 h-6" />
      </button>

      {/* Help Center Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9997]"
              onClick={() => setIsOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="fixed right-0 top-0 bottom-0 w-full md:w-[480px] bg-[rgb(var(--color-surface))] shadow-2xl z-[9998] overflow-y-auto"
            >
              <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-[rgb(var(--color-text-primary))] mb-2">
                      Help Center
                    </h2>
                  </div>
                  <Button
                    variant="ghost"
                    onClick={() => setIsOpen(false)}
                    className="flex-shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* Search - Moved to top */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for help..."
                    className="pl-10"
                  />
                </div>

                {/* Quick Actions - Right after search */}
                <div className="grid grid-cols-3 gap-3">
                  <button className="p-4 bg-[rgb(var(--color-border-subtle))] hover:bg-[rgb(var(--color-primary)/0.1)] rounded-xl transition-colors group">
                    <Book className="w-6 h-6 text-[rgb(var(--color-primary))] mx-auto mb-2" />
                    <p className="text-xs font-bold text-[rgb(var(--color-text-primary))]">Docs</p>
                  </button>
                  <button className="p-4 bg-[rgb(var(--color-border-subtle))] hover:bg-[rgb(var(--color-primary)/0.1)] rounded-xl transition-colors group">
                    <Play className="w-6 h-6 text-[rgb(var(--color-primary))] mx-auto mb-2" />
                    <p className="text-xs font-bold text-[rgb(var(--color-text-primary))]">Videos</p>
                  </button>
                  <button className="p-4 bg-[rgb(var(--color-border-subtle))] hover:bg-[rgb(var(--color-primary)/0.1)] rounded-xl transition-colors group">
                    <MessageCircle className="w-6 h-6 text-[rgb(var(--color-primary))] mx-auto mb-2" />
                    <p className="text-xs font-bold text-[rgb(var(--color-text-primary))]">Chat</p>
                  </button>
                </div>
                
                {/* Subtitle after search and quick actions */}
                <p className="text-sm text-[rgb(var(--color-text-secondary))] text-center">
                  Find answers and get support
                </p>

                {/* Category Filter */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                        selectedCategory === category
                          ? 'bg-[rgb(var(--color-primary))] text-white'
                          : 'bg-[rgb(var(--color-border-subtle))] text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-primary)/0.1)]'
                      }`}
                    >
                      {category === 'all' ? 'All' : category}
                    </button>
                  ))}
                </div>

                {/* FAQs */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[rgb(var(--color-text-tertiary))]">
                    Frequently Asked Questions
                  </h3>
                  {filteredFAQs.length === 0 ? (
                    <div className="text-center py-12">
                      <Search className="w-12 h-12 text-[rgb(var(--color-text-tertiary))] mx-auto mb-3 opacity-50" />
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                        No results found. Try different keywords.
                      </p>
                    </div>
                  ) : (
                    filteredFAQs.map((faq, index) => (
                      <Card key={index} className="p-4">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-sm text-[rgb(var(--color-text-primary))] mb-2">
                              {faq.question}
                            </h4>
                            <p className="text-xs text-[rgb(var(--color-text-secondary))] leading-relaxed">
                              {faq.answer}
                            </p>
                            <p className="text-[10px] text-[rgb(var(--color-text-tertiary))] mt-2">
                              Category: {faq.category}
                            </p>
                          </div>
                        </div>
                      </Card>
                    ))
                  )}
                </div>

                {/* Contact Support */}
                <Card className="p-6 bg-gradient-to-br from-[#FDF2F4] to-[#FDF2F4] dark:from-[#C8102E]/10 dark:to-[#C8102E]/10 border-[rgb(var(--color-primary)/0.2)]">
                  <div className="text-center">
                    <Mail className="w-12 h-12 text-[rgb(var(--color-primary))] mx-auto mb-3" />
                    <h3 className="font-bold text-[rgb(var(--color-text-primary))] mb-2">
                      Still need help?
                    </h3>
                    <p className="text-xs text-[rgb(var(--color-text-secondary))] mb-4">
                      Our support team is here to assist you
                    </p>
                    <Button variant="primary" className="w-full">
                      Contact Support
                    </Button>
                  </div>
                </Card>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};