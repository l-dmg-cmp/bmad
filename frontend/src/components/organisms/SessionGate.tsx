import React, { useState, useEffect } from 'react';
import { useSessionStore } from '../../store/useSessionStore';

interface SessionGateProps {
  children: React.ReactNode;
  loadingSpinner?: React.ReactNode;
}

const SessionGate: React.FC<SessionGateProps> = ({ 
  children, 
  loadingSpinner = (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-gray-900"></div>
    </div>
  )
}) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const unsubHydrate = useSessionStore.persist.onHydrate(() => setIsHydrated(false));
    const unsubFinishHydration = useSessionStore.persist.onFinishHydration(() => setIsHydrated(true));
    
    setIsHydrated(useSessionStore.persist.hasHydrated());

    return () => {
      unsubHydrate();
      unsubFinishHydration();
    };
  }, []);

  return isHydrated ? <>{children}</> : loadingSpinner;
};

export default SessionGate;