import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase, MapPin, DollarSign, Clock, Building2, Search, Filter,
  Bookmark, Send, TrendingUp, Star, Check, Sparkles, Target, X, Award,
  ExternalLink, ChevronRight, BarChart3, AlertCircle, Zap, Users,
  Calendar, FileText, Download, Share2, ArrowUp, Percent, Lock, Eye,
  Heart, MessageSquare, Bell, Settings, LogOut, User, GitBranch, Code,
  Database, Cloud, Smartphone, Laptop, Palette, Lightbulb, BookOpen,
  Headphones, Video, ShoppingCart, CreditCard, Shield, Key, Mail,
  Phone, MapPin as LocationIcon, Globe, Github, Linkedin, Twitter,
  BarChart2, PieChart, LineChart, TrendingDown, Activity, Zap as Battery,
  Moon, Sun, Volume2, HelpCircle, Copy, RefreshCw, Save
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../ui/Toast';
import { calculateDeterministicMatch } from '../../utils/matching';
import { students, jobs, alumni } from '../../data/dummy';

export const StudentDashboardExpanded: React.FC = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [activeTab, setActiveTab] = useState<string>('discover');
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [bookmarkedJobs, setBookmarkedJobs] = useState<Set<string>>(new Set());
  const [appliedJobs, setAppliedJobs] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const currentStudent = useMemo(() => students[0], []);

  const scoredJobs = useMemo(() => {
    return jobs.map(job => {
      const match = calculateDeterministicMatch(
        {
          skills: currentStudent.skills,
          cgpa: currentStudent.cgpa,
          department: currentStudent.department,
          projectTags: currentStudent.projects.map(p => p.skills[0])
        },
        {
          id: job.id,
          requiredSkills: job.skills,
          cgpaMinimum: 7.0,
          eligibleDepartments: [currentStudent.department]
        }
      );
      return { ...job, matchScore: match.score, matchBreakdown: match.breakdown };
    }).sort((a, b) => b.matchScore - a.matchScore);
  }, []);

  // TAB 1: Job Discovery
  const jobDiscoveryTab = (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Discover Your Next Opportunity</h2>
        <p>Based on your profile: {currentStudent.skills.join(', ')}</p>
      </div>

      <div className="flex gap-4 mb-6">
        <Input
          placeholder="Search jobs, companies, skills..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1"
        />
        <Button onClick={() => setShowFilters(!showFilters)} variant="outline">
          <Filter className="w-4 h-4 mr-2" /> Filters
        </Button>
        <Button
          onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          variant="outline"
        >
          {viewMode === 'grid' ? 'List' : 'Grid'}
        </Button>
      </div>

      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-4'}>
        {scoredJobs.map(job => (
          <motion.div key={job.id} whileHover={{ scale: 1.02 }}>
            <Card className="p-4 hover:shadow-lg transition cursor-pointer">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-lg">{job.title}</h3>
                  <p className="text-sm text-gray-600">{job.company}</p>
                </div>
                <Badge variant={job.matchScore >= 80 ? 'success' : 'warning'}>
                  {job.matchScore}%
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mb-3">{job.location}</p>
              <div className="flex gap-2 mb-3 flex-wrap">
                {job.skills.slice(0, 3).map(skill => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <Button size="sm" onClick={() => setSelectedJob(job)}>
                  View Details
                </Button>
                <button onClick={() => {
                  setBookmarkedJobs(new Set([...bookmarkedJobs, job.id]));
                  toast.success('Job bookmarked!');
                }}>
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Student Dashboard</h1>
          <p className="text-gray-600">Welcome back, {currentStudent.name}</p>
        </div>

        {/* Tab Navigation - Single Row */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 bg-white rounded-lg p-4 shadow-sm">
          {[
            { id: 'discover', label: '🔍 Discover Jobs', icon: Briefcase },
            { id: 'applied', label: '✅ Applied Jobs', icon: Check },
            { id: 'bookmarks', label: '🔖 Bookmarks', icon: Bookmark },
            { id: 'interviews', label: '🎤 Interviews', icon: Video },
            { id: 'resume', label: '📄 Resume', icon: FileText },
            { id: 'profile', label: '👤 Profile', icon: User },
            { id: 'skills', label: '⚡ Skills', icon: Zap },
            { id: 'projects', label: '💻 Projects', icon: Code },
            { id: 'certifications', label: '🏆 Certifications', icon: Award },
            { id: 'mentoring', label: '👨‍🏫 Mentoring', icon: Users },
            { id: 'analytics', label: '📊 Analytics', icon: BarChart3 },
            { id: 'network', label: '🌐 Network', icon: Globe },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'discover' && jobDiscoveryTab}

            {activeTab === 'applied' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Your Applications</h2>
                <div className="grid gap-4">
                  {appliedJobs.size === 0 ? (
                    <Card className="p-8 text-center text-gray-500">
                      <p>No applications yet. Start exploring opportunities!</p>
                    </Card>
                  ) : (
                    Array.from(appliedJobs).map(jobId => {
                      const job = scoredJobs.find(j => j.id === jobId);
                      return job ? (
                        <Card key={jobId} className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-bold">{job.title}</h3>
                              <p className="text-sm text-gray-600">{job.company}</p>
                              <p className="text-xs text-gray-500 mt-1">Applied 2 days ago</p>
                            </div>
                            <Badge>In Review</Badge>
                          </div>
                        </Card>
                      ) : null;
                    })
                  )}
                </div>
              </div>
            )}

            {activeTab === 'bookmarks' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Bookmarked Jobs</h2>
                <div className="grid gap-4">
                  {bookmarkedJobs.size === 0 ? (
                    <Card className="p-8 text-center text-gray-500">
                      <p>No bookmarks yet. Save jobs for later!</p>
                    </Card>
                  ) : (
                    scoredJobs
                      .filter(job => bookmarkedJobs.has(job.id))
                      .map(job => (
                        <Card key={job.id} className="p-4">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h3 className="font-bold">{job.title}</h3>
                              <p className="text-sm text-gray-600">{job.company}</p>
                              <div className="flex gap-2 mt-2">
                                {job.skills.slice(0, 3).map(s => (
                                  <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                                ))}
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge variant="success">{job.matchScore}%</Badge>
                              <Button size="sm" className="mt-2 w-full">Apply Now</Button>
                            </div>
                          </div>
                        </Card>
                      ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'interviews' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Interview Preparation</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100">
                    <Video className="w-8 h-8 text-green-600 mb-3" />
                    <h3 className="font-bold mb-2">Mock Interviews</h3>
                    <p className="text-sm text-gray-700 mb-4">Practice with AI interviewer</p>
                    <Button className="w-full">Start Interview</Button>
                  </Card>
                  <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100">
                    <BookOpen className="w-8 h-8 text-blue-600 mb-3" />
                    <h3 className="font-bold mb-2">Interview Tips</h3>
                    <p className="text-sm text-gray-700 mb-4">Learn interview best practices</p>
                    <Button className="w-full">View Tips</Button>
                  </Card>
                  <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100">
                    <MessageSquare className="w-8 h-8 text-purple-600 mb-3" />
                    <h3 className="font-bold mb-2">Q&A Resources</h3>
                    <p className="text-sm text-gray-700 mb-4">Common interview questions</p>
                    <Button className="w-full">Explore</Button>
                  </Card>
                  <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100">
                    <Headphones className="w-8 h-8 text-orange-600 mb-3" />
                    <h3 className="font-bold mb-2">Communication Skills</h3>
                    <p className="text-sm text-gray-700 mb-4">Improve your talking skills</p>
                    <Button className="w-full">Train Now</Button>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'resume' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Resume Management</h2>
                <Card className="p-6">
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg flex justify-between items-center">
                      <div>
                        <p className="font-bold">Current Resume</p>
                        <p className="text-sm text-gray-600">Resume_v3.pdf - Updated 2 weeks ago</p>
                      </div>
                      <Button>Edit Resume</Button>
                    </div>
                    <Button className="w-full" variant="outline">Upload New Resume</Button>
                    <Button className="w-full" variant="outline">Generate with AI</Button>
                    <Button className="w-full" variant="outline">View Resume Score</Button>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">My Profile</h2>
                <Card className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                        {currentStudent.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{currentStudent.name}</h3>
                        <p className="text-sm text-gray-600">{currentStudent.department} - Batch {currentStudent.graduationYear}</p>
                        <div className="flex gap-2 mt-2">
                          <Badge>{currentStudent.cgpa} CGPA</Badge>
                          <Badge variant="success">Active</Badge>
                        </div>
                      </div>
                      <Button>Edit Profile</Button>
                    </div>
                    <hr />
                    <div>
                      <p className="font-bold mb-2">Profile Completion</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">85% Complete - Add project links to improve</p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Skills & Endorsements</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="p-4">
                    <p className="font-bold mb-3">Technical Skills ({currentStudent.skills.length})</p>
                    <div className="flex flex-wrap gap-2">
                      {currentStudent.skills.map(skill => (
                        <Badge key={skill} className="text-sm">{skill}</Badge>
                      ))}
                    </div>
                    <Button className="w-full mt-4" variant="outline">Add Skill</Button>
                  </Card>
                  <Card className="p-4">
                    <p className="font-bold mb-3">Soft Skills</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {['Communication', 'Leadership', 'Problem Solving', 'Teamwork'].map(skill => (
                        <Badge key={skill} variant="secondary" className="text-sm">{skill}</Badge>
                      ))}
                    </div>
                    <Button className="w-full" variant="outline">Add Soft Skill</Button>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">My Projects ({currentStudent.projects.length})</h2>
                <div className="grid gap-4">
                  {currentStudent.projects.map((project, idx) => (
                    <Card key={idx} className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-bold">{project.name}</h3>
                          <p className="text-sm text-gray-600 my-2">{project.description}</p>
                          <div className="flex gap-2 mb-2">
                            {project.skills.map(skill => (
                              <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            {project.github && <Button size="sm" variant="outline"><Github className="w-3 h-3 mr-1" /> GitHub</Button>}
                            {project.liveDemo && <Button size="sm" variant="outline"><ExternalLink className="w-3 h-3 mr-1" /> Live Demo</Button>}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
                <Button className="w-full">Add New Project</Button>
              </div>
            )}

            {activeTab === 'certifications' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Certifications & Achievements</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { title: 'AWS Certified Developer', issuer: 'Amazon', date: 'Jan 2024' },
                    { title: 'Google Cloud Associate', issuer: 'Google', date: 'Dec 2023' },
                    { title: 'Python Professional', issuer: 'DataCamp', date: 'Nov 2023' },
                  ].map((cert, idx) => (
                    <Card key={idx} className="p-4">
                      <div className="flex items-start gap-3">
                        <Award className="w-6 h-6 text-yellow-600 mt-1" />
                        <div className="flex-1">
                          <p className="font-bold">{cert.title}</p>
                          <p className="text-sm text-gray-600">{cert.issuer}</p>
                          <p className="text-xs text-gray-500 mt-1">{cert.date}</p>
                        </div>
                        <Button size="sm" variant="outline">Verify</Button>
                      </div>
                    </Card>
                  ))}
                </div>
                <Button className="w-full">Add Certification</Button>
              </div>
            )}

            {activeTab === 'mentoring' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Mentoring & Guidance</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {alumni.slice(0, 4).map((alum, idx) => (
                    <Card key={idx} className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                          {alum.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <p className="font-bold">{alum.name}</p>
                          <p className="text-sm text-gray-600">{alum.company}</p>
                          <p className="text-xs text-gray-500">{alum.title}</p>
                          <Button size="sm" className="mt-2 w-full">Request Mentoring</Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Your Analytics</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
                    <BarChart2 className="w-6 h-6 text-blue-600 mb-2" />
                    <p className="text-sm text-gray-600">Profile Views</p>
                    <p className="text-2xl font-bold">342</p>
                    <p className="text-xs text-gray-500">+12 this week</p>
                  </Card>
                  <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
                    <Briefcase className="w-6 h-6 text-green-600 mb-2" />
                    <p className="text-sm text-gray-600">Applications</p>
                    <p className="text-2xl font-bold">8</p>
                    <p className="text-xs text-gray-500">In progress</p>
                  </Card>
                  <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
                    <TrendingUp className="w-6 h-6 text-purple-600 mb-2" />
                    <p className="text-sm text-gray-600">Match Score</p>
                    <p className="text-2xl font-bold">87%</p>
                    <p className="text-xs text-gray-500">Average</p>
                  </Card>
                  <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100">
                    <MessageSquare className="w-6 h-6 text-orange-600 mb-2" />
                    <p className="text-sm text-gray-600">Messages</p>
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-xs text-gray-500">Unread: 3</p>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'network' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Professional Network</h2>
                <div className="grid gap-4">
                  <Card className="p-4">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <p className="font-bold">Your Network</p>
                        <p className="text-sm text-gray-600">Connected with 245 professionals</p>
                      </div>
                      <Button>Expand Network</Button>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <p className="font-bold mb-3">Recent Connections</p>
                    <div className="space-y-2">
                      {[1, 2, 3, 4, 5].map(idx => (
                        <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"></div>
                            <span className="text-sm font-medium">Connection #{idx}</span>
                          </div>
                          <Button size="sm" variant="outline">View</Button>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
