import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AppRouter from './routes';
import { SessionGate } from './components/organisms';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SessionGate>
        <AppRouter />
      </SessionGate>
    </QueryClientProvider>
  );
}

export default App;