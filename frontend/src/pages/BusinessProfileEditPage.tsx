import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Input, Textarea } from '../components/atoms';
import { useBusiness, useUpdateBusiness } from '../hooks/useBusiness';
import { useSessionStore } from '../store/useSessionStore';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  bio: z.string().min(10, 'Bio must be at least 10 characters'),
  location: z.string().min(2, 'Location must be at least 2 characters'),
 companyWebsite: z.string().url().optional().or(z.literal('')),
 logoUrl: z.string().url().optional().or(z.literal('')),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const BusinessProfileEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: business, isLoading, error } = useBusiness(id!);
  const { profileId } = useSessionStore();
  const updateBusiness = useUpdateBusiness();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
  });

  useEffect(() => {
    if (business) {
      reset({
        name: business.name || '',
        bio: business.bio || '',
        location: business.location || '',
       companyWebsite: business.companyWebsite || '',
       logoUrl: business.logoUrl || '',
      });
    }
  }, [business, reset]);

  const onSubmit = async (data: ProfileFormValues) => {
    if (!id) return;

    setSubmitError(null);

    try {
      await updateBusiness.mutateAsync({
        id,
        data,
      });
    } catch (error) {
      console.error('Profile update failed:', error);
      setSubmitError('Failed to update profile. Please try again.');
    }
  };

  const handleCancel = () => {
    navigate(`/businesses/${id}`);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !business) {
    return <div>Error loading business profile.</div>;
  }

  if (business && profileId !== business.id) {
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
            onClick={() => navigate('/businesses')}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Back to Businesses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 border rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-navy">Edit Business Profile</h1>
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
          label="Business Name"
          type="text"
          {...register('name')}
          error={errors.name?.message}
        />
        <Textarea
          label="About the Business"
          {...register('bio')}
          error={errors.bio?.message}
        />
        <Input
          label="Location"
          type="text"
          {...register('location')}
          error={errors.location?.message}
        />
       <Input
         label="Company Website"
         type="text"
         placeholder="https://your-company.com"
         {...register('companyWebsite')}
         error={errors.companyWebsite?.message}
       />
        <Input
          label="Logo URL"
          type="text"
          placeholder="https://your-company.com/logo.png"
          {...register('logoUrl')}
          error={errors.logoUrl?.message}
        />
        <div className="flex gap-4 pt-4">
          <Button
            type="submit"
            variant="primary"
            isLoading={updateBusiness.isPending}
            disabled={!isDirty}
            className="flex-1"
          >
            {updateBusiness.isPending ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default BusinessProfileEditPage;