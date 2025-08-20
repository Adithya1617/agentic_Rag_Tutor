import React from 'react';
import { ExternalLink, FileText, Hash } from 'lucide-react';
import type { Citation } from '@/types';

interface SourceCardProps {
  citation: Citation;
}

export function SourceCard({ citation }: SourceCardProps) {
  return (
    <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-3 text-sm">
      <div className="flex items-start space-x-3">
        <FileText className="w-4 h-4 text-secondary-500 flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            {citation.title && (
              <p className="font-medium text-secondary-900 truncate">
                {citation.title}
              </p>
            )}
            {citation.source_id && (
              <div className="flex items-center space-x-1 text-secondary-500">
                <Hash className="w-3 h-3" />
                <span className="text-xs font-mono">{citation.source_id}</span>
              </div>
            )}
          </div>
          <p className="text-secondary-600 text-xs">
            Source material used to generate this response
          </p>
        </div>
        <button className="text-secondary-400 hover:text-primary-600 transition-colors">
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}