import React from 'react';
import { MapPinIcon } from '@heroicons/react/24/outline';
import { Avatar, Button } from '../atoms';
import { Business } from '../../types';

export interface BusinessCardProps {
  business: Business;
  onViewProfile?: (businessId: number) => void;
  className?: string;
}

const BusinessCard: React.FC<BusinessCardProps> = ({
  business,
  onViewProfile,
  className,
}) => {
  const { id, name, bio, location, profilePicture } = business;

  return (
    <div 
      className={`bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200 p-6 border border-navy-lightest ${className || ''}`}
    >
      <div className="flex items-start space-x-4 mb-4">
        <Avatar
          src={profilePicture}
          alt={name}
          size="lg"
        />
        
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-medium text-navy truncate">
            {name || 'Business Name'}
          </h3>
          <p className="text-base text-navy-mid truncate">
            {bio || 'No bio available.'}
          </p>
          
          <div className="flex items-center mt-2 text-sm text-navy-mid">
            <MapPinIcon className="h-4 w-4 mr-1" aria-hidden="true" />
            <span>{location || 'Not specified'}</span>
          </div>
        </div>
      </div>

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
      </div>
    </div>
  );
};

export default BusinessCard;