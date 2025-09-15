import AppRouter from './routes';
import { SessionGate } from './components/organisms';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <SessionGate>
      <AppRouter />
      <ToastContainer />
    </SessionGate>
  );
}

export default App;