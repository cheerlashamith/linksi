import React, { useState, useEffect, useRef } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  Zap, 
  Brain,
  Play,
  Check,
  Loader,
  X,
  ChevronRight,
  Star,
  Users,
  Clock,
  Award,
  Target,
  Send,
  ArrowRight,
  Mic,
  MicOff,
  Volume2,
  VolumeX
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: any;
  category: string;
  uses: number;
  rating: number;
  duration: number;
  status?: 'idle' | 'running' | 'complete';
  progress?: number;
}

interface InterviewQuestion {
  id: number;
  question: string;
  category: string;
}

interface Answer {
  questionId: number;
  answer: string;
}

export function AITools() {
  const { user } = useAuth();
  const [tools, setTools] = useState<Tool[]>([
    {
      id: '1',
      name: 'Resume Optimizer',
      description: 'AI-powered analysis and suggestions to improve your resume for specific roles',
      icon: FileText,
      category: 'Career Tools',
      uses: 2456,
      rating: 4.8,
      duration: 3000,
      status: 'idle',
      progress: 0,
    },
    {
      id: '2',
      name: 'AI Mock Interview',
      description: 'Practice interviews with AI, get real-time feedback and personalized tips',
      icon: MessageSquare,
      category: 'Interview',
      uses: 1834,
      rating: 4.9,
      duration: 5000,
      status: 'idle',
      progress: 0,
    },
    {
      id: '3',
      name: 'Career Path Predictor',
      description: 'Predict career trajectories based on alumni data and market trends',
      icon: TrendingUp,
      category: 'Analytics',
      uses: 1245,
      rating: 4.7,
      duration: 4000,
      status: 'idle',
      progress: 0,
    },
    {
      id: '4',
      name: 'Skill Gap Analyzer',
      description: 'Identify skill gaps and get personalized learning recommendations',
      icon: Brain,
      category: 'Learning',
      uses: 1678,
      rating: 4.6,
      duration: 3500,
      status: 'idle',
      progress: 0,
    },
    {
      id: '5',
      name: 'Job Matcher',
      description: 'AI matches you with opportunities based on your profile and preferences',
      icon: Zap,
      category: 'Job Search',
      uses: 3421,
      rating: 4.8,
      duration: 2500,
      status: 'idle',
      progress: 0,
    },
    {
      id: '6',
      name: 'Network Insights',
      description: 'Discover optimal networking strategies and connection recommendations',
      icon: Sparkles,
      category: 'Networking',
      uses: 987,
      rating: 4.5,
      duration: 4500,
      status: 'idle',
      progress: 0,
    },
  ]);

  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [showResults, setShowResults] = useState(false);

  // AI Mock Interview specific states
  const [interviewStep, setInterviewStep] = useState<'setup' | 'interview' | 'results'>('setup');
  const [selectedCompany, setSelectedCompany] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(180);
  const [isTimerActive, setIsTimerActive] = useState(false);

  // Voice-related states
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAIVoiceEnabled, setIsAIVoiceEnabled] = useState(true);
  const [transcript, setTranscript] = useState('');
  const [answerStartTime, setAnswerStartTime] = useState<number | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [micPermission, setMicPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [speechSupported, setSpeechSupported] = useState(true);
  
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Initialize Speech Recognition and Synthesis
  useEffect(() => {
    // Check if browser supports Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          } else {
            interimTranscript += transcript;
          }
        }

        setTranscript(prev => prev + finalTranscript);
        setCurrentAnswer(prev => prev + finalTranscript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        
        if (event.error === 'not-allowed') {
          setMicPermission('denied');
          alert('Microphone access denied. Please enable microphone permissions in your browser settings to use voice features.');
        } else if (event.error === 'no-speech') {
          // User didn't speak, just stop listening
        } else {
          alert(`Speech recognition error: ${event.error}. Please try again.`);
        }
        
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        if (isListening) {
          recognitionRef.current?.start();
        }
      };
    } else {
      setSpeechSupported(false);
    }

    // Initialize Speech Synthesis
    if ('speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, [isListening]);

  // Generate personalized interview questions
  const generateInterviewQuestions = (): InterviewQuestion[] => {
    const skills = user?.skills || [];
    const company = selectedCompany;
    const role = selectedRole;

    return [
      {
        id: 1,
        question: `Tell me about yourself and why you're interested in the ${role} position at ${company}.`,
        category: 'Introduction'
      },
      {
        id: 2,
        question: `How would your experience with ${skills[0] || 'technology'} help you succeed in this role?`,
        category: 'Technical'
      },
      {
        id: 3,
        question: `${company} values innovation. Describe a time when you implemented an innovative solution to a problem.`,
        category: 'Behavioral'
      },
      {
        id: 4,
        question: `Among your skills (${skills.slice(0, 3).join(', ')}), which one do you consider your strongest and why?`,
        category: 'Technical'
      },
      {
        id: 5,
        question: `Where do you see yourself in 5 years, particularly in the context of working at ${company}?`,
        category: 'Career Goals'
      }
    ];
  };

  const interviewQuestions = generateInterviewQuestions();
  const currentQuestion = interviewQuestions[currentQuestionIndex];

  // Timer effect for interview
  React.useEffect(() => {
    let interval: any;
    if (isTimerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timeLeft]);

  const runTool = (toolId: string) => {
    const tool = tools.find(t => t.id === toolId);
    if (!tool) return;

    // Special handling for AI Mock Interview
    if (tool.name === 'AI Mock Interview') {
      setSelectedTool(tool);
      setInterviewStep('setup');
      return;
    }

    // Normal tool flow
    setTools(prevTools =>
      prevTools.map(t =>
        t.id === toolId
          ? { ...t, status: 'running' as const, progress: 0 }
          : t
      )
    );

    const interval = setInterval(() => {
      setTools(prevTools => {
        const updatedTools = prevTools.map(t => {
          if (t.id === toolId && t.status === 'running') {
            const newProgress = Math.min((t.progress || 0) + 5, 100);
            return {
              ...t,
              progress: newProgress,
              status: newProgress === 100 ? ('complete' as const) : ('running' as const)
            };
          }
          return t;
        });
        
        const completedTool = updatedTools.find(t => t.id === toolId);
        if (completedTool?.status === 'complete') {
          clearInterval(interval);
          setTimeout(() => {
            setShowResults(true);
            setSelectedTool(completedTool);
          }, 500);
        }
        
        return updatedTools;
      });
    }, tool.duration / 20);
  };

  const resetTool = (toolId: string) => {
    setTools(prevTools =>
      prevTools.map(tool =>
        tool.id === toolId
          ? { ...tool, status: 'idle' as const, progress: 0 }
          : tool
      )
    );
    setShowResults(false);
    setSelectedTool(null);
    setInterviewStep('setup');
    setSelectedCompany('');
    setSelectedRole('');
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setCurrentAnswer('');
  };

  const handleToolClick = (tool: Tool) => {
    if (tool.name === 'AI Mock Interview') {
      setSelectedTool(tool);
      setInterviewStep('setup');
    } else if (tool.status === 'idle') {
      runTool(tool.id);
    } else if (tool.status === 'complete') {
      setSelectedTool(tool);
      setShowResults(true);
    }
  };

  const closeModal = () => {
    if (selectedTool) {
      resetTool(selectedTool.id);
    }
  };

  // AI Mock Interview Functions
  const startInterview = () => {
    if (selectedCompany && selectedRole) {
      setInterviewStep('interview');
      setIsTimerActive(true);
      setTimeLeft(180);
      
      // AI speaks welcome message and first question
      setTimeout(() => {
        speakText(`Welcome to your AI mock interview for the ${selectedRole} position at ${selectedCompany}. I'll be asking you 5 questions. Take your time to think and respond naturally. Let's begin with the first question.`);
      }, 1000);
      
      setTimeout(() => {
        speakText(interviewQuestions[0].question);
      }, 12000);
    }
  };

  const handleAnswerSubmit = () => {
    if (currentAnswer.trim()) {
      setAnswers([...answers, { questionId: currentQuestion.id, answer: currentAnswer }]);
      setCurrentAnswer('');
      setTimeLeft(180);

      if (currentQuestionIndex < interviewQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        
        // AI speaks the next question
        setTimeout(() => {
          speakText(interviewQuestions[currentQuestionIndex].question);
        }, 2000);
      } else {
        setInterviewStep('results');
        setIsTimerActive(false);
        // Update tool status
        setTools(prevTools =>
          prevTools.map(t =>
            t.name === 'AI Mock Interview'
              ? { ...t, status: 'complete' as const, progress: 100 }
              : t
          )
        );
      }
    }
  };

  const calculateInterviewScore = () => {
    const baseScore = 70;
    const answerQuality = answers.reduce((acc, ans) => {
      const wordCount = ans.answer.split(' ').length;
      if (wordCount > 50) return acc + 5;
      if (wordCount > 30) return acc + 3;
      return acc + 1;
    }, 0);
    
    return Math.round(Math.min(100, baseScore + answerQuality));
  };

  // Voice Control Functions
  const speakText = (text: string) => {
    if (!isAIVoiceEnabled || !synthRef.current) return;

    synthRef.current.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    const voices = synthRef.current.getVoices();
    const preferredVoice = voices.find(voice => 
      voice.name.includes('Google') || 
      voice.name.includes('Natural') ||
      voice.name.includes('Enhanced')
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synthRef.current.speak(utterance);
  };

  const startListening = async () => {
    if (!speechSupported) {
      alert('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    // Request microphone permission first
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop()); // Stop the stream immediately
      setMicPermission('granted');
    } catch (error) {
      console.error('Microphone permission denied:', error);
      setMicPermission('denied');
      alert('🎤 Microphone Access Required\n\nPlease allow microphone access to use voice features:\n\n1. Click the microphone icon in your browser address bar\n2. Select "Allow" for microphone permissions\n3. Refresh the page and try again\n\nNote: Voice features require HTTPS or localhost.');
      return;
    }

    if (recognitionRef.current && !isListening) {
      try {
        setIsListening(true);
        setAnswerStartTime(Date.now());
        recognitionRef.current.start();
      } catch (error) {
        console.error('Error starting speech recognition:', error);
        setIsListening(false);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      setIsListening(false);
      recognitionRef.current.stop();
      
      if (answerStartTime) {
        const duration = Math.floor((Date.now() - answerStartTime) / 1000);
        setRecordingDuration(duration);
      }
    }
  };

  const toggleAIVoice = () => {
    setIsAIVoiceEnabled(!isAIVoiceEnabled);
    if (synthRef.current && isSpeaking) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  const getResultsForTool = (toolName: string) => {
    const resultsMap: Record<string, any> = {
      'Resume Optimizer': {
        score: 92,
        improvements: [
          `Add ${user?.skills?.slice(0, 3).join(', ')} to skills section`,
          'Quantify 5 achievements with metrics',
          'Optimize keywords for ATS compatibility'
        ],
        highlights: [
          'Strong education section',
          'Relevant project experience with ' + (user?.skills?.[0] || 'technology'),
          'Clear skill categorization'
        ]
      },
      'Career Path Predictor': {
        topPaths: [
          { title: user?.careerInterests?.[0] || 'Senior Software Engineer', probability: 85, timeline: '2-3 years' },
          { title: user?.careerInterests?.[1] || 'Tech Lead', probability: 72, timeline: '3-4 years' },
          { title: user?.careerInterests?.[2] || 'Product Manager', probability: 68, timeline: '3-5 years' }
        ]
      },
      'Skill Gap Analyzer': {
        gaps: [
          { skill: 'Cloud Architecture', level: 'Advanced', priority: 'High' },
          { skill: 'System Design', level: 'Intermediate', priority: 'High' },
          { skill: 'Leadership', level: 'Basic', priority: 'Medium' }
        ],
        recommendations: [
          'AWS Solutions Architect Course',
          'System Design Interview Prep',
          'Leadership Fundamentals for ' + (user?.careerInterests?.[0] || 'Engineers')
        ]
      },
      'Job Matcher': {
        matches: [
          { company: user?.interestedCompanies?.[0] || 'TechCorp Inc.', role: user?.careerInterests?.[0] || 'Full Stack Developer', match: 95 },
          { company: user?.interestedCompanies?.[1] || 'InnovateLab', role: user?.careerInterests?.[1] || 'Software Engineer', match: 89 },
          { company: user?.interestedCompanies?.[2] || 'DataSystems', role: user?.careerInterests?.[2] || 'Backend Developer', match: 84 }
        ]
      },
      'Network Insights': {
        recommendations: [
          { name: `Connect with alumni at ${user?.interestedCompanies?.[0] || 'target companies'}`, impact: 'High' },
          { name: `Join ${user?.department || 'professional'} LinkedIn groups`, impact: 'Medium' },
          { name: 'Engage with industry leaders\' posts', impact: 'Medium' }
        ]
      }
    };

    return resultsMap[toolName] || {};
  };
  
  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="mb-2">AI Tools & Automations</h2>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Leverage artificial intelligence to accelerate your career journey
        </p>
      </motion.div>
      
      {/* AI Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool, index) => {
          const Icon = tool.icon;
          return (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Card 
                hoverable 
                className={`h-full transition-all duration-300 ${
                  tool.status === 'running' ? 'ring-2 ring-[rgb(var(--color-primary))]' : ''
                } ${
                  tool.status === 'complete' ? 'ring-2 ring-green-500' : ''
                }`}
              >
                <div className="space-y-4">
                  {/* Icon and Status */}
                  <div className="flex items-start justify-between">
                    <motion.div 
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        tool.status === 'running' 
                          ? 'bg-[rgb(var(--color-primary))]' 
                          : tool.status === 'complete'
                          ? 'bg-green-500'
                          : 'bg-[rgb(var(--color-border))]'
                      }`}
                      animate={tool.status === 'running' ? {
                        rotate: [0, 360],
                      } : {}}
                      transition={tool.status === 'running' ? {
                        repeat: Infinity,
                        duration: 2,
                        ease: 'linear'
                      } : {}}
                    >
                      {tool.status === 'running' ? (
                        <Loader className="w-6 h-6 text-white" />
                      ) : tool.status === 'complete' ? (
                        <Check className="w-6 h-6 text-white" />
                      ) : (
                        <Icon className={`w-6 h-6 ${tool.status === 'idle' ? 'text-[rgb(var(--color-text-secondary))]' : 'text-white'}`} />
                      )}
                    </motion.div>
                    <Badge variant="secondary">{tool.category}</Badge>
                  </div>
                  
                  {/* Tool Info */}
                  <div>
                    <h4 className="mb-2">{tool.name}</h4>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                      {tool.description}
                    </p>
                  </div>
                  
                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-[rgb(var(--color-text-tertiary))]">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{tool.uses.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                      <span>{tool.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{tool.duration / 1000}s</span>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <AnimatePresence>
                    {tool.status === 'running' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-2"
                      >
                        <div className="flex justify-between text-sm">
                          <span className="text-[rgb(var(--color-text-secondary))]">Processing...</span>
                          <span className="text-[rgb(var(--color-primary))] font-semibold">{tool.progress}%</span>
                        </div>
                        <div className="h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[#9B0020]"
                            initial={{ width: 0 }}
                            animate={{ width: `${tool.progress}%` }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {/* Action Button */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {tool.status === 'idle' && (
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => handleToolClick(tool)}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        {tool.name === 'AI Mock Interview' ? 'Start Interview' : 'Run Analysis'}
                      </Button>
                    )}
                    {tool.status === 'running' && (
                      <Button 
                        variant="primary" 
                        className="w-full"
                        disabled
                      >
                        <Loader className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </Button>
                    )}
                    {tool.status === 'complete' && (
                      <Button 
                        variant="success" 
                        className="w-full"
                        onClick={() => handleToolClick(tool)}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        View Results
                      </Button>
                    )}
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {selectedTool && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={closeModal}
            />
            
            {/* Modal Content */}
            {selectedTool.name === 'AI Mock Interview' ? (
              // AI Mock Interview Modal
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-[rgb(var(--color-surface))] rounded-2xl shadow-2xl z-50 p-8"
              >
                <div className="flex items-start justify-between mb-6">
                  <h3>AI Mock Interview</h3>
                  <button
                    onClick={closeModal}
                    className="w-10 h-10 rounded-full bg-[rgb(var(--color-border))] flex items-center justify-center hover:bg-[rgb(var(--color-border))]/80 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {/* Setup Step */}
                  {interviewStep === 'setup' && (
                    <motion.div
                      key="setup"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <Card className="bg-gradient-to-br from-[#C8102E]/10 to-[#9B0020]/10">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center flex-shrink-0">
                            <Brain className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="mb-2">Personalized Questions</h4>
                            <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                              Based on your skills: {user?.skills?.slice(0, 4).join(', ')}
                            </p>
                          </div>
                        </div>
                      </Card>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="mb-3">Select Company</h4>
                          <div className="space-y-2">
                            {user?.interestedCompanies?.slice(0, 4).map((company, index) => (
                              <button
                                key={index}
                                onClick={() => setSelectedCompany(company)}
                                className={`w-full p-3 rounded-xl border-2 transition-all text-left ${
                                  selectedCompany === company
                                    ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary)/0.1)]'
                                    : 'border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary)/0.3)]'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-medium">{company}</span>
                                  {selectedCompany === company && <Check className="w-4 h-4 text-[rgb(var(--color-primary))]" />}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="mb-3">Select Role</h4>
                          <div className="space-y-2">
                            {user?.careerInterests?.slice(0, 4).map((role, index) => (
                              <button
                                key={index}
                                onClick={() => setSelectedRole(role)}
                                className={`w-full p-3 rounded-xl border-2 transition-all text-left ${
                                  selectedRole === role
                                    ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary)/0.1)]'
                                    : 'border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary)/0.3)]'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-medium">{role}</span>
                                  {selectedRole === role && <Check className="w-4 h-4 text-[rgb(var(--color-primary))]" />}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {selectedCompany && selectedRole && (
                        <Button variant="primary" size="lg" onClick={startInterview} className="w-full">
                          <Play className="w-5 h-5 mr-2" />
                          Start Interview
                        </Button>
                      )}
                    </motion.div>
                  )}

                  {/* Interview Step */}
                  {interviewStep === 'interview' && (
                    <motion.div
                      key="interview"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <Card>
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                              Question {currentQuestionIndex + 1} of {interviewQuestions.length}
                            </p>
                            <h4>{currentQuestion.category}</h4>
                          </div>
                          <Badge variant={timeLeft < 60 ? 'error' : 'secondary'}>
                            <Clock className="w-4 h-4 mr-1" />
                            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                          </Badge>
                        </div>
                        <div className="h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[#9B0020]"
                            animate={{ width: `${((currentQuestionIndex + 1) / interviewQuestions.length) * 100}%` }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                      </Card>

                      <Card className="bg-gradient-to-br from-[#C8102E]/5 to-[#9B0020]/5">
                        {/* AI Voice Status */}
                        <div className="flex items-center justify-between mb-4 pb-4 border-b border-[rgb(var(--color-border))]">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                              isSpeaking ? 'bg-green-500 animate-pulse' : 'bg-[rgb(var(--color-border))]'
                            }`}>
                              <Volume2 className={`w-5 h-5 ${isSpeaking ? 'text-white' : 'text-[rgb(var(--color-text-tertiary))]'}`} />
                            </div>
                            <div>
                              <p className="font-semibold text-sm text-[rgb(var(--color-text-primary))]">
                                {isSpeaking ? 'AI Interviewer Speaking...' : 'AI Interviewer'}
                              </p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                                {isSpeaking ? 'Please listen carefully' : 'Ready to ask questions'}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={toggleAIVoice}
                            className="p-2 rounded-lg hover:bg-[rgb(var(--color-border))] transition-colors"
                            title={isAIVoiceEnabled ? 'Mute AI Voice' : 'Enable AI Voice'}
                          >
                            {isAIVoiceEnabled ? (
                              <Volume2 className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                            ) : (
                              <VolumeX className="w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
                            )}
                          </button>
                        </div>

                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-[rgb(var(--color-primary))] flex items-center justify-center flex-shrink-0">
                            <MessageSquare className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="mb-2">{currentQuestion.question}</h4>
                            <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                              Use voice or type your answer. Aim for 1-2 minutes.
                            </p>
                          </div>
                        </div>

                        {/* Voice Recording Controls */}
                        <div className="mb-6 bg-[#FDF2F4] dark:bg-[#C8102E]/10 p-6 rounded-xl border-2 border-[#E8C0C8] dark:border-[#C8102E]/30">
                          <p className="text-center text-sm font-semibold text-[#C8102E] dark:text-[#C8102E]/80 mb-4">
                            🎤 VOICE INTERVIEW MODE - Use the microphone below
                          </p>
                          <div className="flex items-center justify-center gap-4 mb-4">
                            <button
                              onClick={isListening ? stopListening : startListening}
                              disabled={isSpeaking}
                              className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-lg ${
                                isListening
                                  ? 'bg-red-500 hover:bg-red-600 animate-pulse shadow-red-500/50'
                                  : isSpeaking
                                  ? 'bg-[rgb(var(--color-border))] cursor-not-allowed opacity-50'
                                  : 'bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-dark))] shadow-[rgb(var(--color-primary))]/30'
                              }`}
                              title={isListening ? 'Stop Recording' : isSpeaking ? 'Wait for AI to finish' : 'Start Voice Answer'}
                            >
                              {isListening ? (
                                <MicOff className="w-8 h-8 text-white" />
                              ) : (
                                <Mic className="w-8 h-8 text-white" />
                              )}
                            </button>
                          </div>
                          
                          {isListening && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-center mb-4"
                            >
                              <div className="flex items-center justify-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                <p className="text-sm font-semibold text-red-500">Recording Your Answer...</p>
                              </div>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                                Speak clearly. Click the mic again to stop recording.
                              </p>
                            </motion.div>
                          )}
                          
                          {!isListening && !isSpeaking && (
                            <p className="text-center text-sm text-[rgb(var(--color-text-tertiary))] mb-4">
                              Click the microphone to start your voice answer, or type below
                            </p>
                          )}
                          
                          {isSpeaking && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="text-center mb-4"
                            >
                              <p className="text-sm text-[rgb(var(--color-text-secondary))] flex items-center justify-center gap-2">
                                <Volume2 className="w-4 h-4 animate-pulse" />
                                Wait for the interviewer to finish speaking...
                              </p>
                            </motion.div>
                          )}
                        </div>

                        <textarea
                          value={currentAnswer}
                          onChange={(e) => setCurrentAnswer(e.target.value)}
                          placeholder="Your voice answer will appear here, or type manually..."
                          className="w-full px-4 py-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] min-h-[150px] resize-none"
                          disabled={isListening}
                        />

                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-4">
                            <p className="text-sm text-[rgb(var(--color-text-tertiary))]">
                              {currentAnswer.split(' ').filter(w => w).length} words
                            </p>
                            {isListening && (
                              <Badge variant="error" className="animate-pulse">
                                <div className="w-2 h-2 rounded-full bg-white mr-2" />
                                Live Recording
                              </Badge>
                            )}
                            {recordingDuration > 0 && !isListening && (
                              <span className="text-xs text-[rgb(var(--color-text-tertiary))]">
                                Duration: {recordingDuration}s
                              </span>
                            )}
                          </div>
                          <Button
                            variant="primary"
                            onClick={handleAnswerSubmit}
                            disabled={currentAnswer.trim().length < 10 || isListening || isSpeaking}
                          >
                            {currentQuestionIndex < interviewQuestions.length - 1 ? (
                              <>Next Question <ArrowRight className="w-4 h-4 ml-2" /></>
                            ) : (
                              <>Submit Interview <Check className="w-4 h-4 ml-2" /></>
                            )}
                          </Button>
                        </div>
                      </Card>
                    </motion.div>
                  )}

                  {/* Results Step */}
                  {interviewStep === 'results' && (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <Card className="bg-gradient-to-br from-green-500/10 to-[#C8102E]/10">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="mb-1">Interview Complete!</h4>
                            <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                              {selectedRole} at {selectedCompany}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">Score</p>
                            <h2 className="text-4xl font-bold text-green-600">{calculateInterviewScore()}</h2>
                          </div>
                        </div>
                      </Card>

                      <div className="grid md:grid-cols-2 gap-4">
                        <Card>
                          <h4 className="mb-3 flex items-center gap-2">
                            <Check className="w-5 h-5 text-green-500" />
                            Strengths
                          </h4>
                          <ul className="space-y-2">
                            {['Well-structured responses', 'Good role understanding', 'Clear communication'].map((s, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm">
                                <ChevronRight className="w-4 h-4 text-green-500 mt-0.5" />
                                <span>{s}</span>
                              </li>
                            ))}
                          </ul>
                        </Card>

                        <Card>
                          <h4 className="mb-3 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-orange-500" />
                            Improvements
                          </h4>
                          <ul className="space-y-2">
                            {['Add specific examples', 'Quantify achievements', 'Practice conciseness'].map((s, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm">
                                <ChevronRight className="w-4 h-4 text-orange-500 mt-0.5" />
                                <span>{s}</span>
                              </li>
                            ))}
                          </ul>
                        </Card>
                      </div>

                      <div className="flex gap-4">
                        <Button variant="primary" className="flex-1" onClick={closeModal}>
                          <Play className="w-4 h-4 mr-2" />
                          New Interview
                        </Button>
                        <Button variant="outline" className="flex-1">
                          Download Report
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              // Other Tools Results Modal
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-[rgb(var(--color-surface))] rounded-2xl shadow-2xl z-50 p-8"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="mb-1">{selectedTool.name}</h3>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))]">Analysis Complete</p>
                  </div>
                  <button
                    onClick={closeModal}
                    className="w-10 h-10 rounded-full bg-[rgb(var(--color-border))] flex items-center justify-center hover:bg-[rgb(var(--color-border))]/80"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <Card>
                    <h4 className="mb-4">Analysis Results</h4>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                      Based on your profile: {user?.skills?.slice(0, 3).join(', ')} | Target: {user?.interestedCompanies?.[0]}
                    </p>
                  </Card>

                  <div className="flex gap-4">
                    <Button variant="primary" className="flex-1">
                      <FileText className="w-4 h-4 mr-2" />
                      Download Report
                    </Button>
                    <Button variant="outline" className="flex-1" onClick={closeModal}>
                      Run Again
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}