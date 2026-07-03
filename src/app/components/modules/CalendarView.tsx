import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  Briefcase,
  Users,
  Video,
  Clock,
  MapPin,
  Plus,
  Filter,
  Download,
  X,
  Edit2
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { toast } from 'sonner@2.0.3';

interface CalendarEvent {
  id: string;
  title: string;
  type: 'interview' | 'deadline' | 'drive' | 'meeting';
  date: Date;
  time: string;
  duration?: string;
  location?: string;
  company?: string;
  description?: string;
  color: string;
}

const mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Google Interview - System Design',
    type: 'interview',
    date: new Date(2026, 1, 19),
    time: '10:00 AM',
    duration: '1 hour',
    location: 'Video Call',
    company: 'Google',
    color: '#3b82f6'
  },
  {
    id: '2',
    title: 'Microsoft Application Deadline',
    type: 'deadline',
    date: new Date(2026, 1, 22),
    time: '11:59 PM',
    company: 'Microsoft',
    color: '#f59e0b'
  },
  {
    id: '3',
    title: 'Amazon Campus Drive',
    type: 'drive',
    date: new Date(2026, 1, 25),
    time: '9:00 AM',
    duration: 'Full Day',
    location: 'Main Auditorium',
    company: 'Amazon',
    description: 'Multiple rounds including aptitude, technical, and HR',
    color: '#10b981'
  },
  {
    id: '4',
    title: 'Meta HR Round',
    type: 'interview',
    date: new Date(2026, 1, 28),
    time: '2:00 PM',
    duration: '45 minutes',
    location: 'Video Call',
    company: 'Meta',
    color: '#3b82f6'
  },
  {
    id: '5',
    title: 'Placement Cell Meeting',
    type: 'meeting',
    date: new Date(2026, 2, 2),
    time: '3:30 PM',
    duration: '30 minutes',
    location: 'Room 204',
    color: '#8b5cf6'
  },
];

export const CalendarView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date()); // Defaults to today's date
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'interview' | 'deadline' | 'drive' | 'meeting'>('all');
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  
  // Add Event Form State
  const [newEvent, setNewEvent] = useState({
    title: '',
    type: 'meeting' as 'interview' | 'deadline' | 'drive' | 'meeting',
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    duration: '',
    location: '',
    company: '',
    description: ''
  });
  
  // Reschedule Form State
  const [rescheduleData, setRescheduleData] = useState({
    date: '',
    time: ''
  });

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const getEventsForDate = (date: number) => {
    return events.filter(event => {
      const eventDate = event.date;
      return (
        eventDate.getDate() === date &&
        eventDate.getMonth() === currentDate.getMonth() &&
        eventDate.getFullYear() === currentDate.getFullYear() &&
        (filterType === 'all' || event.type === filterType)
      );
    });
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'interview': return Video;
      case 'deadline': return Clock;
      case 'drive': return Users;
      case 'meeting': return Briefcase;
      default: return CalendarIcon;
    }
  };
  
  const getEventColor = (type: string) => {
    switch (type) {
      case 'interview': return '#3b82f6';
      case 'deadline': return '#f59e0b';
      case 'drive': return '#10b981';
      case 'meeting': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const isToday = (date: number) => {
    const today = new Date();
    return (
      date === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };
  
  // Add Event Handler
  const handleAddEvent = () => {
    if (!newEvent.title.trim()) {
      toast.error('Please enter event title');
      return;
    }
    
    const [year, month, day] = newEvent.date.split('-').map(Number);
    const eventDate = new Date(year, month - 1, day);
    
    const event: CalendarEvent = {
      id: Date.now().toString(),
      title: newEvent.title,
      type: newEvent.type,
      date: eventDate,
      time: newEvent.time,
      duration: newEvent.duration || undefined,
      location: newEvent.location || undefined,
      company: newEvent.company || undefined,
      description: newEvent.description || undefined,
      color: getEventColor(newEvent.type)
    };
    
    setEvents([...events, event]);
    setShowAddEventModal(false);
    
    // Reset form
    setNewEvent({
      title: '',
      type: 'meeting',
      date: new Date().toISOString().split('T')[0],
      time: '09:00',
      duration: '',
      location: '',
      company: '',
      description: ''
    });
    
    toast.success('Event added successfully!', {
      description: `${event.title} has been added to your calendar.`,
      duration: 3000
    });
  };
  
  // Reschedule Event Handler
  const handleReschedule = () => {
    if (!rescheduleData.date || !rescheduleData.time || !selectedEvent) {
      toast.error('Please select date and time');
      return;
    }
    
    const [year, month, day] = rescheduleData.date.split('-').map(Number);
    const newDate = new Date(year, month - 1, day);
    
    const updatedEvents = events.map(event => 
      event.id === selectedEvent.id 
        ? { ...event, date: newDate, time: rescheduleData.time }
        : event
    );
    
    setEvents(updatedEvents);
    setShowRescheduleModal(false);
    setSelectedEvent(null);
    
    toast.success('Event rescheduled successfully!', {
      description: `${selectedEvent.title} has been rescheduled.`,
      duration: 3000
    });
  };
  
  // Join Meeting Handler
  const handleJoinMeeting = () => {
    if (!selectedEvent) return;
    
    toast.success('Joining Meeting...', {
      description: `Connecting you to ${selectedEvent.title}. Please wait...`,
      duration: 4000
    });
    
    // Simulated delay for joining meeting
    setTimeout(() => {
      alert(`Meeting Link: https://meet.linksi.com/${selectedEvent.id}\n\nYou will be redirected to the meeting room for "${selectedEvent.title}".\n\nEvent Details:\n• Date: ${selectedEvent.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}\n• Time: ${selectedEvent.time}\n• Location: ${selectedEvent.location || 'N/A'}\n• Company: ${selectedEvent.company || 'N/A'}`);
    }, 1000);
  };

  const renderCalendarDays = () => {
    const days = [];
    
    // Empty cells for days before month starts
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(
        <div key={`empty-${i}`} className="min-h-[120px] bg-[rgb(var(--color-border-subtle))] rounded-lg" />
      );
    }
    
    // Actual days
    for (let date = 1; date <= daysInMonth; date++) {
      const dayEvents = getEventsForDate(date);
      const today = isToday(date);
      
      days.push(
        <div
          key={date}
          className={`min-h-[120px] p-2 rounded-lg border transition-all ${
            today
              ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary)/0.05)]'
              : 'border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary)/0.3)] hover:bg-[rgb(var(--color-border-subtle))]'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm font-bold ${
              today 
                ? 'text-[rgb(var(--color-primary))]' 
                : 'text-[rgb(var(--color-text-primary))]'
            }`}>
              {date}
            </span>
            {dayEvents.length > 0 && (
              <Badge variant="primary" className="text-[9px] h-4 px-1.5">
                {dayEvents.length}
              </Badge>
            )}
          </div>
          
          <div className="space-y-1">
            {dayEvents.slice(0, 2).map((event) => {
              const Icon = getEventIcon(event.type);
              return (
                <motion.button
                  key={event.id}
                  onClick={() => setSelectedEvent(event)}
                  className="w-full text-left p-1.5 rounded text-white text-[9px] font-semibold flex items-center gap-1 hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: event.color }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon className="w-2.5 h-2.5 flex-shrink-0" />
                  <span className="truncate">{event.title}</span>
                </motion.button>
              );
            })}
            {dayEvents.length > 2 && (
              <button className="w-full text-[9px] text-[rgb(var(--color-text-tertiary))] hover:text-[rgb(var(--color-primary))] transition-colors">
                +{dayEvents.length - 2} more
              </button>
            )}
          </div>
        </div>
      );
    }
    
    return days;
  };

  const filteredUpcomingEvents = events
    .filter(event => filterType === 'all' || event.type === filterType)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-2">
            Calendar
          </h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Track interviews, deadlines, and placement drives
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="secondary" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button 
            variant="primary" 
            className="flex items-center gap-2"
            onClick={() => setShowAddEventModal(true)}
          >
            <Plus className="w-4 h-4" />
            Add Event
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Calendar */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-[rgb(var(--color-text-primary))]">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentDate(new Date())}
                  className="px-3 py-1.5 text-xs font-bold text-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary)/0.1)] rounded-lg transition-colors"
                >
                  Today
                </button>
                <div className="flex bg-[rgb(var(--color-border-subtle))] rounded-lg p-1">
                  <button
                    onClick={prevMonth}
                    className="p-1.5 hover:bg-[rgb(var(--color-surface))] rounded transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextMonth}
                    className="p-1.5 hover:bg-[rgb(var(--color-surface))] rounded transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
              {['all', 'interview', 'deadline', 'drive', 'meeting'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    filterType === type
                      ? 'bg-[rgb(var(--color-primary))] text-white'
                      : 'bg-[rgb(var(--color-border-subtle))] text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-primary)/0.1)]'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>

            {/* Day Names */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {dayNames.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-bold text-[rgb(var(--color-text-tertiary))] uppercase tracking-wide py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {renderCalendarDays()}
            </div>
          </Card>
        </div>

        {/* Sidebar - Upcoming Events */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-4">
              Upcoming Events
            </h3>
            <div className="space-y-3">
              {filteredUpcomingEvents.map((event) => {
                const Icon = getEventIcon(event.type);
                return (
                  <motion.button
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className="w-full text-left p-3 rounded-lg border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-border-subtle))] transition-all group"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-start gap-3">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${event.color}20` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: event.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[rgb(var(--color-text-primary))] mb-1 truncate group-hover:text-[rgb(var(--color-primary))]">
                          {event.title}
                        </p>
                        <p className="text-[10px] text-[rgb(var(--color-text-tertiary))] flex items-center gap-1 mb-1">
                          <CalendarIcon className="w-3 h-3" />
                          {event.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} • {event.time}
                        </p>
                        {event.location && (
                          <p className="text-[10px] text-[rgb(var(--color-text-tertiary))] flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {event.location}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </Card>

          {/* Quick Stats */}
          <Card className="p-6">
            <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-4">
              This Month
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#FDF2F4] dark:bg-[#C8102E]/10 flex items-center justify-center">
                    <Video className="w-4 h-4 text-[#C8102E]" />
                  </div>
                  <span className="text-sm text-[rgb(var(--color-text-secondary))]">Interviews</span>
                </div>
                <span className="text-lg font-black text-[rgb(var(--color-text-primary))]">
                  {events.filter(e => e.type === 'interview').length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-orange-50 dark:bg-orange-950/20 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-orange-600" />
                  </div>
                  <span className="text-sm text-[rgb(var(--color-text-secondary))]">Deadlines</span>
                </div>
                <span className="text-lg font-black text-[rgb(var(--color-text-primary))]">
                  {events.filter(e => e.type === 'deadline').length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-green-50 dark:bg-green-950/20 flex items-center justify-center">
                    <Users className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm text-[rgb(var(--color-text-secondary))]">Campus Drives</span>
                </div>
                <span className="text-lg font-black text-[rgb(var(--color-text-primary))]">
                  {events.filter(e => e.type === 'drive').length}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Add Event Modal */}
      <AnimatePresence>
        {showAddEventModal && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAddEventModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[rgb(var(--color-surface))] rounded-2xl p-6 max-w-lg w-full border border-[rgb(var(--color-border))] shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-black text-[rgb(var(--color-text-primary))]">
                  Add New Event
                </h3>
                <button
                  onClick={() => setShowAddEventModal(false)}
                  className="text-[rgb(var(--color-text-tertiary))] hover:text-[rgb(var(--color-text-primary))]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                    placeholder="Enter event title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                    Event Type *
                  </label>
                  <select
                    value={newEvent.type}
                    onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                  >
                    <option value="meeting">Meeting</option>
                    <option value="interview">Interview</option>
                    <option value="deadline">Deadline</option>
                    <option value="drive">Campus Drive</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      value={newEvent.date}
                      onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                      Time *
                    </label>
                    <input
                      type="time"
                      value={newEvent.time}
                      onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={newEvent.duration}
                    onChange={(e) => setNewEvent({ ...newEvent, duration: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                    placeholder="e.g., 1 hour, 30 minutes"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                    placeholder="e.g., Video Call, Room 204"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    value={newEvent.company}
                    onChange={(e) => setNewEvent({ ...newEvent, company: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                    placeholder="Enter company name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                    Description
                  </label>
                  <textarea
                    value={newEvent.description}
                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] resize-none"
                    rows={3}
                    placeholder="Add event details..."
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => setShowAddEventModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={handleAddEvent}
                  >
                    Add Event
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Reschedule Modal */}
      <AnimatePresence>
        {showRescheduleModal && selectedEvent && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowRescheduleModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[rgb(var(--color-surface))] rounded-2xl p-6 max-w-md w-full border border-[rgb(var(--color-border))] shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-black text-[rgb(var(--color-text-primary))]">
                  Reschedule Event
                </h3>
                <button
                  onClick={() => setShowRescheduleModal(false)}
                  className="text-[rgb(var(--color-text-tertiary))] hover:text-[rgb(var(--color-text-primary))]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4">
                {selectedEvent.title}
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                    New Date *
                  </label>
                  <input
                    type="date"
                    value={rescheduleData.date}
                    onChange={(e) => setRescheduleData({ ...rescheduleData, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                    New Time *
                  </label>
                  <input
                    type="time"
                    value={rescheduleData.time}
                    onChange={(e) => setRescheduleData({ ...rescheduleData, time: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => setShowRescheduleModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={handleReschedule}
                  >
                    Reschedule
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && !showRescheduleModal && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[rgb(var(--color-surface))] rounded-2xl p-6 max-w-md w-full border border-[rgb(var(--color-border))] shadow-2xl"
            >
              <div className="flex items-start justify-between mb-6">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${selectedEvent.color}20` }}
                >
                  {React.createElement(getEventIcon(selectedEvent.type), {
                    className: 'w-6 h-6',
                    style: { color: selectedEvent.color }
                  })}
                </div>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="text-[rgb(var(--color-text-tertiary))] hover:text-[rgb(var(--color-text-primary))]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-xl font-black text-[rgb(var(--color-text-primary))] mb-4">
                {selectedEvent.title}
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <CalendarIcon className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                  <span className="text-[rgb(var(--color-text-secondary))]">
                    {selectedEvent.date.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                  <span className="text-[rgb(var(--color-text-secondary))]">
                    {selectedEvent.time}
                    {selectedEvent.duration && ` • ${selectedEvent.duration}`}
                  </span>
                </div>
                {selectedEvent.location && (
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                    <span className="text-[rgb(var(--color-text-secondary))]">
                      {selectedEvent.location}
                    </span>
                  </div>
                )}
                {selectedEvent.company && (
                  <div className="flex items-center gap-3 text-sm">
                    <Briefcase className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                    <span className="text-[rgb(var(--color-text-secondary))]">
                      {selectedEvent.company}
                    </span>
                  </div>
                )}
              </div>

              {selectedEvent.description && (
                <div className="mb-6">
                  <p className="text-xs text-[rgb(var(--color-text-tertiary))] uppercase tracking-wide mb-2">
                    Description
                  </p>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    {selectedEvent.description}
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <Button 
                  variant="primary" 
                  className="flex-1"
                  onClick={handleJoinMeeting}
                >
                  Join Meeting
                </Button>
                <Button 
                  variant="secondary"
                  onClick={() => {
                    setRescheduleData({
                      date: selectedEvent.date.toISOString().split('T')[0],
                      time: selectedEvent.time
                    });
                    setShowRescheduleModal(true);
                  }}
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};