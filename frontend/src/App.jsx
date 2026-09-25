import {Routes, Route,  Navigate} from 'react-router-dom';
import { useAuth } from "./features/auth/AuthContext";
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';




function App(){
  const {loading, user}  = useAuth();

  if (loading)
      return <p>Loading ...</p>

  return (
    <div>
      <Routes>
        <Route path='/login' element={< LoginPage/>}/>
        <Route path='/register' element={< RegisterPage />}/>
        <Route path='/profile' element={< ProfilePage/>}/>
        <Route path='*' element={ <Navigate to={user ? '/profile' : '/login' } replace />}/>
        <Route path='/forgot-password' element={<ForgotPasswordPage />} />
      </Routes>
    </div>
  )   
}

export default App;