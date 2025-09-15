import React, { useState, useEffect, useRef } from 'react';
import { Developer } from '../types';
import { useNavigate } from 'react-router-dom';
import { useSearchDevelopers } from '../hooks/useDeveloper';
import { DeveloperCard, SearchForm, SearchFilters } from '../components/molecules';
import { useInView } from 'react-intersection-observer';

const DeveloperSearchPage: React.FC = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<SearchFilters>({
    roleLevels: [],
    roleTypes: [],
    specialties: [],
    location: '',
    query: '',
  });
  const { ref, inView } = useInView();
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useSearchDevelopers(filters);

  const handleSearch = (newFilters: SearchFilters) => {
    setFilters(newFilters);
  };

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  const handleViewProfile = (developerId: number) => {
    navigate(`/developers/${developerId}`);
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
              {data && data.pages && data.pages[0].length > 0 ? (
                data.pages.map((page, i) => (
                  <React.Fragment key={i}>
                    {page.map((developer: Developer) => (
                      <DeveloperCard key={developer.id} developer={developer} onViewProfile={handleViewProfile} />
                    ))}
                  </React.Fragment>
                ))
              ) : (
                <div className="col-span-full text-center text-gray-500">
                  No developers found.
                </div>
              )}
            </div>
          )}
          <div>
            <button
              ref={ref}
              onClick={() => fetchNextPage()}
              disabled={!hasNextPage || isFetchingNextPage}
            >
              {isFetchingNextPage
                ? 'Loading more...'
                : hasNextPage
                ? 'Load More'
                : 'Nothing more to load'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperSearchPage;