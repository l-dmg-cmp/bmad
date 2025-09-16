import React, { useState } from 'react';
import { useSpecialties, useRoleLevels, useRoleTypes } from '../../hooks/useMarketData';
import { Button, Input } from '../atoms';

export interface SearchFilters {
  roleLevels: string[];
  roleTypes: string[];
  specialties: string[];
  location: string;
  query: string;
 searchStatus: string;
}

export interface SearchFormProps {
 onSearch: (filters: SearchFilters) => void;
 isLoading?: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const { data: specialtiesData } = useSpecialties();
  const { data: roleLevelsData } = useRoleLevels();
  const { data: roleTypesData } = useRoleTypes();

 const initialFilters: SearchFilters = {
   roleLevels: [],
   roleTypes: [],
   specialties: [],
   location: '',
   query: '',
   searchStatus: '',
 };

 const [filters, setFilters] = useState<SearchFilters>(initialFilters);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  const handleMultiSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, options } = e.target;
    const value = Array.from(options)
      .filter((option) => option.selected)
      .map((option) => option.value);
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
          label="Search"
          id="query"
          name="query"
          value={filters.query}
          onChange={handleInputChange}
          placeholder="e.g., Ruby on Rails"
        />
      </div>
      <div>
        <label htmlFor="roleLevels" className="block text-sm font-medium text-gray-700">
          Role Levels
        </label>
        <select
          multiple
          id="roleLevels"
          name="roleLevels"
          value={filters.roleLevels}
          onChange={handleMultiSelectChange}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        >
          <option value=""></option>
          {roleLevelsData?.map((roleLevel) => (
            <option key={roleLevel.id} value={roleLevel.name}>
              {roleLevel.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="roleTypes" className="block text-sm font-medium text-gray-700">
          Role Types
        </label>
        <select
          multiple
          id="roleTypes"
          name="roleTypes"
          value={filters.roleTypes}
          onChange={handleMultiSelectChange}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        >
          <option value=""></option>
          {roleTypesData?.map((roleType) => (
            <option key={roleType.id} value={roleType.name}>
              {roleType.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="specialties" className="block text-sm font-medium text-gray-700">
          Specialties
        </label>
        <select
          multiple
          id="specialties"
          name="specialties"
          value={filters.specialties}
          onChange={handleMultiSelectChange}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        >
          <option value=""></option>
          {specialtiesData?.map((specialty) => (
            <option key={specialty.id} value={specialty.name}>
              {specialty.name}
            </option>
          ))}
        </select>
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
     <div>
       <label htmlFor="searchStatus" className="block text-sm font-medium text-gray-700">
         Search Status
       </label>
       <select
         id="searchStatus"
         name="searchStatus"
         value={filters.searchStatus}
         onChange={handleInputChange}
         className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
       >
         <option value=""></option>
         <option value="ACTIVELY_LOOKING">Actively Looking</option>
         <option value="OPEN">Open to Opportunities</option>
         <option value="NOT_INTERESTED">Not Interested</option>
       </select>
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

export default SearchForm;