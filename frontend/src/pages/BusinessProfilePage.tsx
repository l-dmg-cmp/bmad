import React from 'react';
import { useParams } from 'react-router-dom';
import { useBusinessProfile } from '../api/business';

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
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">{profile.name}</h1>
      {/* Display other profile details here */}
    </div>
  );
};

export default BusinessProfilePage;