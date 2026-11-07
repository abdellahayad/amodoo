import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import LoginForm from "../Forms/LoginForm";
import LegalFooter from "../components/LegalFooter"



export default function LoginPage() {
    const { user, setUser, loading } = useAuth();
    const navigate = useNavigate();

    function handleLoginSuccess(user) {
        setUser(user);

        if (user.roles?.includes("admin")) {
            navigate("/admin", { replace: true });
        } else {
            navigate("/profile", { replace: true });
        }
    }

    if (user)
        return  <Navigate to={user.roles?.includes("admin") ? "/admin" : "/profile"} replace/>;

    return (
        <div>
            <LoginForm onLoginSuccess={handleLoginSuccess} />

            {/* <button onClick={() => window.location.href = 'http://localhost:8080/auth/google/redirect'}>
                Continue with Google
                </button> */}
            <LegalFooter />
        </div>
    );
}