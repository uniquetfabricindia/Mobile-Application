import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem('isLoggedIn') === 'true';
    });
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (email, password) => {
        // Super Admin credentials only
        if (email === 'gauri@gmail.com' && password === '1234') {
            const userData = { email, role: 'Super Admin', name: 'Gauri' };
            setIsAuthenticated(true);
            setUser(userData);
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('user', JSON.stringify(userData));
            return { success: true };
        }

        // Reject Admin credentials - they should use the Admin portal
        if (email === 'admin@uniquet.in') {
            return { success: false, message: 'This portal is for Super Admins only. Please use the Admin portal.' };
        }

        return { success: false, message: 'Invalid email or password' };
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
