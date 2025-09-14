import React from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { Button, Input } from '../atoms';

export interface SearchFormProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  initialValue?: string;
  isLoading?: boolean;
  className?: string;
}

const SearchForm: React.FC<SearchFormProps> = ({
  onSearch,
  placeholder = 'Search developers...',
  initialValue = '',
  isLoading = false,
  className,
}) => {
  const [query, setQuery] = React.useState(initialValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className={`flex gap-3 ${className || ''}`}
      role="search"
    >
      <div className="flex-1">
        <Input
          label="Search"
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="pr-10"
          aria-label="Search query"
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <MagnifyingGlassIcon 
            className="h-5 w-5 text-navy-mid" 
            aria-hidden="true"
          />
        </div>
      </div>
      
      <div className="flex items-end">
        <Button
          type="submit"
          variant="primary"
          isLoading={isLoading}
          disabled={!query.trim() || isLoading}
          aria-label="Submit search"
        >
          Search
        </Button>
      </div>
    </form>
  );
};

export default SearchForm;