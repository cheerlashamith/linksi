import React, { useState } from 'react';
import { JobOffer } from '../../types/domain';
import { Card, CardHeader, CardContent, CardFooter } from './card';
import { Button } from './button';
import { PartyPopper, Briefcase, MapPin, DollarSign, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { formatDistanceToNow, isPast } from 'date-fns';

interface OfferCardProps {
  offer: JobOffer;
  companyName: string;
  jobTitle: string;
  onRespond: (offerId: string, decision: 'accepted' | 'declined') => Promise<void>;
}

export function OfferCard({ offer, companyName, jobTitle, onRespond }: OfferCardProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const deadlineDate = new Date(offer.deadline);
  const isExpired = isPast(deadlineDate) && offer.status === 'pending';

  const handleResponse = async (decision: 'accepted' | 'declined') => {
    setIsProcessing(true);
    try {
      await onRespond(offer.id, decision);
    } finally {
      setIsProcessing(false);
    }
  };

  if (offer.status === 'accepted') {
    return (
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 shadow-md">
        <CardContent className="p-6 text-center">
          <PartyPopper className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-green-900 mb-1">Offer Accepted!</h3>
          <p className="text-green-700 font-medium">
            Congratulations on your new role as {jobTitle} at {companyName}.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (offer.status === 'declined' || isExpired) {
    return (
      <Card className="bg-slate-50 border-slate-200 opacity-75">
        <CardContent className="p-4 flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-slate-700 line-through">{jobTitle} at {companyName}</h4>
            <span className="text-sm text-slate-500">
              {isExpired ? 'Offer Expired' : 'Offer Declined'}
            </span>
          </div>
          <XCircle className="w-8 h-8 text-slate-400" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-indigo-200 shadow-md hover:shadow-lg transition-shadow relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
      <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-start justify-between bg-indigo-50/30">
        <div>
          <div className="inline-block px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider rounded mb-2">
            Official Offer
          </div>
          <h3 className="font-bold text-xl text-slate-900">{companyName}</h3>
          <p className="text-slate-600 flex items-center gap-1">
            <Briefcase className="w-4 h-4" /> {jobTitle}
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="py-4 space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-slate-50 p-3 rounded-md border border-slate-100">
            <span className="text-slate-500 block mb-1 flex items-center gap-1">
              <DollarSign className="w-4 h-4" /> Compensation
            </span>
            <span className="font-semibold text-slate-800">{offer.salaryDetails}</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-md border border-slate-100">
            <span className="text-slate-500 block mb-1 flex items-center gap-1">
              <MapPin className="w-4 h-4" /> Location
            </span>
            <span className="font-semibold text-slate-800">{offer.location}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-orange-600 bg-orange-50 p-2 rounded">
          <Clock className="w-4 h-4" />
          <span className="font-medium">
            Decision deadline: {formatDistanceToNow(deadlineDate)} left
          </span>
        </div>
      </CardContent>
      
      <CardFooter className="pt-3 border-t border-slate-100 flex gap-3 bg-slate-50">
        <Button 
          variant="outline" 
          className="flex-1 text-slate-600 border-slate-300 hover:bg-slate-100" 
          onClick={() => handleResponse('declined')}
          disabled={isProcessing}
        >
          Decline
        </Button>
        <Button 
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm" 
          onClick={() => handleResponse('accepted')}
          disabled={isProcessing}
        >
          <CheckCircle2 className="w-4 h-4 mr-2" /> Accept Offer
        </Button>
      </CardFooter>
    </Card>
  );
}
