import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DeveloperProfile } from '../components/organisms';
import { useDeveloper } from '../hooks/useDeveloper';

const DeveloperProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: developer, isLoading, error } = useDeveloper(id!);

  const handleEdit = () => {
    navigate(`/developers/${id}/edit`);
  };

  const handleContact = () => {
    // TODO: Implement contact functionality
    console.log('Contact developer:', id);
  };

  const handleShare = () => {
    // TODO: Implement share functionality
    if (navigator.share) {
      navigator.share({
        title: `${developer?.name} - Developer Profile`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <div className="animate-pulse">
          <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
          <div className="bg-gray-200 h-8 w-1/3 rounded mb-2"></div>
          <div className="bg-gray-200 h-6 w-1/4 rounded mb-4"></div>
          <div className="bg-gray-200 h-32 rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto py-8 text-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-red-800 mb-2">
            Error Loading Profile
          </h2>
          <p className="text-red-600 mb-4">
            We encountered an error while loading the developer profile.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!developer) {
    return (
      <div className="max-w-4xl mx-auto py-8 text-center">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Developer Not Found
          </h2>
          <p className="text-gray-600 mb-4">
            The developer profile you're looking for doesn't exist.
          </p>
          <button
            onClick={() => navigate('/developers')}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Browse Developers
          </button>
        </div>
      </div>
    );
  }

  // TODO: Implement proper user authentication to determine if current user is the owner
  const isOwner = false;

  return (
    <div className="max-w-4xl mx-auto py-8">
      <DeveloperProfile
        developer={developer}
        isOwner={isOwner}
        onEdit={handleEdit}
        onContact={handleContact}
        onShare={handleShare}
      />
    </div>
  );
};

export default DeveloperProfilePage;