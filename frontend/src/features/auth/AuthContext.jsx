/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get('/api/me', { withCredentials: true })
            .then((res) => setUser(res.data.user))
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    function logout() {
        return axios.get('/sanctum/csrf-cookie', { withCredentials: true })
            .then(() => {
                const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
                const token = match ? decodeURIComponent(match[1]) : null;

                return axios.post('/api/logout', {}, { withCredentials: true, headers: { 'X-XSRF-TOKEN': token } });
            })
            .then(() => setUser(null));
    }
    return (
        <AuthContext.Provider value={{ user, setUser, loading, logout }}>
            {children}
        </AuthContext.Provider>
    );

    
   
}

export function useAuth() {
    return useContext(AuthContext);
}