export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  citations?: Citation[];
}

export interface Citation {
  title?: string;
  source_id?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  currentSubject?: string;
  learningLevel: 'beginner' | 'intermediate' | 'advanced';
  learningStyle: 'visual' | 'auditory' | 'kinesthetic' | 'reading';
  progress: {
    [subject: string]: {
      completedTopics: string[];
      currentTopic?: string;
      skillLevel: number; // 0-100
    };
  };
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  topics: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface LearningModule {
  id: string;
  title: string;
  subject: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // in minutes
  completed: boolean;
}

export interface ConversationContext {
  subject?: string;
  topic?: string;
  level?: string;
  style?: string;
  conversationId?: string;
}