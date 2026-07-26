import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  Users, 
  MapPin, 
  Video, 
  Plus, 
  AlertTriangle,
  X,
  CheckCircle,
  Briefcase
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { TimeSlot, detectConflict, buildSlots } from '../../utils/ConflictDetector';
import { toast } from 'sonner';

export const TPOScheduleManager: React.FC = () => {
  const [existingSlots, setExistingSlots] = useState<TimeSlot[]>([
    {
      id: 'mock1',
      startTime: new Date(new Date().setHours(10, 0, 0, 0)),
      endTime: new Date(new Date().setHours(10, 30, 0, 0)),
      resourceIds: ['room_101', 'panel_a', 'student_1']
    },
    {
      id: 'mock2',
      startTime: new Date(new Date().setHours(11, 0, 0, 0)),
      endTime: new Date(new Date().setHours(11, 30, 0, 0)),
      resourceIds: ['room_102', 'panel_b', 'student_2']
    }
  ]);

  const [showSlotBuilder, setShowSlotBuilder] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  
  // Slot builder state
  const [driveName, setDriveName] = useState('AsterByte Tech Round');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTimeStr, setStartTimeStr] = useState('09:00');
  const [endTimeStr, setEndTimeStr] = useState('12:00');
  const [duration, setDuration] = useState('20');
  const [buffer, setBuffer] = useState('5');
  const [room, setRoom] = useState('room_101');
  const [panel, setPanel] = useState('panel_a');
  
  const [generatedSlots, setGeneratedSlots] = useState<{startTime: Date, endTime: Date}[]>([]);
  const [conflicts, setConflicts] = useState<{index: number, conflictingIds: string[]}[]>([]);

  const handleGenerateSlots = () => {
    const [startH, startM] = startTimeStr.split(':').map(Number);
    const [endH, endM] = endTimeStr.split(':').map(Number);
    const [year, month, day] = date.split('-').map(Number);

    const start = new Date(year, month - 1, day, startH, startM);
    const end = new Date(year, month - 1, day, endH, endM);

    const slots = buildSlots(start, end, parseInt(duration), parseInt(buffer));
    
    // Check conflicts for each generated slot
    const foundConflicts: {index: number, conflictingIds: string[]}[] = [];
    
    slots.forEach((slot, index) => {
      const conflictCheck = detectConflict({
        startTime: slot.startTime,
        endTime: slot.endTime,
        resourceIds: [room, panel]
      }, existingSlots);
      
      if (conflictCheck.isConflict) {
        foundConflicts.push({ index, conflictingIds: conflictCheck.conflictingResourceIds });
      }
    });

    setGeneratedSlots(slots);
    setConflicts(foundConflicts);
    setShowSlotBuilder(true);
    
    if (foundConflicts.length > 0) {
      toast.error(`Detected ${foundConflicts.length} conflicting slots!`);
    } else {
      toast.success(`Generated ${slots.length} available slots.`);
    }
  };

  const handleConfirmSlots = () => {
    if (conflicts.length > 0) {
      toast.error('Cannot confirm. Please resolve conflicts first.');
      return;
    }

    const newTimeSlots: TimeSlot[] = generatedSlots.map((slot, index) => ({
      id: `new_${Date.now()}_${index}`,
      startTime: slot.startTime,
      endTime: slot.endTime,
      resourceIds: [room, panel]
    }));

    setExistingSlots([...existingSlots, ...newTimeSlots]);
    setShowSlotBuilder(false);
    setGeneratedSlots([]);
    toast.success('Slots successfully added to the schedule.');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))]">Schedule Manager</h1>
          <p className="text-[rgb(var(--color-text-secondary))] mt-1">Build slots, allocate rooms, and manage conflicts for drives.</p>
        </div>
        <Button variant="primary" onClick={() => setShowEventModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Drive
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Slot Builder Form */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6">
            <h3 className="font-bold text-[rgb(var(--color-text-primary))] mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              Slot Builder
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[rgb(var(--color-text-secondary))] mb-1 uppercase">Date</label>
                <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[rgb(var(--color-text-secondary))] mb-1 uppercase">Start Time</label>
                  <Input type="time" value={startTimeStr} onChange={(e) => setStartTimeStr(e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[rgb(var(--color-text-secondary))] mb-1 uppercase">End Time</label>
                  <Input type="time" value={endTimeStr} onChange={(e) => setEndTimeStr(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[rgb(var(--color-text-secondary))] mb-1 uppercase">Duration (min)</label>
                  <Input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[rgb(var(--color-text-secondary))] mb-1 uppercase">Buffer (min)</label>
                  <Input type="number" value={buffer} onChange={(e) => setBuffer(e.target.value)} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[rgb(var(--color-text-secondary))] mb-1 uppercase">Room Allocation</label>
                <select 
                  className="w-full h-10 px-3 rounded-lg bg-[rgb(var(--color-background))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-primary))] focus:outline-none"
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                >
                  <option value="room_101">Room 101 (Main Building)</option>
                  <option value="room_102">Room 102 (Main Building)</option>
                  <option value="zoom_a">Mock Zoom Link A</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[rgb(var(--color-text-secondary))] mb-1 uppercase">Panel</label>
                <select 
                  className="w-full h-10 px-3 rounded-lg bg-[rgb(var(--color-background))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-primary))] focus:outline-none"
                  value={panel}
                  onChange={(e) => setPanel(e.target.value)}
                >
                  <option value="panel_a">Tech Panel A</option>
                  <option value="panel_b">Tech Panel B</option>
                  <option value="hr_panel">HR Panel</option>
                </select>
              </div>

              <Button variant="primary" className="w-full mt-4" onClick={handleGenerateSlots}>
                Generate Slots
              </Button>
            </div>
          </Card>
        </div>

        {/* Schedule & Conflict View */}
        <div className="lg:col-span-2">
          {showSlotBuilder ? (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4 border-b border-[rgb(var(--color-border))] pb-4">
                <h3 className="font-bold text-[rgb(var(--color-text-primary))]">Proposed Slots</h3>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setShowSlotBuilder(false)}>Cancel</Button>
                  <Button variant="primary" disabled={conflicts.length > 0} onClick={handleConfirmSlots}>
                    Confirm & Publish
                  </Button>
                </div>
              </div>

              {conflicts.length > 0 && (
                <div className="mb-6 p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-red-800 dark:text-red-400">Scheduling Conflict Detected</h4>
                    <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                      {conflicts.length} proposed slot(s) overlap with existing schedules for the selected room or panel. 
                      Please adjust the time or allocate a different room/panel.
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto pr-2">
                {generatedSlots.map((slot, i) => {
                  const isConflict = conflicts.some(c => c.index === i);
                  const conflictingIds = conflicts.find(c => c.index === i)?.conflictingIds || [];

                  return (
                    <div 
                      key={i} 
                      className={`p-3 rounded-lg border flex flex-col gap-2 ${
                        isConflict 
                          ? 'border-red-300 bg-red-50 dark:border-red-500/30 dark:bg-red-500/5' 
                          : 'border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-bold text-[rgb(var(--color-text-primary))]">
                          {slot.startTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {slot.endTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                        {isConflict ? (
                          <AlertTriangle className="w-4 h-4 text-red-500" />
                        ) : (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                      {isConflict && (
                        <div className="text-xs text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-500/20 p-1.5 rounded">
                          Overlap on: {conflictingIds.join(', ')}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          ) : (
            <Card className="p-6 h-full border-dashed border-2 border-[rgb(var(--color-border))] flex flex-col items-center justify-center text-[rgb(var(--color-text-secondary))]">
              <Calendar className="w-12 h-12 mb-4 opacity-20" />
              <p>Configure drive details on the left and click "Generate Slots".</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
