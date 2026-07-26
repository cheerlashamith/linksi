import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from './alert';

interface ConflictAlertProps {
  conflictingEventTitle: string;
  timeframe: string;
}

export function ConflictAlert({ conflictingEventTitle, timeframe }: ConflictAlertProps) {
  return (
    <Alert variant="destructive" className="bg-orange-50 border-orange-200 text-orange-900 mb-4">
      <AlertTriangle className="h-4 w-4 text-orange-600" />
      <AlertTitle className="text-orange-800 font-semibold">Scheduling Conflict Detected</AlertTitle>
      <AlertDescription className="text-orange-700 mt-1">
        This slot overlaps with <strong>{conflictingEventTitle}</strong> scheduled for {timeframe}. 
        Please resolve this conflict before proceeding.
      </AlertDescription>
    </Alert>
  );
}
