import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  MoreVertical, 
  Calendar, 
  DollarSign, 
  MapPin, 
  Clock,
  Building2,
  Trash2,
  Eye,
  Edit,
  CheckCircle
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';

interface Application {
  id: string;
  jobTitle: string;
  company: string;
  logo: string;
  location: string;
  salary: string;
  appliedDate: string;
  stage: 'applied' | 'screening' | 'interview' | 'offer';
  nextAction?: string;
  notes?: string;
}

const stages = [
  { id: 'applied', title: 'Applied', color: 'bg-[#C8102E]', count: 0 },
  { id: 'screening', title: 'Screening', color: 'bg-yellow-500', count: 0 },
  { id: 'interview', title: 'Interview', color: 'bg-[#9B0020]', count: 0 },
  { id: 'offer', title: 'Offer', color: 'bg-green-500', count: 0 },
];

const mockApplications: Application[] = [
  {
    id: '1',
    jobTitle: 'Senior Software Engineer',
    company: 'Google',
    logo: 'G',
    location: 'Mountain View, CA',
    salary: '$185K',
    appliedDate: '2 days ago',
    stage: 'interview',
    nextAction: 'System Design Round - Dec 8, 10:00 AM',
  },
  {
    id: '2',
    jobTitle: 'Product Manager',
    company: 'Microsoft',
    logo: 'M',
    location: 'Redmond, WA',
    salary: '$172K',
    appliedDate: '5 days ago',
    stage: 'screening',
    nextAction: 'HR Call - Dec 6, 2:00 PM',
  },
  {
    id: '3',
    jobTitle: 'Full Stack Developer',
    company: 'Amazon',
    logo: 'A',
    location: 'Seattle, WA',
    salary: '$165K',
    appliedDate: '1 week ago',
    stage: 'applied',
  },
  {
    id: '4',
    jobTitle: 'ML Engineer',
    company: 'Meta',
    logo: 'M',
    location: 'Menlo Park, CA',
    salary: '$178K',
    appliedDate: '3 days ago',
    stage: 'offer',
    nextAction: 'Offer expires in 5 days',
  },
  {
    id: '5',
    jobTitle: 'Data Scientist',
    company: 'Apple',
    logo: 'A',
    location: 'Cupertino, CA',
    salary: '$175K',
    appliedDate: '4 days ago',
    stage: 'screening',
  },
  {
    id: '6',
    jobTitle: 'Frontend Engineer',
    company: 'Netflix',
    logo: 'N',
    location: 'Los Gatos, CA',
    salary: '$168K',
    appliedDate: '1 week ago',
    stage: 'applied',
  },
];

export const ApplicationKanban: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const toast = useToast();

  const getApplicationsByStage = (stage: string) => {
    return applications.filter(app => app.stage === stage);
  };

  const moveApplication = (appId: string, newStage: Application['stage']) => {
    setApplications(prev =>
      prev.map(app => app.id === appId ? { ...app, stage: newStage } : app)
    );
    const app = applications.find(a => a.id === appId);
    toast.success('Application Moved', `${app?.company} moved to ${newStage}`);
  };

  const deleteApplication = (appId: string) => {
    const app = applications.find(a => a.id === appId);
    setApplications(prev => prev.filter(app => app.id !== appId));
    toast.success('Application Deleted', `${app?.company} application removed`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-2">
            Application Tracker
          </h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Manage your job applications with Kanban board
          </p>
        </div>
        <Button variant="primary" className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Application
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stages.map((stage) => {
          const count = getApplicationsByStage(stage.id).length;
          return (
            <Card key={stage.id} className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                <div className="flex-1">
                  <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">
                    {stage.title}
                  </p>
                  <p className="text-2xl font-black text-[rgb(var(--color-text-primary))]">
                    {count}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stages.map((stage) => {
          const stageApps = getApplicationsByStage(stage.id);
          
          return (
            <div key={stage.id} className="flex flex-col">
              {/* Column Header */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                  <h3 className="font-bold text-[rgb(var(--color-text-primary))]">
                    {stage.title}
                  </h3>
                  <Badge variant="outline" className="text-xs">
                    {stageApps.length}
                  </Badge>
                </div>
                <div className="h-1 bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
                  <div className={`h-full ${stage.color}`} style={{ width: '100%' }} />
                </div>
              </div>

              {/* Cards */}
              <div className="space-y-3 flex-1">
                {stageApps.length === 0 ? (
                  <div className="text-center py-8 border-2 border-dashed border-[rgb(var(--color-border))] rounded-xl">
                    <p className="text-sm text-[rgb(var(--color-text-tertiary))]">
                      No applications
                    </p>
                  </div>
                ) : (
                  stageApps.map((app) => (
                    <motion.div
                      key={app.id}
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      <Card className="p-4 cursor-move hover:shadow-lg transition-all group">
                        {/* Card Header */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center text-white font-bold text-sm">
                            {app.logo}
                          </div>
                          <div className="relative">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Job Info */}
                        <div className="mb-3">
                          <h4 className="font-bold text-sm text-[rgb(var(--color-text-primary))] mb-1 line-clamp-1">
                            {app.jobTitle}
                          </h4>
                          <p className="text-xs text-[rgb(var(--color-text-secondary))] flex items-center gap-1 mb-1">
                            <Building2 className="w-3 h-3" />
                            {app.company}
                          </p>
                          <p className="text-xs text-[rgb(var(--color-text-tertiary))] flex items-center gap-1 mb-1">
                            <MapPin className="w-3 h-3" />
                            {app.location}
                          </p>
                          <p className="text-xs text-[rgb(var(--color-text-tertiary))] flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />
                            {app.salary}
                          </p>
                        </div>

                        {/* Next Action */}
                        {app.nextAction && (
                          <div className="mb-3 p-2 bg-[rgb(var(--color-primary)/0.1)] rounded-lg">
                            <p className="text-[10px] font-bold text-[rgb(var(--color-primary))] flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {app.nextAction}
                            </p>
                          </div>
                        )}

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-3 border-t border-[rgb(var(--color-border))]">
                          <span className="text-[10px] text-[rgb(var(--color-text-tertiary))]">
                            {app.appliedDate}
                          </span>
                          <div className="flex items-center gap-1">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => setSelectedApp(app)}
                              className="h-7 w-7 p-0"
                            >
                              <Eye className="w-3 h-3" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => deleteApplication(app.id)}
                              className="h-7 w-7 p-0 text-red-500 hover:bg-red-50"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        {/* Stage Movement Buttons */}
                        <div className="mt-3 flex gap-2">
                          {stage.id !== 'applied' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                const currentIndex = stages.findIndex(s => s.id === stage.id);
                                if (currentIndex > 0) {
                                  moveApplication(app.id, stages[currentIndex - 1].id as Application['stage']);
                                }
                              }}
                              className="flex-1 h-7 text-[10px]"
                            >
                              ← Move Back
                            </Button>
                          )}
                          {stage.id !== 'offer' && (
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => {
                                const currentIndex = stages.findIndex(s => s.id === stage.id);
                                if (currentIndex < stages.length - 1) {
                                  moveApplication(app.id, stages[currentIndex + 1].id as Application['stage']);
                                }
                              }}
                              className="flex-1 h-7 text-[10px]"
                            >
                              Move Forward →
                            </Button>
                          )}
                        </div>
                      </Card>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Application Detail Modal */}
      {selectedApp && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedApp(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[rgb(var(--color-surface))] rounded-2xl p-6 max-w-2xl w-full border border-[rgb(var(--color-border))] shadow-2xl"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center text-white font-bold text-2xl">
                  {selectedApp.logo}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-[rgb(var(--color-text-primary))] mb-1">
                    {selectedApp.jobTitle}
                  </h2>
                  <p className="text-[rgb(var(--color-text-secondary))]">
                    {selectedApp.company}
                  </p>
                </div>
              </div>
              <Button 
                variant="ghost"
                onClick={() => setSelectedApp(null)}
              >
                ✕
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-[rgb(var(--color-border-subtle))] rounded-xl">
                <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Location</p>
                <p className="font-bold text-[rgb(var(--color-text-primary))]">{selectedApp.location}</p>
              </div>
              <div className="p-4 bg-[rgb(var(--color-border-subtle))] rounded-xl">
                <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Salary</p>
                <p className="font-bold text-[rgb(var(--color-text-primary))]">{selectedApp.salary}</p>
              </div>
              <div className="p-4 bg-[rgb(var(--color-border-subtle))] rounded-xl">
                <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Applied Date</p>
                <p className="font-bold text-[rgb(var(--color-text-primary))]">{selectedApp.appliedDate}</p>
              </div>
              <div className="p-4 bg-[rgb(var(--color-border-subtle))] rounded-xl">
                <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Stage</p>
                <p className="font-bold text-[rgb(var(--color-text-primary))] capitalize">{selectedApp.stage}</p>
              </div>
            </div>

            {selectedApp.nextAction && (
              <div className="mb-6 p-4 bg-[rgb(var(--color-primary)/0.1)] rounded-xl border border-[rgb(var(--color-primary)/0.2)]">
                <p className="text-xs font-bold text-[rgb(var(--color-text-tertiary))] uppercase tracking-wide mb-2">
                  Next Action
                </p>
                <p className="font-bold text-[rgb(var(--color-primary))]">
                  {selectedApp.nextAction}
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <Button variant="primary" className="flex-1">
                <Edit className="w-4 h-4 mr-2" />
                Edit Application
              </Button>
              <Button 
                variant="secondary"
                onClick={() => deleteApplication(selectedApp.id)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};