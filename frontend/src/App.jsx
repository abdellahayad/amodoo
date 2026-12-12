import { Routes, Route, Navigate, useLocation } from "react-router-dom";
// import TripsPage from './features/trips/TripList';
import WorkSpace from './features/trips/WorkSpace';
import DiscoverPage from "./features/discover/Discover.jsx";
import Sidebare from "./components/Sidebare/Side-bare.jsx";
import MobileNav from "./components/MobileNav/Mobile-Nav.jsx";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import { useAuth } from "./features/auth/AuthContext";
import NotFoundPage from "./features/auth/NotFoundPage";
import Chat from "./features/chat/Chat";
import FriendsPage from "./features/friends/friendsPage.jsx";
import Alerts from "./features/alert/alerts";
import LandingPage from "./pages/LandingPage";
import TripPageNew from "./features/trips/TripPageNew.jsx";
import UsersPage from "./pages/admin/UsersPage";
import DashboardPage from "./pages/admin/DashboardPage";
import AdminSidebare from "./components/admin/AdminSidebare";
import AdminTripsPage from "./pages/admin/TripsPage";
import TermsOfService from "./pages/TermsOfService.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import PublicProfilePage from "./pages/PublicProfilePage";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { createContext, useContext, useEffect, useState } from "react";
import { UsersStatusContext } from "./context/UsersStatusContext.jsx"
import { EchoContext } from "./context/EchoContext.jsx"
import LaravelEcho from "laravel-echo"
import Pusher from 'pusher-js';


function App() {
  const location = useLocation();
  const { loading, user } = useAuth();
  const [usersStatus, setUsersStatus] = useState(null);
  const [websocketStatus, setWebSocketStatus] = useState(false);
  const [Echo, setEcho] = useState(null);
  const isAdminArea = location.pathname.startsWith("/admin");

  useEffect(() => {
    if (user) {
      window.pusher = Pusher;
      const echoInstance = new LaravelEcho({
        broadcaster: 'reverb',
        key: import.meta.env.VITE_REVERB_APP_KEY,
        wsHost: import.meta.env.VITE_REVERB_HOST,
        wsPort: import.meta.env.VITE_REVERB_PORT,
        wssPort: import.meta.env.VITE_REVERB_PORT,
        enabledTransports: ['ws', 'wss'],
      });
      setEcho(echoInstance);
    }
    else if (!user && Echo) {
      echoInstance.disconnect();
      setEcho(null);
    }
  }, [user?.id])
  useEffect(() => {
    if (Echo === null)
      return;
    function reconnectEchoJob() {
      if (websocketStatus === false) {
        let state = Echo.connector.pusher.connection.state;
        if (state === "connecting") {
          return;
        }
        else if (state === "connected") {
          setWebSocketStatus(true);
          return;
        }
        Echo.connect();
      }
    }
    function checkIsWsStillConnected() {
      let state = Echo.connector.pusher.connection.state;
      if (state !== "connected") {
        setWebSocketStatus(false);
        reconnectEchoJob();
      }
      else {
        setWebSocketStatus(true);
      }
    }

    let interval = setInterval(checkIsWsStillConnected, 1500)

    return () => clearInterval(interval)
  }, [Echo])

  useEffect(
    () => {
      if (!user || !Echo) return;

      if (websocketStatus === false) {
        setUsersStatus(null)
        return;
      }

      Echo.join("online")
        .here((users) => setUsersStatus(users))
        .joining((user) => { setUsersStatus((prev) => [...prev, user]) })
        .leaving((leaver) => {
          setUsersStatus((prev) => {
            return prev.filter((obj) => obj.userId !== leaver.userId)
          })
        })
      return () => {
        if (websocketStatus === true) {
          Echo.leaveAllChannels();
        }
      }
    }, [user?.id, websocketStatus, Echo])

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }
  return (
    <div className="flex min-h-screen">
      {user && !isAdminArea && <Sidebare />}
      <div className="min-w-0 flex-1">
        <Routes>
          <Route path="/trips" element={<TripPageNew />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route
            path="/admin"
            element={
              !user ? (
                <Navigate to="/login" replace />
              ) : (user.roles?.includes("admin") || user.roles?.includes("moderator")) ? (
                <AdminSidebare />
              ) : (
                <Navigate to="/profile" replace />
              )
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="trips" element={<AdminTripsPage />} />
          </Route>
          <Route path="/trips/:tripId/workspace" element={!user ? (<Navigate to="/login" replace />) : <WorkSpace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile/:id" element={<PublicProfilePage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route
            path="/"
            element={user ? <ProfilePage /> : <LandingPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/chats" element={<EchoContext value={{ Echo, websocketStatus }}> <UsersStatusContext value={{ usersStatus, setUsersStatus }}><Chat /></UsersStatusContext> </EchoContext>} />

          <Route path="/friends" element={<UsersStatusContext value={{ usersStatus, setUsersStatus }}><FriendsPage /></UsersStatusContext>} />

          <Route path="/alerts" element={<Alerts />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Routes>
      </div>
      {user && !isAdminArea && <MobileNav />}
      <>
        <ToastContainer />
      </>
    </div>
  );
}

export default App;