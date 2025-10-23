import api from './api';
import { LearningPath, LearningProgress } from '../types';

export const learningService = {
  getAllPaths: async (params?: {
    philosophy?: string;
    difficulty?: string;
  }): Promise<LearningPath[]> => {
    const response = await api.get<LearningPath[]>('/learning/paths', { params });
    return response.data;
  },

  getPath: async (pathId: string): Promise<LearningPath> => {
    const response = await api.get<LearningPath>(`/learning/paths/${pathId}`);
    return response.data;
  },

  enrollInPath: async (pathId: string): Promise<LearningProgress> => {
    const response = await api.post<LearningProgress>(`/learning/paths/${pathId}/enroll`);
    return response.data;
  },

  getProgress: async (userId: string): Promise<LearningProgress[]> => {
    const response = await api.get<LearningProgress[]>(`/learning/progress/${userId}`);
    return response.data;
  },

  updateProgress: async (
    userId: string,
    pathId: string,
    data: Partial<LearningProgress>
  ): Promise<LearningProgress> => {
    const response = await api.put<LearningProgress>(
      `/learning/progress/${userId}/${pathId}`,
      data
    );
    return response.data;
  },
};
