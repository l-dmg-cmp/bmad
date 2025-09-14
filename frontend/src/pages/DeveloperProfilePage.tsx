import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { DeveloperProfile } from '../components/organisms';
import apiClient from '../api/apiClient';
import { Developer } from '../components/molecules';

const DeveloperProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: developer, isLoading, error } = useQuery<Developer>({
    queryKey: ['developer', id],
    queryFn: () => apiClient.get(`/developers/${id}`),
  });

  if (isLoading) {
    return <div>Loading...</div>; // Replace with a skeleton loader
  }

  if (error) {
    return <div>Error loading developer profile</div>; // Replace with an error component
  }

  if (!developer) {
    return <div>Developer not found</div>; // Replace with an empty state component
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <DeveloperProfile developer={developer} />
    </div>
  );
};

export default DeveloperProfilePage;