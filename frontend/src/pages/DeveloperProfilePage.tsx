import React from 'react';
import { useParams } from 'react-router-dom';
import { useDeveloperProfile } from '../hooks/useDeveloperProfile';
import DeveloperProfile from '../components/organisms/DeveloperProfile';

const DeveloperProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: profile, isLoading, error } = useDeveloperProfile(id!);

  if (!id) {
    return <div className="p-8">No profile ID provided</div>;
  }

  if (isLoading) {
    return <div className="p-8">Loading profile...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">Error: {error.message}</div>;
  }

  if (!profile) {
    return <div className="p-8">Profile not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <DeveloperProfile developer={profile} />
    </div>
  );
};

export default DeveloperProfilePage;