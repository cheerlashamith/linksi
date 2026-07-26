import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Briefcase, MapPin, DollarSign, Clock, Building2, Search, Filter, Bookmark, Send,
  TrendingUp, Star, Check, Sparkles, Target, X, Award, ExternalLink, ChevronRight,
  BarChart3, AlertCircle, Zap, Users, Calendar, FileText, Download, Share2, ArrowUp,
  Percent, Lock, Eye, Heart, MessageSquare, Bell, Settings, LogOut, User, GitBranch,
  Code, Database, Cloud, Smartphone, Laptop, Palette, Lightbulb, BookOpen, Headphones,
  Video, ShoppingCart, CreditCard, Shield, Key, Mail, Phone, Globe, Github, Linkedin,
  BarChart2, PieChart, LineChart, TrendingDown, Activity, Plus, Edit, Trash2, Copy,
  CheckCircle, XCircle, Clock as ClockIcon, MapPin as LocationIcon, Phone as PhoneIcon,
  Brain, Zap as Lightning, Rocket, Target as TargetIcon, Trophy, Percent as PercentIcon,
  TrendingUp as TrendIcon, AlertTriangle, Info, HelpCircle, RefreshCw, Save
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../ui/Toast';
import { calculateDeterministicMatch } from '../../utils/matching';
import { students, jobs, alumni } from '../../data/dummy';

export const StudentDashboardUltimate: React.FC = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [searchQuery, setSearchQuery] = useState('');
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Your Career Journey</h1>
          <p className="text-blue-100">Welcome back, {currentStudent.name} • {currentStudent.department} • CGPA: {currentStudent.cgpa}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        
        {/* Quick Stats - 4 Cards */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-600">Jobs Matched</p>
                <p className="text-3xl font-bold text-green-700">{scoredJobs.length}</p>
              </div>
              <Briefcase className="w-8 h-8 text-green-600" />
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-600">Avg Match Score</p>
                <p className="text-3xl font-bold text-blue-700">{Math.round(scoredJobs.reduce((a, b) => a + b.matchScore, 0) / scoredJobs.length)}%</p>
              </div>
              <TrendIcon className="w-8 h-8 text-blue-600" />
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-600">Your Skills</p>
                <p className="text-3xl font-bold text-purple-700">{currentStudent.skills.length}</p>
              </div>
              <Lightning className="w-8 h-8 text-purple-600" />
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-600">Projects Done</p>
                <p className="text-3xl font-bold text-orange-700">{currentStudent.projects.length}</p>
              </div>
              <Code className="w-8 h-8 text-orange-600" />
            </div>
          </Card>
        </div>

        {/* Single List - All Features Below */}
        <div className="space-y-4">
          
          {/* Section 1: Immediate Actions */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">🚀 Quick Actions</h2>
            <div className="grid md:grid-cols-4 gap-3">
              <Button className="flex items-center justify-center gap-2 py-6"><Search className="w-5 h-5" /> Find Jobs</Button>
              <Button className="flex items-center justify-center gap-2 py-6" variant="outline"><FileText className="w-5 h-5" /> Update Resume</Button>
              <Button className="flex items-center justify-center gap-2 py-6" variant="outline"><Video className="w-5 h-5" /> Mock Interview</Button>
              <Button className="flex items-center justify-center gap-2 py-6" variant="outline"><Users className="w-5 h-5" /> Find Mentors</Button>
            </div>
          </div>

          {/* Section 2: Top Job Matches */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">💼 Best Matches For You</h2>
              <Button variant="outline" size="sm">View All {scoredJobs.length}</Button>
            </div>
            <div className="space-y-3">
              {scoredJobs.slice(0, 5).map(job => (
                <motion.div key={job.id} whileHover={{ x: 4 }} className="p-4 border rounded-lg hover:bg-blue-50 cursor-pointer transition">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg">{job.title}</h3>
                        <Badge className="bg-green-100 text-green-800">{job.matchScore}% Match</Badge>
                      </div>
                      <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {job.skills.slice(0, 3).map(s => <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>)}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{job.salary.min}L - {job.salary.max}L</p>
                      <Button size="sm" className="mt-2">View Details</Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Section 3: Profile Health */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">👤 Profile Health</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span>Profile Completion</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  <span className="text-sm font-bold">85%</span>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span>Resume Updated</span>
                <Badge variant="success">2 weeks ago</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span>Skills Verified</span>
                <Badge className="bg-green-100 text-green-800">{currentStudent.skills.length}/{currentStudent.skills.length}</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span>LinkedIn Profile</span>
                <Badge variant="outline">Connected</Badge>
              </div>
            </div>
            <Button className="w-full mt-4" variant="outline">Complete Profile</Button>
          </div>

          {/* Section 4: Your Skills */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">⚡ Your Skills</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {currentStudent.skills.map(skill => (
                <Badge key={skill} className="text-sm py-2 px-3">{skill}</Badge>
              ))}
            </div>
            <Button className="w-full" variant="outline">Add More Skills</Button>
          </div>

          {/* Section 5: Projects */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">💻 Your Projects</h2>
            <div className="space-y-3">
              {currentStudent.projects.map((project, idx) => (
                <div key={idx} className="p-4 border rounded-lg hover:bg-blue-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold">{project.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{project.description}</p>
                      <div className="flex gap-2 mt-2">
                        {project.skills.map(s => <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>)}
                      </div>
                    </div>
                    <Button size="sm" variant="outline"><ExternalLink className="w-4 h-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4" variant="outline">Add Project</Button>
          </div>

          {/* Section 6: Interview Prep */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">🎤 Interview Preparation</h2>
            <div className="grid md:grid-cols-2 gap-3">
              <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 cursor-pointer hover:shadow-md">
                <Video className="w-6 h-6 text-purple-600 mb-2" />
                <p className="font-bold">Start Mock Interview</p>
                <p className="text-sm text-gray-600">Practice with AI</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 cursor-pointer hover:shadow-md">
                <BookOpen className="w-6 h-6 text-blue-600 mb-2" />
                <p className="font-bold">Interview Tips</p>
                <p className="text-sm text-gray-600">Learn best practices</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 cursor-pointer hover:shadow-md">
                <MessageSquare className="w-6 h-6 text-green-600 mb-2" />
                <p className="font-bold">Common Q&A</p>
                <p className="text-sm text-gray-600">100+ questions</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 cursor-pointer hover:shadow-md">
                <Headphones className="w-6 h-6 text-orange-600 mb-2" />
                <p className="font-bold">Communication</p>
                <p className="text-sm text-gray-600">Improve speaking</p>
              </Card>
            </div>
          </div>

          {/* Section 7: Alumni Mentors */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">👨‍🏫 Connect With Mentors</h2>
            <div className="space-y-3">
              {alumni.slice(0, 5).map((alum, idx) => (
                <div key={idx} className="p-4 border rounded-lg flex justify-between items-start hover:bg-blue-50">
                  <div className="flex gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      {alum.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold">{alum.name}</p>
                      <p className="text-sm text-gray-600">{alum.title} at {alum.company}</p>
                      <p className="text-xs text-gray-500 mt-1">Mentoring available</p>
                    </div>
                  </div>
                  <Button size="sm">Request</Button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 8: Notifications & Alerts */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">🔔 Important Alerts</h2>
            <div className="space-y-2">
              <div className="p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded flex justify-between items-center">
                <div>
                  <p className="font-bold text-sm">3 Jobs expiring soon</p>
                  <p className="text-xs text-gray-600">Apply before deadline</p>
                </div>
                <AlertCircle className="w-5 h-5 text-yellow-600" />
              </div>
              <div className="p-3 bg-green-50 border-l-4 border-green-400 rounded flex justify-between items-center">
                <div>
                  <p className="font-bold text-sm">Resume score improved</p>
                  <p className="text-xs text-gray-600">Now 89% - up from 85%</p>
                </div>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="p-3 bg-blue-50 border-l-4 border-blue-400 rounded flex justify-between items-center">
                <div>
                  <p className="font-bold text-sm">2 New jobs match your profile</p>
                  <p className="text-xs text-gray-600">Check them out now</p>
                </div>
                <Info className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          {/* Section 9: Quick Resources */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">📚 Learning Resources</h2>
            <div className="grid md:grid-cols-3 gap-3">
              <Card className="p-4 cursor-pointer hover:shadow-md">
                <Code className="w-6 h-6 text-blue-600 mb-2" />
                <p className="font-bold text-sm">Coding Challenges</p>
                <Button size="sm" className="w-full mt-2">Explore</Button>
              </Card>
              <Card className="p-4 cursor-pointer hover:shadow-md">
                <BookOpen className="w-6 h-6 text-purple-600 mb-2" />
                <p className="font-bold text-sm">Study Materials</p>
                <Button size="sm" className="w-full mt-2">Access</Button>
              </Card>
              <Card className="p-4 cursor-pointer hover:shadow-md">
                <Rocket className="w-6 h-6 text-orange-600 mb-2" />
                <p className="font-bold text-sm">Career Path</p>
                <Button size="sm" className="w-full mt-2">View</Button>
              </Card>
            </div>
          </div>

          {/* Section 10: Your Stats */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">📊 Your Statistics</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">Profile Views</p>
                <p className="text-3xl font-bold text-blue-600">342</p>
                <p className="text-xs text-gray-500">+12 this week</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Job Saves</p>
                <p className="text-3xl font-bold text-green-600">28</p>
                <p className="text-xs text-gray-500">3 new today</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-gray-600">Avg Match Score</p>
                <p className="text-3xl font-bold text-purple-600">87%</p>
                <p className="text-xs text-gray-500">Very good fit</p>
              </div>
            </div>
          </div>

          {/* Section 11: Account Settings */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">⚙️ Settings & Preferences</h2>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span>Email Notifications</span>
                <input type="checkbox" defaultChecked className="w-4 h-4" />
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span>SMS Alerts</span>
                <input type="checkbox" className="w-4 h-4" />
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span>Privacy - Profile Public</span>
                <input type="checkbox" defaultChecked className="w-4 h-4" />
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span>Newsletter</span>
                <input type="checkbox" defaultChecked className="w-4 h-4" />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button className="flex-1">Save Settings</Button>
              <Button className="flex-1" variant="outline">Reset</Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
