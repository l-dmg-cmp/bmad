import React, { useState } from 'react';
import { AxiosError } from 'axios';
import { Button, Input } from '../components/atoms';
import { useMutation } from '@tanstack/react-query';
import { authService } from '../api/services/authService';
import { useSessionStore } from '../store/useSessionStore';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

interface LoginFormValues {
  email: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const { login } = useSessionStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginFormValues>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Partial<LoginFormValues>>({});
  const [loginError, setLoginError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: authService.login,
    onSuccess: ({ data }) => {
      console.log('Login successful, data:', data); // Log the response
      const user: User = {
        id: data.id,
        name: data.email.split('@')[0], // Fallback name
        email: data.email,
        role: data.role,
      };
      login(user, data.token, data.profileId);

      switch (user.role) {
        case 'admin':
          navigate('/admin');
          break;
        case 'business':
          navigate('/businesses');
          break;
        case 'developer':
          navigate('/developers');
          break;
        default:
          navigate('/');
      }
    },
    onError: (error) => {
      console.log('Login error:', error);
      if (error instanceof AxiosError && error.response?.status === 401) {
        setLoginError('Invalid username or password');
      } else {
        setLoginError('An unexpected error occurred. Please try again.');
        console.error('Login failed:', error);
      }
    },
  });

  const validateForm = (): boolean => {
    const newErrors: Partial<LoginFormValues> = {};

    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof LoginFormValues) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
    if (loginError) setLoginError(null);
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
      {loginError && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
          <span className="block sm:inline">{loginError}</span>
        </div>
      )}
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