import React from 'react';
import AppRouter from './routes';
import { SessionGate } from './components/organisms';

function App() {
  return (
    <SessionGate>
      <AppRouter />
    </SessionGate>
  );
}

export default App;