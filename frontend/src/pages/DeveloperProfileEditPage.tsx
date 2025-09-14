import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input } from '../components/atoms';
import apiClient from '../api/apiClient';
import { Developer } from '../components/molecules';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  title: z.string().min(2, 'Title must be at least 2 characters'),
  location: z.string().min(2, 'Location must be at least 2 characters'),
  availability: z.enum(['available', 'busy', 'unavailable']),
  rate: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const DeveloperProfileEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: developer, isLoading } = useQuery<Developer>({
    queryKey: ['developer', id],
    queryFn: () => apiClient.get(`/developers/${id}`),
  });

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: developer?.name || '',
      title: developer?.title || '',
      location: developer?.location || '',
      availability: developer?.availability || 'available',
      rate: developer?.rate || '',
    },
  });

  const onSubmit = async (data: ProfileFormValues) => {
    try {
      await apiClient.post(`/developers/${id}`, data);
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
      <h1 className="text-3xl font-bold text-center mb-6">Edit Profile</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          label="Name"
          type="text"
          {...register('name')}
          error={errors.name?.message}
        />
        <Input
          label="Title"
          type="text"
          {...register('title')}
          error={errors.title?.message}
        />
        <Input
          label="Location"
          type="text"
          {...register('location')}
          error={errors.location?.message}
        />
        {/* Add more fields as needed */}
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

export default DeveloperProfileEditPage;