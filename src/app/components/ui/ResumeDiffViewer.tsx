import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './card';

interface ResumeDiffViewerProps {
  originalContent: string;
  proposedContent: string;
}

/**
 * A highly simplified diff viewer for demonstration purposes.
 * In production, you would use a robust library like 'diff' or 'react-diff-viewer'.
 */
export function ResumeDiffViewer({ originalContent, proposedContent }: ResumeDiffViewerProps) {
  const originalLines = originalContent.split('\n');
  const proposedLines = proposedContent.split('\n');
  
  // Very naive diffing: just compare line by line up to max length
  const maxLines = Math.max(originalLines.length, proposedLines.length);
  
  const diffLines = [];
  for (let i = 0; i < maxLines; i++) {
    const orig = originalLines[i] || '';
    const prop = proposedLines[i] || '';
    
    if (orig === prop) {
      diffLines.push({ type: 'unchanged', text: orig });
    } else {
      if (orig) diffLines.push({ type: 'removed', text: orig });
      if (prop) diffLines.push({ type: 'added', text: prop });
    }
  }

  return (
    <Card className="border-slate-200">
      <CardHeader className="bg-slate-50 border-b pb-3 pt-4">
        <CardTitle className="text-sm font-medium flex justify-between items-center text-slate-700">
          <span>AI Proposed Tailored Resume</span>
          <div className="flex gap-4 text-xs font-normal">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400 block"></span> Removed</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 block"></span> Added</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="font-mono text-sm overflow-x-auto">
          {diffLines.map((line, idx) => (
            <div 
              key={idx} 
              className={`px-4 py-1 whitespace-pre-wrap ${
                line.type === 'added' ? 'bg-green-50 text-green-800 border-l-4 border-green-400' :
                line.type === 'removed' ? 'bg-red-50 text-red-800 line-through opacity-70 border-l-4 border-red-400' :
                'text-slate-700 border-l-4 border-transparent'
              }`}
            >
              {line.type === 'added' && '+ '}
              {line.type === 'removed' && '- '}
              {line.type === 'unchanged' && '  '}
              {line.text}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
