import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/apiClient';
import { DeveloperCard, SearchForm, Developer } from '../components/molecules';
import { Button } from '../components/atoms';

const DeveloperSearchPage: React.FC = () => {
  const [filters, setFilters] = useState({});
  const { data, isLoading, error } = useQuery<{ developers: Developer[], totalPages: number }>({
    queryKey: ['developers', filters],
    queryFn: async () => {
      const data = await apiClient.get<Developer[]>(`/developers?${new URLSearchParams(filters as any)}`);
      return { developers: data, totalPages: 1 };
    },
    initialData: { developers: [], totalPages: 0 },
  });

  const handleSearch = (query: string) => {
    setFilters({ ...filters, query });
  };

  if (error) {
    return <div>Error loading developers</div>;
  }

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <div className="p-4 border rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Filters</h2>
            <SearchForm onSearch={handleSearch} />
            {/* Add more filters here */}
          </div>
        </div>
        <div className="md:col-span-3">
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data?.developers.map((developer) => (
                <DeveloperCard key={developer.id} developer={developer} />
              ))}
            </div>
          )}
          <div className="mt-8 flex justify-center">
            {/* Add pagination controls here */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperSearchPage;