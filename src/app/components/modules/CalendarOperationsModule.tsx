import React, { useState } from 'react';
import { EventCard } from '../ui/EventCard';
import { ConflictAlert } from '../ui/ConflictAlert';
import { PlacementEvent } from '../../types/domain';
import { Calendar, Plus } from 'lucide-react';
import { Button } from '../ui/button';

interface CalendarOperationsModuleProps {
  events: PlacementEvent[];
  currentUserId: string;
  userRole: 'student' | 'tpo';
  onRsvp: (eventId: string) => Promise<void>;
}

export function CalendarOperationsModule({
  events,
  currentUserId,
  userRole,
  onRsvp
}: CalendarOperationsModuleProps) {
  const [processingId, setProcessingId] = useState<string | null>(null);

  const handleRsvp = async (eventId: string) => {
    setProcessingId(eventId);
    try {
      await onRsvp(eventId);
    } finally {
      setProcessingId(null);
    }
  };

  // Sort events chronologically
  const sortedEvents = [...events].sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

  // Simulate a conflict check
  const hasConflict = false; // In a real system, check overlap with user's academic timetable

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Placement Calendar</h2>
          <p className="text-slate-500">
            {userRole === 'tpo' 
              ? 'Manage upcoming campus drives and interview slots.'
              : 'Browse and RSVP for upcoming recruitment events.'}
          </p>
        </div>
        {userRole === 'tpo' && (
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
            <Plus className="w-4 h-4 mr-2" /> Schedule Event
          </Button>
        )}
      </div>

      {hasConflict && (
        <ConflictAlert 
          conflictingEventTitle="Midterm Examination - CS401" 
          timeframe="Tomorrow, 10:00 AM - 1:00 PM" 
        />
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {sortedEvents.length === 0 ? (
          <div className="col-span-full text-center py-20 bg-slate-50 border border-dashed rounded-lg">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">No upcoming events scheduled.</p>
          </div>
        ) : (
          sortedEvents.map(event => (
            <div key={event.id} className={processingId === event.id ? 'opacity-50 pointer-events-none' : ''}>
              <EventCard 
                event={event} 
                currentUserId={currentUserId}
                onRsvp={handleRsvp}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
