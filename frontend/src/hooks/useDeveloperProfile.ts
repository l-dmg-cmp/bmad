import { useQuery } from '@tanstack/react-query';
import { developerService } from '../api/services/developerService';
import { Developer } from '../types';

export const useDeveloperProfile = (id: string) => {
  return useQuery<Developer, Error>(
    ['developerProfile', id],
    () => developerService.getDeveloperById(Number(id)),
    {
      enabled: !!id && !isNaN(Number(id)), // Only run the query if the id is available and is a number
    }
  );
};