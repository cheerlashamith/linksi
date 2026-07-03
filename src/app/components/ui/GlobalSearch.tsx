import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Clock, TrendingUp, Briefcase, Users, FileText, Building2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SearchResult {
  id: string;
  type: 'job' | 'student' | 'message' | 'company' | 'document';
  title: string;
  subtitle: string;
  action: string;
}

export const GlobalSearch: React.FC<{ onNavigate?: (module: string, id?: string) => void }> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Software Engineer Jobs',
    'Google Interview',
    'Resume Tips'
  ]);

  // Mock search data
  const allData: SearchResult[] = [
    { id: '1', type: 'job', title: 'Senior Software Engineer', subtitle: 'Google • $185K • Full-time', action: 'jobs' },
    { id: '2', type: 'job', title: 'Product Manager', subtitle: 'Microsoft • $172K • Full-time', action: 'jobs' },
    { id: '3', type: 'job', title: 'Data Scientist', subtitle: 'Amazon • $165K • Full-time', action: 'jobs' },
    { id: '4', type: 'company', title: 'Google', subtitle: '24 open positions', action: 'companies' },
    { id: '5', type: 'company', title: 'Microsoft', subtitle: '18 open positions', action: 'companies' },
    { id: '6', type: 'message', title: 'Placement Cell Admin', subtitle: 'Interview scheduled for tomorrow', action: 'notifications' },
    { id: '7', type: 'document', title: 'Resume Builder', subtitle: 'Create ATS-friendly resume', action: 'resume-builder' },
    { id: '8', type: 'document', title: 'Mock Interview', subtitle: 'Practice with AI', action: 'ai-tools' },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (query.trim()) {
      const filtered = allData.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSelect = (result: SearchResult) => {
    if (!recentSearches.includes(result.title)) {
      setRecentSearches(prev => [result.title, ...prev.slice(0, 4)]);
    }
    onNavigate?.(result.action, result.id);
    setIsOpen(false);
    setQuery('');
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'job': return Briefcase;
      case 'student': return Users;
      case 'message': return FileText;
      case 'company': return Building2;
      case 'document': return FileText;
      default: return Search;
    }
  };

  return (
    <>
      {/* Search Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-xl hover:border-[rgb(var(--color-primary))] transition-colors group"
      >
        <Search className="w-4 h-4 text-[rgb(var(--color-text-tertiary))] group-hover:text-[rgb(var(--color-primary))]" />
        <span className="text-sm text-[rgb(var(--color-text-tertiary))]">Search...</span>
        <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs bg-[rgb(var(--color-border-subtle))] rounded border border-[rgb(var(--color-border))]">
          <span>⌘</span>K
        </kbd>
      </button>

      {/* Search Modal */}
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

            {/* Search Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl z-[9998] px-4"
            >
              <div className="bg-[rgb(var(--color-surface))] rounded-2xl shadow-2xl border border-[rgb(var(--color-border))] overflow-hidden">
                {/* Search Input */}
                <div className="flex items-center gap-3 p-4 border-b border-[rgb(var(--color-border))]">
                  <Search className="w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for jobs, companies, messages..."
                    autoFocus
                    className="flex-1 bg-transparent text-[rgb(var(--color-text-primary))] placeholder:text-[rgb(var(--color-text-tertiary))] outline-none"
                  />
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 hover:bg-[rgb(var(--color-border-subtle))] rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
                  </button>
                </div>

                {/* Results */}
                <div className="max-h-[60vh] overflow-y-auto">
                  {query.trim() === '' ? (
                    // Recent Searches
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Clock className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                        <p className="text-xs font-bold text-[rgb(var(--color-text-tertiary))] uppercase tracking-wide">
                          Recent Searches
                        </p>
                      </div>
                      <div className="space-y-1">
                        {recentSearches.map((search, index) => (
                          <button
                            key={index}
                            onClick={() => setQuery(search)}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-sm text-[rgb(var(--color-text-secondary))]"
                          >
                            {search}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : results.length > 0 ? (
                    // Search Results
                    <div className="p-2">
                      {results.map((result) => {
                        const Icon = getIcon(result.type);
                        return (
                          <button
                            key={result.id}
                            onClick={() => handleSelect(result)}
                            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors group"
                          >
                            <div className="w-10 h-10 rounded-lg bg-[rgb(var(--color-primary)/0.1)] flex items-center justify-center flex-shrink-0">
                              <Icon className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                            </div>
                            <div className="flex-1 text-left min-w-0">
                              <p className="font-semibold text-sm text-[rgb(var(--color-text-primary))] truncate group-hover:text-[rgb(var(--color-primary))]">
                                {result.title}
                              </p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] truncate">
                                {result.subtitle}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    // No Results
                    <div className="p-12 text-center">
                      <Search className="w-12 h-12 text-[rgb(var(--color-text-tertiary))] mx-auto mb-3 opacity-50" />
                      <p className="text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-1">
                        No results found
                      </p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                        Try searching for something else
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between px-4 py-3 border-t border-[rgb(var(--color-border))] bg-[rgb(var(--color-border-subtle))]">
                  <div className="flex items-center gap-4 text-xs text-[rgb(var(--color-text-tertiary))]">
                    <div className="flex items-center gap-1">
                      <kbd className="px-2 py-1 bg-[rgb(var(--color-surface))] rounded border border-[rgb(var(--color-border))]">↑↓</kbd>
                      <span>Navigate</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <kbd className="px-2 py-1 bg-[rgb(var(--color-surface))] rounded border border-[rgb(var(--color-border))]">↵</kbd>
                      <span>Select</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <kbd className="px-2 py-1 bg-[rgb(var(--color-surface))] rounded border border-[rgb(var(--color-border))]">ESC</kbd>
                      <span>Close</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};