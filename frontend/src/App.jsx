import { Routes, Route } from 'react-router-dom';
import TripsPage from './features/trips/TripList';
import Sidebare from './components/Sidebare';
import MobileNav from './components/MobileNav';
import WorkSpace from './features/trips/WorkSpace';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { useAuth } from './features/auth/AuthContext';
import NotFoundPage from './features/auth/NotFoundPage';

function App() {
  const {user, loading} = useAuth();
  
  if (loading)
      return  <p className='p-8'>Loading...</p>
  return (
    <div className="flex min-h-screen">
      {user && <Sidebare />}
      <div className="min-w-0 flex-1">
        <ErrorBoundary>
        <Routes>
          <Route path="/trips/:userId" element={<TripsPage />} />
          <Route path="/trips/:userId/workspace/:tripId" element={<WorkSpace />} />
          <Route path='/login' element={< LoginPage/>}/>
          <Route path='/register' element={< RegisterPage />}/>
          <Route path='/profile' element={< ProfilePage/>}/>
          <Route path='/forgot-password' element={<ForgotPasswordPage />} />
          <Route path='/' element={user ? <ProfilePage /> : <LoginPage/>} />
          <Route path='*' element={<NotFoundPage />}/>
        </Routes>
        </ErrorBoundary>
      </div>
      {user && <MobileNav />}
    </div>
  )
}

export default App;
