import React from 'react';
import { 
  MapPinIcon,
  BriefcaseIcon,
  CurrencyDollarIcon,
  ShareIcon,
  PencilIcon
} from '@heroicons/react/24/outline';
import { Avatar, Badge, Button } from '../atoms';
import { Developer } from '../molecules';

export interface DeveloperProfileProps {
  developer: Developer;
  isOwner?: boolean;
  onEdit?: () => void;
  onContact?: () => void;
  onShare?: () => void;
  className?: string;
}

const DeveloperProfile: React.FC<DeveloperProfileProps> = ({
  developer,
  isOwner = false,
  onEdit,
  onContact,
  onShare,
  className,
}) => {
  const { 
    name, 
    title, 
    avatarUrl, 
    skills, 
    location, 
    availability, 
    rate 
  } = developer;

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
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden ${className || ''}`}>
      {/* Cover Image - Placeholder */}
      <div className="h-48 bg-navy-lightest" />

      {/* Profile Header */}
      <div className="px-6 py-4">
        <div className="flex items-end -mt-20">
          <Avatar
            src={avatarUrl}
            alt={name}
            size="xl"
            className="border-4 border-white"
          />
          <div className="ml-4 flex-1">
            <h1 className="text-3xl font-bold text-navy">{name}</h1>
            <p className="text-xl text-navy-mid">{title}</p>
          </div>
          <div className="flex gap-2">
            {isOwner ? (
              <Button onClick={onEdit} variant="secondary" size="sm">
                <PencilIcon className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            ) : (
              <>
                <Button onClick={onContact} variant="primary" size="sm">
                  Contact
                </Button>
                <Button onClick={onShare} variant="tertiary" size="sm">
                  <ShareIcon className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-4 border-t border-navy-lightest">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column (About, Skills) */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-navy mb-2">About</h2>
              <p className="text-base text-navy-mid">
                {/* Placeholder for developer bio */}
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
            
            <div>
              <h2 className="text-lg font-semibold text-navy mb-2">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge 
                    key={index}
                    variant="info"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Column (Details) */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-navy">Details</h2>
            
            <div className="flex items-center text-navy-mid">
              <BriefcaseIcon className="h-5 w-5 mr-2" />
              <span>
                Availability:
                <Badge 
                  variant={getAvailabilityVariant(availability)}
                  className="ml-2"
                >
                  {getAvailabilityText(availability)}
                </Badge>
              </span>
            </div>
            
            <div className="flex items-center text-navy-mid">
              <MapPinIcon className="h-5 w-5 mr-2" />
              <span>{location}</span>
            </div>
            
            {rate && (
              <div className="flex items-center text-navy-mid">
                <CurrencyDollarIcon className="h-5 w-5 mr-2" />
                <span>{rate}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperProfile;