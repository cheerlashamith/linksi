import React, { useState } from 'react';
import { InboxMessage as InboxMessageComponent } from '../ui/InboxMessage';
import { InboxMessage, Student } from '../../types/domain';
import { Mail, MailOpen } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface StudentInboxModuleProps {
  student: Student;
  initialMessages: InboxMessage[];
  onMarkAsRead: (messageId: string) => Promise<void>;
  onActionClick: (url: string) => void;
}

export function StudentInboxModule({ 
  student, 
  initialMessages,
  onMarkAsRead,
  onActionClick
}: StudentInboxModuleProps) {
  const [messages, setMessages] = useState<InboxMessage[]>(initialMessages);
  const unreadCount = messages.filter(m => !m.isRead).length;

  const handleMarkAsRead = async (messageId: string) => {
    // Optimistic update
    setMessages(prev => prev.map(m => 
      m.id === messageId ? { ...m, isRead: true, readAt: new Date().toISOString() } : m
    ));
    
    try {
      await onMarkAsRead(messageId);
    } catch (error) {
      // Revert on failure
      setMessages(initialMessages);
    }
  };

  const unreadMessages = messages.filter(m => !m.isRead);
  const readMessages = messages.filter(m => m.isRead);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Official Communications</h2>
          <p className="text-slate-500">Important notices from the Placement Office and hiring companies.</p>
        </div>
        {unreadCount > 0 && (
          <div className="flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
            <Mail className="w-4 h-4" />
            {unreadCount} Unread
          </div>
        )}
      </div>

      <Tabs defaultValue="unread" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
          <TabsTrigger value="unread" className="flex items-center gap-2">
            <Mail className="w-4 h-4" /> Unread ({unreadMessages.length})
          </TabsTrigger>
          <TabsTrigger value="all" className="flex items-center gap-2">
            <MailOpen className="w-4 h-4" /> All Messages
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="unread" className="mt-6">
          {unreadMessages.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed border-slate-300">
              <MailOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-slate-600">You're all caught up!</h3>
              <p className="text-slate-500">No new official communications.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {unreadMessages.map(msg => (
                <InboxMessageComponent 
                  key={msg.id} 
                  message={msg} 
                  onMarkAsRead={handleMarkAsRead}
                  onActionClick={onActionClick}
                />
              ))}
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="all" className="mt-6">
          {messages.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed border-slate-300">
              <p className="text-slate-500">Your inbox is empty.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(msg => (
                <InboxMessageComponent 
                  key={msg.id} 
                  message={msg} 
                  onMarkAsRead={msg.isRead ? undefined : handleMarkAsRead}
                  onActionClick={onActionClick}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
