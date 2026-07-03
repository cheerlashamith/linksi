import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  Search, 
  Brain, 
  Trophy, 
  Target, 
  Code, 
  Briefcase,
  Sparkles,
  Loader2,
  ChevronRight,
  ArrowRight,
  Zap,
  BarChart3,
  Lightbulb
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { useAuth } from '../../contexts/AuthContext';

import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ScoreBreakdown {
  category: string;
  score: number;
  maxScore: number;
  details: string[];
  icon: any;
  color: string;
}

export function ResumeScoreChecker() {
  const { user } = useAuth();
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [results, setResults] = useState<{
    totalScore: number;
    breakdown: ScoreBreakdown[];
    recommendations: string[];
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    // Simulate scan progress
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          generateResults();
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  const generateResults = () => {
    // Simulated AI analysis results
    const breakdown: ScoreBreakdown[] = [
      {
        category: 'Skills Match',
        score: 24,
        maxScore: 30,
        details: [
          `Found 12 matching technical skills from your profile`,
          'Strong core competencies in ' + (user?.skills?.[0] || 'Web Development'),
          'Missing some advanced cloud infrastructure keywords'
        ],
        icon: Code,
        color: 'blue'
      },
      {
        category: 'Experience & Internships',
        score: 21,
        maxScore: 25,
        details: [
          'Relevant internship at ' + (user?.experience?.[0]?.company || 'Tech Solutions'),
          'Good progression shown in responsibilities',
          'Quantify results more (e.g., % improvement)'
        ],
        icon: Briefcase,
        color: 'green'
      },
      {
        category: 'Projects',
        score: 18,
        maxScore: 20,
        details: [
          'Strong portfolio with 4 diverse projects',
          'Good use of ' + (user?.skills?.[1] || 'React') + ' in Capstone project',
          'Link to GitHub repositories found'
        ],
        icon: Target,
        color: 'purple'
      },
      {
        category: 'Achievements',
        score: 12,
        maxScore: 15,
        details: [
          'Hackathon winner mention is highly impactful',
          'Academic excellence awards noted',
          'Add more extracurricular achievements'
        ],
        icon: Trophy,
        color: 'yellow'
      },
      {
        category: 'Formatting',
        score: 8,
        maxScore: 10,
        details: [
          'ATS-friendly single-column layout',
          'Clear section headings and hierarchy',
          'Optimize white space for better readability'
        ],
        icon: FileText,
        color: 'indigo'
      }
    ];

    const totalScore = breakdown.reduce((acc, curr) => acc + curr.score, 0);

    setResults({
      totalScore,
      breakdown,
      recommendations: [
        'Add specific metrics to your project descriptions to show impact',
        'Include your LinkedIn profile link in the header',
        'Use more action verbs like "Architected", "Optimized", and "Spearheaded"',
        'Focus on cloud-native skills to reach the 90+ score bracket'
      ]
    });
    setIsScanning(false);
  };

  const reset = () => {
    setResults(null);
    setScanProgress(0);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="mb-2">AI Resume Score Checker</h2>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Validate your resume against industry standards and your student profile for maximum impact
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isScanning && !results ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="border-2 border-dashed border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] transition-colors p-12 text-center">
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleUpload}
                accept=".pdf,.doc,.docx"
              />
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-[rgb(var(--color-primary)/0.1)] flex items-center justify-center mb-6">
                  <Upload className="w-10 h-10 text-[rgb(var(--color-primary))]" />
                </div>
                <h3 className="mb-4">Upload Your Resume</h3>
                <p className="text-[rgb(var(--color-text-secondary))] mb-8 max-w-md mx-auto">
                  Drag and drop your resume here, or click to browse. We support PDF and DOCX formats.
                </p>
                <div className="flex gap-4">
                  <Button variant="primary" size="lg" onClick={() => fileInputRef.current?.click()}>
                    Choose File
                  </Button>
                  <Button variant="outline" size="lg">
                    Link Google Drive
                  </Button>
                </div>
                <div className="mt-8 flex items-center gap-6 justify-center">
                  <div className="flex items-center gap-2 text-xs text-[rgb(var(--color-text-tertiary))]">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    ATS Optimization
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[rgb(var(--color-text-tertiary))]">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Skill Gap Analysis
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[rgb(var(--color-text-tertiary))]">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Keyword Comparison
                  </div>
                </div>
              </div>
            </Card>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-[#C8102E]/10">
                    <Brain className="w-5 h-5 text-[#C8102E]" />
                  </div>
                  <div>
                    <h4 className="text-sm mb-1">AI Validation</h4>
                    <p className="text-xs text-[rgb(var(--color-text-secondary))]">Scans your resume using advanced NLP models</p>
                  </div>
                </div>
              </Card>
              <Card>
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-green-500/10">
                    <Target className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <h4 className="text-sm mb-1">Profile Sync</h4>
                    <p className="text-xs text-[rgb(var(--color-text-secondary))]">Compares content with your Linksi skills profile</p>
                  </div>
                </div>
              </Card>
              <Card>
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-[#C8102E]/10">
                    <Zap className="w-5 h-5 text-[#C8102E]" />
                  </div>
                  <div>
                    <h4 className="text-sm mb-1">Instant Feedback</h4>
                    <p className="text-xs text-[rgb(var(--color-text-secondary))]">Get actionable tips to reach a 100/100 score</p>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        ) : isScanning ? (
          <motion.div
            key="scanning"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center p-20 text-center"
          >
            <div className="relative w-40 h-40 mb-8">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="rgb(var(--color-border))"
                  strokeWidth="8"
                  fill="none"
                />
                <motion.circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="rgb(var(--color-primary))"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: 440 }}
                  animate={{ strokeDashoffset: 440 - (440 * scanProgress) / 100 }}
                  transition={{ duration: 0.1 }}
                  style={{ strokeDasharray: 440 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Loader2 className="w-10 h-10 text-[rgb(var(--color-primary))] animate-spin mb-2" />
                <span className="text-xl font-bold">{scanProgress}%</span>
              </div>
              
              {/* Scan Beam Effect */}
              <motion.div
                className="absolute top-0 left-0 w-full h-1 bg-[rgb(var(--color-primary))] shadow-[0_0_15px_rgba(var(--color-primary),0.5)] z-10"
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              />
            </div>
            
            <h3 className="mb-2">AI Analysis in Progress</h3>
            <div className="flex items-center gap-2 text-[rgb(var(--color-text-secondary))]">
              <Sparkles className="w-4 h-4 text-[#C8102E]" />
              <span>Scanning projects, skills, and achievements...</span>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-4 w-full max-w-lg">
              {[
                { label: 'Keyword Extraction', complete: scanProgress > 30 },
                { label: 'Formatting Audit', complete: scanProgress > 50 },
                { label: 'Skill Gap Analysis', complete: scanProgress > 70 },
                { label: 'Market Benchmarking', complete: scanProgress > 90 }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))]">
                  {item.complete ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-[rgb(var(--color-border))] border-t-[rgb(var(--color-primary))] animate-spin" />
                  )}
                  <span className={`text-sm ${item.complete ? 'text-[rgb(var(--color-text-primary))]' : 'text-[rgb(var(--color-text-secondary))]'}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            {/* Score Hero */}
            <Card className="bg-gradient-to-br from-[rgb(var(--color-surface))] to-[rgb(var(--color-border)/0.3)] overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Trophy className="w-40 h-40 text-[rgb(var(--color-primary))]" />
              </div>
              
              <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                <div className="relative">
                  <div className="w-48 h-48 rounded-full border-8 border-[rgb(var(--color-border))] flex items-center justify-center relative overflow-hidden group">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1620302044818-4209fdb10e62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjByZXN1bWUlMjBkb2N1bWVudCUyMG1vY2t1cHxlbnwxfHx8fDE3Njk3NjQ1MDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                      className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="text-center relative z-10">
                      <span className="text-6xl font-black bg-gradient-to-br from-[rgb(var(--color-primary))] to-[#9B0020] bg-clip-text text-transparent">
                        {results?.totalScore}
                      </span>
                      <p className="text-sm font-semibold text-[rgb(var(--color-text-tertiary))]">OUT OF 100</p>
                    </div>
                  </div>
                  <motion.div
                    className="absolute inset-0 rounded-full border-8 border-[rgb(var(--color-primary))] border-t-transparent border-l-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                  />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="success" className="px-3 py-1">
                      <Sparkles className="w-3 h-3 mr-1" /> Perfect Resume Comparison
                    </Badge>
                    <span className="text-sm text-[rgb(var(--color-text-tertiary))]">Last scanned: Just now</span>
                  </div>
                  <h2 className="mb-4">Your Resume Score: {results?.totalScore < 85 ? 'Highly Competitive' : 'Industry Leading'}</h2>
                  <p className="text-[rgb(var(--color-text-secondary))] mb-6 max-w-2xl">
                    Your resume has been benchmarked against thousands of successful placements at companies like {user?.interestedCompanies?.slice(0, 2).join(' and ') || 'Google and Microsoft'}. You are in the top 12% of applicants in your department.
                  </p>
                  <div className="flex gap-4">
                    <Button variant="primary" onClick={reset}>
                      Upload New Version
                    </Button>
                    <Button variant="outline">
                      Download PDF Report
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Category Breakdown */}
              <div className="space-y-6">
                <h3 className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                  Detailed Breakdown
                </h3>
                <div className="space-y-4">
                  {results?.breakdown.map((category, i) => {
                    const Icon = category.icon;
                    return (
                      <Card key={i} className="group hover:border-[rgb(var(--color-primary)/0.5)] transition-all">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-${category.color}-500/10 text-${category.color}-500`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold">{category.category}</h4>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Weight: {category.maxScore} points</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-lg font-bold">{category.score}</span>
                            <span className="text-sm text-[rgb(var(--color-text-tertiary))]">/{category.maxScore}</span>
                          </div>
                        </div>
                        <div className="h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden mb-4">
                          <motion.div
                            className={`h-full bg-${category.color}-500`}
                            initial={{ width: 0 }}
                            animate={{ width: `${(category.score / category.maxScore) * 100}%` }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                          />
                        </div>
                        <ul className="space-y-2">
                          {category.details.map((detail, j) => (
                            <li key={j} className="flex items-start gap-2 text-xs text-[rgb(var(--color-text-secondary))]">
                              <div className="w-1 h-1 rounded-full bg-[rgb(var(--color-primary))] mt-1.5" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Recommendations */}
              <div className="space-y-6">
                <h3 className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />
                  Strategic Recommendations
                </h3>
                <Card className="bg-[rgb(var(--color-primary)/0.03)] border-[rgb(var(--color-primary)/0.1)]">
                  <div className="space-y-6">
                    {results?.recommendations.map((rec, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="flex gap-4 p-4 rounded-xl bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] hover:shadow-md transition-all group"
                      >
                        <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-yellow-600">{i + 1}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[rgb(var(--color-text-primary))] mb-1">{rec}</p>
                          <button className="text-xs text-[rgb(var(--color-primary))] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            See how to fix this <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-[#C8102E] to-[#9B0020] text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <h4 className="text-lg font-bold mb-2">Want to reach 100/100?</h4>
                      <p className="text-sm text-white/80 mb-6">Use our AI Resume Builder to automatically incorporate these suggestions into a new version.</p>
                      <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                        Launch AI Builder
                      </Button>
                    </div>
                    <Sparkles className="absolute bottom-[-20px] right-[-20px] w-40 h-40 opacity-20 rotate-12" />
                  </div>
                </Card>

                {/* Compare Section */}
                <h3 className="flex items-center gap-2 pt-4">
                  <Search className="w-5 h-5 text-[#C8102E]" />
                  Benchmarking
                </h3>
                <Card>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-[rgb(var(--color-background))]">
                      <span className="text-sm">Your Score</span>
                      <span className="font-bold text-[rgb(var(--color-primary))]">{results?.totalScore}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-[rgb(var(--color-background))]">
                      <span className="text-sm">Department Average</span>
                      <span className="font-bold">72</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-[rgb(var(--color-background))]">
                      <span className="text-sm">Target Company Avg ({user?.interestedCompanies?.[0] || 'Top Tech'})</span>
                      <span className="font-bold">88</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}