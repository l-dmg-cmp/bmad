import React, { useState } from 'react';
import { Button, Input } from '../components/atoms';
import { useMutation } from '@tanstack/react-query';
import apiClient from '../api/apiClient';
import { useSessionStore } from '../store/useSessionStore';
import { useNavigate } from 'react-router-dom';

interface LoginFormValues {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  type: string;
  id: number;
  email: string;
  admin: boolean;
  suspended: boolean;
}

const LoginPage: React.FC = () => {
  const { login } = useSessionStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginFormValues>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Partial<LoginFormValues>>({});

  const mutation = useMutation({
    mutationFn: (data: LoginFormValues) =>
      apiClient.post<LoginResponse>('/api/auth/login', data),
    onSuccess: (response) => {
      // Create a user object from the response
      const user = {
        id: response.id,
        name: response.email.split('@')[0], // Use email prefix as name fallback
        email: response.email,
        role: (response.admin ? 'admin' : 'developer') as 'admin' | 'developer' | 'business'
      };
      login(user, response.token);
      navigate('/'); // Redirect to dashboard or home page
    },
    onError: (error) => {
      console.error('Login failed:', error);
      // Here you could set a general form error
    },
  });

  const validateForm = (): boolean => {
    const newErrors: Partial<LoginFormValues> = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof LoginFormValues) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      mutation.mutate(formData);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 border rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-6">Sign In</h1>
      <form onSubmit={onSubmit} className="space-y-6">
        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={handleInputChange('email')}
          error={errors.email}
        />
        <Input
          label="Password"
          type="password"
          value={formData.password}
          onChange={handleInputChange('password')}
          error={errors.password}
        />
        <Button
          type="submit"
          variant="primary"
          isLoading={mutation.isLoading}
          className="w-full"
        >
          Sign In
        </Button>
      </form>
    </div>
  );
};

export default LoginPage;