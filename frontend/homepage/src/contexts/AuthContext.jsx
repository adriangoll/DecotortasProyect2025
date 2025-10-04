import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const AuthProvider = function({ children }) {
    const [token, setToken] = useState(localStorage.getItem('admin_token'));
    const [admin, setAdmin] = useState(null);

    useEffect(() => {
        if (token) {
        localStorage.setItem('admin_token', token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      // opcional: fetch admin profile
        } else {
        delete axios.defaults.headers.common['Authorization'];
        localStorage.removeItem('admin_token');
        }
    }, [token]);

    const login = (token) => setToken(token);
    const logout = () => { setToken(null); setAdmin(null); };

return (
    <AuthContext.Provider value={{ token, admin, login, logout }}>
    {children}
    </AuthContext.Provider>
    );
};

export { AuthProvider };
export default AuthContext; 
