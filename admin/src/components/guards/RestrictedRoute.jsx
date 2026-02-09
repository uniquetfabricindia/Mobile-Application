import React from 'react';
import { Navigate } from 'react-router-dom';
import { usePermission } from '../../context/PermissionContext';
import { Box, Typography, Paper, Button } from '@mui/material';
import { ShieldAlert } from 'lucide-react';

/**
 * RestrictedRoute - Route-level permission protection
 * 
 * Usage:
 * <RestrictedRoute requires="admins.manage">
 *   <AdminManagement />
 * </RestrictedRoute>
 */
const RestrictedRoute = ({
    children,
    requires,
    requiresAny = null,
    requiresAll = null,
    redirectTo = '/dashboard'
}) => {
    const { hasPermission, hasAnyPermission, hasAllPermissions } = usePermission();

    let hasAccess = false;

    if (requires) {
        hasAccess = hasPermission(requires);
    } else if (requiresAny) {
        hasAccess = hasAnyPermission(requiresAny);
    } else if (requiresAll) {
        hasAccess = hasAllPermissions(requiresAll);
    } else {
        // No permission required
        hasAccess = true;
    }

    if (!hasAccess) {
        return (
            <Box sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '60vh'
            }}>
                <Paper sx={{ p: 6, maxWidth: 500, textAlign: 'center' }}>
                    <Box sx={{
                        width: 80,
                        height: 80,
                        bgcolor: 'error.main',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 3
                    }}>
                        <ShieldAlert size={40} color="white" />
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
                        Access Denied
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                        You don't have permission to access this page. Please contact your administrator if you believe this is an error.
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={() => window.location.href = redirectTo}
                    >
                        Return to Dashboard
                    </Button>
                </Paper>
            </Box>
        );
    }

    return <>{children}</>;
};

export default RestrictedRoute;
