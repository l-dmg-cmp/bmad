import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDeveloperProfile } from '../hooks/useDeveloperProfile';
import DeveloperProfile from '../components/organisms/DeveloperProfile';
import { useSessionStore } from '../store/useSessionStore';
import { useCreateConversation } from '../hooks/useConversation';
import Button from '../components/atoms/Button';
import { getErrorMessage } from '../utils/getErrorMessage';

const DeveloperProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: profile, isLoading, error } = useDeveloperProfile(id!);
  const { user, profileId } = useSessionStore();
  const { mutate: createConversation, isLoading: isCreating, error: createError } = useCreateConversation();

  const isOwner = user?.role === 'developer' && profileId === Number(id);
  const handleStartConversation = () => {
    if (id && profileId) {
      createConversation({
        developerId: Number(id),
        businessId: profileId,
      });
    }
  };

  if (!id) {
    return <div className="p-8">No profile ID provided</div>;
  }

  if (isLoading) {
    return <div className="p-8">Loading profile...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">Error: {error.message}</div>;
  }

  if (!profile) {
    return <div className="p-8">Profile not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {profile && <DeveloperProfile developer={profile} isOwner={isOwner} />}
      {user?.role === 'business' && (
        <div className="mt-8">
          <Button
            onClick={handleStartConversation}
            isLoading={isCreating}
            disabled={isCreating}
          >
            Start Conversation
          </Button>
          {createError ? (
            <p className="mt-2 text-sm text-red-600">
              <span>{getErrorMessage(createError)}</span>
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default DeveloperProfilePage;