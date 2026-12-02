import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import RegisterForm from '../Forms/RegisterForm';
import LegalFooter from "../components/LegalFooter"

export default function RegisterPage(){
    const {user, setUser} = useAuth();

    if (user)
        return <Navigate to="/profile"/>
    
   return(
   <>
    <RegisterForm onRegisterSuccess={setUser} />
    <LegalFooter /> 
   </>
) 
   
}