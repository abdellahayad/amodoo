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
import ErrorBoundary from "./components/ErrorBoundary/Error-Boundary";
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
import Echo from "./services/Echo.jsx"
import { UsersStatusContext } from "./context/UsersStatusContext.jsx"

function App() {
  const location = useLocation();
  const { loading, user } = useAuth();
  const [usersStatus, setUsersStatus] = useState(null);
  const isAdminArea = location.pathname.startsWith("/admin");

  useEffect(
    () => {
      if (!user) return;
      const state = Echo.connector.pusher.connection.state;
      if (state !== 'connected') {
        Echo.connect();
      }

      Echo.join("online")
        .here((users) => setUsersStatus(users))
        .joining((user) => { setUsersStatus((prev) => [...prev, user]) })
        .leaving(() => {
          setUsersStatus((prev) => {
            const index = prev.indexOf(user.userId);
            prev.splice(index, 1)
            return prev.splice(index, 1);
          })
        })
      return () => {
        const state = Echo.connector.pusher.connection.state;
        if (state === 'connected') {
          Echo.leave("online");
          Echo.disconnect();
        }
      }
    }, [user?.id])

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }
  return (
    <div className="flex min-h-screen">
      {user && !isAdminArea && <Sidebare />}
      <div className="min-w-0 flex-1">
        {/* <ErrorBoundary> */}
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
          <Route path="/chats" element={<UsersStatusContext value={{ usersStatus, setUsersStatus }}><Chat /></UsersStatusContext>} />

          <Route path="/friends" element={<UsersStatusContext value={{ usersStatus, setUsersStatus }}><FriendsPage /></UsersStatusContext>} />

          <Route path="/alerts" element={<Alerts />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Routes>
        {/* </ErrorBoundary> */}
      </div>
      {user && !isAdminArea && <MobileNav />}
      <>
        <ToastContainer />
      </>
    </div>
  );
}

export default App;