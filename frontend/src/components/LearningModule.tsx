import React from 'react';
import { Clock, Star, CheckCircle, Play, BookOpen } from 'lucide-react';
import type { LearningModule as LearningModuleType } from '@/types';

interface LearningModuleProps {
  module: LearningModuleType;
  onStart: (moduleId: string) => void;
}

export function LearningModule({ module, onStart }: LearningModuleProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-success-600 bg-success-50 border-success-200';
      case 'intermediate': return 'text-warning-600 bg-warning-50 border-warning-200';
      case 'advanced': return 'text-error-600 bg-error-50 border-error-200';
      default: return 'text-secondary-600 bg-secondary-50 border-secondary-200';
    }
  };

  return (
    <div className="card p-6 hover:shadow-md transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-semibold text-secondary-900 mb-1">{module.title}</h3>
            <p className="text-secondary-600 text-sm">{module.description}</p>
          </div>
        </div>
        {module.completed && (
          <CheckCircle className="w-6 h-6 text-success-600" />
        )}
      </div>

      <div className="flex items-center space-x-4 mb-4 text-sm">
        <div className="flex items-center space-x-1">
          <Clock className="w-4 h-4 text-secondary-500" />
          <span className="text-secondary-600">{module.estimatedTime} min</span>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(module.difficulty)}`}>
          {module.difficulty}
        </span>
        <span className="text-secondary-600 capitalize">{module.subject}</span>
      </div>

      <button
        onClick={() => onStart(module.id)}
        disabled={module.completed}
        className={`w-full flex items-center justify-center space-x-2 py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${
          module.completed
            ? 'bg-success-50 text-success-700 cursor-default'
            : 'btn-primary'
        }`}
      >
        {module.completed ? (
          <>
            <CheckCircle className="w-4 h-4" />
            <span>Completed</span>
          </>
        ) : (
          <>
            <Play className="w-4 h-4" />
            <span>Start Learning</span>
          </>
        )}
      </button>
    </div>
  );
}