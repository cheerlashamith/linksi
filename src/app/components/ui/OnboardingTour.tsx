import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import { Button } from './Button';

interface TourStep {
  title: string;
  description: string;
  target?: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

const tourSteps: TourStep[] = [
  {
    title: 'Welcome to Linksi! 🎉',
    description: 'Let\'s take a quick tour to help you get started with the platform. This will only take a minute!',
  },
  {
    title: 'Dashboard Overview',
    description: 'Your dashboard shows your placement progress, recent activities, and recommended jobs tailored for you.',
  },
  {
    title: 'Quick Actions',
    description: 'Use Quick Actions to apply for jobs, update your resume, schedule interviews, and send messages quickly.',
  },
  {
    title: 'Application Tracker',
    description: 'Track all your applications with our Kanban board. Move cards between stages as you progress through interviews.',
  },
  {
    title: 'Messages & Notifications',
    description: 'Stay connected with admins and recruiters. Get real-time updates about interviews, offers, and placement drives.',
  },
  {
    title: 'AI-Powered Tools',
    description: 'Use our AI Resume Builder and Mock Interviews to boost your chances and prepare for success.',
  },
  {
    title: 'Global Search (⌘K)',
    description: 'Press Cmd+K (or Ctrl+K) anytime to quickly search for jobs, companies, messages, and more across the platform.',
  },
  {
    title: 'You\'re All Set! 🚀',
    description: 'You\'re ready to start your placement journey. Need help? Click the help button in the bottom-right corner.',
  },
];

export const OnboardingTour: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [hasSeenTour, setHasSeenTour] = useState(false);

  useEffect(() => {
    // Check if user has seen the tour
    const tourCompleted = localStorage.getItem('linksi_tour_completed');
    if (!tourCompleted) {
      // Show tour after a short delay
      setTimeout(() => {
        setIsActive(true);
      }, 1000);
    } else {
      setHasSeenTour(true);
    }
  }, []);

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      completeTour();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const completeTour = () => {
    localStorage.setItem('linksi_tour_completed', 'true');
    setIsActive(false);
    setHasSeenTour(true);
  };

  const skipTour = () => {
    completeTour();
  };

  const restartTour = () => {
    setCurrentStep(0);
    setIsActive(true);
  };

  const currentStepData = tourSteps[currentStep];
  const progress = ((currentStep + 1) / tourSteps.length) * 100;

  return (
    <>
      {/* Tour Modal */}
      <AnimatePresence>
        {isActive && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999]"
            />

            {/* Tour Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[10000] w-full max-w-lg mx-4"
            >
              <div className="bg-[rgb(var(--color-surface))] rounded-2xl shadow-2xl border border-[rgb(var(--color-border))] overflow-hidden">
                {/* Progress Bar */}
                <div className="h-1 bg-[rgb(var(--color-border))]">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* Step Counter */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))] flex items-center justify-center text-white font-bold text-sm">
                        {currentStep + 1}
                      </div>
                      <span className="text-sm text-[rgb(var(--color-text-tertiary))]">
                        of {tourSteps.length}
                      </span>
                    </div>
                    <button
                      onClick={skipTour}
                      className="text-sm text-[rgb(var(--color-text-tertiary))] hover:text-[rgb(var(--color-text-primary))] transition-colors"
                    >
                      Skip Tour
                    </button>
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center mb-6 mx-auto">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>

                  {/* Title & Description */}
                  <h2 className="text-2xl font-black text-[rgb(var(--color-text-primary))] text-center mb-4 leading-tight">
                    {currentStepData.title}
                  </h2>
                  <p className="text-[rgb(var(--color-text-secondary))] text-center leading-relaxed mb-8">
                    {currentStepData.description}
                  </p>

                  {/* Navigation Buttons */}
                  <div className="flex items-center justify-center gap-3">
                    {currentStep > 0 && (
                      <Button
                        variant="secondary"
                        onClick={handlePrev}
                        className="flex-1 max-w-[200px]"
                      >
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                    )}
                    <Button
                      variant="primary"
                      onClick={handleNext}
                      className={currentStep === 0 ? "w-full max-w-[200px]" : "flex-1 max-w-[200px]"}
                    >
                      {currentStep === tourSteps.length - 1 ? (
                        'Get Started'
                      ) : (
                        <>
                          Next
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Step Indicators */}
                  <div className="flex items-center justify-center gap-2 mt-6">
                    {tourSteps.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentStep(index)}
                        className={`h-2 rounded-full transition-all ${
                          index === currentStep
                            ? 'w-8 bg-[rgb(var(--color-primary))]'
                            : index < currentStep
                            ? 'w-2 bg-[rgb(var(--color-primary)/0.5)]'
                            : 'w-2 bg-[rgb(var(--color-border))]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};