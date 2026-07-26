import React from 'react';
import { AgentStep } from '../../types/domain';
import { BrainCircuit, Database, FileText, CheckCircle2, ShieldCheck, Loader2 } from 'lucide-react';

interface AgentExecutionTraceProps {
  steps: AgentStep[];
}

export function AgentExecutionTrace({ steps }: AgentExecutionTraceProps) {
  const getStepIcon = (actionType: string) => {
    switch (actionType) {
      case 'think': return <BrainCircuit className="w-4 h-4 text-purple-500" />;
      case 'tool_call': return <FileText className="w-4 h-4 text-blue-500" />;
      case 'api_request': return <Database className="w-4 h-4 text-orange-500" />;
      case 'extract': return <FileText className="w-4 h-4 text-green-500" />;
      case 'verify': return <ShieldCheck className="w-4 h-4 text-indigo-500" />;
      default: return <CheckCircle2 className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm border border-slate-700 shadow-inner overflow-hidden flex flex-col h-full max-h-[400px]">
      <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-3">
        <span className="text-slate-400 font-semibold tracking-wider text-xs">EXECUTION TRACE</span>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
        </div>
      </div>
      
      <div className="overflow-y-auto pr-2 space-y-4 flex-grow custom-scrollbar">
        {steps.map((step, idx) => (
          <div key={step.id} className="relative pl-6">
            <div className="absolute left-0 top-0.5 bg-slate-800 p-0.5 rounded shadow-sm border border-slate-700 z-10">
              {step.status === 'pending' ? <Loader2 className="w-4 h-4 text-blue-400 animate-spin" /> : getStepIcon(step.actionType)}
            </div>
            
            {idx < steps.length - 1 && (
              <div className="absolute left-[11px] top-6 bottom-[-16px] w-px bg-slate-700"></div>
            )}
            
            <div className="flex flex-col gap-1 ml-2">
              <div className="flex items-baseline gap-2">
                <span className="text-xs text-slate-500 shrink-0">
                  [{new Date(step.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}]
                </span>
                <span className={`font-medium ${step.status === 'pending' ? 'text-blue-300' : 'text-slate-200'}`}>
                  {step.description}
                </span>
              </div>
              
              {step.details && (
                <div className="text-xs text-slate-400 bg-slate-800/50 p-2 rounded ml-14 border border-slate-700/50">
                  {step.details}
                </div>
              )}
            </div>
          </div>
        ))}
        {steps.length === 0 && (
          <div className="text-slate-500 italic">No execution steps recorded yet.</div>
        )}
      </div>
    </div>
  );
}
