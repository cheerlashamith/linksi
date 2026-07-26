import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './card';
import { Button } from './button';
import { InboxMessage as InboxMessageType } from '../../types/domain';
import { Mail, Check, AlertCircle, ArrowRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface InboxMessageProps {
  message: InboxMessageType;
  onMarkAsRead?: (messageId: string) => void;
  onActionClick?: (url: string) => void;
}

export function InboxMessage({ message, onMarkAsRead, onActionClick }: InboxMessageProps) {
  const isHighPriority = message.priority === 'high' || message.priority === 'urgent';
  
  return (
    <Card className={`mb-4 overflow-hidden transition-all duration-200 ${!message.isRead ? 'border-blue-300 shadow-md' : 'border-slate-200 opacity-80'}`}>
      {!message.isRead && isHighPriority && (
        <div className="bg-red-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-4 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" /> 
          Priority Communication
        </div>
      )}
      <CardHeader className={`pb-3 ${!message.isRead ? 'bg-blue-50/50' : 'bg-slate-50'}`}>
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-3">
            <div className={`mt-1 p-2 rounded-full ${!message.isRead ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className={`text-base ${!message.isRead ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                {message.subject}
              </CardTitle>
              <div className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                <span className="font-medium text-slate-700">{message.senderName}</span>
                <span>•</span>
                <span>{formatDistanceToNow(new Date(message.createdAt))} ago</span>
              </div>
            </div>
          </div>
          {!message.isRead && onMarkAsRead && (
            <Button variant="ghost" size="sm" onClick={() => onMarkAsRead(message.id)} className="text-xs h-7 text-slate-500 hover:text-blue-600">
              <Check className="w-3 h-3 mr-1" /> Mark Read
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <p className={`text-sm ${!message.isRead ? 'text-slate-800' : 'text-slate-600'}`}>
          {message.body}
        </p>
        
        {message.actionUrl && (
          <div className="mt-4">
            <Button 
              onClick={() => onActionClick && onActionClick(message.actionUrl!)}
              className={isHighPriority ? "bg-blue-600 hover:bg-blue-700" : ""}
              variant={isHighPriority ? "default" : "outline"}
            >
              Take Action <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
