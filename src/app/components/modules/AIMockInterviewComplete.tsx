import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles, Play, Pause, RotateCcw, Volume2, AlertCircle, CheckCircle,
  TrendingUp, Star, ChevronRight, Clock, Zap, Brain, MessageSquare, Download
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useToast } from '../ui/Toast';

interface InterviewQuestion {
  id: string;
  question: string;
  skill: string;
  depth: 'shallow' | 'medium' | 'deep';
}

interface StudentAnswer {
  questionId: string;
  answer: string;
  clarityScore: number;
  accuracyScore: number;
  feedback: string;
}

export const AIMockInterviewComplete: React.FC = () => {
  const toast = useToast();
  const [activeView, setActiveView] = useState<'setup' | 'interview' | 'report'>('setup');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['React', 'JavaScript']);
  const [interviewDepth, setInterviewDepth] = useState<'shallow' | 'medium' | 'deep'>('medium');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [studentAnswers, setStudentAnswers] = useState<StudentAnswer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');

  const mockQuestions: InterviewQuestion[] = [
    {
      id: 'q1',
      question: 'Explain the component lifecycle in React and what methods are called at each stage.',
      skill: 'React',
      depth: 'deep'
    },
    {
      id: 'q2',
      question: 'What is the difference between state and props? Provide an example.',
      skill: 'React',
      depth: 'medium'
    },
    {
      id: 'q3',
      question: 'How would you optimize performance in a large React application?',
      skill: 'React',
      depth: 'deep'
    },
    {
      id: 'q4',
      question: 'Explain closures in JavaScript and provide a practical use case.',
      skill: 'JavaScript',
      depth: 'medium'
    },
    {
      id: 'q5',
      question: 'What is event delegation and why is it useful?',
      skill: 'JavaScript',
      depth: 'medium'
    }
  ];

  const generateMockFeedback = (answer: string, question: string): StudentAnswer => {
    const answerLength = answer.split(' ').length;
    const clarity = Math.min(100, 50 + (answerLength / 10) * 10);
    const accuracy = Math.min(100, 60 + (answerLength / 15) * 20);

    const feedbackOptions = [
      'Good explanation with practical examples. Consider adding more technical details.',
      'Strong understanding demonstrated. Try to elaborate on edge cases.',
      'Solid foundation. Could improve with real-world implementation details.',
      'Excellent response showing deep understanding of the concept.',
      'Good start, but try to be more specific about the technical aspects.'
    ];

    return {
      questionId: mockQuestions[currentQuestionIndex].id,
      answer,
      clarityScore: Math.round(clarity),
      accuracyScore: Math.round(accuracy),
      feedback: feedbackOptions[Math.floor(Math.random() * feedbackOptions.length)]
    };
  };

  const handleStartInterview = () => {
    setActiveView('interview');
    setCurrentQuestionIndex(0);
    setStudentAnswers([]);
  };

  const handleSubmitAnswer = () => {
    const feedback = generateMockFeedback(currentAnswer, mockQuestions[currentQuestionIndex].question);
    setStudentAnswers([...studentAnswers, feedback]);
    
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentAnswer('');
    } else {
      setActiveView('report');
    }
  };

  const calculateOverallScore = () => {
    if (studentAnswers.length === 0) return 0;
    const avgClarity = studentAnswers.reduce((sum, a) => sum + a.clarityScore, 0) / studentAnswers.length;
    const avgAccuracy = studentAnswers.reduce((sum, a) => sum + a.accuracyScore, 0) / studentAnswers.length;
    return Math.round((avgClarity + avgAccuracy) / 2);
  };

  const getReadinessLevel = (score: number) => {
    if (score >= 85) return { level: 'Strong', color: 'text-[rgb(var(--color-success))]', bg: 'bg-[rgb(var(--color-success-light))]' };
    if (score >= 70) return { level: 'Ready', color: 'text-[rgb(var(--color-info))]', bg: 'bg-[rgb(var(--color-info-light))]' };
    if (score >= 50) return { level: 'Partial', color: 'text-[rgb(var(--color-warning))]', bg: 'bg-[rgb(var(--color-warning-light))]' };
    return { level: 'Not Ready', color: 'text-[rgb(var(--color-error))]', bg: 'bg-[rgb(var(--color-error-light))]' };
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-1">
          AI Mock Interview
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Practice technical interviews powered by AI
        </p>
      </div>

      <AnimatePresence mode="wait">
        {/* Setup View */}
        {activeView === 'setup' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">Interview Setup</h2>
              
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Select Skills to Practice</label>
                <div className="flex flex-wrap gap-2">
                  {['React', 'JavaScript', 'Python', 'Java', 'System Design'].map(skill => (
                    <button
                      key={skill}
                      onClick={() => {
                        setSelectedSkills(prev =>
                          prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
                        );
                      }}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        selectedSkills.includes(skill)
                          ? 'bg-[rgb(var(--color-primary))] text-white'
                          : 'bg-[rgb(var(--color-background-secondary))] text-[rgb(var(--color-text-primary))] border border-[rgb(var(--color-border))]'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Interview Depth</label>
                <div className="grid grid-cols-3 gap-2">
                  {['shallow', 'medium', 'deep'].map(depth => (
                    <button
                      key={depth}
                      onClick={() => setInterviewDepth(depth as any)}
                      className={`p-3 rounded-lg border transition-all text-center ${
                        interviewDepth === depth
                          ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary-light))]'
                          : 'border-[rgb(var(--color-border))] bg-white'
                      }`}
                    >
                      <div className="font-medium capitalize text-sm">{depth}</div>
                      <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">
                        {depth === 'shallow' && '5-10 min'}
                        {depth === 'medium' && '15-20 min'}
                        {depth === 'deep' && '30+ min'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <Button className="w-full" onClick={handleStartInterview}>
                <Sparkles className="w-4 h-4 mr-2" />
                Start Interview
              </Button>
            </Card>

            <Card className="p-6 bg-[rgb(var(--color-info-light))]">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-[rgb(var(--color-info))] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">How It Works</p>
                  <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">
                    AI will ask you technical questions based on your selected skills. Speak naturally or type your answers. Your responses will be evaluated for clarity and technical accuracy.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Interview View */}
        {activeView === 'interview' && (
          <motion.div
            key="interview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="text-sm text-[rgb(var(--color-text-secondary))]">
                  Question {currentQuestionIndex + 1} of {mockQuestions.length}
                </div>
                <Badge variant="outline">
                  <Clock className="w-3 h-3 mr-1" />
                  {Math.floor(elapsedTime / 60)}:{String(elapsedTime % 60).padStart(2, '0')}
                </Badge>
              </div>

              <div className="mb-6 p-4 bg-[rgb(var(--color-background-secondary))] rounded-lg">
                <h2 className="text-lg font-semibold text-[rgb(var(--color-text-primary))] mb-3">
                  {mockQuestions[currentQuestionIndex].question}
                </h2>
                <div className="flex gap-2">
                  <Badge variant="outline">{mockQuestions[currentQuestionIndex].skill}</Badge>
                  <Badge variant="outline" className="capitalize">
                    {mockQuestions[currentQuestionIndex].depth}
                  </Badge>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Your Answer</label>
                <textarea
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  placeholder="Type your answer here..."
                  className="w-full p-3 border border-[rgb(var(--color-border))] rounded-lg font-mono text-sm resize-vertical"
                  rows={8}
                />
                <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">
                  {currentAnswer.split(' ').length} words
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setActiveView('setup')}>
                  Cancel
                </Button>
                <Button
                  className="flex-1"
                  onClick={handleSubmitAnswer}
                  disabled={currentAnswer.trim().length < 10}
                >
                  {currentQuestionIndex === mockQuestions.length - 1 ? 'Finish Interview' : 'Next Question'}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>

            <Card className="p-4 bg-[rgb(var(--color-background-secondary))]">
              <p className="text-xs text-[rgb(var(--color-text-secondary))]">
                💡 Tip: Provide detailed, structured answers. Include examples when possible.
              </p>
            </Card>
          </motion.div>
        )}

        {/* Report View */}
        {activeView === 'report' && (
          <motion.div
            key="report"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {(() => {
              const overallScore = calculateOverallScore();
              const readiness = getReadinessLevel(overallScore);
              return (
                <>
                  <Card className={`p-6 ${readiness.bg}`}>
                    <div className="text-center">
                      <div className={`text-4xl font-bold ${readiness.color} mb-2`}>
                        {overallScore}%
                      </div>
                      <p className={`text-sm font-medium ${readiness.color}`}>
                        Interview Readiness: {readiness.level}
                      </p>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">Performance Breakdown</h3>
                    <div className="space-y-4">
                      {studentAnswers.map((answer, idx) => (
                        <div key={idx} className="border border-[rgb(var(--color-border))] rounded-lg p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="font-medium text-sm">Question {idx + 1}</p>
                              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">
                                {mockQuestions[idx].question.substring(0, 60)}...
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-[rgb(var(--color-primary))]">
                                {Math.round((answer.clarityScore + answer.accuracyScore) / 2)}%
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 mb-3">
                            <div>
                              <div className="text-xs text-[rgb(var(--color-text-secondary))] mb-1">Clarity</div>
                              <div className="w-full bg-[rgb(var(--color-border))] rounded-full h-2">
                                <div
                                  className="bg-[rgb(var(--color-info))] h-2 rounded-full"
                                  style={{ width: `${answer.clarityScore}%` }}
                                />
                              </div>
                              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">
                                {answer.clarityScore}%
                              </p>
                            </div>
                            <div>
                              <div className="text-xs text-[rgb(var(--color-text-secondary))] mb-1">Accuracy</div>
                              <div className="w-full bg-[rgb(var(--color-border))] rounded-full h-2">
                                <div
                                  className="bg-[rgb(var(--color-success))] h-2 rounded-full"
                                  style={{ width: `${answer.accuracyScore}%` }}
                                />
                              </div>
                              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">
                                {answer.accuracyScore}%
                              </p>
                            </div>
                          </div>

                          <p className="text-xs text-[rgb(var(--color-text-secondary))] italic">
                            💡 {answer.feedback}
                          </p>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">Skill Confidence Update</h3>
                    {selectedSkills.map(skill => (
                      <div key={skill} className="flex items-center justify-between py-2 border-b border-[rgb(var(--color-border))] last:border-0">
                        <span className="text-sm">{skill}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-[rgb(var(--color-border))] rounded-full h-2">
                            <div
                              className="bg-[rgb(var(--color-success))] h-2 rounded-full"
                              style={{ width: `${50 + Math.random() * 30}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium w-10">
                            {Math.round(50 + Math.random() * 30)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </Card>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        setActiveView('setup');
                        setCurrentQuestionIndex(0);
                        setStudentAnswers([]);
                        setCurrentAnswer('');
                      }}
                    >
                      Try Again
                    </Button>
                    <Button className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Download Report
                    </Button>
                  </div>
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
