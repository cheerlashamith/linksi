import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { GraduationCap, BookOpen, Award, Calendar, Clock } from 'lucide-react';

export function StudentHub() {
  const upcomingEvents = [
    { 
      title: 'Career Fair 2024', 
      date: 'Feb 15, 2024', 
      time: '10:00 AM - 4:00 PM',
      type: 'Career Fair',
      attendees: 245 
    },
    { 
      title: 'Tech Industry Panel', 
      date: 'Feb 20, 2024', 
      time: '2:00 PM - 4:00 PM',
      type: 'Panel Discussion',
      attendees: 89 
    },
    { 
      title: 'Resume Workshop', 
      date: 'Feb 25, 2024', 
      time: '3:00 PM - 5:00 PM',
      type: 'Workshop',
      attendees: 56 
    },
  ];
  
  const resources = [
    { 
      title: 'Interview Preparation Guide', 
      category: 'Career Development',
      downloads: 1234,
      updated: '2 days ago'
    },
    { 
      title: 'Resume Templates Collection', 
      category: 'Resources',
      downloads: 2345,
      updated: '1 week ago'
    },
    { 
      title: 'Coding Challenge Problems', 
      category: 'Technical Prep',
      downloads: 987,
      updated: '3 days ago'
    },
  ];
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="mb-2">Student Hub</h2>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Your centralized platform for career resources, events, and opportunities
        </p>
      </div>
      
      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Button variant="primary" className="h-auto py-4">
          <div className="flex flex-col items-center gap-2">
            <GraduationCap className="w-6 h-6" />
            <span>Apply to Jobs</span>
          </div>
        </Button>
        <Button variant="secondary" className="h-auto py-4">
          <div className="flex flex-col items-center gap-2">
            <BookOpen className="w-6 h-6" />
            <span>Browse Resources</span>
          </div>
        </Button>
        <Button variant="secondary" className="h-auto py-4">
          <div className="flex flex-col items-center gap-2">
            <Award className="w-6 h-6" />
            <span>Register for Events</span>
          </div>
        </Button>
        <Button variant="secondary" className="h-auto py-4">
          <div className="flex flex-col items-center gap-2">
            <Calendar className="w-6 h-6" />
            <span>My Schedule</span>
          </div>
        </Button>
      </div>
      
      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Events */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3>Upcoming Events</h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div 
                key={index}
                className="p-4 border border-[rgb(var(--color-border))] rounded-lg hover:border-[rgb(var(--color-primary))] transition-colors duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-medium text-[rgb(var(--color-text-primary))] mb-2">
                      {event.title}
                    </h4>
                    <Badge variant="info" size="sm">{event.type}</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-[rgb(var(--color-text-secondary))]">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-[rgb(var(--color-border))]">
                  <span className="text-sm text-[rgb(var(--color-text-tertiary))]">
                    {event.attendees} attending
                  </span>
                  <Button variant="primary" size="sm">Register</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
        
        {/* Resources */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3>Popular Resources</h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {resources.map((resource, index) => (
              <div 
                key={index}
                className="p-4 border border-[rgb(var(--color-border))] rounded-lg hover:border-[rgb(var(--color-primary))] transition-colors duration-200"
              >
                <h4 className="font-medium text-[rgb(var(--color-text-primary))] mb-2">
                  {resource.title}
                </h4>
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="default" size="sm">{resource.category}</Badge>
                  <span className="text-xs text-[rgb(var(--color-text-tertiary))]">
                    Updated {resource.updated}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[rgb(var(--color-text-secondary))]">
                    {resource.downloads} downloads
                  </span>
                  <Button variant="ghost" size="sm">Download</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      
      {/* Active Opportunities */}
      <Card>
        <h3 className="mb-6">Active Opportunities</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { company: 'Microsoft', role: 'Software Intern', deadline: '5 days left', applicants: 234 },
            { company: 'Google', role: 'PM Intern', deadline: '12 days left', applicants: 189 },
            { company: 'Amazon', role: 'Data Science Intern', deadline: '8 days left', applicants: 156 },
          ].map((opportunity, index) => (
            <div 
              key={index}
              className="p-4 border border-[rgb(var(--color-border))] rounded-lg"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[rgb(var(--color-primary-light))] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-[rgb(var(--color-text-primary))] mb-1">
                    {opportunity.role}
                  </h4>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    {opportunity.company}
                  </p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[rgb(var(--color-text-tertiary))]">Deadline</span>
                  <Badge variant="warning" size="sm">{opportunity.deadline}</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[rgb(var(--color-text-tertiary))]">Applicants</span>
                  <span className="text-[rgb(var(--color-text-secondary))]">{opportunity.applicants}</span>
                </div>
              </div>
              <Button variant="primary" size="sm" className="w-full">
                Apply Now
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
