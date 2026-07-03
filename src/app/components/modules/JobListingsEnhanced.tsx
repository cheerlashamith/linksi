import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, MapPin, DollarSign, Clock, Building2, Search, Filter, 
  Bookmark, Send, TrendingUp, Star, Check, Sparkles, Target, X, Award, ExternalLink
} from 'lucide-react';
import { Button } from '../ui/Button';
import { RippleButton } from '../ui/RippleButton';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { useAuth } from '../../contexts/AuthContext';
import { Card } from '../ui/Card';
import { useToast } from '../ui/Toast';
import { useRecentActivity } from '../ui/RecentActivity';
import { Breadcrumbs } from '../ui/Breadcrumbs';
import { getCompanyLinkedInURL, openLinkedInPage } from '../../utils/linkedinIntegration';

interface Job {
  id: string;
  title: string;
  company: string;
  logo?: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract';
  salary: string;
  postedDate: string;
  applicants: number;
  description: string;
  requirements: string[];
  skills: string[];
  deadline: string;
  isBookmarked?: boolean;
  isApplied?: boolean;
}

export const JobListings: React.FC = () => {
  const { user } = useAuth();
  const toast = useToast();
  const { addActivity } = useRecentActivity();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showMatchedOnly, setShowMatchedOnly] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState<Set<string>>(new Set());
  const [bookmarkedJobs, setBookmarkedJobs] = useState<Set<string>>(new Set());
  const [isApplying, setIsApplying] = useState(false);

  const allJobs: Job[] = [
    {
      id: '1',
      title: 'Software Engineer',
      company: 'Google',
      logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100',
      location: 'Mountain View, CA',
      type: 'Full-time',
      salary: '$120k - $180k',
      postedDate: '2 days ago',
      applicants: 45,
      description: 'We are looking for a talented Software Engineer to join our team and help build the next generation of products.',
      requirements: [
        'Bachelor\'s degree in Computer Science or related field',
        '3+ years of experience in software development',
        'Strong problem-solving skills',
        'Excellent communication abilities'
      ],
      skills: ['React', 'Node.js', 'Python', 'AWS'],
      deadline: '2025-02-15',
      isBookmarked: false,
      isApplied: false
    },
    {
      id: '2',
      title: 'Full Stack Developer',
      company: 'Microsoft',
      logo: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=100',
      location: 'Redmond, WA',
      type: 'Full-time',
      salary: '$110k - $160k',
      postedDate: '1 week ago',
      applicants: 32,
      description: 'Join our team to build innovative cloud solutions using cutting-edge technologies.',
      requirements: [
        'Experience with React and TypeScript',
        'Knowledge of cloud platforms',
        'Strong communication skills'
      ],
      skills: ['React', 'TypeScript', 'Azure', 'SQL'],
      deadline: '2025-02-20',
      isBookmarked: true,
      isApplied: false
    },
    {
      id: '3',
      title: 'Machine Learning Engineer',
      company: 'Amazon',
      logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=100',
      location: 'Seattle, WA',
      type: 'Full-time',
      salary: '$130k - $200k',
      postedDate: '3 days ago',
      applicants: 67,
      description: 'Build and deploy ML models at scale for millions of customers worldwide.',
      requirements: [
        'MS/PhD in Computer Science or related field',
        'Experience with PyTorch or TensorFlow',
        'Strong mathematical foundation'
      ],
      skills: ['Python', 'Machine Learning', 'TensorFlow', 'AWS'],
      deadline: '2025-02-18',
      isBookmarked: false,
      isApplied: false
    },
    {
      id: '4',
      title: 'Backend Developer Intern',
      company: 'Meta',
      logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100',
      location: 'Menlo Park, CA',
      type: 'Internship',
      salary: '$8k/month',
      postedDate: '1 day ago',
      applicants: 89,
      description: 'Summer internship opportunity to work on scalable backend systems.',
      requirements: [
        'Currently pursuing Computer Science degree',
        'Knowledge of backend technologies',
        'Strong coding skills'
      ],
      skills: ['Node.js', 'MongoDB', 'Python', 'SQL'],
      deadline: '2025-03-01',
      isBookmarked: false,
      isApplied: false
    },
    {
      id: '5',
      title: 'iOS Developer',
      company: 'Apple',
      logo: 'https://images.unsplash.com/photo-1621768216002-5ac171876625?w=100',
      location: 'Cupertino, CA',
      type: 'Full-time',
      salary: '$140k - $190k',
      postedDate: '5 days ago',
      applicants: 54,
      description: 'Create amazing user experiences for millions of iOS users.',
      requirements: [
        'Expert in Swift and iOS SDK',
        '4+ years iOS development experience',
        'Strong design sensibility'
      ],
      skills: ['Swift', 'iOS', 'UIKit', 'SwiftUI'],
      deadline: '2025-02-25',
      isBookmarked: false,
      isApplied: false
    },
    {
      id: '6',
      title: 'Data Scientist',
      company: 'Netflix',
      logo: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=100',
      location: 'Los Gatos, CA',
      type: 'Full-time',
      salary: '$125k - $175k',
      postedDate: '4 days ago',
      applicants: 78,
      description: 'Analyze user data to improve content recommendations and user experience.',
      requirements: [
        'MS in Statistics, Math, or related field',
        'Experience with Python and R',
        'Strong analytical skills'
      ],
      skills: ['Python', 'SQL', 'Machine Learning', 'Statistics'],
      deadline: '2025-02-22',
      isBookmarked: false,
      isApplied: false
    }
  ];

  // Calculate match percentage for each job
  const calculateMatchScore = (job: Job): number => {
    if (!user || user.role !== 'student') return 0;
    
    let score = 0;
    const studentSkills = user.skills || [];
    const interestedCompanies = user.interestedCompanies || [];
    const careerInterests = user.careerInterests || [];
    
    // Company match (40 points)
    if (interestedCompanies.some(c => c.toLowerCase() === job.company.toLowerCase())) {
      score += 40;
    }
    
    // Skills match (40 points)
    const matchingSkills = job.skills.filter(jobSkill => 
      studentSkills.some(s => s.toLowerCase() === jobSkill.toLowerCase())
    );
    const skillMatchPercentage = matchingSkills.length / job.skills.length;
    score += skillMatchPercentage * 40;
    
    // Career interest match (20 points)
    const jobTitleLower = job.title.toLowerCase();
    const hasInterestMatch = careerInterests.some(interest => 
      jobTitleLower.includes(interest.toLowerCase()) || 
      interest.toLowerCase().includes(jobTitleLower)
    );
    if (hasInterestMatch) {
      score += 20;
    }
    
    return Math.round(score);
  };

  // Enhance jobs with match scores
  const jobsWithScores = useMemo(() => {
    return allJobs.map(job => ({
      ...job,
      matchScore: calculateMatchScore(job),
      matchingSkills: job.skills.filter(jobSkill =>
        (user?.skills || []).some(s => s.toLowerCase() === jobSkill.toLowerCase())
      )
    }));
  }, [user]);

  // Separate matched and other jobs
  const matchedJobs = jobsWithScores.filter(job => job.matchScore >= 50).sort((a, b) => b.matchScore - a.matchScore);
  const otherJobs = jobsWithScores.filter(job => job.matchScore < 50);

  // Filter and search logic
  const filteredJobs = (showMatchedOnly ? matchedJobs : jobsWithScores).filter(job => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterType === 'all' || job.type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  // Handle job application
  const handleApplyJob = async (job: Job) => {
    if (appliedJobs.has(job.id)) {
      toast.info('Already Applied', `You've already applied to this position.`);
      return;
    }

    setIsApplying(true);

    // Simulate API call
    setTimeout(() => {
      setAppliedJobs(prev => new Set(prev).add(job.id));
      setIsApplying(false);
      toast.success('Application Submitted!', `Your application for ${job.title} at ${job.company} has been submitted successfully.`);
      
      // Track activity
      addActivity({
        label: `Applied to ${job.title} at ${job.company}`,
        module: 'jobs'
      });

      // Close modal after 1.5 seconds
      setTimeout(() => {
        setSelectedJob(null);
      }, 1500);
    }, 2000);
  };

  // Handle bookmark/save job
  const handleBookmarkJob = (job: Job) => {
    const newBookmarks = new Set(bookmarkedJobs);
    
    if (newBookmarks.has(job.id)) {
      newBookmarks.delete(job.id);
      toast.info('Removed from Saved', `${job.title} removed from saved jobs.`);
    } else {
      newBookmarks.add(job.id);
      toast.success('Job Saved!', `${job.title} at ${job.company} saved to your collection.`);
    }
    
    setBookmarkedJobs(newBookmarks);
  };

  // Handle LinkedIn navigation
  const handleLinkedInClick = (company: string) => {
    const linkedInURL = getCompanyLinkedInURL(company);
    openLinkedInPage(linkedInURL);
    toast.info('Opening LinkedIn', `Navigating to ${company}'s LinkedIn page...`);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="mb-2">Placement Opportunities</h2>
        <p className="text-[rgb(var(--color-text-secondary))]">
          {matchedJobs.length > 0 && `${matchedJobs.length} jobs matched to your profile`}
        </p>
      </motion.div>

      {/* Match Overview Card */}
      {user?.role === 'student' && matchedJobs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="bg-gradient-to-br from-green-500/10 via-[#C8102E]/10 to-[#9B0020]/10 border-2 border-green-500/20">
            <div className="flex items-start gap-4">
              <motion.div
                className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center flex-shrink-0"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(34, 197, 94, 0.3)',
                    '0 0 40px rgba(34, 197, 94, 0.6)',
                    '0 0 20px rgba(34, 197, 94, 0.3)',
                  ],
                }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Target className="w-8 h-8 text-white" />
              </motion.div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="success">
                    <Sparkles className="w-3 h-3 mr-1" />
                    AI Matched
                  </Badge>
                  <span className="text-sm text-[rgb(var(--color-text-secondary))]">
                    Based on your skills: {user.skills?.slice(0, 3).join(', ')}
                  </span>
                </div>
                <h4 className="mb-2">{matchedJobs.length} Jobs Match Your Profile</h4>
                <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4">
                  These opportunities align with your skills, interested companies, and career goals.
                </p>
                <div className="flex gap-4">
                  <Button 
                    variant={showMatchedOnly ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setShowMatchedOnly(!showMatchedOnly)}
                  >
                    <Target className="w-4 h-4 mr-2" />
                    {showMatchedOnly ? 'Showing Matched Only' : 'Show Matched Only'}
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setShowMatchedOnly(false)}>
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View All Jobs
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-4"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
          <Input
            type="text"
            placeholder="Search by title, company, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12"
          />
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
        >
          <option value="all">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Internship">Internship</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
        </select>
      </motion.div>

      {/* Job Listings */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredJobs.map((job, index) => {
          const isMatched = job.matchScore >= 50;
          return (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card 
                hoverable 
                className={`h-full ${isMatched ? 'ring-2 ring-green-500/30 bg-green-500/5' : ''}`}
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      {job.logo && (
                        <img 
                          src={job.logo} 
                          alt={job.company}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      )}
                      <div className="flex-1">
                        <h4 className="mb-1">{job.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                          <Building2 className="w-4 h-4" />
                          <span>{job.company}</span>
                        </div>
                      </div>
                    </div>
                    {isMatched && (
                      <Badge variant="success" className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" />
                        {job.matchScore}% Match
                      </Badge>
                    )}
                  </div>

                  {/* Match Info */}
                  {isMatched && job.matchingSkills.length > 0 && (
                    <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                      <p className="text-xs font-medium text-green-700 dark:text-green-400 mb-1">
                        Matching Skills:
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {job.matchingSkills.map((skill, i) => (
                          <Badge key={i} variant="success" className="text-xs">
                            <Check className="w-3 h-3 mr-1" />
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Details */}
                  <div className="flex flex-wrap gap-3 text-sm text-[rgb(var(--color-text-secondary))]">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{job.postedDate}</span>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">{job.type}</Badge>
                    {job.skills.slice(0, 3).map((skill, i) => (
                      <Badge key={i} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                    {job.skills.length > 3 && (
                      <Badge variant="secondary">
                        +{job.skills.length - 3} more
                      </Badge>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] line-clamp-2">
                    {job.description}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-3 pt-2">
                    <motion.div className="flex-1" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button 
                        variant={isMatched ? 'primary' : 'outline'} 
                        className="w-full"
                        onClick={() => setSelectedJob(job)}
                        disabled={appliedJobs.has(job.id)}
                      >
                        <Send className="w-4 h-4 mr-2" />
                        {appliedJobs.has(job.id) ? 'Applied ✓' : 'Apply Now'}
                      </Button>
                    </motion.div>
                    <Button variant="outline" size="sm" onClick={() => handleBookmarkJob(job)}>
                      <Bookmark className={`w-4 h-4 ${bookmarkedJobs.has(job.id) ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Job Detail Modal */}
      <AnimatePresence>
        {selectedJob && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setSelectedJob(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-[rgb(var(--color-surface))] rounded-2xl shadow-2xl z-50 p-8"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  {selectedJob.logo && (
                    <img 
                      src={selectedJob.logo} 
                      alt={selectedJob.company}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                  )}
                  <div>
                    <h3 className="mb-1">{selectedJob.title}</h3>
                    <p className="text-[rgb(var(--color-text-secondary))]">{selectedJob.company}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="w-10 h-10 rounded-full bg-[rgb(var(--color-border))] flex items-center justify-center hover:bg-[rgb(var(--color-border))]/80 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap gap-3">
                  <Badge variant="primary">{selectedJob.type}</Badge>
                  <Badge variant="secondary">
                    <MapPin className="w-3 h-3 mr-1" />
                    {selectedJob.location}
                  </Badge>
                  <Badge variant="secondary">
                    <DollarSign className="w-3 h-3 mr-1" />
                    {selectedJob.salary}
                  </Badge>
                  {selectedJob.matchScore >= 50 && (
                    <Badge variant="success">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      {selectedJob.matchScore}% Match
                    </Badge>
                  )}
                </div>

                <div>
                  <h4 className="mb-3">Description</h4>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    {selectedJob.description}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3">Requirements</h4>
                  <ul className="space-y-2">
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedJob.skills.map((skill, i) => (
                      <Badge key={i} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button 
                    variant="primary" 
                    className="flex-1" 
                    onClick={() => handleApplyJob(selectedJob)}
                    disabled={isApplying || appliedJobs.has(selectedJob.id)}
                  >
                    {isApplying ? (
                      <>
                        <motion.div
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        />
                        Submitting...
                      </>
                    ) : appliedJobs.has(selectedJob.id) ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Applied Successfully ✓
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Apply Now
                      </>
                    )}
                  </Button>
                  <Button variant="outline" onClick={() => handleBookmarkJob(selectedJob)}>
                    <Bookmark className={`w-4 h-4 mr-2 ${bookmarkedJobs.has(selectedJob.id) ? 'fill-current' : ''}`} />
                    {bookmarkedJobs.has(selectedJob.id) ? 'Saved' : 'Save'}
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => handleLinkedInClick(selectedJob.company)}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    LinkedIn
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};