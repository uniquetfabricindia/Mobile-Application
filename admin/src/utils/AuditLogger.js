// Audit logging utility for tracking Admin actions

class AuditLogger {
    constructor() {
        this.logs = this.loadLogs();
    }

    // Load existing logs from localStorage
    loadLogs() {
        const saved = localStorage.getItem('admin_audit_logs');
        return saved ? JSON.parse(saved) : [];
    }

    // Save logs to localStorage
    saveLogs() {
        localStorage.setItem('admin_audit_logs', JSON.stringify(this.logs));
    }

    // Log an action
    log(action, resource, resourceId, changes = {}, user = null) {
        const logEntry = {
            id: Date.now() + Math.random(),
            timestamp: new Date().toISOString(),
            user: user || this.getCurrentUser(),
            action, // CREATE, UPDATE, DELETE, ARCHIVE, etc.
            resource, // product, order, user, coupon, etc.
            resourceId,
            changes,
            ipAddress: 'N/A' // Would be populated from backend in production
        };

        this.logs.unshift(logEntry); // Add to beginning

        // Keep only last 1000 logs
        if (this.logs.length > 1000) {
            this.logs = this.logs.slice(0, 1000);
        }

        this.saveLogs();
        return logEntry;
    }

    // Get current user from localStorage
    getCurrentUser() {
        const savedUser = localStorage.getItem('admin_user');
        if (savedUser) {
            const user = JSON.parse(savedUser);
            return {
                email: user.email,
                role: user.role,
                name: user.name
            };
        }
        return { email: 'unknown', role: 'unknown', name: 'Unknown' };
    }

    // Get all logs
    getAllLogs() {
        return this.logs;
    }

    // Get logs for a specific user
    getLogsByUser(email) {
        return this.logs.filter(log => log.user.email === email);
    }

    // Get logs for a specific resource
    getLogsByResource(resource) {
        return this.logs.filter(log => log.resource === resource);
    }

    // Get logs for a specific action
    getLogsByAction(action) {
        return this.logs.filter(log => log.action === action);
    }

    // Clear all logs (Super Admin only)
    clearLogs() {
        this.logs = [];
        this.saveLogs();
    }
}

// Export singleton instance
export const auditLogger = new AuditLogger();

// Convenience functions
export const logAction = (action, resource, resourceId, changes, user) => {
    return auditLogger.log(action, resource, resourceId, changes, user);
};

export const getAuditLogs = () => {
    return auditLogger.getAllLogs();
};
