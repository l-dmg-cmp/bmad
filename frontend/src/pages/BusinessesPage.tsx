import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { businessService } from '@/api/services/businessService';
import BusinessCard from '@/components/molecules/BusinessCard';
import { useNavigate } from 'react-router-dom';

const BusinessesPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: businesses, isLoading, error } = useQuery(['businesses'], () => businessService.getBusinesses());

  if (isLoading) {
    return <div className="p-8">Loading businesses...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">Error loading businesses.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-navy mb-6">Businesses</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {businesses?.map((business) => (
          <BusinessCard
            key={business.id}
            business={business}
            onViewProfile={() => navigate(`/businesses/${business.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default BusinessesPage;