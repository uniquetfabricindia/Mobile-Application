import React from 'react';
import { usePermission } from '../../context/PermissionContext';

/**
 * PermissionGuard - Conditionally renders children based on user permissions
 * 
 * Usage:
 * <PermissionGuard requires="products.delete">
 *   <Button>Delete Product</Button>
 * </PermissionGuard>
 */
const PermissionGuard = ({
    children,
    requires,
    requiresAny = null,
    requiresAll = null,
    fallback = null
}) => {
    const { hasPermission, hasAnyPermission, hasAllPermissions } = usePermission();

    let hasAccess = false;

    if (requires) {
        hasAccess = hasPermission(requires);
    } else if (requiresAny) {
        hasAccess = hasAnyPermission(requiresAny);
    } else if (requiresAll) {
        hasAccess = hasAllPermissions(requiresAll);
    }

    if (!hasAccess) {
        return fallback;
    }

    return <>{children}</>;
};

export default PermissionGuard;
