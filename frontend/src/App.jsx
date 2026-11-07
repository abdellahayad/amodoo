import { Routes, Route, Navigate } from 'react-router-dom';
// import TripsPage from './features/trips/TripList';
// import WorkSpace from './features/trips/WorkSpace';
import DiscoverPage from './features/discover/Discover.jsx';
import Sidebare from './components/Sidebare/Sidebare.jsx';
import MobileNav from './components/MobileNav/MobileNav.jsx';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import { useAuth } from './features/auth/AuthContext';
import NotFoundPage from './features/auth/NotFoundPage';
import Chat from './features/chat/Chat';
import Alerts from './features/alert/alerts';
import LandingPage from "./pages/LandingPage";
import TripPageNew from './features/trips/TripPageNew.jsx';
import { configureEcho } from "@laravel/echo-react";
import TermsOfService from './pages/TermsOfService.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';

configureEcho({
  broadcaster: "reverb",
  key: import.meta.env.VITE_REVERB_APP_KEY,
  wsHost: import.meta.env.VITE_REVERB_HOST,
  wsPort: 9090,
  wssPort: import.meta.env.VITE_REVERB_PORT,
  forceTLS: false,
  enabledTransports: ["ws"],
});

function App() {
  const { loading, user } = useAuth();
  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="flex min-h-screen">
      {user && <Sidebare />}
      <div className="min-w-0 flex-1">
        <ErrorBoundary>
        <Routes>
          <Route path="/trips" element={<TripPageNew />} />
          <Route path="/discover" element={<DiscoverPage />} />
          {/* <Route path="/trips/:tripId/workspace" element={<WorkSpace />} /> */}
          <Route path='/login' element={< LoginPage/>}/>
          <Route path='/register' element={< RegisterPage />}/>
          <Route path='/profile' element={< ProfilePage/>}/>
          <Route path='/forgot-password' element={<ForgotPasswordPage />} />
          <Route path='/' element={user ? <ProfilePage /> : <LandingPage/>} />
          <Route path='*' element={<NotFoundPage />}/>
          <Route path='/chats' element={<Chat />} />         
          <Route path='/alerts' element={<Alerts />} />       
          <Route path='/terms-of-service' element={<TermsOfService />} />     
          <Route path='/privacy-policy' element={< PrivacyPolicy/>} />     
          <Route path='/forgot-password' element={<ForgotPasswordPage />} />
        </Routes>
        </ErrorBoundary>
      </div>
      {user && <MobileNav />}
    </div>
  )
}

export default App;
