import React, { createContext, useContext, useState, useEffect } from 'react';
import { getPermissionsForRole } from '../config/permissions';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem('admin_isLoggedIn') === 'true';
    });
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('admin_user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (email, password) => {
        console.log('AuthContext login called with:', { email, password });

        // Admin credentials only
        if (email === 'admin@uniquet.in' && password === 'admin123') {
            console.log('Admin credentials matched!');
            const userData = {
                email,
                role: 'Admin',
                name: 'Admin User',
                permissions: getPermissionsForRole('Admin')
            };
            setIsAuthenticated(true);
            setUser(userData);
            localStorage.setItem('admin_isLoggedIn', 'true');
            localStorage.setItem('admin_user', JSON.stringify(userData));
            return { success: true };
        }

        // Reject Super Admin credentials - they should use the Super Admin portal
        if (email === 'gauri@gmail.com') {
            console.log('Super Admin rejected');
            return { success: false, message: 'This portal is for Admins only. Super Admins should use the Super Admin portal.' };
        }

        console.log('Invalid credentials');
        return { success: false, message: 'Invalid email or password' };
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem('admin_isLoggedIn');
        localStorage.removeItem('admin_user');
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
