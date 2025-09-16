import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPinIcon, LinkIcon } from '@heroicons/react/24/outline';
import { Avatar, Button } from '../atoms';
import { Business } from '../../types';

export interface BusinessProfileProps {
  business: Business;
  onContact?: (businessId: number) => void;
}

const BusinessProfile: React.FC<BusinessProfileProps> = ({ business, onContact }) => {
  const navigate = useNavigate();
  const { id, name, bio, location, profilePicture, companyWebsite } = business;

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center space-x-6">
          <Avatar src={profilePicture} alt={name} size="xl" />
          <div>
            <h1 className="text-3xl font-bold text-navy">{name}</h1>
            <p className="text-lg text-navy-mid">{bio}</p>
          </div>
        </div>
        <Button variant="secondary" size="sm" onClick={() => navigate(-1)}>
          Back
        </Button>
      </div>

      <div className="flex items-center mb-6">
        <MapPinIcon className="h-6 w-6 mr-2 text-navy-mid" />
        <span>{location}</span>
       {companyWebsite && (
           <div className="flex items-center">
               <LinkIcon className="h-6 w-6 mr-2 text-navy-mid" />
               <a href={companyWebsite} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                   {companyWebsite}
               </a>
           </div>
       )}
      </div>

      <div className="mt-8">
        <Button onClick={() => onContact && onContact(id)} variant="primary" size="lg">
          Contact {name}
        </Button>
      </div>
    </div>
  );
};

export default BusinessProfile;