// Permission definitions for Role-Based Access Control (RBAC)

export const PERMISSIONS = {
    // Product Management
    PRODUCTS_CREATE: 'products.create',
    PRODUCTS_UPDATE: 'products.update',
    PRODUCTS_ARCHIVE: 'products.archive',
    PRODUCTS_DELETE: 'products.delete', // Super Admin only

    // Order Management
    ORDERS_VIEW: 'orders.view',
    ORDERS_UPDATE_STATUS: 'orders.update_status',
    ORDERS_CANCEL: 'orders.cancel',
    ORDERS_EXPORT: 'orders.export',
    ORDERS_MODIFY_PAYMENT: 'orders.modify_payment', // Super Admin only
    ORDERS_UNLIMITED_REFUND: 'orders.unlimited_refund', // Super Admin only

    // User Management
    USERS_VIEW: 'users.view',
    USERS_MANAGE: 'users.manage',
    USERS_BLOCK: 'users.block',
    USERS_ANALYTICS: 'users.analytics', // Super Admin only

    // Coupon Management
    COUPONS_CREATE: 'coupons.create',
    COUPONS_MANAGE: 'coupons.manage',
    COUPONS_UNLIMITED: 'coupons.unlimited', // Super Admin only

    // CMS Management
    CMS_EDIT: 'cms.edit',
    CMS_SEO_GLOBAL: 'cms.seo_global', // Super Admin only

    // Inventory Management
    INVENTORY_UPDATE: 'inventory.update',
    INVENTORY_AUTOMATION: 'inventory.automation', // Super Admin only

    // Notifications
    NOTIFICATIONS_SEND: 'notifications.send',
    NOTIFICATIONS_CONFIGURE: 'notifications.configure', // Super Admin only

    // System & Admin Management
    ADMINS_MANAGE: 'admins.manage', // Super Admin only
    SYSTEM_MANAGE: 'system.manage', // Super Admin only
    ANALYTICS_FULL_VIEW: 'analytics.full_view', // Super Admin only
    INTEGRATIONS_CONFIGURE: 'integrations.configure', // Super Admin only
    THEME_MANAGE: 'theme.manage', // Super Admin only
    AUDIT_LOGS_FULL: 'audit.logs.full', // Super Admin only
};

// Role-based permission mapping
export const ROLE_PERMISSIONS = {
    'Super Admin': [
        // All permissions
        ...Object.values(PERMISSIONS)
    ],

    'Admin': [
        // Product Management (except delete)
        PERMISSIONS.PRODUCTS_CREATE,
        PERMISSIONS.PRODUCTS_UPDATE,
        PERMISSIONS.PRODUCTS_ARCHIVE,

        // Order Management (except payment modification and unlimited refunds)
        PERMISSIONS.ORDERS_VIEW,
        PERMISSIONS.ORDERS_UPDATE_STATUS,
        PERMISSIONS.ORDERS_CANCEL,
        PERMISSIONS.ORDERS_EXPORT,

        // User Management (except analytics)
        PERMISSIONS.USERS_VIEW,
        PERMISSIONS.USERS_MANAGE,
        PERMISSIONS.USERS_BLOCK,

        // Coupon Management (limited)
        PERMISSIONS.COUPONS_CREATE,
        PERMISSIONS.COUPONS_MANAGE,

        // CMS (except global SEO)
        PERMISSIONS.CMS_EDIT,

        // Inventory (except automation)
        PERMISSIONS.INVENTORY_UPDATE,

        // Notifications (send only)
        PERMISSIONS.NOTIFICATIONS_SEND,
    ]
};

// Helper function to get permissions for a role
export const getPermissionsForRole = (role) => {
    return ROLE_PERMISSIONS[role] || [];
};

// Helper function to check if a role has a specific permission
export const roleHasPermission = (role, permission) => {
    const permissions = getPermissionsForRole(role);
    return permissions.includes(permission);
};

// Coupon discount limits by role
export const COUPON_LIMITS = {
    'Super Admin': {
        maxDiscount: 100,
        canCreateUnlimited: true
    },
    'Admin': {
        maxDiscount: 50,
        canCreateUnlimited: false
    }
};

// Refund limits by role (in ₹)
export const REFUND_LIMITS = {
    'Super Admin': Infinity,
    'Admin': 5000
};
