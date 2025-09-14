import { useQuery } from '@tanstack/react-query';
import { businessService } from '../api/services/businessService';
import { Business } from '../types';

export const useBusinessProfile = (id: string) => {
  return useQuery<Business, Error>(
    ['businessProfile', id],
    () => businessService.getBusinessById(Number(id)),
    {
      enabled: !!id, // Only run the query if the id is available
    }
  );
};