import React, { useState } from 'react';
import { Button, Input } from '../atoms';

export interface SearchFilters {
  name: string;
  location: string;
}

export interface SearchFormProps {
  onSearch: (filters: SearchFilters) => void;
  isLoading?: boolean;
}

const BusinessSearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const initialFilters: SearchFilters = {
    name: '',
    location: '',
  };

  const [filters, setFilters] = useState<SearchFilters>(initialFilters);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  const handleClear = () => {
    setFilters(initialFilters);
    onSearch(initialFilters);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Input
          label="Name"
          id="name"
          name="name"
          value={filters.name}
          onChange={handleInputChange}
          placeholder="e.g., Acme Corp"
        />
      </div>
      <div>
        <Input
          label="Location"
          id="location"
          name="location"
          value={filters.location}
          onChange={handleInputChange}
          placeholder="e.g., New York, USA"
        />
      </div>
      <div className="flex space-x-2">
        <Button type="submit" variant="primary" isLoading={isLoading} className="w-full">
          Search
        </Button>
        <Button type="button" variant="secondary" onClick={handleClear} className="w-full">
          Clear
        </Button>
      </div>
    </form>
  );
};

export default BusinessSearchForm;