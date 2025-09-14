import React, { useState } from 'react';
import { Button, Input } from '../components/atoms';
import { useMutation } from '@tanstack/react-query';
import apiClient from '../api/apiClient';
import { useSessionStore } from '../store/useSessionStore';
import { useNavigate } from 'react-router-dom';

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface RegisterRequest {
  email: string;
  password: string;
  passwordConfirmation: string;
  userType: string;
}

interface RegisterResponse {
  token: string;
  type: string;
  id: number;
  email: string;
  admin: boolean;
  suspended: boolean;
}

const RegisterPage: React.FC = () => {
  const { login } = useSessionStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegisterFormValues>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Partial<RegisterFormValues>>({});

  const mutation = useMutation({
    mutationFn: (data: RegisterFormValues) => {
      const payload: RegisterRequest = {
        email: data.email,
        password: data.password,
        passwordConfirmation: data.confirmPassword,
        userType: 'DEVELOPER' // Default to developer, could be made configurable
      };
      return apiClient.post<RegisterResponse>('/api/auth/register', payload);
    },
    onSuccess: (response) => {
      // Create a user object from the response
      const user = {
        id: response.id,
        name: formData.name, // Use the name from form since backend doesn't return it
        email: response.email,
        role: 'developer' as const
      };
      login(user, response.token);
      navigate('/'); // Redirect to dashboard or home page
    },
    onError: (error) => {
      console.error('Registration failed:', error);
      // Here you could set a general form error
    },
  });

  const validateForm = (): boolean => {
    const newErrors: Partial<RegisterFormValues> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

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

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof RegisterFormValues) => (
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
      <h1 className="text-3xl font-bold text-center mb-6">Create Account</h1>
      <form onSubmit={onSubmit} className="space-y-6">
        <Input
          label="Name"
          type="text"
          value={formData.name}
          onChange={handleInputChange('name')}
          error={errors.name}
        />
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
        <Input
          label="Confirm Password"
          type="password"
          value={formData.confirmPassword}
          onChange={handleInputChange('confirmPassword')}
          error={errors.confirmPassword}
        />
        <Button
          type="submit"
          variant="primary"
          isLoading={mutation.isLoading}
          className="w-full"
        >
          Create Account
        </Button>
      </form>
    </div>
  );
};

export default RegisterPage;