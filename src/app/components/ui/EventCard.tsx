import React from 'react';
import { Card, CardContent } from './card';
import { Button } from './button';
import { PlacementEvent } from '../../types/domain';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface EventCardProps {
  event: PlacementEvent;
  currentUserId: string;
  onRsvp: (eventId: string) => void;
}

export function EventCard({ event, currentUserId, onRsvp }: EventCardProps) {
  const isRsvped = event.rsvps.includes(currentUserId);
  const isFull = event.capacity ? event.rsvps.length >= event.capacity : false;
  
  const startDate = new Date(event.startTime);
  const endDate = new Date(event.endTime);

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'campus_drive': return 'Campus Drive';
      case 'tech_talk': return 'Tech Talk';
      case 'interview_slot': return 'Interview';
      case 'assessment': return 'Assessment';
      default: return type;
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow overflow-hidden border-slate-200">
      <div className="bg-indigo-50 px-4 py-3 border-b border-indigo-100 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-indigo-600" />
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-800">
            {getTypeLabel(event.eventType)}
          </span>
        </div>
        {event.status === 'scheduled' ? (
          <span className="flex items-center gap-1 text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Scheduled
          </span>
        ) : (
          <span className="text-xs font-medium text-slate-500 uppercase">{event.status}</span>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg text-slate-900 mb-2">{event.title}</h3>
        
        <div className="space-y-2 mb-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
            <span>
              {format(startDate, 'MMM d, yyyy')} • {format(startDate, 'h:mm a')} - {format(endDate, 'h:mm a')}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{event.location}</span>
          </div>
          {event.capacity && (
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-400 shrink-0" />
              <span>{event.rsvps.length} / {event.capacity} Filled</span>
            </div>
          )}
        </div>

        {event.status === 'scheduled' && (
          <Button 
            className={`w-full ${isRsvped ? 'bg-green-50 text-green-700 hover:bg-green-100 border-green-200' : ''}`}
            variant={isRsvped ? "outline" : "default"}
            disabled={isRsvped || isFull}
            onClick={() => onRsvp(event.id)}
          >
            {isRsvped ? '✓ RSVP Confirmed' : isFull ? 'Event Full' : 'RSVP Now'}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
