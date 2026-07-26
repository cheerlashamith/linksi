import React from 'react';
import { AlumniRelationship } from '../../types/domain';
import { Card, CardContent } from './card';
import { Button } from './button';
import { MessageSquare, GraduationCap, Building } from 'lucide-react';

interface MentorshipCardProps {
  alumni: AlumniRelationship;
  companyName: string;
}

export function MentorshipCard({ alumni, companyName }: MentorshipCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg">
            {alumni.name.charAt(0)}
          </div>
          <div>
            <h4 className="font-semibold text-slate-800">{alumni.name}</h4>
            <p className="text-sm text-slate-500 flex items-center gap-1">
              <Building className="w-3.5 h-3.5" /> {alumni.role} at {companyName}
            </p>
            <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
              <GraduationCap className="w-3.5 h-3.5" /> Class of {alumni.graduationYear}
            </p>
          </div>
        </div>
        
        <Button variant="outline" className="w-full sm:w-auto text-indigo-600 border-indigo-200 hover:bg-indigo-50">
          <MessageSquare className="w-4 h-4 mr-2" /> Connect
        </Button>
      </CardContent>
    </Card>
  );
}
