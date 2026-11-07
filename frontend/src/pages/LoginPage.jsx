import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import LoginForm from "../Forms/LoginForm";
import LegalFooter from "../components/LegalFooter"



export default function LoginPage() {
    const { user, setUser, loading } = useAuth();

    if (user)
        return <Navigate to="/profile" />;

    return (
        <div>
            <LoginForm onLoginSuccess={setUser} />

            {/* <button onClick={() => window.location.href = 'http://localhost:8080/auth/google/redirect'}>
                Continue with Google
                </button> */}
            <LegalFooter />
        </div>
    );
}