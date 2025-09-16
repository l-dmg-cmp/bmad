import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Input, Textarea } from '../components/atoms';
import { useDeveloperProfile as useDeveloper } from '../hooks/useDeveloperProfile';
import { useUpdateDeveloper } from '../hooks/useDeveloper';
import { useRoleLevels, useRoleTypes, useSpecialties } from '../hooks/useMarketData';
import { useSessionStore } from '../store/useSessionStore';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  bio: z.string().min(10, 'Bio must be at least 10 characters'),
  location: z.string().min(2, 'Location must be at least 2 characters'),
  roleLevel: z.string().min(1, 'Role level is required'),
  roleType: z.string().min(1, 'Role type is required'),
  specialties: z.array(z.string()).min(1, 'At least one specialty is required'),
  rate: z.string().optional(),
 linkedin: z.string().url().optional().or(z.literal('')),
 github: z.string().url().optional().or(z.literal('')),
 twitter: z.string().url().optional().or(z.literal('')),
 searchStatus: z.enum(['ACTIVELY_LOOKING', 'OPEN', 'NOT_INTERESTED', 'INVISIBLE']),
 profilePicture: z.string().url().optional().or(z.literal('')),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const DeveloperProfileEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: developer, isLoading, error } = useDeveloper(id!);
  const { profileId } = useSessionStore();
  const { data: roleLevels } = useRoleLevels();
  const { data: roleTypes } = useRoleTypes();
  const { data: specialties } = useSpecialties();
  const updateDeveloper = useUpdateDeveloper();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
    watch,
  } = useForm<ProfileFormValues>({
  });

  console.log(watch());

  // Reset form when developer data is loaded
  useEffect(() => {
    if (developer) {
      reset({
        name: developer.name || '',
        bio: developer.bio || '',
        location: developer.location || '',
        roleLevel: developer.roleLevel || '',
        roleType: developer.roleType || '',
        specialties: developer.specialties || [],
        rate: developer.rate || '',
       linkedin: developer.linkedin || '',
       github: developer.github || '',
       twitter: developer.twitter || '',
       searchStatus: developer.searchStatus || 'NOT_INTERESTED',
       profilePicture: developer.profilePicture || '',
      });
    }
  }, [developer, reset]);

  const onSubmit = async (data: ProfileFormValues) => {
    if (!id) return;

    setSubmitError(null);

    try {
      await updateDeveloper.mutateAsync({
        id,
        data: {
          name: data.name,
          bio: data.bio,
          location: data.location,
          roleLevel: data.roleLevel,
          roleType: data.roleType,
          specialties: Array.isArray(data.specialties) ? data.specialties : [],
          rate: data.rate,
         linkedin: data.linkedin,
         github: data.github,
         twitter: data.twitter,
         searchStatus: data.searchStatus,
         profilePicture: data.profilePicture,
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

  if (developer && profileId !== developer.id) {
    return (
      <div className="max-w-2xl mx-auto mt-10 p-8 text-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-red-800 mb-2">
            Unauthorized
          </h2>
          <p className="text-red-600 mb-4">
            You are not authorized to edit this profile.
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
        
        <Textarea
          label="Bio"
          {...register('bio')}
          error={errors.bio?.message}
        />
        
        <Input
          label="Location"
          type="text"
          {...register('location')}
          error={errors.location?.message}
        />

        <div>
          <label htmlFor="roleLevel" className="block text-sm font-medium text-navy mb-2">
            Role Level
          </label>
          <select
            id="roleLevel"
            {...register('roleLevel')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {roleLevels?.map((level) => (
              <option key={level.id} value={level.name}>
                {level.name}
              </option>
            ))}
          </select>
          {errors.roleLevel && (
            <p className="mt-1 text-sm text-red-600">{errors.roleLevel.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="roleType" className="block text-sm font-medium text-navy mb-2">
            Role Type
          </label>
          <select
            id="roleType"
            {...register('roleType')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {roleTypes?.map((type) => (
              <option key={type.id} value={type.name}>
                {type.name}
              </option>
            ))}
          </select>
          {errors.roleType && (
            <p className="mt-1 text-sm text-red-600">{errors.roleType.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="specialties" className="block text-sm font-medium text-navy mb-2">
            Specialties
          </label>
          <select
            id="specialties"
            multiple
            {...register('specialties')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {specialties?.map((specialty) => (
              <option key={specialty.id} value={specialty.name}>
                {specialty.name}
              </option>
            ))}
          </select>
          {errors.specialties && (
            <p className="mt-1 text-sm text-red-600">{errors.specialties.message}</p>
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
         <label htmlFor="searchStatus" className="block text-sm font-medium text-navy mb-2">
           Search Status
         </label>
         <select
           id="searchStatus"
           {...register('searchStatus')}
           className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
         >
           <option value="ACTIVELY_LOOKING">Actively Looking</option>
           <option value="OPEN">Open to Opportunities</option>
           <option value="NOT_INTERESTED">Not Interested</option>
         </select>
         {errors.searchStatus && (
           <p className="mt-1 text-sm text-red-600">{errors.searchStatus.message}</p>
         )}
       </div>

       <Input
         label="LinkedIn"
         type="text"
         placeholder="https://linkedin.com/in/your-profile"
         {...register('linkedin')}
         error={errors.linkedin?.message}
       />

       <Input
         label="GitHub"
         type="text"
         placeholder="https://github.com/your-username"
         {...register('github')}
         error={errors.github?.message}
       />

       <Input
         label="Twitter"
         type="text"
         placeholder="https://twitter.com/your-username"
         {...register('twitter')}
         error={errors.twitter?.message}
       />

       <Input
         label="Profile Picture URL"
         type="text"
         placeholder="https://your-image-url.com"
         {...register('profilePicture')}
         error={errors.profilePicture?.message}
       />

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