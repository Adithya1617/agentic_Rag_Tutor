import React, { useState } from 'react';
import { BookOpen, ChevronRight, Star, Clock, Users } from 'lucide-react';
import type { Subject } from '@/types';

interface SubjectSelectorProps {
  selectedSubject?: string;
  onSubjectChange: (subject: string) => void;
}

const mockSubjects: Subject[] = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    description: 'Algebra, Calculus, Geometry, and Statistics',
    topics: ['Linear Algebra', 'Calculus I', 'Calculus II', 'Statistics', 'Discrete Math'],
    difficulty: 'intermediate',
  },
  {
    id: 'physics',
    name: 'Physics',
    description: 'Classical Mechanics, Thermodynamics, and Electromagnetism',
    topics: ['Mechanics', 'Thermodynamics', 'Electromagnetism', 'Quantum Physics'],
    difficulty: 'advanced',
  },
  {
    id: 'computer-science',
    name: 'Computer Science',
    description: 'Programming, Algorithms, and Data Structures',
    topics: ['Python Programming', 'Data Structures', 'Algorithms', 'Web Development'],
    difficulty: 'intermediate',
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    description: 'Organic, Inorganic, and Physical Chemistry',
    topics: ['General Chemistry', 'Organic Chemistry', 'Physical Chemistry', 'Biochemistry'],
    difficulty: 'intermediate',
  },
  {
    id: 'biology',
    name: 'Biology',
    description: 'Cell Biology, Genetics, and Ecology',
    topics: ['Cell Biology', 'Genetics', 'Evolution', 'Ecology', 'Molecular Biology'],
    difficulty: 'beginner',
  },
  {
    id: 'history',
    name: 'History',
    description: 'World History, American History, and Historical Analysis',
    topics: ['Ancient History', 'Medieval History', 'Modern History', 'American History'],
    difficulty: 'beginner',
  },
];

export function SubjectSelector({ selectedSubject, onSubjectChange }: SubjectSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSubjects = mockSubjects.filter(subject =>
    subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    subject.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-success-600 bg-success-50';
      case 'intermediate': return 'text-warning-600 bg-warning-50';
      case 'advanced': return 'text-error-600 bg-error-50';
      default: return 'text-secondary-600 bg-secondary-50';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="card p-6">
        <div className="flex items-center space-x-3 mb-4">
          <BookOpen className="w-8 h-8 text-primary-600" />
          <div>
            <h2 className="text-2xl font-bold text-secondary-900">Choose Your Subject</h2>
            <p className="text-secondary-600">Select a subject to start your personalized learning journey</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search subjects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
          <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-secondary-400" />
        </div>
      </div>

      {/* Current Selection */}
      {selectedSubject && (
        <div className="card p-4 border-l-4 border-primary-500">
          <div className="flex items-center space-x-3">
            <Star className="w-5 h-5 text-primary-600" />
            <span className="font-medium text-secondary-900">
              Currently studying: <span className="text-primary-600">{selectedSubject}</span>
            </span>
          </div>
        </div>
      )}

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubjects.map((subject) => (
          <div
            key={subject.id}
            className={`card p-6 cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-105 ${
              selectedSubject === subject.name 
                ? 'ring-2 ring-primary-500 bg-primary-50' 
                : 'hover:bg-secondary-50'
            }`}
            onClick={() => onSubjectChange(subject.name)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-900">{subject.name}</h3>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(subject.difficulty)}`}>
                    {subject.difficulty}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-secondary-400" />
            </div>

            <p className="text-secondary-600 text-sm mb-4">{subject.description}</p>

            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-secondary-600">
                <Clock className="w-4 h-4" />
                <span>{subject.topics.length} topics available</span>
              </div>
              
              <div className="flex flex-wrap gap-1">
                {subject.topics.slice(0, 3).map((topic, index) => (
                  <span
                    key={index}
                    className="inline-block px-2 py-1 bg-secondary-100 text-secondary-700 text-xs rounded-md"
                  >
                    {topic}
                  </span>
                ))}
                {subject.topics.length > 3 && (
                  <span className="inline-block px-2 py-1 bg-secondary-100 text-secondary-700 text-xs rounded-md">
                    +{subject.topics.length - 3} more
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredSubjects.length === 0 && (
        <div className="card p-12 text-center">
          <BookOpen className="w-12 h-12 text-secondary-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-secondary-900 mb-2">No subjects found</h3>
          <p className="text-secondary-600">Try adjusting your search terms</p>
        </div>
      )}
    </div>
  );
}