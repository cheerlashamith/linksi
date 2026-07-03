import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  Stars, 
  TrendingUp,
  Sparkles,
  Calendar,
  Video,
  Newspaper,
  Lightbulb,
  Rocket,
  Trophy,
  Users,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Play,
  Clock,
  MapPin,
  ArrowRight,
  Zap
} from 'lucide-react';
import { Card } from '../ui/Card';

interface ExploreModule {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  gradient: string;
  badge?: string;
}

interface ExploreDashboardProps {
  onNavigate: (moduleId: string) => void;
  userRole: 'student' | 'company' | 'admin';
}

export const ExploreDashboard: React.FC<ExploreDashboardProps> = ({ onNavigate, userRole }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Define all modules
  const allModules: ExploreModule[] = [
    {
      id: 'resume',
      title: 'AI Resume Builder',
      description: 'Create professional resumes with AI-powered suggestions and templates',
      icon: FileText,
      color: 'rgb(var(--color-primary))',
      gradient: 'from-blue-500/10 to-blue-500/5',
      badge: 'Tools'
    },
    {
      id: 'placement',
      title: 'Analytics Dashboard',
      description: 'Deep dive into placement statistics and career trends',
      icon: TrendingUp,
      color: 'rgb(var(--color-success))',
      gradient: 'from-green-500/10 to-green-500/5',
      badge: 'Analytics'
    },
    {
      id: 'ai-tools',
      title: 'AI Tools Suite',
      description: 'Smart automation tools for career development',
      icon: Sparkles,
      color: 'rgb(var(--color-warning))',
      gradient: 'from-[#C8102E]/10 to-[#C8102E]/5',
      badge: 'AI Tools'
    }
  ];

  // Filter modules based on user role
  const exploreModules = allModules.filter(module => {
    if (userRole === 'admin') {
      // Admin: Remove AI Resume Builder
      return module.id !== 'resume';
    }
    // Student: Show all modules
    return true;
  });

  const techPosts = [
    {
      id: 1,
      author: 'Tech Innovators Hub',
      avatar: '🚀',
      time: '2 hours ago',
      content: 'The future of AI in recruitment is here! Machine learning algorithms are now capable of predicting job fit with 94% accuracy. Are you ready for the next generation of hiring? #AIRecruiting #FutureTech',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
      likes: 234,
      comments: 45,
      shares: 12,
      trending: true
    },
    {
      id: 2,
      author: 'Career Growth Academy',
      avatar: '💼',
      time: '5 hours ago',
      content: 'Just launched our new series on "Tech Skills for 2025"! Learn about quantum computing, edge AI, and Web3 development. First episode drops tomorrow! 🎯',
      likes: 189,
      comments: 32,
      shares: 8,
      trending: false
    },
    {
      id: 3,
      author: 'Innovation Weekly',
      avatar: '💡',
      time: '1 day ago',
      content: 'Breaking: Major tech companies are now offering 4-day work weeks and hybrid models as standard. The workplace revolution is real! What\'s your take? 🌟',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
      likes: 567,
      comments: 89,
      shares: 34,
      trending: true
    }
  ];

  const liveEvents = [
    {
      id: 1,
      title: 'AI & Machine Learning Summit 2025',
      host: 'Tech Pioneers',
      type: 'Virtual Conference',
      date: 'Today, 3:00 PM',
      attendees: 1234,
      isLive: true,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80'
    },
    {
      id: 2,
      title: 'Career Growth Masterclass',
      host: 'Industry Leaders',
      type: 'Workshop',
      date: 'Tomorrow, 10:00 AM',
      attendees: 456,
      isLive: false,
      image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=400&q=80'
    },
    {
      id: 3,
      title: 'Startup Pitch Competition',
      host: 'Venture Hub',
      type: 'Competition',
      date: 'Jan 28, 2:00 PM',
      attendees: 789,
      isLive: false,
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&q=80'
    }
  ];

  const filters = [
    { id: 'all', label: 'All', icon: Zap },
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'tools', label: 'Tools', icon: Sparkles }
  ];

  return (
    <div className="space-y-8">
      {/* Top Dashboard - Quick Navigation Tabs */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] p-4"
      >
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex items-center gap-2 mr-4">
            <Rocket className="w-5 h-5 text-[#C8102E]" />
            <h3 className="font-semibold text-[rgb(var(--color-text-primary))] whitespace-nowrap">
              Quick Access:
            </h3>
          </div>
          {exploreModules.map((module) => {
            const Icon = module.icon;
            return (
              <motion.button
                key={module.id}
                onClick={() => onNavigate(module.id)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[rgb(var(--color-background))] border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary)/0.05)] transition-all whitespace-nowrap group"
                style={{ 
                  borderColor: `${module.color}20`
                }}
              >
                <Icon 
                  className="w-4 h-4 transition-colors" 
                  style={{ color: module.color }}
                />
                <span className="text-sm font-medium text-[rgb(var(--color-text-primary))] group-hover:text-[rgb(var(--color-primary))]">
                  {module.title}
                </span>
                {module.badge && (
                  <span 
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ 
                      backgroundColor: `${module.color}15`,
                      color: module.color 
                    }}
                  >
                    {module.badge}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#C8102E]/20 to-[#9B0020]/20 mb-4">
          <Rocket className="w-8 h-8 text-[#C8102E]" />
        </div>
        <h1 className="mb-3">Explore Tech Hub</h1>
        <p className="text-lg text-[rgb(var(--color-text-secondary))]">
          Discover tools, events, trends, and insights to accelerate your career
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center justify-center gap-3 flex-wrap"
      >
        {filters.map((filter) => {
          const Icon = filter.icon;
          return (
            <motion.button
              key={filter.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedFilter(filter.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl border transition-all ${
                selectedFilter === filter.id
                  ? 'bg-[rgb(var(--color-primary))] text-white border-[rgb(var(--color-primary))]'
                  : 'bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="font-medium">{filter.label}</span>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Column - Tools & Modules */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">
            Featured Tools
          </h3>
          
          {exploreModules.map((module, index) => {
            const Icon = module.icon;
            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ x: 4, scale: 1.02 }}
                className="group cursor-pointer"
                onClick={() => onNavigate(module.id)}
              >
                <Card className="relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${module.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
                  
                  <div className="relative p-5">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${module.color}15`, color: module.color }}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        {module.badge && (
                          <span className="text-xs px-2 py-1 rounded-full bg-[rgb(var(--color-border-subtle))] text-[rgb(var(--color-text-tertiary))] whitespace-nowrap">
                            {module.badge}
                          </span>
                        )}
                      </div>
                      <div>
                        <h4 className="font-semibold text-[rgb(var(--color-text-primary))] group-hover:text-[rgb(var(--color-primary))] transition-colors mb-2">
                          {module.title}
                        </h4>
                        <p className="text-sm text-[rgb(var(--color-text-secondary))] line-clamp-2">
                          {module.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-primary))] font-medium group-hover:gap-3 transition-all">
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Center Column - Posts Feed */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">
              Tech Feed
            </h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="text-sm text-[rgb(var(--color-primary))] font-medium"
            >
              See All
            </motion.button>
          </div>

          {techPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Card className="overflow-hidden">
                <div className="p-6">
                  {/* Post Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl">
                        {post.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold text-[rgb(var(--color-text-primary))]">
                          {post.author}
                        </h4>
                        <p className="text-sm text-[rgb(var(--color-text-tertiary))]">
                          {post.time}
                        </p>
                      </div>
                    </div>
                    {post.trending && (
                      <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-orange-500/10 text-orange-600">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-xs font-medium">Trending</span>
                      </div>
                    )}
                  </div>

                  {/* Post Content */}
                  <p className="text-[rgb(var(--color-text-primary))] mb-4">
                    {post.content}
                  </p>

                  {/* Post Image */}
                  {post.image && (
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="mb-4 rounded-xl overflow-hidden"
                    >
                      <img
                        src={post.image}
                        alt="Post"
                        className="w-full h-64 object-cover"
                      />
                    </motion.div>
                  )}

                  {/* Engagement Stats */}
                  <div className="flex items-center gap-6 pt-4 border-t border-[rgb(var(--color-border))]">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 text-[rgb(var(--color-text-secondary))] hover:text-red-500 transition-colors"
                    >
                      <Heart className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.likes}</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 text-[rgb(var(--color-text-secondary))] hover:text-blue-500 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.comments}</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 text-[rgb(var(--color-text-secondary))] hover:text-green-500 transition-colors"
                    >
                      <Share2 className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.shares}</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="ml-auto text-[rgb(var(--color-text-secondary))] hover:text-yellow-500 transition-colors"
                    >
                      <Bookmark className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}

          {/* Live Events Section */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))] mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              Live Events & Webinars
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {liveEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="cursor-pointer"
                >
                  <Card className="overflow-hidden">
                    <div className="flex gap-4 p-4">
                      <div className="relative">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-32 h-32 rounded-xl object-cover"
                        />
                        {event.isLive && (
                          <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-full bg-red-500 text-white">
                            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                            <span className="text-xs font-bold">LIVE</span>
                          </div>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-[rgb(var(--color-text-primary))] mb-1">
                              {event.title}
                            </h4>
                            <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                              by {event.host}
                            </p>
                          </div>
                          <span className="text-xs px-3 py-1 rounded-full bg-[#C8102E]/10 text-[#C8102E] font-medium">
                            {event.type}
                          </span>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-[rgb(var(--color-text-tertiary))]">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{event.attendees.toLocaleString()} attending</span>
                          </div>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`mt-3 px-4 py-2 rounded-lg font-medium flex items-center gap-2 ${
                            event.isLive
                              ? 'bg-red-500 text-white'
                              : 'bg-[rgb(var(--color-primary))] text-white'
                          }`}
                        >
                          {event.isLive ? (
                            <>
                              <Play className="w-4 h-4" />
                              Join Now
                            </>
                          ) : (
                            <>
                              <Calendar className="w-4 h-4" />
                              Register
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};