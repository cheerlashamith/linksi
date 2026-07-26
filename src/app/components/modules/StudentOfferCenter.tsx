import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  Download, 
  Upload, 
  CheckCircle, 
  XCircle, 
  DollarSign,
  FileText,
  AlertCircle,
  PartyPopper
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface Offer {
  id: string;
  companyName: string;
  role: string;
  ctc: {
    total: number;
    base: number;
    bonus: number;
    stocks: number;
  };
  status: 'pending' | 'accepted' | 'declined';
  deadline: string;
}

const DEMO_OFFERS: Offer[] = [
  {
    id: 'off-1',
    companyName: 'AsterByte Systems',
    role: 'Software Development Engineer I',
    ctc: {
      total: 1800000,
      base: 1200000,
      bonus: 200000,
      stocks: 400000
    },
    status: 'pending',
    deadline: '2026-11-15'
  }
];

export const StudentOfferCenter: React.FC = () => {
  const [offers, setOffers] = useState<Offer[]>(DEMO_OFFERS);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(DEMO_OFFERS[0] || null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleAccept = (id: string) => {
    setOffers(prev => prev.map(o => o.id === id ? { ...o, status: 'accepted' } : o));
    setSelectedOffer(prev => prev?.id === id ? { ...prev, status: 'accepted' } : prev);
  };

  const handleDecline = (id: string) => {
    setOffers(prev => prev.map(o => o.id === id ? { ...o, status: 'declined' } : o));
    setSelectedOffer(prev => prev?.id === id ? { ...prev, status: 'declined' } : prev);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))]">Offer Center</h1>
        <p className="text-[rgb(var(--color-text-secondary))] mt-1">Review your placement offers, analyze CTC breakdowns, and make your decision.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Offer List */}
        <div className="lg:col-span-1 space-y-4">
          {offers.length === 0 ? (
            <Card className="p-6 text-center text-[rgb(var(--color-text-secondary))]">
              No offers yet. Keep interviewing!
            </Card>
          ) : (
            offers.map(offer => (
              <motion.div key={offer.id} whileHover={{ scale: 1.02 }} onClick={() => setSelectedOffer(offer)}>
                <Card className={`p-4 cursor-pointer transition-all ${selectedOffer?.id === offer.id ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary)/0.05)]' : 'hover:border-[rgb(var(--color-border-subtle))]'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[rgb(var(--color-primary)/0.1)] flex items-center justify-center">
                        <Briefcase className="w-4 h-4 text-[rgb(var(--color-primary))]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[rgb(var(--color-text-primary))]">{offer.companyName}</h4>
                        <p className="text-xs text-[rgb(var(--color-text-secondary))]">{offer.role}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-bold text-[rgb(var(--color-text-primary))]">{formatCurrency(offer.ctc.total)}</span>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
                      offer.status === 'accepted' ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' :
                      offer.status === 'declined' ? 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400' :
                      'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400'
                    }`}>
                      {offer.status}
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>

        {/* Offer Detail */}
        <div className="lg:col-span-2">
          {selectedOffer ? (
            <Card className="p-8 relative overflow-hidden h-full">
              {/* Dynamic Success Background */}
              <AnimatePresence>
                {selectedOffer.status === 'accepted' && (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/10 pointer-events-none"
                  />
                )}
              </AnimatePresence>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8 pb-6 border-b border-[rgb(var(--color-border))]">
                  <div>
                    <h2 className="text-2xl font-black text-[rgb(var(--color-text-primary))]">{selectedOffer.companyName}</h2>
                    <p className="text-lg text-[rgb(var(--color-primary))] font-bold mt-1">{selectedOffer.role}</p>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-2 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" /> Respond by {new Date(selectedOffer.deadline).toLocaleDateString()}
                    </p>
                  </div>
                  {selectedOffer.status === 'accepted' && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-green-100 dark:bg-green-500/20 rounded-full flex items-center justify-center mb-2">
                        <PartyPopper className="w-8 h-8 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="font-bold text-green-600 dark:text-green-400">Offer Accepted!</span>
                    </motion.div>
                  )}
                  {selectedOffer.status === 'declined' && (
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-red-100 dark:bg-red-500/20 rounded-full flex items-center justify-center mb-2">
                        <XCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
                      </div>
                      <span className="font-bold text-red-600 dark:text-red-400">Offer Declined</span>
                    </div>
                  )}
                </div>

                <div className="mb-8">
                  <h3 className="text-sm font-bold text-[rgb(var(--color-text-secondary))] uppercase tracking-wider mb-4">CTC Breakdown</h3>
                  
                  <div className="bg-[rgb(var(--color-background-secondary))] rounded-xl p-6 border border-[rgb(var(--color-border))]">
                    <div className="flex items-end justify-between mb-6 pb-6 border-b border-[rgb(var(--color-border))]">
                      <div>
                        <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">Total Compensation</p>
                        <p className="text-3xl font-black text-[rgb(var(--color-text-primary))]">{formatCurrency(selectedOffer.ctc.total)}</p>
                      </div>
                      <DollarSign className="w-12 h-12 text-[rgb(var(--color-primary)/0.2)]" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <p className="text-xs text-[rgb(var(--color-text-secondary))] uppercase tracking-wider font-bold mb-1">Base Salary</p>
                        <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{formatCurrency(selectedOffer.ctc.base)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[rgb(var(--color-text-secondary))] uppercase tracking-wider font-bold mb-1">Sign-on Bonus</p>
                        <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{formatCurrency(selectedOffer.ctc.bonus)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[rgb(var(--color-text-secondary))] uppercase tracking-wider font-bold mb-1">ESOPs / RSUs</p>
                        <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{formatCurrency(selectedOffer.ctc.stocks)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <Button variant="outline" className="flex items-center gap-2">
                    <Download className="w-4 h-4" /> Download Official Letter
                  </Button>
                  {selectedOffer.status === 'pending' && (
                    <Button variant="outline" className="flex items-center gap-2 border-dashed">
                      <Upload className="w-4 h-4" /> Upload Signed Copy
                    </Button>
                  )}
                </div>

                {selectedOffer.status === 'pending' && (
                  <div className="mt-8 pt-6 border-t border-[rgb(var(--color-border))] flex justify-end gap-4">
                    <Button variant="outline" className="text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10" onClick={() => handleDecline(selectedOffer.id)}>
                      Decline Offer
                    </Button>
                    <Button variant="primary" className="bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20" onClick={() => handleAccept(selectedOffer.id)}>
                      Accept Offer
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ) : (
            <Card className="p-12 text-center h-full flex flex-col items-center justify-center text-[rgb(var(--color-text-secondary))] border-dashed border-2">
              <FileText className="w-12 h-12 mb-4 opacity-20" />
              <p>Select an offer to view details.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
