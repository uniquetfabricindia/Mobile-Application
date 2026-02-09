# Admin Hierarchy & Architecture Guide

## Overview

This document outlines the relationship between **Super Admin** (`admin-panel`) and **Admin** (`admin`) panels, recommended features, and the connectivity architecture.

---

## Panel Hierarchy

```mermaid
graph TD
    A[Super Admin Panel] --> B[Full System Control]
    A --> C[Admin Management]
    A --> D[Activity Monitoring]
    
    E[Admin Panel] --> F[Operational Tasks]
    E --> G[Limited Permissions]
    E --> H[Day-to-Day Management]
    
    A -.Monitors.-> E
    E -.Reports to.-> A
    
    style A fill:#8B0000,color:#fff
    style E fill:#D4AF37,color:#000
```

---

## Feature Comparison

### Super Admin Panel (admin-panel) - Full Control

| Feature Category | Capabilities |
|-----------------|--------------|
| **User Management** | Create/edit/delete all users including admins |
| **Admin Management** | Create, assign permissions, monitor admin activities |
| **Product Management** | Full CRUD + bulk operations + approval workflows |
| **Order Management** | View all orders, refunds, cancellations, analytics |
| **Financial Access** | Revenue reports, payment settings, financial analytics |
| **System Settings** | SEO, CMS, notifications, system configuration |
| **Activity Logs** | View all system activities including admin actions |
| **Coupons & Promotions** | Create, approve, manage all promotional campaigns |
| **Categories & Collections** | Full control over product organization |
| **Notifications** | System-wide notifications and announcements |

### Admin Panel (admin) - Operational Focus

| Feature Category | Capabilities | Restrictions |
|-----------------|--------------|--------------|
| **Dashboard** | Operational metrics (today's sales, pending orders) | No financial analytics |
| **Order Processing** | View, update status, process orders | Cannot cancel/refund without approval |
| **Product Updates** | Update stock, prices, descriptions | Cannot delete products |
| **Inventory Management** | Stock updates, low stock alerts | View-only for cost prices |
| **Customer Support** | View customer queries, basic support | Limited user data access |
| **Task Management** | View assigned tasks, update status | Cannot assign tasks to others |
| **Activity Tracking** | Own activity log visible | Cannot view other admins' logs |
| **Notifications** | Receive system notifications | Cannot send system-wide notifications |

---

## Recommended Features for Admin Panel

### 1. **Operational Dashboard** ✅ (Already Implemented)
- Today's sales (view-only)
- Pending orders count
- Shipped orders count
- Low stock alerts
- Recent activity feed
- Assigned tasks

### 2. **Order Management** (Recommended)
```
Features:
- View order list with filters (pending, processing, shipped)
- Update order status (with approval for cancellations)
- Add tracking information
- View customer details (limited)
- Print invoices/packing slips
- Add internal notes

Restrictions:
- Cannot process refunds (requires Super Admin approval)
- Cannot cancel orders over certain amount
- Cannot modify order items
```

### 3. **Inventory Management** (Recommended)
```
Features:
- Update product stock levels
- Mark products as out of stock
- View low stock alerts
- Update product images
- Edit product descriptions
- Update product variants

Restrictions:
- Cannot delete products
- Cannot change product pricing (or requires approval)
- Cannot view cost prices/margins
- Cannot create new products (or requires approval)
```

### 4. **Customer Support** (Recommended)
```
Features:
- View customer queries/tickets
- Respond to customer messages
- View order history for support
- Update ticket status
- Assign priority levels

Restrictions:
- Cannot view customer payment information
- Cannot modify customer accounts
- Cannot issue refunds
- Limited access to customer personal data
```

### 5. **Task Management** (Recommended)
```
Features:
- View assigned tasks from Super Admin
- Update task status (pending, in progress, completed)
- Add task notes/comments
- View task priority
- Receive task notifications

Restrictions:
- Cannot create tasks for others
- Cannot delete tasks
- Cannot modify task assignments
```

### 6. **Activity Log** (Recommended)
```
Features:
- View own activity history
- See actions performed
- Track changes made
- Export own activity log

Restrictions:
- Cannot view other admins' activities
- Cannot delete activity logs
- Cannot modify log entries
```

### 7. **Profile & Settings** (Recommended)
```
Features:
- Update own profile information
- Change password
- Set notification preferences
- View assigned permissions
- View work schedule/shifts

Restrictions:
- Cannot change own permissions
- Cannot access system settings
- Cannot modify role
```

---

## Panel Identification & Branding

### Visual Differentiation

#### Super Admin Panel (admin-panel)
```jsx
// Header branding
<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
    <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>
        SUPER ADMIN
    </Typography>
    <Chip label="Full Access" size="small" color="primary" />
</Box>

// Sidebar header
<Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
    <Typography variant="h5" sx={{ fontWeight: 800 }}>
        Unique-t Fabric
    </Typography>
    <Typography variant="caption">
        Super Admin Portal
    </Typography>
</Box>
```

#### Admin Panel (admin)
```jsx
// Header branding
<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
    <Typography variant="h6" sx={{ fontWeight: 700, color: 'secondary.main' }}>
        ADMIN
    </Typography>
    <Chip label="Operational" size="small" color="secondary" />
</Box>

// Sidebar header
<Box sx={{ p: 2, bgcolor: 'secondary.main', color: 'black' }}>
    <Typography variant="h5" sx={{ fontWeight: 800 }}>
        Unique-t Fabric
    </Typography>
    <Typography variant="caption">
        Admin Portal
    </Typography>
</Box>
```

---

## Connectivity Architecture

### Backend API Structure

```mermaid
graph LR
    A[Super Admin Panel] --> B[Backend API]
    C[Admin Panel] --> B
    
    B --> D[Authentication Service]
    B --> E[Permission Service]
    B --> F[Activity Logger]
    B --> G[Database]
    
    D --> H[JWT Tokens]
    E --> I[Role-Based Access]
    F --> J[Audit Trail]
    
    style A fill:#8B0000,color:#fff
    style C fill:#D4AF37,color:#000
    style B fill:#1e293b,color:#fff
```

### API Endpoints Structure

```javascript
// Authentication
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh-token

// Admin Management (Super Admin only)
GET  /api/admins
POST /api/admins
PUT  /api/admins/:id
DELETE /api/admins/:id
GET  /api/admins/:id/activity

// Orders (Both, with different permissions)
GET  /api/orders                    // Both can view
PUT  /api/orders/:id/status         // Admin can update status
POST /api/orders/:id/cancel         // Super Admin only
POST /api/orders/:id/refund         // Super Admin only

// Products (Both, with different permissions)
GET  /api/products                  // Both can view
PUT  /api/products/:id/stock        // Admin can update stock
PUT  /api/products/:id              // Admin limited, Super Admin full
DELETE /api/products/:id            // Super Admin only

// Activity Logs
GET  /api/activity-logs             // Super Admin: all, Admin: own only
POST /api/activity-logs             // Auto-logged for all actions

// Permissions
GET  /api/permissions/check         // Check if user has permission
GET  /api/permissions/my            // Get current user permissions
```

### Permission System

```javascript
// Permission levels
const PERMISSIONS = {
  // Orders
  'orders.view': ['super_admin', 'admin'],
  'orders.update_status': ['super_admin', 'admin'],
  'orders.cancel': ['super_admin'],
  'orders.refund': ['super_admin'],
  
  // Products
  'products.view': ['super_admin', 'admin'],
  'products.update_stock': ['super_admin', 'admin'],
  'products.update_details': ['super_admin', 'admin'],
  'products.update_price': ['super_admin'],
  'products.delete': ['super_admin'],
  
  // Users
  'users.view': ['super_admin'],
  'users.create': ['super_admin'],
  'users.delete': ['super_admin'],
  
  // Admins
  'admins.view': ['super_admin'],
  'admins.create': ['super_admin'],
  'admins.manage': ['super_admin'],
  
  // Activity Logs
  'activity.view_all': ['super_admin'],
  'activity.view_own': ['super_admin', 'admin'],
  
  // System
  'system.settings': ['super_admin'],
  'system.seo': ['super_admin'],
  'system.cms': ['super_admin'],
};
```

### Activity Logging System

Every action performed by an admin is logged and visible to Super Admin:

```javascript
// Activity log structure
{
  id: "uuid",
  admin_id: "admin_user_id",
  admin_name: "John Doe",
  admin_role: "admin",
  action: "UPDATE_ORDER_STATUS",
  resource_type: "order",
  resource_id: "order_123",
  details: {
    old_status: "pending",
    new_status: "processing"
  },
  ip_address: "192.168.1.1",
  timestamp: "2026-02-08T20:00:00Z",
  panel: "admin" // or "super_admin"
}
```

### Real-time Updates

```javascript
// WebSocket connection for real-time updates
// Super Admin receives notifications when Admin performs actions

// Example: Admin updates order status
Admin Panel → Backend API → Database
                    ↓
            WebSocket Event
                    ↓
         Super Admin Panel (Real-time notification)
```

---

## Implementation Workflow

### Phase 1: Backend Setup
1. Implement role-based authentication (JWT)
2. Create permission middleware
3. Set up activity logging system
4. Create API endpoints with permission checks

### Phase 2: Admin Panel Features
1. Implement Order Management
2. Add Inventory Management
3. Create Task Management
4. Add Activity Log (own activities)

### Phase 3: Super Admin Enhancements
1. Add Admin Management module
2. Implement comprehensive Activity Logs
3. Add approval workflows
4. Create admin performance dashboard

### Phase 4: Integration
1. Connect both panels to backend API
2. Implement real-time notifications
3. Test permission system
4. Add audit trail visibility

---

## Security Considerations

### Authentication
- JWT tokens with expiration
- Refresh token mechanism
- Session management
- IP-based restrictions (optional)

### Authorization
- Role-based access control (RBAC)
- Permission checks on every API call
- Frontend route guards
- API endpoint protection

### Activity Tracking
- All actions logged with timestamp
- IP address tracking
- User agent logging
- Immutable audit trail

### Data Protection
- Admins cannot view sensitive customer data
- Payment information restricted to Super Admin
- Financial data access controlled
- Personal data access limited

---

## Summary

| Aspect | Super Admin | Admin |
|--------|-------------|-------|
| **Access Level** | Full system control | Operational tasks only |
| **Primary Role** | Strategic management | Day-to-day operations |
| **User Management** | Full access | No access |
| **Financial Data** | Full access | Limited/view-only |
| **Activity Visibility** | All admins + system | Own activities only |
| **Approval Rights** | Can approve all | Cannot approve |
| **Panel Color** | Crimson Red (#8B0000) | Metallic Gold (#D4AF37) |
| **Badge** | "Full Access" | "Operational" |

This architecture ensures proper separation of concerns while maintaining visibility and control for the Super Admin.
