import { Routes, Route, Navigate } from 'react-router-dom';
import TripsPage from './features/trips/TripList';
import Sidebare from './components/Sidebare';
import MobileNav from './components/MobileNav';
import WorkSpace from './features/trips/WorkSpace';
import { useAuth } from "./features/auth/AuthContext";
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import Chat from './features/chat/Chat';

function App() {
  const { loading, user } = useAuth();
  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  
  return (
    <div className="flex min-h-screen">
      <Sidebare />

      <div className="min-w-0 flex-1">
        <Routes>
          <Route path="/trips/:userId" element={<TripsPage />} />
          <Route path="/trips/:userId/workspace/:tripId" element={<WorkSpace />} />
          
          <Route path='/login' element={< LoginPage />} />
          <Route path='/register' element={< RegisterPage />} />
          <Route path='/profile' element={< ProfilePage />} />
          <Route path='/chats' element={<Chat />} />
          
          {/* <Route path='*' element={ <Navigate to={user ? '/profile' : '/login' } replace />}/> */}
          
          <Route path='/forgot-password' element={<ForgotPasswordPage />} />
          <Route path="*" element={<p className="p-8 text-muted-foreground">Coming soon</p>} />
        </Routes>
      </div>
      <MobileNav />
    </div>
  )
}

export default App;
