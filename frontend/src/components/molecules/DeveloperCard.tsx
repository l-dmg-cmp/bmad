import React from 'react';
import { MapPinIcon } from '@heroicons/react/24/outline';
import { Avatar, Badge, Button } from '../atoms';

export interface Developer {
  id: number;
  name: string;
  title: string;
  avatarUrl?: string;
  specialties: string[];
  location: string;
  availability?: 'available' | 'busy' | 'unavailable';
  rate?: string;
}

export interface DeveloperCardProps {
  developer: Developer;
  onViewProfile?: (developerId: number) => void;
  onContact?: (developerId: number) => void;
  className?: string;
}

const DeveloperCard: React.FC<DeveloperCardProps> = ({
  developer,
  onViewProfile,
  onContact,
  className,
}) => {
  const { id, name, title, avatarUrl, specialties, location, availability, rate } = developer;

  const getAvailabilityVariant = (status?: string) => {
    switch (status) {
      case 'available':
        return 'success';
      case 'busy':
        return 'warning';
      case 'unavailable':
        return 'error';
      default:
        return 'default';
    }
  };

  const getAvailabilityText = (status?: string) => {
    switch (status) {
      case 'available':
        return 'Available';
      case 'busy':
        return 'Busy';
      case 'unavailable':
        return 'Unavailable';
      default:
        return 'Unknown';
    }
  };

  return (
    <div 
      className={`bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200 p-6 border border-navy-lightest ${className || ''}`}
    >
      {/* Header */}
      <div className="flex items-start space-x-4 mb-4">
        <Avatar
          src={avatarUrl}
          alt={name}
          size="lg"
        />
        
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-medium text-navy truncate">
            {name || 'Unnamed Developer'}
          </h3>
          <p className="text-base text-navy-mid truncate">
            {title || 'No title'}
          </p>
          
          <div className="flex items-center mt-2 text-sm text-navy-mid">
            <MapPinIcon className="h-4 w-4 mr-1" aria-hidden="true" />
            <span>{location || 'Unknown location'}</span>
          </div>
        </div>
        
        {availability && (
          <Badge 
            variant={getAvailabilityVariant(availability)}
            size="sm"
          >
            {getAvailabilityText(availability)}
          </Badge>
        )}
      </div>

      {/* Skills */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {(specialties || []).slice(0, 4).map((skill, index) => (
            <Badge
              key={index}
              variant="info"
              size="sm"
            >
              {skill}
            </Badge>
          ))}
          {specialties && specialties.length > 4 && (
            <Badge variant="default" size="sm">
              +{specialties.length - 4} more
            </Badge>
          )}
        </div>
      </div>

      {/* Rate */}
      {rate && (
        <div className="mb-4">
          <p className="text-sm text-navy-mid">
            Rate: <span className="font-medium text-navy">{rate}</span>
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-navy-lightest">
        {onViewProfile && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onViewProfile(id)}
            className="flex-1"
          >
            View Profile
          </Button>
        )}
        
        {onContact && (
          <Button
            variant="primary"
            size="sm"
            onClick={() => onContact(id)}
            className="flex-1"
          >
            Contact
          </Button>
        )}
      </div>
    </div>
  );
};

export default DeveloperCard;