import { useQuery, useMutation } from '@tanstack/react-query';

const API_URL = '/api/businesses';

// Define the Business Profile type based on the API
export interface BusinessProfile {
  id: string;
  name: string;
  // Add other fields from the API definition here
}

// Fetch a single business profile
const getBusinessProfile = async (id: string): Promise<BusinessProfile> => {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch business profile');
  }
  return response.json();
};

export const useBusinessProfile = (id: string) => {
  return useQuery<BusinessProfile, Error>(['businessProfile', id], () => getBusinessProfile(id));
};

// Create a new business profile
const createBusinessProfile = async (profileData: Omit<BusinessProfile, 'id'>): Promise<BusinessProfile> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(profileData),
  });
  if (!response.ok) {
    throw new Error('Failed to create business profile');
  }
  return response.json();
};

export const useCreateBusinessProfile = () => {
  return useMutation<BusinessProfile, Error, Omit<BusinessProfile, 'id'>>(createBusinessProfile);
};

// Update an existing business profile
const updateBusinessProfile = async (profileData: BusinessProfile): Promise<BusinessProfile> => {
  const response = await fetch(`${API_URL}/${profileData.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(profileData),
  });
  if (!response.ok) {
    throw new Error('Failed to update business profile');
  }
  return response.json();
};

export const useUpdateBusinessProfile = () => {
  return useMutation<BusinessProfile, Error, BusinessProfile>(updateBusinessProfile);
};