import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateBusinessProfile, BusinessProfile } from '../api/business';
import BusinessProfileForm from '../components/organisms/BusinessProfileForm';

const CreateBusinessProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { mutate, isLoading } = useCreateBusinessProfile();

  const handleSubmit = (data: Omit<BusinessProfile, 'id'>) => {
    mutate(data, {
      onSuccess: (newProfile) => {
        navigate(`/business/${newProfile.id}`);
      },
      onError: (error) => {
        // Handle error, e.g., show a toast notification
        console.error('Failed to create profile:', error);
      },
    });
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Create Business Profile</h1>
      <BusinessProfileForm onSubmit={handleSubmit} isSubmitting={isLoading} />
    </div>
  );
};

export default CreateBusinessProfilePage;