import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/apiClient';
import { DeveloperCard, SearchForm, Developer, SearchFilters } from '../components/molecules';
import { Button, Pagination } from '../components/atoms';

const DeveloperSearchPage: React.FC = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    roleLevels: [],
    roleTypes: [],
    specialties: [],
    location: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, error } = useQuery({
    queryKey: ['developers', filters, currentPage],
    queryFn: async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((v) => params.append(key, v));
        } else if (value) {
          params.set(key, String(value));
        }
      });
      params.set('page', String(currentPage));
      const { data } = await apiClient.get<{ developers: Developer[], totalPages: number }>(`/api/developers?${params.toString()}`);
      return data;
    },
    initialData: { developers: [], totalPages: 0 },
  });

  const handleSearch = (newFilters: SearchFilters) => {
    setFilters(newFilters);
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
              {data?.developers && data.developers.length > 0 ? (
                data.developers.map((developer) => (
                  <DeveloperCard key={developer.id} developer={developer} />
                ))
              ) : (
                <div className="col-span-full text-center text-gray-500">
                  No developers found.
                </div>
              )}
            </div>
          )}
          <div className="mt-8 flex justify-center">
            <Pagination
              currentPage={currentPage}
              totalPages={data?.totalPages || 1}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperSearchPage;