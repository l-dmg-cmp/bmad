import apiClient from '../apiClient';
import { LoginResponse, RegisterResponse } from '../../types';

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials extends LoginCredentials {
  name: string;
  passwordConfirmation: string;
  userType: 'DEVELOPER' | 'BUSINESS';
}

export const authService = {
  login: (credentials: LoginCredentials) => {
    return apiClient.post<LoginResponse>('/api/auth/login', credentials);
  },
  register: (credentials: RegisterCredentials) => {
    return apiClient.post<RegisterResponse>('/api/auth/register', credentials);
  },
  logout: () => {
    return apiClient.delete('/api/auth/logout');
  },
};