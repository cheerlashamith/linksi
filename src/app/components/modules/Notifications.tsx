import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare,
  Send,
  Search,
  MoreVertical,
  Trash2,
  Phone,
  Video,
  Paperclip,
  Smile,
  Check,
  CheckCheck,
  ArrowLeft,
  Users,
  User,
  Circle,
  Bell,
  AlertTriangle,
  Info
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { useAuth } from '../../contexts/AuthContext';

interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: 'student' | 'admin';
  content: string;
  timestamp: Date;
  read: boolean;
}

interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantRole: 'student' | 'admin';
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  online: boolean;
}

// Mock data for student conversations
const studentConversations: Conversation[] = [
  {
    id: '1',
    participantId: 'admin-1',
    participantName: 'Placement Cell Admin',
    participantRole: 'admin',
    lastMessage: 'Your interview with Google has been scheduled for tomorrow at 10 AM',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 15),
    unreadCount: 2,
    online: true
  },
  {
    id: '2',
    participantId: 'admin-2',
    participantName: 'Career Counselor',
    participantRole: 'admin',
    lastMessage: 'I can help you choose between the two offers',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2),
    unreadCount: 0,
    online: false
  },
  {
    id: '3',
    participantId: 'admin-3',
    participantName: 'Training Coordinator',
    participantRole: 'admin',
    lastMessage: 'Great! Looking forward to seeing you there',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24),
    unreadCount: 0,
    online: true
  }
];

// Mock data for admin conversations
const adminConversations: Conversation[] = [
  {
    id: '1',
    participantId: 'student-1',
    participantName: 'Sarah Johnson',
    participantRole: 'student',
    lastMessage: 'Thank you! Can I get the interview details?',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 5),
    unreadCount: 1,
    online: true
  },
  {
    id: '2',
    participantId: 'student-2',
    participantName: 'Alex Kumar',
    participantRole: 'student',
    lastMessage: 'I need help choosing between Microsoft and Amazon offers',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 30),
    unreadCount: 3,
    online: true
  },
  {
    id: '3',
    participantId: 'student-3',
    participantName: 'Michael Chen',
    participantRole: 'student',
    lastMessage: 'When will the placement drive start?',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 1),
    unreadCount: 0,
    online: false
  },
  {
    id: '4',
    participantId: 'student-4',
    participantName: 'Emily Rodriguez',
    participantRole: 'student',
    lastMessage: 'My resume has been updated',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 4),
    unreadCount: 0,
    online: false
  },
  {
    id: '5',
    participantId: 'student-5',
    participantName: 'David Park',
    participantRole: 'student',
    lastMessage: 'Can you review my profile?',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 12),
    unreadCount: 1,
    online: true
  }
];

// Mock messages for student
const studentMessages: { [key: string]: Message[] } = {
  '1': [
    {
      id: '1',
      conversationId: '1',
      senderId: 'student',
      senderName: 'You',
      senderRole: 'student',
      content: 'Hello! I wanted to ask about the Google interview process',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      read: true
    },
    {
      id: '2',
      conversationId: '1',
      senderId: 'admin-1',
      senderName: 'Placement Cell Admin',
      senderRole: 'admin',
      content: 'Hi! The Google interview will have 3 rounds: coding, system design, and behavioral',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1.5),
      read: true
    },
    {
      id: '3',
      conversationId: '1',
      senderId: 'student',
      senderName: 'You',
      senderRole: 'student',
      content: 'Great! When is it scheduled?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1),
      read: true
    },
    {
      id: '4',
      conversationId: '1',
      senderId: 'admin-1',
      senderName: 'Placement Cell Admin',
      senderRole: 'admin',
      content: 'Your interview with Google has been scheduled for tomorrow at 10 AM',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      read: false
    },
    {
      id: '5',
      conversationId: '1',
      senderId: 'admin-1',
      senderName: 'Placement Cell Admin',
      senderRole: 'admin',
      content: 'Please join the meeting link that will be sent to your email 15 minutes before',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      read: false
    }
  ],
  '2': [
    {
      id: '1',
      conversationId: '2',
      senderId: 'student',
      senderName: 'You',
      senderRole: 'student',
      content: 'I have offers from Microsoft ($172K) and Amazon ($165K). Which one should I choose?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
      read: true
    },
    {
      id: '2',
      conversationId: '2',
      senderId: 'admin-2',
      senderName: 'Career Counselor',
      senderRole: 'admin',
      content: 'Both are excellent companies! What are your career goals?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2.5),
      read: true
    },
    {
      id: '3',
      conversationId: '2',
      senderId: 'student',
      senderName: 'You',
      senderRole: 'student',
      content: 'I want to work on cloud technologies and distributed systems',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2.2),
      read: true
    },
    {
      id: '4',
      conversationId: '2',
      senderId: 'admin-2',
      senderName: 'Career Counselor',
      senderRole: 'admin',
      content: 'I can help you choose between the two offers',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      read: true
    }
  ],
  '3': [
    {
      id: '1',
      conversationId: '3',
      senderId: 'student',
      senderName: 'You',
      senderRole: 'student',
      content: 'Are there any upcoming skill training programs?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      read: true
    },
    {
      id: '2',
      conversationId: '3',
      senderId: 'admin-3',
      senderName: 'Training Coordinator',
      senderRole: 'admin',
      content: 'Yes! We have a React workshop next week',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      read: true
    },
    {
      id: '3',
      conversationId: '3',
      senderId: 'student',
      senderName: 'You',
      senderRole: 'student',
      content: 'Perfect! I would like to register',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      read: true
    },
    {
      id: '4',
      conversationId: '3',
      senderId: 'admin-3',
      senderName: 'Training Coordinator',
      senderRole: 'admin',
      content: 'Great! Looking forward to seeing you there',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      read: true
    }
  ]
};

// Mock messages for admin
const adminMessages: { [key: string]: Message[] } = {
  '1': [
    {
      id: '1',
      conversationId: '1',
      senderId: 'student-1',
      senderName: 'Sarah Johnson',
      senderRole: 'student',
      content: 'Hi! I received an offer from Google. What are the next steps?',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      read: true
    },
    {
      id: '2',
      conversationId: '1',
      senderId: 'admin',
      senderName: 'You',
      senderRole: 'admin',
      content: 'Congratulations! You need to respond to the offer within 7 days',
      timestamp: new Date(Date.now() - 1000 * 60 * 20),
      read: true
    },
    {
      id: '3',
      conversationId: '1',
      senderId: 'student-1',
      senderName: 'Sarah Johnson',
      senderRole: 'student',
      content: 'Thank you! Can I get the interview details?',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      read: false
    }
  ],
  '2': [
    {
      id: '1',
      conversationId: '2',
      senderId: 'student-2',
      senderName: 'Alex Kumar',
      senderRole: 'student',
      content: 'I need guidance on choosing between two offers',
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      read: true
    },
    {
      id: '2',
      conversationId: '2',
      senderId: 'admin',
      senderName: 'You',
      senderRole: 'admin',
      content: 'Sure! What are the two companies?',
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      read: true
    },
    {
      id: '3',
      conversationId: '2',
      senderId: 'student-2',
      senderName: 'Alex Kumar',
      senderRole: 'student',
      content: 'Microsoft ($172K) and Amazon ($165K)',
      timestamp: new Date(Date.now() - 1000 * 60 * 35),
      read: false
    },
    {
      id: '4',
      conversationId: '2',
      senderId: 'student-2',
      senderName: 'Alex Kumar',
      senderRole: 'student',
      content: 'I need help choosing between Microsoft and Amazon offers',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      read: false
    }
  ],
  '3': [
    {
      id: '1',
      conversationId: '3',
      senderId: 'student-3',
      senderName: 'Michael Chen',
      senderRole: 'student',
      content: 'When will the placement drive start?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1),
      read: true
    },
    {
      id: '2',
      conversationId: '3',
      senderId: 'admin',
      senderName: 'You',
      senderRole: 'admin',
      content: 'The placement drive will start next Monday',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1),
      read: true
    }
  ],
  '4': [
    {
      id: '1',
      conversationId: '4',
      senderId: 'student-4',
      senderName: 'Emily Rodriguez',
      senderRole: 'student',
      content: 'My resume has been updated',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
      read: true
    },
    {
      id: '2',
      conversationId: '4',
      senderId: 'admin',
      senderName: 'You',
      senderRole: 'admin',
      content: 'Great! I will review it shortly',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
      read: true
    }
  ],
  '5': [
    {
      id: '1',
      conversationId: '5',
      senderId: 'student-5',
      senderName: 'David Park',
      senderRole: 'student',
      content: 'Can you review my profile?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
      read: false
    }
  ]
};

export const Notifications: React.FC = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const isExecutive = user?.role === 'executive';
  
  const [activeTab, setActiveTab] = useState<'messages' | 'alerts'>('alerts');

  // System Alerts Mock Data
  const systemAlerts = [
    { id: 'a1', title: 'Action Required: Accreditation Report', message: 'The NIRF 2025 placement report requires your sign-off by EOD.', type: 'critical', time: '1 hour ago', role: 'executive' },
    { id: 'a2', title: 'Placement Drive Starting', message: 'The Phase 1 placement drive for Computer Science starts tomorrow at 9 AM.', type: 'info', time: '5 hours ago', role: 'student' },
    { id: 'a3', title: 'New Job Posted', message: 'Google has posted a new SDE role matching your profile.', type: 'success', time: '1 day ago', role: 'student' },
    { id: 'a4', title: 'Unusual Conversion Drop', message: 'Mechanical department interview-to-offer ratio dropped 15% WoW.', type: 'warning', time: '2 days ago', role: 'executive' },
    { id: 'a5', title: 'System Maintenance', message: 'LinkSi will undergo scheduled maintenance this Sunday from 2 AM to 4 AM.', type: 'info', time: '3 days ago', role: 'all' },
  ];
  
  const filteredAlerts = systemAlerts.filter(a => a.role === 'all' || a.role === user?.role || (isAdmin && (a.role === 'student' || a.role === 'executive')));
  
  const [conversations, setConversations] = useState<Conversation[]>(
    isAdmin ? adminConversations : studentConversations
  );
  
  const [messagesData, setMessagesData] = useState<{ [key: string]: Message[] }>(
    isAdmin ? adminMessages : studentMessages
  );
  
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } else if (days === 1) {
      return 'Yesterday';
    } else if (days < 7) {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedConversation) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      conversationId: selectedConversation.id,
      senderId: isAdmin ? 'admin' : 'student',
      senderName: 'You',
      senderRole: isAdmin ? 'admin' : 'student',
      content: messageInput,
      timestamp: new Date(),
      read: false
    };

    setMessagesData(prev => ({
      ...prev,
      [selectedConversation.id]: [...(prev[selectedConversation.id] || []), newMessage]
    }));

    setConversations(prev => prev.map(conv => 
      conv.id === selectedConversation.id 
        ? { ...conv, lastMessage: messageInput, lastMessageTime: new Date() }
        : conv
    ));

    setMessageInput('');
  };

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    
    // Mark as read
    setConversations(prev => prev.map(conv => 
      conv.id === conversation.id 
        ? { ...conv, unreadCount: 0 }
        : conv
    ));

    // Mark messages as read
    setMessagesData(prev => ({
      ...prev,
      [conversation.id]: (prev[conversation.id] || []).map(msg => ({ ...msg, read: true }))
    }));
  };

  const handleDeleteConversation = (conversationId: string) => {
    setConversations(prev => prev.filter(conv => conv.id !== conversationId));
    if (selectedConversation?.id === conversationId) {
      setSelectedConversation(null);
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalUnread = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0);

  const currentMessages = selectedConversation 
    ? messagesData[selectedConversation.id] || [] 
    : [];

  return (
    <div className="h-[calc(100vh-180px)] flex gap-0 bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] overflow-hidden">
      {/* Conversations List */}
      <div className={`${selectedConversation ? 'hidden lg:flex' : 'flex'} flex-col w-full lg:w-96 border-r border-[rgb(var(--color-border))]`}>
        {/* Header */}
        <div className="p-6 border-b border-[rgb(var(--color-border))]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-[rgb(var(--color-text-primary))]">
              Inbox
            </h2>
            {totalUnread > 0 && activeTab === 'messages' && (
              <div className="bg-[rgb(var(--color-primary))] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                {totalUnread}
              </div>
            )}
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-4 p-1 bg-[rgb(var(--color-background-secondary))] rounded-lg w-full border border-[rgb(var(--color-border))]">
            <button 
              onClick={() => setActiveTab('alerts')}
              className={`flex-1 py-1.5 text-sm font-bold rounded-md transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'alerts' 
                  ? 'bg-[rgb(var(--color-surface))] text-[rgb(var(--color-primary))] shadow-sm' 
                  : 'text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'
              }`}
            >
              <Bell className="w-4 h-4" /> Alerts
            </button>
            <button 
              onClick={() => setActiveTab('messages')}
              className={`flex-1 py-1.5 text-sm font-bold rounded-md transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'messages' 
                  ? 'bg-[rgb(var(--color-surface))] text-[rgb(var(--color-primary))] shadow-sm' 
                  : 'text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'
              }`}
            >
              <MessageSquare className="w-4 h-4" /> Messages
            </button>
          </div>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="pl-10 h-10"
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'alerts' ? (
            <div className="p-2 space-y-2">
              {filteredAlerts.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                  <Bell className="w-12 h-12 text-[rgb(var(--color-text-tertiary))] mb-3 opacity-50" />
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">No new alerts</p>
                </div>
              ) : (
                filteredAlerts.map(alert => (
                  <div key={alert.id} className="p-4 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-secondary))] hover:border-[rgb(var(--color-primary))] transition-colors cursor-default">
                    <div className="flex gap-3">
                      <div className={`mt-1 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        alert.type === 'critical' ? 'bg-red-100 text-red-600' : 
                        alert.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                        alert.type === 'success' ? 'bg-green-100 text-green-600' :
                        'bg-blue-100 text-blue-600'
                      }`}>
                        {alert.type === 'critical' ? <AlertTriangle className="w-4 h-4" /> : 
                         alert.type === 'warning' ? <AlertTriangle className="w-4 h-4" /> :
                         alert.type === 'success' ? <CheckCircle className="w-4 h-4" /> :
                         <Info className="w-4 h-4" />}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[rgb(var(--color-text-primary))]">{alert.title}</h4>
                        <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1 mb-2">{alert.message}</p>
                        <span className="text-[10px] text-[rgb(var(--color-text-tertiary))]">{alert.time}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            filteredConversations.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                <MessageSquare className="w-12 h-12 text-[rgb(var(--color-text-tertiary))] mb-3 opacity-50" />
                <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                  {searchQuery ? 'No conversations found' : 'No messages yet'}
                </p>
              </div>
            ) : (
              filteredConversations.map((conversation) => (
                <motion.div
                  key={conversation.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`
                    p-4 border-b border-[rgb(var(--color-border))] cursor-pointer transition-all
                    ${selectedConversation?.id === conversation.id 
                      ? 'bg-[rgb(var(--color-primary)/0.1)] border-l-4 border-l-[rgb(var(--color-primary))]' 
                      : 'hover:bg-[rgb(var(--color-border-subtle))]'
                    }
                  `}
                  onClick={() => handleSelectConversation(conversation)}
                >
                  <div className="flex items-start gap-3">
                    {/* Avatar */}
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))] flex items-center justify-center text-white font-bold flex-shrink-0">
                        {conversation.participantName.split(' ').map(n => n[0]).join('')}
                      </div>
                      {conversation.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[rgb(var(--color-surface))]" />
                      )}
                    </div>
  
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-bold text-sm text-[rgb(var(--color-text-primary))] truncate">
                          {conversation.participantName}
                        </h3>
                        <span className="text-xs text-[rgb(var(--color-text-tertiary))] whitespace-nowrap">
                          {formatTime(conversation.lastMessageTime)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-sm truncate ${conversation.unreadCount > 0 ? 'font-semibold text-[rgb(var(--color-text-primary))]' : 'text-[rgb(var(--color-text-secondary))]'}`}>
                          {conversation.lastMessage}
                        </p>
                        {conversation.unreadCount > 0 && (
                          <div className="bg-[rgb(var(--color-primary))] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">
                            {conversation.unreadCount}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )
          )}
        </div>
      </div>

      {/* Chat Area */}
      {selectedConversation ? (
        <div className="flex-1 flex flex-col w-full">
          {/* Chat Header */}
          <div className="p-4 border-b border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface-raised))]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedConversation(null)}
                  className="lg:hidden"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))] flex items-center justify-center text-white font-bold">
                    {selectedConversation.participantName.split(' ').map(n => n[0]).join('')}
                  </div>
                  {selectedConversation.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[rgb(var(--color-surface))]" />
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-[rgb(var(--color-text-primary))]">
                    {selectedConversation.participantName}
                  </h3>
                  <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                    {selectedConversation.online ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Phone className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Video className="w-5 h-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleDeleteConversation(selectedConversation.id)}
                >
                  <Trash2 className="w-5 h-5 text-red-500" />
                </Button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[rgb(var(--color-background))]">
            {currentMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <MessageSquare className="w-16 h-16 text-[rgb(var(--color-text-tertiary))] mb-4 opacity-50" />
                <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                  No messages yet. Start the conversation!
                </p>
              </div>
            ) : (
              currentMessages.map((message, index) => {
                const isOwnMessage = (isAdmin && message.senderRole === 'admin') || 
                                    (!isAdmin && message.senderRole === 'student');
                const showTime = index === 0 || 
                  currentMessages[index - 1].timestamp.getTime() - message.timestamp.getTime() > 1000 * 60 * 5;

                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex flex-col ${isOwnMessage ? 'items-end' : 'items-start'} max-w-[70%]`}>
                      {showTime && (
                        <span className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1 px-3">
                          {formatTime(message.timestamp)}
                        </span>
                      )}
                      <div
                        className={`
                          px-4 py-3 rounded-2xl
                          ${isOwnMessage 
                            ? 'bg-[rgb(var(--color-primary))] text-white rounded-br-sm' 
                            : 'bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] border border-[rgb(var(--color-border))] rounded-bl-sm'
                          }
                        `}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                          {message.content}
                        </p>
                      </div>
                      {isOwnMessage && (
                        <div className="flex items-center gap-1 mt-1 px-2">
                          {message.read ? (
                            <CheckCheck className="w-3 h-3 text-[#C8102E]" />
                          ) : (
                            <Check className="w-3 h-3 text-[rgb(var(--color-text-tertiary))]" />
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface-raised))]">
            <div className="flex items-end gap-3">
              <Button variant="ghost" size="sm" className="flex-shrink-0">
                <Paperclip className="w-5 h-5" />
              </Button>
              <div className="flex-1 relative">
                <textarea
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Type a message..."
                  rows={1}
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] resize-none"
                  style={{ minHeight: '48px', maxHeight: '120px' }}
                />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="absolute right-2 bottom-2"
                >
                  <Smile className="w-5 h-5" />
                </Button>
              </div>
              <Button 
                variant="primary"
                onClick={handleSendMessage}
                disabled={!messageInput.trim()}
                className="flex-shrink-0 h-12 w-12 rounded-full flex items-center justify-center"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden lg:flex flex-1 items-center justify-center bg-[rgb(var(--color-background))]">
          {activeTab === 'alerts' ? (
            <div className="text-center">
              <Bell className="w-20 h-20 text-[rgb(var(--color-text-tertiary))] mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-bold text-[rgb(var(--color-text-primary))] mb-2">
                System Alerts
              </h3>
              <p className="text-[rgb(var(--color-text-secondary))]">
                You are up to date.
              </p>
            </div>
          ) : (
            <div className="text-center">
              <MessageSquare className="w-20 h-20 text-[rgb(var(--color-text-tertiary))] mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-bold text-[rgb(var(--color-text-primary))] mb-2">
                Select a conversation
              </h3>
              <p className="text-[rgb(var(--color-text-secondary))]">
                Choose a conversation from the list to start messaging
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};