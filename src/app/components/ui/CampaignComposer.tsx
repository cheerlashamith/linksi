import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './card';
import { Button } from './button';
import { Input } from './input';
import { Textarea } from './textarea';
import { Sparkles, Send, Users, UserX } from 'lucide-react';
import { HRContact } from '../../types/domain';

interface CampaignComposerProps {
  initialSubject: string;
  initialBody: string;
  recipients: HRContact[];
  onRemoveRecipient: (id: string) => void;
  onSend: (subject: string, body: string) => void;
}

export function CampaignComposer({ 
  initialSubject, 
  initialBody, 
  recipients,
  onRemoveRecipient,
  onSend 
}: CampaignComposerProps) {
  const [subject, setSubject] = useState(initialSubject);
  const [body, setBody] = useState(initialBody);
  const [isSending, setIsSending] = useState(false);

  const handleSend = () => {
    setIsSending(true);
    setTimeout(() => {
      onSend(subject, body);
      setIsSending(false);
    }, 1000);
  };

  return (
    <Card className="border-slate-200">
      <CardHeader className="bg-slate-50 border-b pb-4">
        <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
          <Sparkles className="w-5 h-5 text-indigo-500" />
          AI Campaign Composer
        </CardTitle>
        <p className="text-sm text-slate-500 mt-1">
          The AI has drafted this message based on the selected candidate profiles. Review and edit before sending.
        </p>
      </CardHeader>
      
      <CardContent className="pt-6 space-y-4">
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Users className="w-4 h-4" /> Recipients ({recipients.length})
          </label>
          <div className="flex flex-wrap gap-2 p-3 bg-slate-50 border rounded-md min-h-[50px]">
            {recipients.map(recipient => (
              <div key={recipient.id} className="flex items-center gap-1 bg-white border border-slate-200 shadow-sm rounded-full px-3 py-1 text-sm text-slate-700">
                {recipient.name} <span className="text-slate-400 text-xs">({recipient.email})</span>
                <button 
                  onClick={() => onRemoveRecipient(recipient.id)}
                  className="ml-1 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <UserX className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            {recipients.length === 0 && (
              <span className="text-sm text-slate-400">No recipients selected</span>
            )}
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">
            Subject
          </label>
          <Input 
            value={subject} 
            onChange={(e) => setSubject(e.target.value)}
            className="font-medium text-slate-800"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">
            Message Body
          </label>
          <Textarea 
            value={body} 
            onChange={(e) => setBody(e.target.value)}
            className="min-h-[250px] font-sans text-slate-700 resize-y"
          />
        </div>
      </CardContent>

      <CardFooter className="bg-slate-50 border-t p-4 flex justify-between items-center">
        <div className="text-xs text-slate-500 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
          Requires Human Approval
        </div>
        <Button 
          onClick={handleSend} 
          disabled={recipients.length === 0 || !subject || !body || isSending}
          className="bg-indigo-600 hover:bg-indigo-700 text-white min-w-[150px]"
        >
          {isSending ? 'Sending...' : (
            <>
              Approve & Send <Send className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
