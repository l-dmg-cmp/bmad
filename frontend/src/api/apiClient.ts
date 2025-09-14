import axios from 'axios';
import { useSessionStore } from '../store/useSessionStore';

const apiClient = axios.create({
  baseURL: 'http://localhost:8083',
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const { token } = useSessionStore.getState();
    if (token) {
      console.log('Interceptor: Setting Authorization header', { token });
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;