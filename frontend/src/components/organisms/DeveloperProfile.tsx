import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPinIcon, BriefcaseIcon, CurrencyDollarIcon, PencilIcon } from '@heroicons/react/24/outline';
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import { Avatar, Badge, Button } from '../atoms';
import { useSessionStore } from '../../store/useSessionStore';
import { Developer } from '../../types';
import { formatSearchStatus } from '../../utils/enumFormatters';

export interface DeveloperProfileProps {
  developer: Developer;
  onContact?: (developerId: number) => void;
  isOwner?: boolean;
}

const DeveloperProfile: React.FC<DeveloperProfileProps> = ({ developer, onContact, isOwner }) => {
  const navigate = useNavigate();
  const {
    id,
    name,
    bio,
    location,
    profilePicture,
    searchStatus,
    roleLevel,
    roleType,
    specialties,
   linkedin,
   github,
   twitter,
  } = developer;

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
        <div className="flex items-center space-x-2">
          {isOwner && (
            <Link to={`/developers/${id}/edit`}>
              <Button variant="secondary" size="sm">
                <PencilIcon className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            </Link>
          )}
          <Button variant="secondary" size="sm" onClick={() => navigate(-1)}>
            Back
          </Button>
        </div>
      </div>

       <div className="flex items-center space-x-4 mt-4">
           {linkedin && (
               <a href={linkedin} target="_blank" rel="noopener noreferrer">
                   <FaLinkedin className="h-6 w-6 text-navy-mid hover:text-navy" />
               </a>
           )}
           {github && (
               <a href={github} target="_blank" rel="noopener noreferrer">
                   <FaGithub className="h-6 w-6 text-navy-mid hover:text-navy" />
               </a>
           )}
           {twitter && (
               <a href={twitter} target="_blank" rel="noopener noreferrer">
                   <FaTwitter className="h-6 w-6 text-navy-mid hover:text-navy" />
               </a>
           )}
       </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="flex items-center">
          <MapPinIcon className="h-6 w-6 mr-2 text-navy-mid" />
          <span>{location}</span>
        </div>
        <div className="flex items-center">
          <BriefcaseIcon className="h-6 w-6 mr-2 text-navy-mid" />
          <span>{roleLevel} - {roleType}</span>
        </div>
        <div className="flex items-center">
          <CurrencyDollarIcon className="h-6 w-6 mr-2 text-navy-mid" />
          <span>{formatSearchStatus(searchStatus)}</span>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-navy mb-4">Specialties</h2>
        <div className="flex flex-wrap gap-2">
          {(specialties || []).map((specialty, index) => (
            <Badge key={index} variant="info">{specialty}</Badge>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <Button onClick={() => onContact && onContact(id)} variant="primary" size="lg">
          Contact {name}
        </Button>
      </div>
    </div>
  );
};

export default DeveloperProfile;