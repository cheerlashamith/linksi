export interface TimeSlot {
  id: string;
  startTime: Date;
  endTime: Date;
  resourceIds: string[]; // IDs of students, rooms, or panels
}

export interface Conflict {
  isConflict: boolean;
  overlappingSlots: TimeSlot[];
  conflictingResourceIds: string[];
}

/**
 * Checks if a proposed time slot conflicts with any existing slots.
 */
export const detectConflict = (proposedSlot: Omit<TimeSlot, 'id'>, existingSlots: TimeSlot[]): Conflict => {
  const overlappingSlots = existingSlots.filter(slot => {
    // Check for time overlap
    const hasTimeOverlap = 
      proposedSlot.startTime < slot.endTime && 
      proposedSlot.endTime > slot.startTime;

    if (!hasTimeOverlap) return false;

    // Check for resource overlap (same student, panel, or room)
    const hasResourceOverlap = proposedSlot.resourceIds.some(resourceId => 
      slot.resourceIds.includes(resourceId)
    );

    return hasResourceOverlap;
  });

  const conflictingResourceIds = new Set<string>();
  
  overlappingSlots.forEach(slot => {
    slot.resourceIds.forEach(id => {
      if (proposedSlot.resourceIds.includes(id)) {
        conflictingResourceIds.add(id);
      }
    });
  });

  return {
    isConflict: overlappingSlots.length > 0,
    overlappingSlots,
    conflictingResourceIds: Array.from(conflictingResourceIds)
  };
};

/**
 * Helper to build continuous slots.
 */
export const buildSlots = (
  startTime: Date,
  endTime: Date,
  durationMinutes: number,
  bufferMinutes: number
): { startTime: Date, endTime: Date }[] => {
  const slots: { startTime: Date, endTime: Date }[] = [];
  let currentStartTime = new Date(startTime.getTime());

  while (currentStartTime < endTime) {
    const currentEndTime = new Date(currentStartTime.getTime() + durationMinutes * 60000);
    
    // Stop if the slot exceeds the overall end time
    if (currentEndTime > endTime) break;

    slots.push({
      startTime: new Date(currentStartTime.getTime()),
      endTime: currentEndTime
    });

    currentStartTime = new Date(currentEndTime.getTime() + bufferMinutes * 60000);
  }

  return slots;
};
