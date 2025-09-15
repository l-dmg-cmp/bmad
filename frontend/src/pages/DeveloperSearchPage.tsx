import React, { useState } from 'react';
import { useSearchDevelopers } from '../hooks/useDeveloper';
import { DeveloperCard, SearchForm, SearchFilters } from '../components/molecules';
import { Pagination } from '../components/atoms';

const DeveloperSearchPage: React.FC = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    roleLevels: [],
    roleTypes: [],
    specialties: [],
    location: '',
    query: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, error } = useSearchDevelopers(filters, currentPage);
  
  console.log('=== DeveloperSearchPage Debug ===');
  console.log('filters:', filters);
  console.log('currentPage:', currentPage);
  console.log('isLoading:', isLoading);
  console.log('error:', error);
  console.log('data:', data);
  console.log('data?.content:', data?.content);
  console.log('data?.content?.length:', data?.content?.length);
  console.log('=== End Debug ===');

  const handleSearch = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page on new search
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
              {data?.content && data.content.length > 0 ? (
                data.content.map((developer) => (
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