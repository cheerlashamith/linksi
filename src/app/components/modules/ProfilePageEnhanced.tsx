import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award, TrendingUp, Target, Star, Briefcase, Code, Activity,
  Award as AwardIcon, Trophy, CheckCircle, Building2, Sparkles,
  Linkedin, ExternalLink, ChevronRight, BarChart3, Users,
  Calendar, MapPin, Mail, Phone, GraduationCap, TrendingDown
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { EvidenceVault } from './EvidenceVault';
import { ShieldCheck } from 'lucide-react';

interface LinkedInData {
  connections: number;
  endorsements: number;
  recommendations: number;
  posts: number;
  articles: number;
  profileViews: number;
}

interface CompanyMatch {
  company: string;
  role: string;
  matchPercentage: number;
  requiredSkills: string[];
  matchingSkills: string[];
  missingSkills: string[];
  salary: string;
}

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'evidence' | 'opportunities'>('overview');

  // Simulated LinkedIn data (in real app, fetch from LinkedIn API)
  const linkedInData: LinkedInData = {
    connections: 342,
    endorsements: 87,
    recommendations: 12,
    posts: 45,
    articles: 8,
    profileViews: 1247
  };

  // Calculate AI Performance Score
  const calculatePerformanceScore = (): number => {
    let score = 0;
    
    // Skills component (40 points)
    const skillsCount = user?.skills?.length || 0;
    score += Math.min(40, skillsCount * 4);
    
    // LinkedIn activity (30 points)
    score += Math.min(10, (linkedInData.connections / 50) * 10);
    score += Math.min(10, linkedInData.endorsements / 10);
    score += Math.min(5, linkedInData.recommendations * 1.5);
    score += Math.min(5, (linkedInData.posts / 10) * 5);
    
    // Profile completeness (20 points)
    let completeness = 0;
    if (user?.resumeText) completeness += 5;
    if (user?.experience && user.experience.length > 0) completeness += 5;
    if (user?.interestedCompanies && user.interestedCompanies.length > 0) completeness += 5;
    if (user?.careerInterests && user.careerInterests.length > 0) completeness += 5;
    score += completeness;
    
    // Academic performance (10 points)
    if (user?.cgpa) {
      score += (user.cgpa / 10) * 10;
    }
    
    return Math.round(Math.min(100, score));
  };

  const performanceScore = calculatePerformanceScore();

  // Calculate rank (simulated - in real app, compare with all students)
  const calculateRank = (): string => {
    if (performanceScore >= 90) return 'Top 5%';
    if (performanceScore >= 80) return 'Top 15%';
    if (performanceScore >= 70) return 'Top 30%';
    if (performanceScore >= 60) return 'Top 50%';
    return 'Top 70%';
  };

  // Generate company opportunities based on skills
  const generateCompanyMatches = (): CompanyMatch[] => {
    const studentSkills = user?.skills || [];
    const interestedCompanies = user?.interestedCompanies || [];
    
    const companyRoles = [
      {
        company: interestedCompanies[0] || 'Google',
        role: user?.careerInterests?.[0] || 'Software Engineer',
        requiredSkills: ['React', 'Node.js', 'TypeScript', 'AWS', 'Python'],
        salary: '$120k - $180k'
      },
      {
        company: interestedCompanies[1] || 'Microsoft',
        role: user?.careerInterests?.[1] || 'Full Stack Developer',
        requiredSkills: ['React', 'TypeScript', 'Azure', 'C#', 'SQL'],
        salary: '$110k - $160k'
      },
      {
        company: interestedCompanies[2] || 'Amazon',
        role: user?.careerInterests?.[2] || 'Backend Engineer',
        requiredSkills: ['Python', 'AWS', 'SQL', 'Java', 'Kubernetes'],
        salary: '$115k - $170k'
      },
      {
        company: interestedCompanies[3] || 'Meta',
        role: 'Frontend Engineer',
        requiredSkills: ['React', 'JavaScript', 'TypeScript', 'GraphQL', 'CSS'],
        salary: '$125k - $190k'
      }
    ];

    return companyRoles.map(role => {
      const matchingSkills = role.requiredSkills.filter(reqSkill =>
        studentSkills.some(s => s.toLowerCase() === reqSkill.toLowerCase())
      );
      const missingSkills = role.requiredSkills.filter(reqSkill =>
        !studentSkills.some(s => s.toLowerCase() === reqSkill.toLowerCase())
      );
      const matchPercentage = Math.round((matchingSkills.length / role.requiredSkills.length) * 100);

      return {
        ...role,
        matchingSkills,
        missingSkills,
        matchPercentage
      };
    }).sort((a, b) => b.matchPercentage - a.matchPercentage);
  };

  const companyMatches = generateCompanyMatches();

  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'from-green-500 to-emerald-600';
    if (score >= 60) return 'from-[#C8102E] to-[#9B0020]';
    if (score >= 40) return 'from-yellow-500 to-orange-600';
    return 'from-red-500 to-rose-600';
  };

  const getScoreLabel = (score: number): string => {
    if (score >= 90) return 'Exceptional';
    if (score >= 80) return 'Excellent';
    if (score >= 70) return 'Very Good';
    if (score >= 60) return 'Good';
    if (score >= 50) return 'Average';
    return 'Needs Improvement';
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="mb-2">My Profile</h2>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Your comprehensive career profile and opportunities
        </p>
      </motion.div>

      {/* AI Performance Score Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="bg-gradient-to-br from-[#C8102E]/10 via-[#9B0020]/10 to-green-500/10 border-2 border-[#C8102E]/20">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Score Display */}
            <div className="flex items-center gap-6 flex-1">
              {/* Circular Score */}
              <div className="relative">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="rgb(var(--color-border))"
                    strokeWidth="8"
                    fill="none"
                  />
                  <motion.circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="url(#scoreGradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: 352 }}
                    animate={{ strokeDashoffset: 352 - (352 * performanceScore) / 100 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    style={{
                      strokeDasharray: 352,
                    }}
                  />
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" className="text-[#C8102E]" stopColor="currentColor" />
                      <stop offset="50%" className="text-[#9B0020]" stopColor="currentColor" />
                      <stop offset="100%" className="text-green-600" stopColor="currentColor" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="text-4xl font-bold bg-gradient-to-br from-[#C8102E] via-[#9B0020] to-green-600 bg-clip-text text-transparent"
                  >
                    {performanceScore}
                  </motion.div>
                  <div className="text-xs text-[rgb(var(--color-text-tertiary))]">Score</div>
                </div>
              </div>

              {/* Score Details */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="success" className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    AI Analyzed
                  </Badge>
                  <Badge variant="primary">
                    {calculateRank()}
                  </Badge>
                </div>
                <h3 className="mb-1">{getScoreLabel(performanceScore)} Performance</h3>
                <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4">
                  Based on skills, LinkedIn activity, profile completeness, and academic performance
                </p>

                {/* Score Breakdown */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[rgb(var(--color-background))]/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Code className="w-4 h-4 text-[#C8102E]" />
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Skills</span>
                    </div>
                    <p className="font-semibold">{user?.skills?.length || 0} Skills</p>
                  </div>
                  <div className="bg-[rgb(var(--color-background))]/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Activity className="w-4 h-4 text-green-500" />
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Activity</span>
                    </div>
                    <p className="font-semibold">{linkedInData.posts + linkedInData.articles} Posts</p>
                  </div>
                  <div className="bg-[rgb(var(--color-background))]/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4 text-[#C8102E]" />
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Network</span>
                    </div>
                    <p className="font-semibold">{linkedInData.connections} Connections</p>
                  </div>
                  <div className="bg-[rgb(var(--color-background))]/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Trophy className="w-4 h-4 text-yellow-500" />
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Rank</span>
                    </div>
                    <p className="font-semibold">{calculateRank()}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* LinkedIn Integration */}
            <div className="w-full md:w-auto">
              <Card className="bg-[rgb(var(--color-background))]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#0077B5] flex items-center justify-center">
                    <Linkedin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm">LinkedIn Data</h4>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Live sync enabled</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[rgb(var(--color-text-secondary))]">Endorsements</span>
                    <span className="font-semibold">{linkedInData.endorsements}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[rgb(var(--color-text-secondary))]">Recommendations</span>
                    <span className="font-semibold">{linkedInData.recommendations}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[rgb(var(--color-text-secondary))]">Profile Views</span>
                    <span className="font-semibold">{linkedInData.profileViews}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4">
                  <ExternalLink className="w-3 h-3 mr-2" />
                  View on LinkedIn
                </Button>
              </Card>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[rgb(var(--color-border))] overflow-x-auto">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'evidence', label: 'Evidence Vault', icon: ShieldCheck },
          { id: 'skills', label: 'Skills Analysis', icon: Code },
          { id: 'opportunities', label: 'Job Opportunities', icon: Target }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))]'
                : 'border-transparent text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Profile Info */}
          <Card>
            <h4 className="mb-4 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              Profile Information
            </h4>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-[rgb(var(--color-text-tertiary))] mb-1">Name</p>
                <p className="font-medium">{user?.name}</p>
              </div>
              <div>
                <p className="text-sm text-[rgb(var(--color-text-tertiary))] mb-1">Email</p>
                <p className="font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  {user?.email}
                </p>
              </div>
              {user?.phone && (
                <div>
                  <p className="text-sm text-[rgb(var(--color-text-tertiary))] mb-1">Phone</p>
                  <p className="font-medium flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {user.phone}
                  </p>
                </div>
              )}
              <div>
                <p className="text-sm text-[rgb(var(--color-text-tertiary))] mb-1">Department</p>
                <p className="font-medium">{user?.department}</p>
              </div>
              <div>
                <p className="text-sm text-[rgb(var(--color-text-tertiary))] mb-1">Roll Number</p>
                <p className="font-medium">{user?.rollNumber}</p>
              </div>
              {user?.cgpa && (
                <div>
                  <p className="text-sm text-[rgb(var(--color-text-tertiary))] mb-1">CGPA</p>
                  <p className="font-medium">{user.cgpa} / 10.0</p>
                </div>
              )}
            </div>
          </Card>

          {/* Activities */}
          <Card>
            <h4 className="mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              Recent Activities
            </h4>
            <div className="space-y-3">
              {[
                { action: 'Applied to 3 jobs', time: '2 hours ago', icon: Briefcase, color: 'text-[#C8102E]' },
                { action: 'Completed Mock Interview', time: '1 day ago', icon: CheckCircle, color: 'text-green-500' },
                { action: 'Updated resume', time: '3 days ago', icon: Award, color: 'text-[#C8102E]' },
                { action: 'Attended networking event', time: '5 days ago', icon: Users, color: 'text-orange-500' }
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-[rgb(var(--color-background))]">
                  <div className={`w-8 h-8 rounded-lg bg-[rgb(var(--color-border))] flex items-center justify-center ${activity.color}`}>
                    <activity.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{activity.action}</p>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))]">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Career Interests */}
          <Card>
            <h4 className="mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              Career Interests
            </h4>
            <div className="flex flex-wrap gap-2">
              {user?.careerInterests?.map((interest, index) => (
                <Badge key={index} variant="primary">
                  {interest}
                </Badge>
              ))}
            </div>
          </Card>

          {/* Interested Companies */}
          <Card>
            <h4 className="mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              Target Companies
            </h4>
            <div className="flex flex-wrap gap-2">
              {user?.interestedCompanies?.map((company, index) => (
                <Badge key={index} variant="secondary">
                  {company}
                </Badge>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'skills' && (
        <div className="space-y-6">
          <Card>
            <h4 className="mb-4">Your Skills</h4>
            <div className="flex flex-wrap gap-2">
              {user?.skills?.map((skill, index) => (
                <Badge key={index} variant="primary" className="text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>

          <Card>
            <h4 className="mb-4">Skills in Demand</h4>
            <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4">
              Top skills required by companies you're interested in
            </p>
            <div className="space-y-3">
              {['Cloud Computing', 'System Design', 'Docker', 'Kubernetes', 'GraphQL'].map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">{skill}</span>
                    <span className="text-sm text-[rgb(var(--color-text-tertiary))]">{90 - index * 10}% demand</span>
                  </div>
                  <div className="h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[#9B0020]"
                      initial={{ width: 0 }}
                      animate={{ width: `${90 - index * 10}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'evidence' && (
        <EvidenceVault userId={user?.id || 'u505'} />
      )}

      {activeTab === 'opportunities' && (
        <div className="space-y-4">
          <Card className="bg-[#C8102E]/10 border border-[#C8102E]/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#C8102E] flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="mb-2">AI-Matched Opportunities</h4>
                <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                  Based on your LinkedIn profile, skills, and interests. Showing {companyMatches.length} opportunities.
                </p>
              </div>
            </div>
          </Card>

          {companyMatches.map((match, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hoverable className={match.matchPercentage >= 70 ? 'ring-2 ring-green-500/30' : ''}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4>{match.role}</h4>
                      {match.matchPercentage >= 70 && (
                        <Badge variant="success" className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" />
                          High Match
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-2">
                      {match.company} • {match.salary}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold bg-gradient-to-br from-green-600 to-[#C8102E] bg-clip-text text-transparent">
                      {match.matchPercentage}%
                    </div>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Match</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium mb-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Matching Skills ({match.matchingSkills.length})
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {match.matchingSkills.map((skill, i) => (
                        <Badge key={i} variant="success" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {match.missingSkills.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2 flex items-center gap-2">
                        <TrendingDown className="w-4 h-4 text-orange-500" />
                        Skills to Learn ({match.missingSkills.length})
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {match.missingSkills.map((skill, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <Button variant={match.matchPercentage >= 70 ? 'primary' : 'outline'} className="w-full">
                  <Briefcase className="w-4 h-4 mr-2" />
                  View Opportunity
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};