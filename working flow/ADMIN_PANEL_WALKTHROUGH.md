# Admin Panel - Complete Walkthrough

## 🎯 Overview

The **Admin Panel** is a role-restricted operational management system for **Unique-t Fabric India** with focused permissions for day-to-day operations without access to sensitive financial data or system-wide settings.

---

## 🎨 Branding & Design

### Color Palette
- **Primary**: Royal Crimson Red (`#8B0000`)
- **Secondary**: Metallic Gold (`#D4AF37`)
- **Typography**: Playfair Display (luxury serif font)

### Theme Features
- ✅ Light mode only (consistent experience)
- ✅ Premium glassmorphism effects
- ✅ Smooth animations and transitions
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Fixed sidebar layout (280px)
- ✅ Full-width content area (no wasted space)

---

## 🔐 Authentication

### Login Credentials
```
Email: admin@uniquet.in
Password: admin123
```

### Features
- Secure authentication with localStorage persistence
- Auto-redirect on login/logout
- Session management
- Protected routes with permission checks

---

## 📊 Operational Dashboard

### Available Metrics
1. **Today's Sales**
   - Operational view only (no revenue analytics)
   - Daily transaction count
   - Basic sales tracking

2. **Order Status**
   - Pending orders count
   - Shipped orders tracking
   - Real-time status updates

3. **Inventory Alerts**
   - Low stock alerts
   - Stock level monitoring
   - Reorder notifications

### Activity Tracking
- 📋 Recent activity feed
- ✅ Assigned tasks list
- 🔔 Priority notifications
- ⏰ Task status tracking

### Restricted Features
- ❌ No revenue analytics
- ❌ No platform comparison
- ❌ No financial summaries
- ❌ No third-party integrations

---

## 🛍️ Product Management

### Core Features
1. **Product Operations**
   - Create new products
   - Edit existing products
   - **Archive products** (not delete)
   - View product details

2. **Product Details**
   - Name, SKU, Price
   - Descriptions
   - Categories & Tags
   - Stock management
   - Image uploads
   - Variants

3. **Restrictions**
   - ❌ Cannot permanently delete products
   - ✅ Can only archive/unarchive
   - ✅ Full edit capabilities
   - ✅ Stock updates allowed

---

## 📦 Order Management

### Order Processing
1. **Order Views**
   - All orders list
   - Pending orders
   - Processing orders
   - Shipped orders
   - Delivered orders

2. **Order Actions**
   - Update order status
   - **Limited refund processing** (restrictions apply)
   - Print invoices
   - Send notifications
   - Add internal notes

3. **Refund Restrictions**
   - ⚠️ Refund amount limits
   - ⚠️ Requires approval for large refunds
   - ✅ Can process standard refunds
   - ❌ No full financial control

---

## 👥 User Management

### Customer Management
1. **User Operations**
   - View all customers
   - Edit customer details
   - View order history
   - Basic customer support

2. **Restrictions**
   - ❌ No access to system analytics
   - ❌ Cannot view financial data
   - ✅ Can manage customer information
   - ✅ Can view order history

---

## 🏷️ Categories Management

### Category Operations
1. **Category Features**
   - Create categories
   - Edit categories
   - Manage subcategories
   - Add/delete subcategories

2. **Subcategory Management**
   - ✅ Add new subcategories via dialog
   - ✅ Delete subcategories with confirmation
   - ✅ Real-time updates
   - ✅ Validation for duplicates

3. **Category Details**
   - Category name
   - Product count
   - Subcategory list
   - Banner management

---

## 🎟️ Coupons & Offers

### Coupon Management
1. **Coupon Creation**
   - Create discount coupons
   - Edit existing coupons
   - Set validity periods
   - Define usage limits

2. **Discount Restrictions**
   - ⚠️ **Maximum 50% discount limit**
   - ✅ Can create percentage discounts
   - ✅ Can create fixed amount discounts
   - ❌ Cannot exceed 50% discount cap

3. **Coupon Settings**
   - Coupon codes
   - Validity dates
   - Minimum order value
   - Usage limits per customer

---

## 📝 CMS Content Editing

### Content Management
1. **Page Editing**
   - Homepage content
   - About page
   - Contact page
   - Product descriptions

2. **Content Elements**
   - Hero banners
   - Featured sections
   - Text content
   - Image uploads

3. **Restrictions**
   - ❌ No SEO infrastructure access
   - ❌ Cannot modify meta tags
   - ❌ No sitemap control
   - ✅ Can edit page content
   - ✅ Can upload media

---

## 📦 Inventory Management

### Stock Control
1. **Inventory Operations**
   - Update stock quantities
   - View stock levels
   - Low stock alerts
   - Stock history

2. **Features**
   - ✅ Real-time stock updates
   - ✅ Low stock notifications
   - ✅ Stock movement tracking
   - ✅ Inventory audits

---

## 🔔 Notifications

### Notification System
1. **Send Notifications**
   - Customer notifications
   - Order updates
   - Stock alerts
   - Promotional messages

2. **Restrictions**
   - ⚠️ Limited to operational notifications
   - ❌ No system-wide announcements
   - ✅ Can send order updates
   - ✅ Can send stock alerts

---

## 🔒 Permission-Based Access

### Role: Admin

#### ✅ Allowed Permissions
- `PRODUCTS_CREATE` - Create products
- `PRODUCTS_EDIT` - Edit products
- `PRODUCTS_ARCHIVE` - Archive products
- `ORDERS_VIEW` - View orders
- `ORDERS_UPDATE` - Update order status
- `ORDERS_REFUND_LIMITED` - Process limited refunds
- `USERS_VIEW` - View customers
- `USERS_EDIT` - Edit customer details
- `COUPONS_CREATE` - Create coupons (max 50%)
- `COUPONS_EDIT` - Edit coupons
- `CMS_EDIT` - Edit content
- `INVENTORY_UPDATE` - Update stock
- `NOTIFICATIONS_SEND` - Send notifications

#### ❌ Restricted Permissions
- `PRODUCTS_DELETE` - Permanent deletion
- `ORDERS_REFUND_FULL` - Unlimited refunds
- `USERS_VIEW_ANALYTICS` - System analytics
- `SEO_FULL_ACCESS` - SEO infrastructure
- `SETTINGS_MODIFY` - System settings
- `ADMIN_MANAGE` - Manage admins
- `AUDIT_VIEW` - View audit logs
- `INTEGRATIONS_MANAGE` - Third-party integrations

---

## 🎯 Key Differences from Super Admin

### Admin Panel Restrictions
1. ❌ **No Revenue Analytics** - Only operational metrics
2. ❌ **Limited Refunds** - Restricted refund amounts
3. ❌ **No SEO Access** - Cannot modify SEO settings
4. ❌ **Archive Only** - Cannot permanently delete products
5. ❌ **50% Coupon Limit** - Maximum discount restriction
6. ❌ **No System Settings** - Cannot change platform settings
7. ❌ **No Admin Management** - Cannot create sub-admins
8. ❌ **No Audit Logs** - Cannot view system audit trails

### Admin Panel Capabilities
1. ✅ **Product Management** - Full CRUD (archive instead of delete)
2. ✅ **Order Processing** - Update status, limited refunds
3. ✅ **Customer Support** - View and edit customer details
4. ✅ **Content Editing** - Update CMS content
5. ✅ **Inventory Control** - Stock updates and alerts
6. ✅ **Coupon Creation** - Up to 50% discount
7. ✅ **Notifications** - Send operational notifications

---

## 📂 Project Structure

```
admin/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Layout.jsx
│   │   │   ├── Sidebar.jsx (permission-filtered)
│   │   │   └── Header.jsx
│   │   └── guards/
│   │       ├── PermissionGuard.jsx
│   │       └── RestrictedRoute.jsx
│   ├── pages/
│   │   ├── auth/
│   │   │   └── Login.jsx
│   │   ├── dashboard/
│   │   │   └── OperationalDashboard.jsx
│   │   ├── products/ (coming soon)
│   │   ├── orders/ (coming soon)
│   │   ├── users/ (coming soon)
│   │   ├── categories/ (coming soon)
│   │   ├── coupons/ (coming soon)
│   │   ├── cms/ (coming soon)
│   │   ├── inventory/ (coming soon)
│   │   └── notifications/ (coming soon)
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── PermissionContext.jsx
│   ├── config/
│   │   └── permissions.js
│   ├── utils/
│   │   └── AuditLogger.js
│   ├── theme/
│   │   └── theme.js
│   └── App.jsx
```

---

## 🎓 Getting Started

### Installation
```bash
cd admin
npm install
npm run dev
```

### First Login
1. Navigate to `http://localhost:5173`
2. Use Admin credentials
3. Explore the operational dashboard
4. Access permitted modules only

---

## 🔧 Layout Features

### Optimized Design
1. ✅ **Fixed Sidebar** - 280px width, always visible on desktop
2. ✅ **Full-Width Content** - No wasted right-side spacing
3. ✅ **Responsive** - Mobile drawer on small screens
4. ✅ **Clean Header** - Welcome message, role badge, logout
5. ✅ **Light Mode Only** - Consistent, professional appearance

### Navigation
- Permission-filtered menu items
- Active route highlighting
- Mobile-friendly drawer
- Quick access to permitted modules

---

## 📊 Audit Trail

### Activity Logging
All Admin actions are logged with:
- Timestamp
- User information
- Action type (create, update, delete, archive)
- Resource affected
- Changes made
- IP address (planned)

### Logged Actions
- Product creation/editing/archiving
- Order status updates
- Refund processing
- Customer data changes
- Coupon creation/editing
- Content updates
- Stock modifications

---

## 🚀 Technical Stack

### Frontend
- React 18
- Material UI (MUI)
- React Router v6
- Lucide Icons

### State Management
- Context API (Auth & Permissions)
- localStorage persistence

### Styling
- Emotion (CSS-in-JS)
- Custom theme system (light mode)
- Responsive breakpoints

---

## 🔄 Future Enhancements

### Planned Features
- [ ] Complete all restricted modules
- [ ] Real-time notifications
- [ ] Task assignment system
- [ ] Performance metrics
- [ ] Mobile app version
- [ ] Advanced search & filters
- [ ] Bulk operations
- [ ] Export capabilities

---

## 📱 Responsive Design

### Breakpoints
- Mobile: < 600px (drawer sidebar)
- Tablet: 600px - 960px
- Desktop: > 960px (fixed sidebar)

### Mobile Features
- Collapsible sidebar drawer
- Touch-optimized controls
- Responsive tables
- Mobile-first design

---

## 🎯 Best Practices

### For Admin Users
1. ✅ Always archive products instead of requesting deletion
2. ✅ Process refunds within approved limits
3. ✅ Keep customer information up-to-date
4. ✅ Monitor low stock alerts regularly
5. ✅ Update order statuses promptly
6. ✅ Use coupons responsibly (max 50%)
7. ✅ Log all significant actions

### Security
- Never share login credentials
- Log out after each session
- Report suspicious activities
- Follow data protection guidelines

---

**Status**: ✅ Foundation Complete | **Version**: 1.0.0 | **Last Updated**: February 2026

**Note**: This is a restricted admin panel with operational focus. For full administrative access, use the Super Admin panel.
