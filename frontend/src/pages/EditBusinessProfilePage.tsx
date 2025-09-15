import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBusinessProfile, useUpdateBusinessProfile, UpdateBusinessData } from '../api/business';
import BusinessProfileForm from '../components/organisms/BusinessProfileForm';
import { Business } from '../types';

const EditBusinessProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: profile, isLoading: isLoadingProfile } = useBusinessProfile(id!);
  const { mutate, isPending: isUpdating } = useUpdateBusinessProfile();

  const handleSubmit = (data: UpdateBusinessData) => {
    if (!profile) return;
    mutate({ id: profile.id, data }, {
      onSuccess: (response) => {
        const updatedProfile = response.data;
        navigate(`/businesses/${updatedProfile.id}`);
      },
      onError: (error: unknown) => {
        // Here you could use getErrorMessage and set an error state to display to the user
        console.error('Failed to update profile:', error);
      },
    });
  };

  if (!id) {
    return <div>No profile ID provided</div>;
  }

  if (isLoadingProfile) {
    return <div>Loading...</div>;
  }

  if (!profile) {
    return <div>Profile not found</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Edit Business Profile</h1>
      <BusinessProfileForm
        onSubmit={handleSubmit}
        initialData={profile}
        isSubmitting={isUpdating}
      />
    </div>
  );
};

export default EditBusinessProfilePage;