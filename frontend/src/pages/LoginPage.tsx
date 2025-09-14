import React, { useState } from 'react';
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

  const mutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (response) => {
      const user: User = {
        id: response.id,
        name: response.email.split('@')[0], // Fallback name
        email: response.email,
        role: response.admin ? 'admin' : 'developer', // Adjust role as needed
      };
      login(user, response.token);
      navigate('/');
    },
    onError: (error) => {
      console.error('Login failed:', error);
      // Handle login error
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