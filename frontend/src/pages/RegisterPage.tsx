import React, { useState } from 'react';
import { Button, Input } from '@/components/atoms';
import Radio from '@/components/atoms/Radio';
import { useMutation } from '@tanstack/react-query';
import { authService } from '../api/services/authService';
import { useSessionStore } from '../store/useSessionStore';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

interface RegisterFormValues {
  email: string;
  password: string;
  confirmPassword: string;
  userType: 'DEVELOPER' | 'BUSINESS';
}

const RegisterPage: React.FC = () => {
  const { login } = useSessionStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegisterFormValues>({
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'DEVELOPER',
  });
  const [errors, setErrors] = useState<Partial<RegisterFormValues>>({});

  const mutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (response) => {
      const { data } = response;
      const user: User = {
        id: data.id,
        name: data.email, // Use email as a fallback for the name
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
      console.error('Registration failed:', error);
      // Handle registration error
    },
  });

  const validateForm = (): boolean => {
    const newErrors: Partial<RegisterFormValues> = {};

    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords don't match";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof RegisterFormValues) => (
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
      const { confirmPassword, ...payload } = formData;
      mutation.mutate({
        email: payload.email,
        password: payload.password,
        userType: payload.userType,
        passwordConfirmation: confirmPassword,
      });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 border rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-6">Create Account</h1>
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
        <fieldset className="space-y-4">
          <legend className="text-base font-medium text-gray-900">I am a...</legend>
          <div className="flex items-center space-x-4">
            <Radio
              label="Developer"
              name="userType"
              value="DEVELOPER"
              checked={formData.userType === 'DEVELOPER'}
              onChange={() => setFormData(prev => ({ ...prev, userType: 'DEVELOPER' }))}
            />
            <Radio
              label="Business"
              name="userType"
              value="BUSINESS"
              checked={formData.userType === 'BUSINESS'}
              onChange={() => setFormData(prev => ({ ...prev, userType: 'BUSINESS' }))}
            />
          </div>
        </fieldset>
      </form>
    </div>
  );
};

export default RegisterPage;