import React, { useState } from 'react';
import { AgentStatusBadge } from '../ui/AgentStatusBadge';
import { AgentExecutionTrace } from '../ui/AgentExecutionTrace';
import { AgentRun } from '../../types/domain';
import { Bot, Terminal, PauseCircle, Activity } from 'lucide-react';
import { Button } from '../ui/button';
import { formatDistanceToNow } from 'date-fns';

interface AIAgentActivityCenterProps {
  initialAgentRuns: AgentRun[];
  onPauseAgent: (runId: string) => Promise<void>;
}

export function AIAgentActivityCenter({ initialAgentRuns, onPauseAgent }: AIAgentActivityCenterProps) {
  const [runs, setRuns] = useState<AgentRun[]>(initialAgentRuns);
  const [selectedRunId, setSelectedRunId] = useState<string>(initialAgentRuns[0]?.id || '');
  const [isPausing, setIsPausing] = useState(false);

  const selectedRun = runs.find(r => r.id === selectedRunId);

  const handlePause = async () => {
    if (!selectedRun) return;
    setIsPausing(true);
    try {
      await onPauseAgent(selectedRun.id);
      // For the mock, we optimistically update the local state to show it paused
      setRuns(prev => prev.map(r => {
        if (r.id === selectedRun.id) {
          return {
            ...r,
            status: 'paused',
            steps: [
              ...r.steps,
              {
                id: `s-pause-${Date.now()}`,
                timestamp: new Date().toISOString(),
                actionType: 'tool_call',
                description: 'Human Intervention: Run manually paused by TPO',
                status: 'success'
              }
            ]
          };
        }
        return r;
      }));
    } finally {
      setIsPausing(false);
    }
  };

  const formatAgentType = (type: string) => {
    return type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto h-[600px]">
      {/* Left Column: Run List */}
      <div className="lg:col-span-1 bg-white border border-slate-200 rounded-lg flex flex-col h-full overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-600" />
          <h3 className="font-bold text-slate-800">Active Agents</h3>
        </div>
        
        <div className="overflow-y-auto flex-grow p-2 space-y-2">
          {runs.length === 0 ? (
            <div className="text-center py-10 text-slate-500 text-sm">
              No agents currently running.
            </div>
          ) : (
            runs.map(run => {
              const isSelected = run.id === selectedRunId;
              return (
                <div 
                  key={run.id}
                  onClick={() => setSelectedRunId(run.id)}
                  className={`p-3 border rounded-md cursor-pointer transition-colors flex flex-col gap-2 ${
                    isSelected ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="font-medium text-sm text-slate-800 flex items-center gap-1.5">
                      <Bot className="w-4 h-4 text-slate-500" />
                      {formatAgentType(run.agentType)}
                    </div>
                    <AgentStatusBadge status={run.status} />
                  </div>
                  <div className="text-xs text-slate-500">
                    Target: <span className="font-mono text-slate-700">{run.targetId}</span>
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Started {formatDistanceToNow(new Date(run.createdAt))} ago
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Right Column: Execution Trace */}
      <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-lg flex flex-col h-full overflow-hidden text-slate-200 shadow-xl">
        {selectedRun ? (
          <>
            <div className="p-4 border-b border-slate-700 bg-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Terminal className="w-5 h-5 text-indigo-400" />
                <div>
                  <h3 className="font-bold text-slate-100">
                    {formatAgentType(selectedRun.agentType)}
                  </h3>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Run ID: {selectedRun.id}
                  </div>
                </div>
              </div>
              
              {selectedRun.status === 'running' && (
                <Button 
                  variant="destructive" 
                  size="sm" 
                  onClick={handlePause}
                  disabled={isPausing}
                  className="bg-red-600 hover:bg-red-700 h-8 text-xs font-semibold"
                >
                  <PauseCircle className="w-4 h-4 mr-1.5" /> 
                  {isPausing ? 'Pausing...' : 'Emergency Pause'}
                </Button>
              )}
            </div>
            
            <div className="flex-grow p-4 overflow-hidden">
              <AgentExecutionTrace steps={selectedRun.steps} />
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4">
            <Bot className="w-16 h-16 opacity-20" />
            <p>Select an agent run to view its execution trace.</p>
          </div>
        )}
      </div>
    </div>
  );
}
