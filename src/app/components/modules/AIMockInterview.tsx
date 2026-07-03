import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, Play, Send, ChevronRight, Award, Check, TrendingUp,
  Clock, Target, Brain, Sparkles, ArrowRight, X, Mic, MicOff, 
  Volume2, VolumeX, Pause, RefreshCw
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useAuth } from '../../contexts/AuthContext';

interface Question {
  id: number;
  question: string;
  category: string;
}

interface Answer {
  questionId: number;
  answer: string;
  duration: number;
  wordCount: number;
}

export const AIMockInterview: React.FC = () => {
  const { user } = useAuth();
  const [step, setStep] = useState<'setup' | 'interview' | 'results'>('setup');
  const [selectedCompany, setSelectedCompany] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes per question
  const [isTimerActive, setIsTimerActive] = useState(false);
  
  // Voice-related states
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAIVoiceEnabled, setIsAIVoiceEnabled] = useState(true);
  const [transcript, setTranscript] = useState('');
  const [answerStartTime, setAnswerStartTime] = useState<number | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  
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
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        if (isListening) {
          recognitionRef.current?.start();
        }
      };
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
  }, []);

  // Generate questions based on user profile
  const generateQuestions = (): Question[] => {
    const skills = user?.skills || [];
    const company = selectedCompany;
    const role = selectedRole;

    const baseQuestions: Question[] = [
      {
        id: 1,
        question: `Hello! Thank you for joining this interview today. Let's start with an introduction. Tell me about yourself and why you're interested in the ${role} position at ${company}.`,
        category: 'Introduction'
      },
      {
        id: 2,
        question: `That's great to hear! Now, how would your experience with ${skills[0] || 'technology'} help you succeed in this role? Can you provide specific examples?`,
        category: 'Technical'
      },
      {
        id: 3,
        question: `Excellent! ${company} values innovation highly. Can you describe a time when you implemented an innovative solution to a challenging problem? What was your approach?`,
        category: 'Behavioral'
      },
      {
        id: 4,
        question: `I see you have experience with ${skills.slice(0, 3).join(', ')}. Among these skills, which one do you consider your strongest and why? Give me examples of how you've applied it.`,
        category: 'Technical'
      },
      {
        id: 5,
        question: `Looking ahead, where do you see yourself in 5 years, particularly in the context of working at ${company}? What are your career aspirations?`,
        category: 'Career Goals'
      }
    ];

    return baseQuestions;
  };

  const questions = generateQuestions();
  const currentQuestion = questions[currentQuestionIndex];

  // Text-to-Speech function
  const speakText = (text: string) => {
    if (!isAIVoiceEnabled || !synthRef.current) return;

    synthRef.current.cancel(); // Cancel any ongoing speech
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Try to use a more natural voice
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

  const startInterview = () => {
    if (selectedCompany && selectedRole) {
      setStep('interview');
      setIsTimerActive(true);
      
      // Welcome message
      setTimeout(() => {
        speakText(`Welcome to your AI mock interview for the ${selectedRole} position at ${selectedCompany}. I'll be asking you 5 questions. Take your time to think and respond naturally. Let's begin!`);
      }, 500);
      
      // Speak first question
      setTimeout(() => {
        speakText(currentQuestion.question);
      }, 8000);
    }
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setIsListening(true);
      setAnswerStartTime(Date.now());
      recognitionRef.current.start();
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

  const handleAnswerSubmit = () => {
    if (currentAnswer.trim()) {
      const wordCount = currentAnswer.split(' ').filter(w => w).length;
      const duration = recordingDuration || Math.floor(Math.random() * 60) + 30;
      
      setAnswers([...answers, { 
        questionId: currentQuestion.id, 
        answer: currentAnswer,
        duration,
        wordCount
      }]);
      
      setCurrentAnswer('');
      setTranscript('');
      setTimeLeft(180);
      setRecordingDuration(0);
      setAnswerStartTime(null);

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        
        // Speak transition and next question
        setTimeout(() => {
          speakText("Thank you for your response. Let's move on to the next question.");
        }, 500);
        
        setTimeout(() => {
          speakText(questions[currentQuestionIndex + 1].question);
        }, 4000);
      } else {
        setStep('results');
        setIsTimerActive(false);
        
        // Final message
        setTimeout(() => {
          speakText("Great job! You've completed all the questions. Let me analyze your performance.");
        }, 500);
      }
    }
  };

  const calculateScore = () => {
    if (answers.length === 0) return 0;
    
    let score = 0;
    
    answers.forEach(ans => {
      // Word count scoring (max 25 points)
      if (ans.wordCount > 100) score += 25;
      else if (ans.wordCount > 70) score += 20;
      else if (ans.wordCount > 50) score += 15;
      else if (ans.wordCount > 30) score += 10;
      else score += 5;
      
      // Duration scoring (max 15 points)
      if (ans.duration >= 60 && ans.duration <= 120) score += 15;
      else if (ans.duration >= 30) score += 10;
      else score += 5;
    });
    
    // Base score for completion
    score += 20;
    
    return Math.min(100, Math.round(score / answers.length));
  };

  const score = calculateScore();

  // Timer effect
  React.useEffect(() => {
    let interval: any;
    if (isTimerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timeLeft]);

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="mb-2">AI Mock Interview</h2>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Practice interviews with AI-powered questions tailored to your profile
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {/* Setup Step */}
        {step === 'setup' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <Card className="bg-gradient-to-br from-[#C8102E]/10 to-[#9B0020]/10">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center flex-shrink-0">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-2">Personalized Interview Questions</h3>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    Based on your profile skills: {user?.skills?.slice(0, 4).join(', ')}
                  </p>
                </div>
              </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <h4 className="mb-4">Select Target Company</h4>
                <div className="space-y-2">
                  {user?.interestedCompanies?.map((company, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setSelectedCompany(company)}
                      className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                        selectedCompany === company
                          ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary)/0.1)]'
                          : 'border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary)/0.3)]'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{company}</span>
                        {selectedCompany === company && (
                          <Check className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </Card>

              <Card>
                <h4 className="mb-4">Select Role</h4>
                <div className="space-y-2">
                  {user?.careerInterests?.map((role, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setSelectedRole(role)}
                      className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                        selectedRole === role
                          ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary)/0.1)]'
                          : 'border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary)/0.3)]'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{role}</span>
                        {selectedRole === role && (
                          <Check className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </Card>
            </div>

            {selectedCompany && selectedRole && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="bg-green-500/10 border border-green-500/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="mb-2">Ready to Start!</h4>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                        {questions.length} personalized questions for {selectedRole} at {selectedCompany}
                      </p>
                    </div>
                    <Button variant="primary" size="lg" onClick={startInterview}>
                      <Play className="w-5 h-5 mr-2" />
                      Start Interview
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Interview Step */}
        {step === 'interview' && (
          <motion.div
            key="interview"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Progress Bar */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </p>
                  <h4>{currentQuestion.category}</h4>
                </div>
                <Badge variant={timeLeft < 60 ? 'error' : 'secondary'} className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </Badge>
              </div>
              <div className="h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[#9B0020]"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </Card>

            {/* Question Card */}
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-gradient-to-br from-[#C8102E]/5 to-[#9B0020]/5">
                {/* AI Voice Status */}
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-[rgb(var(--color-border))]">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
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
                    className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                    title={isAIVoiceEnabled ? 'Mute AI Voice' : 'Enable AI Voice'}
                  >
                    {isAIVoiceEnabled ? (
                      <Volume2 className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                    ) : (
                      <VolumeX className="w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[rgb(var(--color-primary))] flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2">{currentQuestion.question}</h3>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                      Use voice or type your answer. Aim for 1-2 minutes.
                    </p>
                  </div>
                </div>

                {/* Voice Recording Controls */}
                <div className="mb-6">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <button
                      onClick={isListening ? stopListening : startListening}
                      disabled={isSpeaking}
                      className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                        isListening
                          ? 'bg-red-500 hover:bg-red-600 animate-pulse shadow-lg shadow-red-500/50'
                          : isSpeaking
                          ? 'bg-[rgb(var(--color-border))] cursor-not-allowed'
                          : 'bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-dark))] shadow-lg'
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
                      className="text-center"
                    >
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <p className="text-sm font-semibold text-red-500">Recording...</p>
                      </div>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                        Speak clearly and naturally. Click the mic again to stop.
                      </p>
                    </motion.div>
                  )}
                  
                  {!isListening && !isSpeaking && (
                    <p className="text-center text-sm text-[rgb(var(--color-text-tertiary))]">
                      Click the microphone to start your voice answer
                    </p>
                  )}
                  
                  {isSpeaking && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center"
                    >
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                        Wait for the interviewer to finish speaking...
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* Text Answer Area */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-semibold text-[rgb(var(--color-text-primary))]">
                      Your Answer {transcript && '(Voice Transcription)'}
                    </label>
                    {recordingDuration > 0 && (
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">
                        Recording Duration: {recordingDuration}s
                      </span>
                    )}
                  </div>
                  <textarea
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    placeholder="Your voice answer will appear here, or you can type manually..."
                    className="w-full px-4 py-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] min-h-[150px] resize-none"
                  />
                </div>

                <div className="flex items-center justify-between">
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
                  </div>
                  <Button
                    variant="primary"
                    onClick={handleAnswerSubmit}
                    disabled={currentAnswer.trim().length < 10 || isListening || isSpeaking}
                  >
                    {currentQuestionIndex < questions.length - 1 ? (
                      <>
                        Next Question
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      <>
                        Submit Interview
                        <Check className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}

        {/* Results Step */}
        {step === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <Card className="bg-gradient-to-br from-[#C8102E]/10 to-[#9B0020]/10">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center flex-shrink-0">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-2">Personalized Interview Questions</h3>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    Based on your profile skills: {user?.skills?.slice(0, 4).join(', ')}
                  </p>
                </div>
              </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <h4 className="mb-4 flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-500" />
                  Strengths
                </h4>
                <ul className="space-y-2">
                  {[
                    'Well-structured responses',
                    'Good understanding of role requirements',
                    'Clear communication style'
                  ].map((strength, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <ChevronRight className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card>
                <h4 className="mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-orange-500" />
                  Areas to Improve
                </h4>
                <ul className="space-y-2">
                  {[
                    'Add more specific examples from your experience',
                    'Quantify your achievements where possible',
                    'Practice concise yet comprehensive answers'
                  ].map((improvement, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <ChevronRight className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                      <span>{improvement}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <Card className="bg-gradient-to-br from-[#C8102E]/5 to-[#9B0020]/5">
              <h4 className="mb-3">AI Feedback</h4>
              <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4">
                Great job! Your answers demonstrated good knowledge of the role and company. 
                To improve further, focus on providing more quantifiable examples from your experience 
                with {user?.skills?.slice(0, 2).join(' and ')}. Your background aligns well with {selectedRole} positions.
              </p>
              <div className="flex gap-4">
                <Button variant="primary" onClick={() => {
                  setStep('setup');
                  setCurrentQuestionIndex(0);
                  setAnswers([]);
                  setSelectedCompany('');
                  setSelectedRole('');
                }}>
                  <Play className="w-4 h-4 mr-2" />
                  Start New Interview
                </Button>
                <Button variant="outline">
                  Download Report
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};