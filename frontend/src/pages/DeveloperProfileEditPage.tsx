import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Input } from '../components/atoms';
import { useDeveloperProfile as useDeveloper } from '../hooks/useDeveloperProfile';
import { useUpdateDeveloper } from '../hooks/useDeveloper';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  title: z.string().min(2, 'Title must be at least 2 characters'),
  location: z.string().min(2, 'Location must be at least 2 characters'),
  availability: z.enum(['available', 'busy', 'unavailable']),
  rate: z.string().optional(),
  skills: z.string(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const DeveloperProfileEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: developer, isLoading, error } = useDeveloper(id!);
  const updateDeveloper = useUpdateDeveloper();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { 
    register, 
    handleSubmit, 
    reset,
    formState: { errors, isDirty } 
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
  });

  // Reset form when developer data is loaded
  useEffect(() => {
    if (developer) {
      reset({
        name: developer.name || '',
        title: developer.title || '',
        location: developer.location || '',
        availability: developer.availability || 'available',
        rate: developer.rate || '',
        skills: developer.specialties?.join(', ') || '',
      });
    }
  }, [developer, reset]);

  const onSubmit = async (data: ProfileFormValues) => {
    if (!id) return;
    
    setSubmitError(null);
    
    try {
      const skillsArray = data.skills.split(',').map(skill => skill.trim()).filter(Boolean);
      
      await updateDeveloper.mutateAsync({
        id,
        data: {
          name: data.name,
          title: data.title,
          location: data.location,
          availability: data.availability,
          rate: data.rate || undefined,
          skills: skillsArray,
        },
      });
    } catch (error) {
      console.error('Profile update failed:', error);
      setSubmitError('Failed to update profile. Please try again.');
    }
  };

  const handleCancel = () => {
    navigate(`/developers/${id}`);
  };

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto mt-10 p-8">
        <div className="animate-pulse">
          <div className="bg-gray-200 h-8 w-1/3 rounded mb-6"></div>
          <div className="space-y-6">
            <div className="bg-gray-200 h-12 rounded"></div>
            <div className="bg-gray-200 h-12 rounded"></div>
            <div className="bg-gray-200 h-12 rounded"></div>
            <div className="bg-gray-200 h-12 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !developer) {
    return (
      <div className="max-w-2xl mx-auto mt-10 p-8 text-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-red-800 mb-2">
            Error Loading Profile
          </h2>
          <p className="text-red-600 mb-4">
            Unable to load the developer profile for editing.
          </p>
          <button
            onClick={() => navigate('/developers')}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Back to Developers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 border rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-navy">Edit Profile</h1>
        <Button
          variant="tertiary"
          size="sm"
          onClick={handleCancel}
        >
          Cancel
        </Button>
      </div>

      {submitError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-600">{submitError}</p>
        </div>
      )}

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

        <div>
          <label htmlFor="availability" className="block text-sm font-medium text-navy mb-2">
            Availability
          </label>
          <select
            id="availability"
            {...register('availability')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="available">Available</option>
            <option value="busy">Busy</option>
            <option value="unavailable">Unavailable</option>
          </select>
          {errors.availability && (
            <p className="mt-1 text-sm text-red-600">{errors.availability.message}</p>
          )}
        </div>

        <Input
          label="Rate (optional)"
          type="text"
          placeholder="e.g., $50/hour"
          {...register('rate')}
          error={errors.rate?.message}
        />

        <div>
          <label htmlFor="skills" className="block text-sm font-medium text-navy mb-2">
            Skills (comma-separated)
          </label>
          <textarea
            id="skills"
            {...register('skills')}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="React, TypeScript, Node.js, etc."
          />
          {errors.skills && (
            <p className="mt-1 text-sm text-red-600">{errors.skills.message}</p>
          )}
        </div>

        <div className="flex gap-4 pt-4">
          <Button
            type="submit"
            variant="primary"
            isLoading={updateDeveloper.isPending}
            disabled={!isDirty}
            className="flex-1"
          >
            {updateDeveloper.isPending ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default DeveloperProfileEditPage;