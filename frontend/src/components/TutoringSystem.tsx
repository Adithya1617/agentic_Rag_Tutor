import type { ConversationContext, StudentProfile as StudentProfileType } from '@/types';
import { Activity, BookOpen, Upload, User } from 'lucide-react';
import { useState } from 'react';
import { HealthCheck } from './HealthCheck';
import { PDFUploader } from './PDFUploader';
import { StudentProfile } from './StudentProfile';
import { SubjectSelector } from './SubjectSelector';
import { TutoringChat } from './TutoringChat';

export function TutoringSystem() {
  const [activeTab, setActiveTab] = useState<'chat' | 'profile' | 'subjects' | 'upload'>('chat');
  const [studentProfile, setStudentProfile] = useState<StudentProfileType>({
    id: '1',
    name: 'Student',
    learningLevel: 'intermediate',
    learningStyle: 'visual',
    progress: {},
  });
  const [conversationContext, setConversationContext] = useState<ConversationContext>({});

  const tabs = [
    { id: 'chat' as const, label: 'AI Tutor', icon: BookOpen },
    { id: 'profile' as const, label: 'Profile', icon: User },
    { id: 'subjects' as const, label: 'Subjects', icon: Activity },
    { id: 'upload' as const, label: 'Upload', icon: Upload },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-primary-50">
      {/* Header */}
      <header className="bg-white border-b border-secondary-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-secondary-900">
                AI Tutoring System
              </h1>
            </div>
            <HealthCheck />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-secondary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-fade-in">
          {activeTab === 'chat' && (
            <TutoringChat
              studentProfile={studentProfile}
              conversationContext={conversationContext}
              onContextChange={setConversationContext}
            />
          )}
          {activeTab === 'profile' && (
            <StudentProfile
              profile={studentProfile}
              onProfileUpdate={setStudentProfile}
              currentSubject={conversationContext.subject}
            />
          )}
          {activeTab === 'subjects' && (
            <SubjectSelector
              selectedSubject={conversationContext.subject}
              onSubjectChange={(subject) => {
                setConversationContext(prev => ({ ...prev, subject }));
                setStudentProfile(prev => ({ ...prev, currentSubject: subject || undefined }));
              }}
            />
          )}
          {activeTab === 'upload' && (
            <PDFUploader />
          )}
        </div>
      </main>
    </div>
  );
}