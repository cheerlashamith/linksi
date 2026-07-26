import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building, Star, Send, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export const CompanyFeedbackForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto mt-12">
        <Card className="p-12 text-center flex flex-col items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-green-100 dark:bg-green-500/20 rounded-full flex items-center justify-center mb-6"
          >
            <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
          </motion.div>
          <h2 className="text-3xl font-black text-[rgb(var(--color-text-primary))] mb-2">Thank You!</h2>
          <p className="text-[rgb(var(--color-text-secondary))]">Your feedback has been successfully submitted and will help us improve our placement drives.</p>
          <Button variant="primary" className="mt-8" onClick={() => setSubmitted(false)}>Submit Another</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))]">Corporate Feedback</h1>
        <p className="text-[rgb(var(--color-text-secondary))] mt-2">Please share your experience regarding the recent placement drive.</p>
      </div>

      <Card className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-[rgb(var(--color-text-primary))] mb-2">Company Name *</label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                <Input required className="pl-9" placeholder="e.g. AsterByte Systems" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-[rgb(var(--color-text-primary))] mb-2">Representative Name *</label>
              <Input required placeholder="John Doe" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[rgb(var(--color-text-primary))] mb-2">Drive Date *</label>
            <Input required type="date" />
          </div>

          <div>
            <label className="block text-sm font-bold text-[rgb(var(--color-text-primary))] mb-3">Overall Experience Rating *</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`p-2 rounded-lg transition-colors ${rating >= star ? 'text-yellow-500' : 'text-[rgb(var(--color-border))] hover:text-yellow-200'}`}
                >
                  <Star className="w-8 h-8 fill-current" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[rgb(var(--color-text-primary))] mb-2">Detailed Comments</label>
            <textarea 
              className="w-full h-32 px-4 py-3 rounded-xl bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:border-[rgb(var(--color-primary))] resize-none"
              placeholder="How was the quality of candidates? How was the drive organization?"
            />
          </div>

          <div className="pt-4 border-t border-[rgb(var(--color-border))] flex justify-end">
            <Button type="submit" variant="primary" disabled={rating === 0} className="px-8">
              <Send className="w-4 h-4 mr-2" /> Submit Feedback
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
