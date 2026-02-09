import React, { createContext, useContext } from 'react';
import { useAuth } from './AuthContext';
import { roleHasPermission } from '../config/permissions';

const PermissionContext = createContext(null);

export const PermissionProvider = ({ children }) => {
    const { user } = useAuth();

    // Check if user has a specific permission
    const hasPermission = (permission) => {
        if (!user || !user.role) return false;
        return roleHasPermission(user.role, permission);
    };

    // Check if user has any of the provided permissions
    const hasAnyPermission = (permissions) => {
        if (!Array.isArray(permissions)) return false;
        return permissions.some(permission => hasPermission(permission));
    };

    // Check if user has all of the provided permissions
    const hasAllPermissions = (permissions) => {
        if (!Array.isArray(permissions)) return false;
        return permissions.every(permission => hasPermission(permission));
    };

    // Check if user can access a specific route
    const canAccessRoute = (requiredPermission) => {
        if (!requiredPermission) return true; // Public route
        return hasPermission(requiredPermission);
    };

    return (
        <PermissionContext.Provider value={{
            hasPermission,
            hasAnyPermission,
            hasAllPermissions,
            canAccessRoute
        }}>
            {children}
        </PermissionContext.Provider>
    );
};

export const usePermission = () => {
    const context = useContext(PermissionContext);
    if (!context) {
        throw new Error('usePermission must be used within a PermissionProvider');
    }
    return context;
};

// Alias for backward compatibility
export const usePermissions = usePermission;
