import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/apiClient';
import { Avatar, Button } from '../components/atoms';
import { PencilIcon, ShareIcon } from '@heroicons/react/24/outline';

interface Business {
  id: number;
  name: string;
  bio: string;
  avatarUrl?: string;
}

const BusinessProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: business, isLoading, error } = useQuery<Business>({
    queryKey: ['business', id],
    queryFn: () => apiClient.get(`/businesses/${id}`),
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error loading business profile</div>;
  }

  if (!business) {
    return <div>Business not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="h-48 bg-navy-lightest" />
        <div className="px-6 py-4">
          <div className="flex items-end -mt-20">
            <Avatar
              src={business.avatarUrl}
              alt={business.name}
              size="xl"
              className="border-4 border-white"
            />
            <div className="ml-4 flex-1">
              <h1 className="text-3xl font-bold text-navy">{business.name}</h1>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => {}} variant="secondary" size="sm">
                <PencilIcon className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
              <Button onClick={() => {}} variant="tertiary" size="sm">
                <ShareIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-navy-lightest">
          <h2 className="text-lg font-semibold text-navy mb-2">About</h2>
          <p className="text-base text-navy-mid">{business.bio}</p>
        </div>
      </div>
    </div>
  );
};

export default BusinessProfilePage;