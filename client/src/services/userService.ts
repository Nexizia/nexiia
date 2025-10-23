import api from './api';
import { User, UserProfile, PhilosophicalAlignment } from '../types';

export const userService = {
  getUser: async (userId: string): Promise<User> => {
    const response = await api.get<User>(`/users/${userId}`);
    return response.data;
  },

  updateUser: async (userId: string, data: Partial<User>): Promise<User> => {
    const response = await api.put<User>(`/users/${userId}`, data);
    return response.data;
  },

  updateProfile: async (userId: string, data: Partial<UserProfile>): Promise<UserProfile> => {
    const response = await api.put<UserProfile>(`/users/${userId}/profile`, data);
    return response.data;
  },

  updatePhilosophicalAlignment: async (
    userId: string,
    data: Partial<PhilosophicalAlignment>
  ): Promise<PhilosophicalAlignment> => {
    const response = await api.put<PhilosophicalAlignment>(
      `/users/${userId}/alignment`,
      data
    );
    return response.data;
  },
};
