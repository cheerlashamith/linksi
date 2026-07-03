import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Briefcase, 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark,
  TrendingUp,
  Calendar,
  MapPin,
  DollarSign,
  Clock,
  Users,
  ExternalLink,
  ChevronDown,
  Filter,
  Sparkles,
  ThumbsUp,
  Send,
  MoreHorizontal,
  AlertCircle,
  Star
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';

interface CompanyPost {
  id: string;
  type: 'post' | 'internship' | 'job' | 'announcement' | 'achievement';
  company: {
    name: string;
    logo: string;
    verified: boolean;
    followers: number;
  };
  author?: {
    name: string;
    title: string;
    avatar?: string;
  };
  timestamp: string;
  content: {
    text: string;
    image?: string;
    link?: string;
  };
  jobDetails?: {
    title: string;
    location: string;
    type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract';
    salary?: string;
    deadline: string;
    applicants: number;
  };
  engagement: {
    likes: number;
    comments: number;
    shares: number;
    isLiked: boolean;
    isBookmarked: boolean;
  };
}

interface CompanyFeedProps {
  onApply?: (postId: string) => void;
}

export const CompanyFeed: React.FC<CompanyFeedProps> = ({ onApply }) => {
  const [filterType, setFilterType] = useState<'all' | 'jobs' | 'posts' | 'announcements'>('all');
  const [showComments, setShowComments] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  const [posts, setPosts] = useState<CompanyPost[]>([
    {
      id: '1',
      type: 'internship',
      company: {
        name: 'Google',
        logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=150',
        verified: true,
        followers: 28500000
      },
      author: {
        name: 'Sarah Chen',
        title: 'Engineering Recruiter',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'
      },
      timestamp: '2 hours ago',
      content: {
        text: "🚀 Exciting opportunity alert! We're looking for talented software engineering interns to join our team this summer. Work on real projects that impact billions of users worldwide!",
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800'
      },
      jobDetails: {
        title: 'Software Engineering Intern',
        location: 'Mountain View, CA (Hybrid)',
        type: 'Internship',
        salary: '$8,000 - $10,000/month',
        deadline: '2025-03-15',
        applicants: 2847
      },
      engagement: {
        likes: 1542,
        comments: 234,
        shares: 89,
        isLiked: false,
        isBookmarked: false
      }
    },
    {
      id: '2',
      type: 'announcement',
      company: {
        name: 'Microsoft',
        logo: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=150',
        verified: true,
        followers: 19800000
      },
      timestamp: '5 hours ago',
      content: {
        text: "🎉 We're thrilled to announce our new AI Research Lab opening in Seattle! We'll be hiring 50+ researchers and engineers to push the boundaries of artificial intelligence. Applications open next week.",
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
        link: 'https://careers.microsoft.com'
      },
      engagement: {
        likes: 3421,
        comments: 567,
        shares: 234,
        isLiked: true,
        isBookmarked: false
      }
    },
    {
      id: '3',
      type: 'job',
      company: {
        name: 'Amazon',
        logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=150',
        verified: true,
        followers: 31200000
      },
      author: {
        name: 'Michael Rodriguez',
        title: 'Senior Talent Acquisition Manager',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
      },
      timestamp: '1 day ago',
      content: {
        text: 'Join the team that\'s revolutionizing cloud computing! We\'re looking for passionate Full Stack Developers to build the next generation of AWS services. Competitive compensation, amazing benefits, and the opportunity to work with cutting-edge technology.',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800'
      },
      jobDetails: {
        title: 'Full Stack Developer',
        location: 'Seattle, WA / Remote',
        type: 'Full-time',
        salary: '$120k - $180k + equity',
        deadline: '2025-02-28',
        applicants: 1234
      },
      engagement: {
        likes: 892,
        comments: 156,
        shares: 67,
        isLiked: false,
        isBookmarked: true
      }
    },
    {
      id: '4',
      type: 'post',
      company: {
        name: 'Tesla',
        logo: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=150',
        verified: true,
        followers: 18900000
      },
      author: {
        name: 'Emily Watson',
        title: 'Head of Engineering',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
      },
      timestamp: '2 days ago',
      content: {
        text: "Had an incredible week with our engineering team working on autonomous driving technology. The innovation happening here is truly next-level. If you're passionate about solving hard problems and changing the world, we'd love to hear from you! 🚗⚡",
        image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800'
      },
      engagement: {
        likes: 5234,
        comments: 892,
        shares: 345,
        isLiked: true,
        isBookmarked: false
      }
    },
    {
      id: '5',
      type: 'achievement',
      company: {
        name: 'Meta',
        logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=150',
        verified: true,
        followers: 15600000
      },
      timestamp: '3 days ago',
      content: {
        text: '🏆 Proud to share that Meta has been ranked #1 on the Best Places to Work for Recent Graduates list! Our commitment to innovation, growth, and employee development continues to attract top talent worldwide. See what opportunities await you!',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800'
      },
      engagement: {
        likes: 2156,
        comments: 423,
        shares: 178,
        isLiked: false,
        isBookmarked: true
      }
    },
    {
      id: '6',
      type: 'internship',
      company: {
        name: 'Apple',
        logo: 'https://images.unsplash.com/photo-1621768216002-5ac171876625?w=150',
        verified: true,
        followers: 22300000
      },
      author: {
        name: 'David Park',
        title: 'Campus Recruiting Lead',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100'
      },
      timestamp: '4 days ago',
      content: {
        text: '🍎 Summer Internship Program 2025 is now open! Work alongside the teams building the products millions use every day. From hardware to software, design to marketing - we have opportunities across all disciplines. Apply now!',
        image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800'
      },
      jobDetails: {
        title: 'Product Design Intern',
        location: 'Cupertino, CA',
        type: 'Internship',
        salary: '$7,500 - $9,500/month + housing',
        deadline: '2025-03-01',
        applicants: 3456
      },
      engagement: {
        likes: 4123,
        comments: 678,
        shares: 234,
        isLiked: false,
        isBookmarked: false
      }
    }
  ]);

  const filteredPosts = posts.filter(post => {
    if (filterType === 'all') return true;
    if (filterType === 'jobs') return post.type === 'job' || post.type === 'internship';
    if (filterType === 'posts') return post.type === 'post';
    if (filterType === 'announcements') return post.type === 'announcement' || post.type === 'achievement';
    return true;
  });

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? {
            ...post,
            engagement: {
              ...post.engagement,
              isLiked: !post.engagement.isLiked,
              likes: post.engagement.isLiked ? post.engagement.likes - 1 : post.engagement.likes + 1
            }
          }
        : post
    ));
  };

  const handleBookmark = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? {
            ...post,
            engagement: {
              ...post.engagement,
              isBookmarked: !post.engagement.isBookmarked
            }
          }
        : post
    ));
  };

  const handleShare = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? {
            ...post,
            engagement: {
              ...post.engagement,
              shares: post.engagement.shares + 1
            }
          }
        : post
    ));
    // Simulate share action
    alert('Post shared successfully!');
  };

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'job':
      case 'internship':
        return <Briefcase className="w-4 h-4" />;
      case 'announcement':
        return <AlertCircle className="w-4 h-4" />;
      case 'achievement':
        return <Star className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const getPostTypeBadge = (type: string) => {
    const badges = {
      job: { label: 'Job Opening', color: 'bg-[#C8102E]/10 text-[#C8102E] border-[#C8102E]/20' },
      internship: { label: 'Internship', color: 'bg-green-500/10 text-green-600 border-green-500/20' },
      announcement: { label: 'Announcement', color: 'bg-[#C8102E]/10 text-[#C8102E] border-[#C8102E]/20' },
      achievement: { label: 'Achievement', color: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20' },
      post: { label: 'Update', color: 'bg-gray-500/10 text-gray-600 border-gray-500/20' }
    };
    return badges[type as keyof typeof badges] || badges.post;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between gap-4 flex-wrap"
      >
        <div>
          <h2 className="mb-2">Company Feed</h2>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Latest updates, opportunities, and posts from top companies
          </p>
        </div>
        
        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          {(['all', 'jobs', 'posts', 'announcements'] as const).map((type, index) => (
            <motion.div
              key={type}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={filterType === type ? 'primary' : 'secondary'}
                onClick={() => setFilterType(type)}
                className="capitalize"
              >
                {type === 'jobs' && <Briefcase className="w-4 h-4" />}
                {type === 'posts' && <Sparkles className="w-4 h-4" />}
                {type === 'announcements' && <AlertCircle className="w-4 h-4" />}
                {type === 'all' && <Filter className="w-4 h-4" />}
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Feed */}
      <div className="space-y-6">
        {filteredPosts.map((post, index) => {
          const badge = getPostTypeBadge(post.type);
          
          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ translateY: -4 }}
              className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              {/* Post Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start gap-4 mb-4">
                  {/* Company Logo */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative"
                  >
                    <img
                      src={post.company.logo}
                      alt={post.company.name}
                      className="w-14 h-14 rounded-xl object-cover"
                    />
                    {post.company.verified && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#C8102E] rounded-full flex items-center justify-center border-2 border-[rgb(var(--color-surface))]"
                      >
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </motion.div>
                    )}
                  </motion.div>

                  {/* Company Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <h3 className="mb-0">{post.company.name}</h3>
                        {post.author && (
                          <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                            {post.author.name} • {post.author.title}
                          </p>
                        )}
                        <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                          {post.company.followers.toLocaleString()} followers • {post.timestamp}
                        </p>
                      </div>
                      
                      <Badge variant="primary" className={`${badge.color} border flex items-center gap-1`}>
                        {getPostTypeIcon(post.type)}
                        {badge.label}
                      </Badge>
                    </div>
                  </div>

                  {/* More Options */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 rounded-full hover:bg-[rgb(var(--color-border))] flex items-center justify-center transition-colors"
                  >
                    <MoreHorizontal className="w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
                  </motion.button>
                </div>

                {/* Post Content */}
                <p className="text-[rgb(var(--color-text-primary))] mb-4 leading-relaxed">
                  {post.content.text}
                </p>

                {/* Job Details Card */}
                {post.jobDetails && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-4 p-4 rounded-xl bg-gradient-to-br from-[rgb(var(--color-primary)/0.05)] to-transparent border border-[rgb(var(--color-border))]"
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h4 className="mb-2">{post.jobDetails.title}</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-2 text-[rgb(var(--color-text-secondary))]">
                            <MapPin className="w-4 h-4" />
                            {post.jobDetails.location}
                          </div>
                          <div className="flex items-center gap-2 text-[rgb(var(--color-text-secondary))]">
                            <Briefcase className="w-4 h-4" />
                            {post.jobDetails.type}
                          </div>
                          {post.jobDetails.salary && (
                            <div className="flex items-center gap-2 text-[rgb(var(--color-text-secondary))]">
                              <DollarSign className="w-4 h-4" />
                              {post.jobDetails.salary}
                            </div>
                          )}
                          <div className="flex items-center gap-2 text-[rgb(var(--color-text-secondary))]">
                            <Calendar className="w-4 h-4" />
                            Deadline: {new Date(post.jobDetails.deadline).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between gap-4 pt-3 border-t border-[rgb(var(--color-border))]">
                      <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-tertiary))]">
                        <Users className="w-4 h-4" />
                        {post.jobDetails.applicants.toLocaleString()} applicants
                      </div>
                      <Button
                        variant="primary"
                        onClick={() => onApply?.(post.id)}
                      >
                        Apply Now
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Post Image */}
              {post.content.image && (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative overflow-hidden cursor-pointer"
                >
                  <img
                    src={post.content.image}
                    alt="Post content"
                    className="w-full h-auto max-h-96 object-cover"
                  />
                </motion.div>
              )}

              {/* Engagement Stats */}
              <div className="px-6 py-3 border-t border-b border-[rgb(var(--color-border))]">
                <div className="flex items-center justify-between text-sm text-[rgb(var(--color-text-secondary))]">
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="flex items-center gap-1"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="flex -space-x-1">
                        <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center border border-[rgb(var(--color-surface))]">
                          <Heart className="w-3 h-3 text-white fill-white" />
                        </div>
                        <div className="w-5 h-5 rounded-full bg-[#C8102E] flex items-center justify-center border border-[rgb(var(--color-surface))]">
                          <ThumbsUp className="w-3 h-3 text-white fill-white" />
                        </div>
                      </div>
                      <span>{post.engagement.likes.toLocaleString()}</span>
                    </motion.div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span>{post.engagement.comments} comments</span>
                    <span>{post.engagement.shares} shares</span>
                  </div>
                </div>
              </div>

              {/* Engagement Actions */}
              <div className="px-6 py-3 flex items-center justify-around gap-2">
                <motion.button
                  onClick={() => handleLike(post.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    post.engagement.isLiked
                      ? 'text-red-600 bg-red-500/10'
                      : 'text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border))]'
                  }`}
                >
                  <motion.div
                    animate={post.engagement.isLiked ? { scale: [1, 1.3, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    <Heart className={`w-5 h-5 ${post.engagement.isLiked ? 'fill-red-600' : ''}`} />
                  </motion.div>
                  <span className="text-sm font-medium">Like</span>
                </motion.button>

                <motion.button
                  onClick={() => setShowComments(showComments === post.id ? null : post.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border))] transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Comment</span>
                </motion.button>

                <motion.button
                  onClick={() => handleShare(post.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border))] transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                  <span className="text-sm font-medium">Share</span>
                </motion.button>

                <motion.button
                  onClick={() => handleBookmark(post.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    post.engagement.isBookmarked
                      ? 'text-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary)/0.1)]'
                      : 'text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border))]'
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${post.engagement.isBookmarked ? 'fill-[rgb(var(--color-primary))]' : ''}`} />
                </motion.button>
              </div>

              {/* Comment Section */}
              <AnimatePresence>
                {showComments === post.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-[rgb(var(--color-border))] overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-full bg-[rgb(var(--color-primary)/0.1)] flex items-center justify-center">
                          <span className="text-sm font-semibold text-[rgb(var(--color-primary))]">
                            You
                          </span>
                        </div>
                        <div className="flex-1">
                          <Input
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            placeholder="Write a comment..."
                            className="mb-2"
                          />
                          <div className="flex gap-2">
                            <Button variant="primary" size="sm">
                              <Send className="w-4 h-4" />
                              Post
                            </Button>
                            <Button 
                              variant="secondary" 
                              size="sm"
                              onClick={() => {
                                setShowComments(null);
                                setCommentText('');
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Load More */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center"
      >
        <Button variant="secondary">
          <ChevronDown className="w-5 h-5" />
          Load More Posts
        </Button>
      </motion.div>
    </div>
  );
};