import React from 'react';
import { useParams } from 'react-router-dom';
import { useBusinessProfile } from '../hooks/useBusinessProfile';
import BusinessProfile from '../components/organisms/BusinessProfile';

const BusinessProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: profile, isLoading, error } = useBusinessProfile(id!);

  if (!id) {
    return <div>No profile ID provided</div>;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!profile) {
    return <div>Profile not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {profile && <BusinessProfile business={profile} />}
    </div>
  );
};

export default BusinessProfilePage;