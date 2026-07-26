import React, { useState, useEffect } from 'react';
import { OfferCard } from '../ui/OfferCard';
import { MentorshipCard } from '../ui/MentorshipCard';
import { JobOffer, AlumniRelationship, Company, JobPosting } from '../../types/domain';
import { mockApi } from '../../data/syntheticData';
import { Award, Users, Loader2 } from 'lucide-react';

interface StudentOutcomesModuleProps {
  offers: JobOffer[];
  companies: Company[];
  jobs: JobPosting[];
  onRespondToOffer: (offerId: string, decision: 'accepted' | 'declined') => Promise<void>;
}

export function StudentOutcomesModule({ offers, companies, jobs, onRespondToOffer }: StudentOutcomesModuleProps) {
  const [localOffers, setLocalOffers] = useState<JobOffer[]>(offers);
  const [mentors, setMentors] = useState<AlumniRelationship[]>([]);
  const [isLoadingMentors, setIsLoadingMentors] = useState(false);

  const acceptedOffer = localOffers.find(o => o.status === 'accepted');

  useEffect(() => {
    if (acceptedOffer) {
      setIsLoadingMentors(true);
      mockApi.getMentorshipSuggestions(acceptedOffer.studentId, acceptedOffer.companyId)
        .then(data => setMentors(data))
        .finally(() => setIsLoadingMentors(false));
    }
  }, [acceptedOffer]);

  const handleRespond = async (offerId: string, decision: 'accepted' | 'declined') => {
    await onRespondToOffer(offerId, decision);
    // Optimistic update for demo purposes
    setLocalOffers(prev => prev.map(o => o.id === offerId ? { ...o, status: decision } : o));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Award className="w-6 h-6 text-yellow-500" /> My Offers
        </h2>
        <p className="text-slate-500 mt-1">Review your official placement offers and make your final decision.</p>
      </div>

      <div className="grid gap-6">
        {localOffers.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 border border-dashed rounded-lg">
            <p className="text-slate-500">No active offers at the moment.</p>
          </div>
        ) : (
          localOffers.map(offer => {
            const company = companies.find(c => c.id === offer.companyId);
            const job = jobs.find(j => j.id === offer.jobId);
            
            if (!company || !job) return null;

            return (
              <OfferCard 
                key={offer.id}
                offer={offer}
                companyName={company.name}
                jobTitle={job.title}
                onRespond={handleRespond}
              />
            );
          })
        )}
      </div>

      {/* Mentorship Section (Visible only after accepting an offer) */}
      {acceptedOffer && (
        <div className="mt-12 pt-8 border-t border-slate-200">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-500" /> 
              Alumni Connections
            </h3>
            <p className="text-slate-500 mt-1">
              Connect with these alumni to help you onboard successfully at your new role.
            </p>
          </div>

          {isLoadingMentors ? (
            <div className="flex justify-center py-8">
              <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
            </div>
          ) : mentors.length === 0 ? (
            <p className="text-slate-500 italic">No alumni mentors found for this company.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {mentors.map(mentor => {
                const company = companies.find(c => c.id === mentor.companyId);
                return (
                  <MentorshipCard 
                    key={mentor.id} 
                    alumni={mentor} 
                    companyName={company?.name || 'Company'} 
                  />
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
