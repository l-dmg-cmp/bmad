import { useSessionStore } from '../store/useSessionStore';

const apiClient = {
  get: async <T>(url: string): Promise<T> => {
    const { token } = useSessionStore.getState();
    const response = await fetch(`/api${url}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : '',
      },
    });
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  },

  post: async <T>(url: string, data: any): Promise<T> => {
    const { token } = useSessionStore.getState();
    const response = await fetch(`/api${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : '',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  },
};

export default apiClient;