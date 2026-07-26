import React, { useState } from 'react';
import { CampaignComposer } from '../ui/CampaignComposer';
import { HRContact, Student, JobPosting } from '../../types/domain';
import { Users, Search } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

interface OutreachSandboxModuleProps {
  contacts: HRContact[];
  onLaunchCampaign: (subject: string, body: string, contactIds: string[]) => Promise<void>;
}

export function OutreachSandboxModule({ contacts, onLaunchCampaign }: OutreachSandboxModuleProps) {
  const [selectedContactIds, setSelectedContactIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const selectedContacts = contacts.filter(c => selectedContactIds.includes(c.id));
  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.companyId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleContact = (id: string) => {
    setSelectedContactIds(prev => 
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  };

  const handleLaunch = async (subject: string, body: string) => {
    await onLaunchCampaign(subject, body, selectedContactIds);
    // Reset after launch
    setSelectedContactIds([]);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {/* Left Column: Contact Selector */}
      <div className="lg:col-span-1 space-y-4">
        <h3 className="font-bold text-lg text-slate-800">Select Targets</h3>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            placeholder="Search HR contacts..." 
            className="pl-9"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
          {filteredContacts.map(contact => {
            const isSelected = selectedContactIds.includes(contact.id);
            return (
              <div 
                key={contact.id}
                onClick={() => toggleContact(contact.id)}
                className={`p-3 border rounded-md cursor-pointer transition-colors ${
                  isSelected ? 'border-indigo-500 bg-indigo-50/50' : 'hover:bg-slate-50'
                }`}
              >
                <div className="font-medium text-sm text-slate-800">{contact.name}</div>
                <div className="text-xs text-slate-500">{contact.role} @ {contact.companyId}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column: Campaign Composer */}
      <div className="lg:col-span-2">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Outreach Sandbox</h2>
        
        {selectedContacts.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 border border-dashed border-slate-300 rounded-lg">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-slate-600">No Recipients Selected</h3>
            <p className="text-slate-500 text-sm max-w-sm mx-auto mt-2">
              Select HR contacts from the list on the left. Once selected, the AI will draft a context-aware outreach campaign for your review.
            </p>
          </div>
        ) : (
          <CampaignComposer 
            recipients={selectedContacts}
            onRemoveRecipient={toggleContact}
            onSend={handleLaunch}
            initialSubject={`Highly Matched Candidates for your Open Roles`}
            initialBody={`Dear HR Team,\n\nOur LinkSi Match Agent has identified several students from our university who mathematically match the skill profiles you are looking for.\n\nAll skill claims have been cryptographically verified.\n\nPlease find their profiles attached.\n\nBest Regards,\nPlacement Office`}
          />
        )}
      </div>
    </div>
  );
}
