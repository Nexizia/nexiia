// User types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  bio?: string;
  location?: string;
  profession?: string;
  birthDate?: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  userId: string;
  lifeGoals: string[];
  challenges: string[];
  values: string[];
  interests: string[];
  preferredLearningStyle: string;
  dailyReflectionTime?: string;
}

export interface PhilosophicalAlignment {
  id: string;
  userId: string;
  stoicism: number;
  existentialism: number;
  epicureanism: number;
  buddhism: number;
  humanism: number;
  pragmatism: number;
  primaryPhilosophy?: string;
  secondaryPhilosophy?: string;
  lastAssessmentDate: string;
}

// Learning types
export interface LearningPath {
  id: string;
  title: string;
  description: string;
  philosophy: string;
  difficulty: string;
  estimatedDuration: number;
  imageUrl?: string;
  modules?: Module[];
}

export interface Module {
  id: string;
  pathId: string;
  title: string;
  description?: string;
  content: string;
  philosopherQuote?: string;
  type: string;
  order: number;
  estimatedMinutes: number;
}

export interface LearningProgress {
  id: string;
  userId: string;
  pathId: string;
  currentModuleId?: string;
  completedModules: string[];
  progress: number;
  lastAccessedAt: string;
}

// Community types
export interface Post {
  id: string;
  userId: string;
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  title?: string;
  content: string;
  type: string;
  tags: string[];
  imageUrl?: string;
  videoUrl?: string;
  comments?: Comment[];
  likes?: { userId: string }[];
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  content: string;
  parentId?: string;
  createdAt: string;
}

// Message types
export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  content: string;
  read: boolean;
  readAt?: string;
  createdAt: string;
}

// Challenge types
export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: string;
  philosophy: string;
  duration: number;
  difficulty: string;
  imageUrl?: string;
}

// Auth types
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}
