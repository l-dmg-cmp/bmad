import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBusinessProfile, useUpdateBusinessProfile, BusinessProfile } from '../api/business';
import BusinessProfileForm from '../components/organisms/BusinessProfileForm';

const EditBusinessProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: profile, isLoading: isLoadingProfile } = useBusinessProfile(id!);
  const { mutate, isLoading: isUpdating } = useUpdateBusinessProfile();

  const handleSubmit = (data: Omit<BusinessProfile, 'id'>) => {
    if (!profile) return;
    mutate({ ...data, id: profile.id }, {
      onSuccess: (updatedProfile: BusinessProfile) => {
        navigate(`/business/${updatedProfile.id}`);
      },
      onError: (error: Error) => {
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