import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle, 
  XCircle, 
  FileText, 
  Search, 
  Filter, 
  Download,
  Building,
  User,
  Star,
  MessageSquare
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';

interface ValidationRequest {
  id: string;
  studentName: string;
  companyName: string;
  role: string;
  ctc: string;
  uploadedAt: string;
  status: 'pending' | 'verified' | 'rejected';
}

interface CompanyFeedback {
  id: string;
  companyName: string;
  driveDate: string;
  overallRating: number;
  comments: string;
}

const DEMO_REQUESTS: ValidationRequest[] = [
  { id: 'v1', studentName: 'Alex Kumar', companyName: 'AsterByte Systems', role: 'SDE I', ctc: '18 LPA', uploadedAt: '2 hours ago', status: 'pending' },
  { id: 'v2', studentName: 'Sarah Johnson', companyName: 'Google', role: 'Frontend Engineer', ctc: '32 LPA', uploadedAt: '1 day ago', status: 'verified' },
  { id: 'v3', studentName: 'Michael Chen', companyName: 'TechNova', role: 'Data Analyst', ctc: '12 LPA', uploadedAt: '2 days ago', status: 'rejected' },
];

const DEMO_FEEDBACK: CompanyFeedback[] = [
  { id: 'f1', companyName: 'AsterByte Systems', driveDate: 'Oct 25, 2026', overallRating: 4.5, comments: 'Students showed excellent problem-solving skills. Would love to see more system design preparation next year.' },
  { id: 'f2', companyName: 'TechNova', driveDate: 'Oct 20, 2026', overallRating: 5, comments: 'Great coordination by the placement cell. Smooth drive.' }
];

export const TPOOfferValidation: React.FC = () => {
  const [requests, setRequests] = useState<ValidationRequest[]>(DEMO_REQUESTS);
  const [activeTab, setActiveTab] = useState<'validation' | 'feedback'>('validation');
  const [selectedRequest, setSelectedRequest] = useState<ValidationRequest | null>(null);

  const pendingCount = requests.filter(r => r.status === 'pending').length;

  const handleVerify = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'verified' } : r));
    setSelectedRequest(null);
  };

  const handleReject = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
    setSelectedRequest(null);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))]">Offers & Feedback</h1>
          <p className="text-[rgb(var(--color-text-secondary))] mt-1">Validate student offers and review corporate feedback.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[rgb(var(--color-border))]">
        <button
          onClick={() => setActiveTab('validation')}
          className={`pb-3 px-4 text-sm font-bold flex items-center gap-2 ${
            activeTab === 'validation'
              ? 'border-b-2 border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))]'
              : 'text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'
          }`}
        >
          Offer Validation {pendingCount > 0 && <Badge variant="primary" className="ml-1">{pendingCount}</Badge>}
        </button>
        <button
          onClick={() => setActiveTab('feedback')}
          className={`pb-3 px-4 text-sm font-bold flex items-center gap-2 ${
            activeTab === 'feedback'
              ? 'border-b-2 border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))]'
              : 'text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'
          }`}
        >
          Company Feedback
        </button>
      </div>

      {activeTab === 'validation' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
              <input
                type="text"
                placeholder="Search students..."
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
              />
            </div>
            
            <div className="space-y-3">
              {requests.map(req => (
                <motion.div key={req.id} whileHover={{ scale: 1.02 }} onClick={() => setSelectedRequest(req)}>
                  <Card className={`p-4 cursor-pointer transition-all ${selectedRequest?.id === req.id ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary)/0.05)]' : 'hover:border-[rgb(var(--color-border-subtle))]'}`}>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-[rgb(var(--color-text-secondary))]" />
                        <span className="font-bold text-sm text-[rgb(var(--color-text-primary))]">{req.studentName}</span>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        req.status === 'verified' ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' :
                        req.status === 'rejected' ? 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400' :
                        'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400'
                      }`}>
                        {req.status}
                      </span>
                    </div>
                    <div className="text-xs text-[rgb(var(--color-text-secondary))] flex items-center gap-1 mt-1">
                      <Building className="w-3 h-3" /> {req.companyName}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedRequest ? (
              <Card className="p-6 h-full border-l-4 border-l-[rgb(var(--color-primary))]">
                <div className="flex items-start justify-between mb-6 border-b border-[rgb(var(--color-border))] pb-6">
                  <div>
                    <h2 className="text-xl font-black text-[rgb(var(--color-text-primary))]">{selectedRequest.studentName}</h2>
                    <p className="text-[rgb(var(--color-text-secondary))] text-sm mt-1">Uploaded {selectedRequest.uploadedAt}</p>
                  </div>
                  <div className="flex gap-2">
                    {selectedRequest.status === 'pending' && (
                      <>
                        <Button variant="outline" className="text-red-600 hover:bg-red-50" onClick={() => handleReject(selectedRequest.id)}>
                          <XCircle className="w-4 h-4 mr-2" /> Reject
                        </Button>
                        <Button variant="primary" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleVerify(selectedRequest.id)}>
                          <CheckCircle className="w-4 h-4 mr-2" /> Verify Offer
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-[rgb(var(--color-background-secondary))] p-4 rounded-xl border border-[rgb(var(--color-border))]">
                    <p className="text-xs text-[rgb(var(--color-text-secondary))] uppercase tracking-wider font-bold mb-1">Company</p>
                    <p className="font-bold text-[rgb(var(--color-text-primary))] flex items-center gap-2">
                      <Building className="w-4 h-4 text-[rgb(var(--color-primary))]" /> {selectedRequest.companyName}
                    </p>
                  </div>
                  <div className="bg-[rgb(var(--color-background-secondary))] p-4 rounded-xl border border-[rgb(var(--color-border))]">
                    <p className="text-xs text-[rgb(var(--color-text-secondary))] uppercase tracking-wider font-bold mb-1">Role</p>
                    <p className="font-bold text-[rgb(var(--color-text-primary))]">{selectedRequest.role}</p>
                  </div>
                  <div className="bg-[rgb(var(--color-background-secondary))] p-4 rounded-xl border border-[rgb(var(--color-border))]">
                    <p className="text-xs text-[rgb(var(--color-text-secondary))] uppercase tracking-wider font-bold mb-1">Reported CTC</p>
                    <p className="font-bold text-[rgb(var(--color-text-primary))] text-lg">{selectedRequest.ctc}</p>
                  </div>
                </div>

                <div className="border-2 border-dashed border-[rgb(var(--color-border))] rounded-xl p-8 flex flex-col items-center justify-center text-[rgb(var(--color-text-secondary))]">
                  <FileText className="w-12 h-12 mb-4 text-[rgb(var(--color-primary))]" />
                  <p className="font-bold text-[rgb(var(--color-text-primary))] mb-1">offer_letter_signed.pdf</p>
                  <p className="text-sm mb-4">2.4 MB</p>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Download className="w-4 h-4" /> Download Document
                  </Button>
                </div>
              </Card>
            ) : (
              <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-[rgb(var(--color-border))] rounded-xl p-12 text-[rgb(var(--color-text-secondary))]">
                <FileText className="w-12 h-12 mb-4 opacity-20" />
                <p>Select a request from the queue to review details.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEMO_FEEDBACK.map(feedback => (
            <Card key={feedback.id} className="p-6">
              <div className="flex items-start justify-between mb-4 pb-4 border-b border-[rgb(var(--color-border))]">
                <div>
                  <h3 className="font-bold text-lg text-[rgb(var(--color-text-primary))] flex items-center gap-2">
                    <Building className="w-5 h-5 text-[rgb(var(--color-primary))]" /> {feedback.companyName}
                  </h3>
                  <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Drive Date: {feedback.driveDate}</p>
                </div>
                <div className="flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded text-yellow-700 dark:text-yellow-500 font-bold text-sm">
                  <Star className="w-4 h-4 fill-current" /> {feedback.overallRating.toFixed(1)}
                </div>
              </div>
              <div className="flex gap-3">
                <MessageSquare className="w-5 h-5 text-[rgb(var(--color-text-tertiary))] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-[rgb(var(--color-text-primary))] italic">"{feedback.comments}"</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
