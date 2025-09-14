import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input } from '../components/atoms';
import apiClient from '../api/apiClient';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';

interface Business {
  id: number;
  name: string;
  bio: string;
  avatarUrl?: string;
}

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  bio: z.string().min(10, 'Bio must be at least 10 characters'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const BusinessProfileEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: business, isLoading } = useQuery<Business>({
    queryKey: ['business', id],
    queryFn: () => apiClient.get(`/businesses/${id}`),
  });

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: business?.name || '',
      bio: business?.bio || '',
    },
  });

  const onSubmit = async (data: ProfileFormValues) => {
    try {
      await apiClient.post(`/businesses/${id}`, data);
      // Show success message and redirect
    } catch (error) {
      console.error('Profile update failed:', error);
      // Handle error
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 border rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-6">Edit Business Profile</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          label="Business Name"
          type="text"
          {...register('name')}
          error={errors.name?.message}
        />
        <Input
          label="About the Business"
          type="text"
          {...register('bio')}
          error={errors.bio?.message}
        />
        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting}
          className="w-full"
        >
          Save Changes
        </Button>
      </form>
    </div>
  );
};

export default BusinessProfileEditPage;