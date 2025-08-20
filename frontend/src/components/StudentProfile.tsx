import type { StudentProfile as StudentProfileType } from '@/types';
import { BookOpen, Edit3, Save, Target, TrendingUp, User, X } from 'lucide-react';
import { useState } from 'react';

interface StudentProfileProps {
  profile: StudentProfileType;
  onProfileUpdate: (profile: StudentProfileType) => void;
  currentSubject?: string;
}

export function StudentProfile({ profile, onProfileUpdate, currentSubject }: StudentProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(profile);

  const handleSave = () => {
    onProfileUpdate(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const subjects = Object.keys(profile.progress);
  const totalProgress = subjects.length > 0 
    ? Math.round(subjects.reduce((acc, subject) => acc + profile.progress[subject].skillLevel, 0) / subjects.length)
    : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-secondary-900">Student Profile</h2>
              <p className="text-secondary-600">Personalized learning dashboard</p>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="btn-secondary flex items-center space-x-2"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        </div>

        {/* Profile Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">
                Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.name}
                  onChange={(e) => setEditedProfile(prev => ({ ...prev, name: e.target.value }))}
                  className="input-field"
                />
              ) : (
                <p className="text-secondary-900 font-medium">{profile.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">
                Learning Level
              </label>
              {isEditing ? (
                <select
                  value={editedProfile.learningLevel}
                  onChange={(e) => setEditedProfile(prev => ({ 
                    ...prev, 
                    learningLevel: e.target.value as 'beginner' | 'intermediate' | 'advanced'
                  }))}
                  className="input-field"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              ) : (
                <p className="text-secondary-900 font-medium capitalize">{profile.learningLevel}</p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">
                Learning Style
              </label>
              {isEditing ? (
                <select
                  value={editedProfile.learningStyle}
                  onChange={(e) => setEditedProfile(prev => ({ 
                    ...prev, 
                    learningStyle: e.target.value as 'visual' | 'auditory' | 'kinesthetic' | 'reading'
                  }))}
                  className="input-field"
                >
                  <option value="visual">Visual</option>
                  <option value="auditory">Auditory</option>
                  <option value="kinesthetic">Kinesthetic</option>
                  <option value="reading">Reading/Writing</option>
                </select>
              ) : (
                <p className="text-secondary-900 font-medium capitalize">{profile.learningStyle}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">
                Overall Progress
              </label>
              <div className="flex items-center space-x-3">
                <div className="flex-1 bg-secondary-200 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${totalProgress}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-secondary-900">{totalProgress}%</span>
              </div>
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-secondary-200">
            <button onClick={handleCancel} className="btn-secondary flex items-center space-x-2">
              <X className="w-4 h-4" />
              <span>Cancel</span>
            </button>
            <button onClick={handleSave} className="btn-primary flex items-center space-x-2">
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        )}
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="w-6 h-6 text-success-600" />
            <h3 className="font-semibold text-secondary-900">Learning Progress</h3>
          </div>
          <div className="text-3xl font-bold text-success-600 mb-2">{totalProgress}%</div>
          <p className="text-sm text-secondary-600">Overall completion</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="w-6 h-6 text-primary-600" />
            <h3 className="font-semibold text-secondary-900">Active Subjects</h3>
          </div>
          <div className="text-3xl font-bold text-primary-600 mb-2">{subjects.length}</div>
          <p className="text-sm text-secondary-600">Subjects in progress</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Target className="w-6 h-6 text-warning-600" />
            <h3 className="font-semibold text-secondary-900">Current Focus</h3>
          </div>
          <div className="text-lg font-medium text-secondary-900 mb-2">
            {currentSubject || profile.currentSubject || 'No subject selected'}
          </div>
          <p className="text-sm text-secondary-600">Active learning area</p>
        </div>
      </div>

      {/* Subject Progress Details */}
      {subjects.length > 0 && (
        <div className="card p-6">
          <h3 className="font-semibold text-secondary-900 mb-4">Subject Progress</h3>
          <div className="space-y-4">
            {subjects.map((subject) => {
              const subjectProgress = profile.progress[subject];
              return (
                <div key={subject} className="border border-secondary-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-secondary-900 capitalize">{subject}</h4>
                    <span className="text-sm font-medium text-primary-600">
                      {subjectProgress.skillLevel}%
                    </span>
                  </div>
                  <div className="bg-secondary-200 rounded-full h-2 mb-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${subjectProgress.skillLevel}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-sm text-secondary-600">
                    <span>Topics completed: {subjectProgress.completedTopics.length}</span>
                    {subjectProgress.currentTopic && (
                      <span>Current: {subjectProgress.currentTopic}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}