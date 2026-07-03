import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Search, MapPin, Briefcase, GraduationCap, Mail, Phone, Linkedin, MessageCircle, UserPlus, Check, Calendar, Video, Star, TrendingUp, Clock } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { useAuth } from '../../contexts/AuthContext';

interface Contact {
  id: string;
  name: string;
  avatar?: string;
  role: string;
  company: string;
  location: string;
  graduationYear?: number;
  department?: string;
  connections: number;
  isConnected: boolean;
  isPending?: boolean;
  email: string;
  phone?: string;
  linkedin?: string;
  skills: string[];
  bio: string;
}

interface Event {
  id: string;
  title: string;
  type: 'networking' | 'webinar' | 'workshop' | 'meetup';
  date: string;
  time: string;
  attendees: number;
  maxAttendees: number;
  isRegistered: boolean;
  description: string;
  host: string;
}

export const Networking: React.FC = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'alumni' | 'students' | 'professionals'>('all');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [activeTab, setActiveTab] = useState<'people' | 'events'>('people');

  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: '1',
      name: 'Sarah Anderson',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      role: 'Senior Software Engineer',
      company: 'Google',
      location: 'Mountain View, CA',
      graduationYear: 2018,
      department: 'Computer Science',
      connections: 450,
      isConnected: true,
      email: 'sarah.anderson@google.com',
      linkedin: 'linkedin.com/in/sarahanderson',
      skills: ['React', 'Python', 'Cloud Architecture', 'Leadership'],
      bio: 'Passionate about building scalable systems and mentoring junior developers.'
    },
    {
      id: '2',
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      role: 'Product Manager',
      company: 'Microsoft',
      location: 'Seattle, WA',
      graduationYear: 2019,
      department: 'Computer Science',
      connections: 380,
      isConnected: false,
      isPending: false,
      email: 'michael.chen@microsoft.com',
      skills: ['Product Strategy', 'Agile', 'Data Analysis', 'UX Design'],
      bio: 'Building products that millions use daily. Always happy to connect with fellow alumni.'
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      role: 'Data Scientist',
      company: 'Amazon',
      location: 'Seattle, WA',
      graduationYear: 2020,
      department: 'Data Science',
      connections: 520,
      isConnected: true,
      email: 'emily.rodriguez@amazon.com',
      phone: '+1 (555) 234-5678',
      linkedin: 'linkedin.com/in/emilyrodriguez',
      skills: ['Machine Learning', 'Python', 'Statistics', 'Big Data'],
      bio: 'ML enthusiast working on recommendation systems. Open to collaborations.'
    },
    {
      id: '4',
      name: 'David Park',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      role: 'Startup Founder',
      company: 'TechVenture Inc',
      location: 'San Francisco, CA',
      graduationYear: 2017,
      department: 'Business Administration',
      connections: 680,
      isConnected: false,
      isPending: true,
      email: 'david@techventure.com',
      skills: ['Entrepreneurship', 'Business Strategy', 'Fundraising', 'Team Building'],
      bio: 'Building the future of AI-powered education. Always looking for talented people.'
    },
    {
      id: '5',
      name: 'Jennifer Lee',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      role: 'UX Designer',
      company: 'Apple',
      location: 'Cupertino, CA',
      graduationYear: 2021,
      department: 'Design',
      connections: 290,
      isConnected: false,
      isPending: false,
      email: 'jennifer.lee@apple.com',
      skills: ['UI/UX', 'Figma', 'Design Systems', 'User Research'],
      bio: 'Designing beautiful experiences for millions of users worldwide.'
    },
    {
      id: '6',
      name: 'Robert Taylor',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      role: 'DevOps Engineer',
      company: 'Netflix',
      location: 'Los Gatos, CA',
      graduationYear: 2019,
      department: 'Computer Engineering',
      connections: 410,
      isConnected: true,
      email: 'robert.taylor@netflix.com',
      linkedin: 'linkedin.com/in/roberttaylor',
      skills: ['Kubernetes', 'Docker', 'AWS', 'CI/CD'],
      bio: 'Scaling infrastructure to serve millions. Love talking about cloud technologies.'
    }
  ]);

  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'Tech Career Fair 2025',
      type: 'networking',
      date: '2025-02-15',
      time: '10:00 AM - 4:00 PM',
      attendees: 245,
      maxAttendees: 500,
      isRegistered: true,
      description: 'Connect with top tech companies and alumni working in the industry.',
      host: 'Alumni Association'
    },
    {
      id: '2',
      title: 'AI & Machine Learning Workshop',
      type: 'workshop',
      date: '2025-02-20',
      time: '2:00 PM - 5:00 PM',
      attendees: 89,
      maxAttendees: 100,
      isRegistered: false,
      description: 'Hands-on workshop on building ML models with real-world datasets.',
      host: 'Dr. Sarah Chen'
    },
    {
      id: '3',
      title: 'Alumni Networking Mixer',
      type: 'meetup',
      date: '2025-02-25',
      time: '6:00 PM - 9:00 PM',
      attendees: 156,
      maxAttendees: 200,
      isRegistered: true,
      description: 'Casual evening to connect with fellow alumni over drinks and conversations.',
      host: 'Alumni Club'
    },
    {
      id: '4',
      title: 'Startup Pitch Competition',
      type: 'networking',
      date: '2025-03-05',
      time: '1:00 PM - 6:00 PM',
      attendees: 67,
      maxAttendees: 150,
      isRegistered: false,
      description: 'Watch student startups pitch their ideas and network with investors.',
      host: 'Entrepreneurship Cell'
    }
  ]);

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contact.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contact.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = filterType === 'all' || 
                         (filterType === 'alumni' && contact.graduationYear) ||
                         (filterType === 'professionals' && !contact.graduationYear);
    
    return matchesSearch && matchesFilter;
  });

  const handleConnect = (contactId: string) => {
    setContacts(prev => prev.map(c => 
      c.id === contactId ? { ...c, isPending: true } : c
    ));
    setTimeout(() => {
      setContacts(prev => prev.map(c => 
        c.id === contactId ? { ...c, isConnected: true, isPending: false } : c
      ));
    }, 1500);
  };

  const handleRegister = (eventId: string) => {
    setEvents(prev => prev.map(e => 
      e.id === eventId ? { ...e, isRegistered: true, attendees: e.attendees + 1 } : e
    ));
  };

  const connectedCount = contacts.filter(c => c.isConnected).length;
  const eventsRegistered = events.filter(e => e.isRegistered).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-4 flex-wrap"
      >
        <div>
          <h1 className="mb-2">Networking & Connections</h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Build meaningful relationships with alumni and professionals
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Connections', value: connectedCount, icon: Users, color: 'primary', delay: 0 },
          { label: 'Pending Requests', value: contacts.filter(c => c.isPending).length, icon: UserPlus, color: 'secondary', delay: 0.1 },
          { label: 'Events Registered', value: eventsRegistered, icon: Calendar, color: 'tertiary', delay: 0.2 }
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: stat.delay }}
            whileHover={{ scale: 1.05, translateY: -5 }}
            className="bg-[rgb(var(--color-surface))] rounded-xl border border-[rgb(var(--color-border))] p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[rgb(var(--color-text-secondary))]">{stat.label}</span>
              <div className={`w-10 h-10 rounded-lg bg-[rgb(var(--color-${stat.color})/0.1)] flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 text-[rgb(var(--color-${stat.color}))]`} />
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: stat.delay + 0.2 }}
              className="text-3xl font-semibold"
            >
              {stat.value}
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex gap-2 border-b border-[rgb(var(--color-border))]"
      >
        {[
          { id: 'people', label: 'People', icon: Users },
          { id: 'events', label: 'Events', icon: Calendar }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))]'
                  : 'border-transparent text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="w-5 h-5" />
              {tab.label}
            </motion.button>
          );
        })}
      </motion.div>

      {/* People Tab */}
      {activeTab === 'people' && (
        <>
          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex gap-4 flex-wrap"
          >
            <div className="flex-1 min-w-[240px]">
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, company, or skills..."
                className="w-full"
              />
            </div>
            <div className="flex gap-2">
              {(['all', 'alumni', 'students', 'professionals'] as const).map((type, index) => (
                <motion.div
                  key={type}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant={filterType === type ? 'primary' : 'secondary'}
                    onClick={() => setFilterType(type)}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contacts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContacts.map((contact, index) => (
              <motion.div
                key={contact.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                whileHover={{ scale: 1.03, translateY: -8 }}
                className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] p-6 cursor-pointer group"
                onClick={() => setSelectedContact(contact)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {contact.avatar ? (
                      <motion.img
                        src={contact.avatar}
                        alt={contact.name}
                        className="w-16 h-16 rounded-full object-cover"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      />
                    ) : (
                      <Avatar name={contact.name} size="lg" />
                    )}
                    <div>
                      <h3 className="mb-1 group-hover:text-[rgb(var(--color-primary))] transition-colors">
                        {contact.name}
                      </h3>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                        {contact.company}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm font-medium mb-2">{contact.role}</p>
                <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-tertiary))] mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{contact.location}</span>
                </div>

                {contact.graduationYear && (
                  <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-tertiary))] mb-4">
                    <GraduationCap className="w-4 h-4" />
                    <span>Class of {contact.graduationYear}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mb-4">
                  {contact.skills.slice(0, 3).map((skill, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + index * 0.05 + idx * 0.05 }}
                      className="px-2 py-1 rounded-lg text-xs bg-[rgb(var(--color-border))] text-[rgb(var(--color-text-secondary))]"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm text-[rgb(var(--color-text-tertiary))] mb-4">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{contact.connections} connections</span>
                  </div>
                </div>

                {contact.isConnected ? (
                  <Button variant="secondary" className="w-full" disabled>
                    <Check className="w-4 h-4" />
                    Connected
                  </Button>
                ) : contact.isPending ? (
                  <Button variant="secondary" className="w-full" disabled>
                    <Clock className="w-4 h-4" />
                    Pending
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleConnect(contact.id);
                    }}
                  >
                    <UserPlus className="w-4 h-4" />
                    Connect
                  </Button>
                )}
              </motion.div>
            ))}
          </div>
        </>
      )}

      {/* Events Tab */}
      {activeTab === 'events' && (
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="mb-4">Upcoming Events</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.02, translateX: 8 }}
                  className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="primary" className="capitalize">
                          {event.type}
                        </Badge>
                      </div>
                      <h3 className="mb-2">{event.title}</h3>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <span>{event.attendees} / {event.maxAttendees} attendees</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Star className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <span>Hosted by {event.host}</span>
                    </div>
                  </div>

                  <div className="h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden mb-4">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                      transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                      className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))]"
                    />
                  </div>

                  {event.isRegistered ? (
                    <Button variant="secondary" className="w-full" disabled>
                      <Check className="w-4 h-4" />
                      Registered
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      className="w-full"
                      onClick={() => handleRegister(event.id)}
                    >
                      Register Now
                    </Button>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Contact Detail Modal */}
      <AnimatePresence>
        {selectedContact && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedContact(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-start gap-6 mb-6">
                  {selectedContact.avatar ? (
                    <img
                      src={selectedContact.avatar}
                      alt={selectedContact.name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                  ) : (
                    <Avatar name={selectedContact.name} size="lg" />
                  )}
                  <div className="flex-1">
                    <h2 className="mb-2">{selectedContact.name}</h2>
                    <p className="text-lg text-[rgb(var(--color-text-secondary))] mb-2">
                      {selectedContact.role}
                    </p>
                    <p className="text-[rgb(var(--color-text-secondary))] mb-4">
                      {selectedContact.company}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedContact.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-lg bg-[rgb(var(--color-primary)/0.1)] text-[rgb(var(--color-primary))]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <p className="text-[rgb(var(--color-text-secondary))]">{selectedContact.bio}</p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <span className="text-sm">{selectedContact.location}</span>
                    </div>
                    {selectedContact.graduationYear && (
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                        <span className="text-sm">Class of {selectedContact.graduationYear}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <a href={`mailto:${selectedContact.email}`} className="text-sm text-[rgb(var(--color-primary))] hover:underline">
                        {selectedContact.email}
                      </a>
                    </div>
                    {selectedContact.linkedin && (
                      <div className="flex items-center gap-2">
                        <Linkedin className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                        <a href={`https://${selectedContact.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-sm text-[rgb(var(--color-primary))] hover:underline">
                          {selectedContact.linkedin}
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="primary" className="flex-1">
                    <MessageCircle className="w-4 h-4" />
                    Send Message
                  </Button>
                  {!selectedContact.isConnected && (
                    <Button
                      variant="secondary"
                      className="flex-1"
                      onClick={() => handleConnect(selectedContact.id)}
                    >
                      <UserPlus className="w-4 h-4" />
                      Connect
                    </Button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};