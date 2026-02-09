import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

// Initial Mock Data
const initialProducts = [
    {
        id: 1,
        name: 'Pure Cotton Polo T-Shirt',
        category: 'Men Fashion',
        price: 1299,
        mrp: 1999,
        stock: 45,
        status: 'Published',
        sku: 'UT-PL-001',
        tags: ['Bestseller', 'Trending'],
        image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=400&q=80',
        createdAt: '2026-02-01'
    },
    {
        id: 2,
        name: 'Slim Fit Denim Jeans',
        category: 'Men Fashion',
        price: 2499,
        mrp: 3499,
        stock: 8,
        status: 'Published',
        sku: 'UT-DJ-042',
        tags: ['New Arrival'],
        image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400&q=80',
        createdAt: '2026-02-03'
    },
    {
        id: 3,
        name: 'Floral Summer Dress',
        category: 'Women Fashion',
        price: 1899,
        mrp: 2999,
        stock: 0,
        status: 'Draft',
        sku: 'UT-WD-012',
        tags: ['Summer Sale'],
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80',
        createdAt: '2026-02-05'
    },
];

const initialOrders = [
    { id: '#ORD-9021', customer: 'Rahul Sharma', email: 'rahul@example.com', date: '2026-02-06', amount: 4599, status: 'Placed', payment: 'Paid', platform: 'App' },
    { id: '#ORD-9022', customer: 'Priya Patel', email: 'priya@example.com', date: '2026-02-05', amount: 1299, status: 'Shipped', payment: 'Paid', platform: 'Web' },
];

const initialCategories = [
    { id: 1, name: 'Men Fashion', sub: ['T-Shirts', 'Shirts', 'Jeans', 'Suits'], count: 145 },
    { id: 2, name: 'Women Fashion', sub: ['Dresses', 'Tops', 'Sarees', 'Ethnic Wear'], count: 210 },
    { id: 3, name: 'Kids', sub: ['Boys', 'Girls', 'Infants'], count: 85 },
    { id: 4, name: 'Accessories', sub: ['Belts', 'Wallets', 'Bags'], count: 50 },
];

const initialCoupons = [
    { id: 1, code: 'WELCOME10', discount: '10%', type: 'Percentage', minOrder: 500, usage: '450/1000', status: 'Active', expiry: '2026-12-31' },
    { id: 2, code: 'FESTIVE500', discount: '₹500', type: 'Flat', minOrder: 2999, usage: '120/500', status: 'Active', expiry: '2026-03-31' },
];

const initialCollections = [
    { id: 1, name: 'Summer Sale 2026', type: 'Manual', products: 24, status: 'Active', period: 'June 01 - Aug 31' },
    { id: 2, name: 'Under ₹999', type: 'Dynamic', products: 156, status: 'Active', period: 'Ongoing' },
    { id: 3, name: 'New Arrivals', type: 'Dynamic', products: 45, status: 'Active', period: 'Ongoing' },
    { id: 4, name: 'Eco-conscious Choice', type: 'Manual', products: 12, status: 'Active', period: 'Ongoing' },
];

const initialUsers = [
    { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', orders: 12, spent: 45000, status: 'Active', joined: '2025-08-10' },
    { id: 2, name: 'Priya Patel', email: 'priya@example.com', orders: 5, spent: 12500, status: 'Active', joined: '2025-09-15' },
    { id: 3, name: 'Amit Verma', email: 'amit@example.com', orders: 0, spent: 0, status: 'Blocked', joined: '2026-01-20' },
    { id: 4, name: 'Sonia Gill', email: 'sonia@example.com', orders: 24, spent: 89000, status: 'Active', joined: '2024-12-05' },
];

export const AppProvider = ({ children }) => {
    const [products, setProducts] = useState(() => {
        const saved = localStorage.getItem('products');
        return saved ? JSON.parse(saved) : initialProducts;
    });

    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem('orders');
        return saved ? JSON.parse(saved) : initialOrders;
    });

    const [coupons, setCoupons] = useState(() => {
        const saved = localStorage.getItem('coupons');
        return saved ? JSON.parse(saved) : initialCoupons;
    });

    const [categories, setCategories] = useState(() => {
        const saved = localStorage.getItem('categories');
        return saved ? JSON.parse(saved) : initialCategories;
    });

    const [collections, setCollections] = useState(() => {
        const saved = localStorage.getItem('collections');
        return saved ? JSON.parse(saved) : initialCollections;
    });

    const [users, setUsers] = useState(() => {
        const saved = localStorage.getItem('users');
        return saved ? JSON.parse(saved) : initialUsers;
    });

    // Persistence
    useEffect(() => localStorage.setItem('products', JSON.stringify(products)), [products]);
    useEffect(() => localStorage.setItem('orders', JSON.stringify(orders)), [orders]);
    useEffect(() => localStorage.setItem('coupons', JSON.stringify(coupons)), [coupons]);
    useEffect(() => localStorage.setItem('categories', JSON.stringify(categories)), [categories]);
    useEffect(() => localStorage.setItem('collections', JSON.stringify(collections)), [collections]);
    useEffect(() => localStorage.setItem('users', JSON.stringify(users)), [users]);

    // Product Actions
    const addProduct = (product) => setProducts([{ ...product, createdAt: new Date().toISOString().split('T')[0] }, ...products]);
    const updateProduct = (id, updates) => {
        setProducts(products.map(p => {
            if (p.id === id) {
                const updated = { ...p, ...updates };
                // Auto status transition
                if (updated.stock > 0 && (updated.status === 'Out of Stock' || updated.status === 'Draft')) {
                    updated.status = 'Published';
                } else if (updated.stock === 0) {
                    updated.status = 'Out of Stock';
                }
                return updated;
            }
            return p;
        }));
    };
    const deleteProduct = (id) => setProducts(products.filter(p => p.id !== id));

    // Order Actions
    const updateOrderStatus = (id, status) => {
        setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
    };

    // Category Actions
    const deleteCategory = (id) => setCategories(categories.filter(c => c.id !== id));
    const updateCategory = (id, updates) => setCategories(categories.map(c => c.id === id ? { ...c, ...updates } : c));

    // Coupon Actions
    const addCoupon = (coupon) => setCoupons([coupon, ...coupons]);
    const deleteCoupon = (id) => setCoupons(coupons.filter(c => c.id !== id));

    // Collection Actions
    const deleteCollection = (id) => setCollections(collections.filter(c => c.id !== id));
    const updateCollection = (id, updates) => setCollections(collections.map(c => c.id === id ? { ...c, ...updates } : c));

    // User Actions
    const updateUserStatus = (id, status) => {
        setUsers(users.map(u => u.id === id ? { ...u, status } : u));
    };

    return (
        <AppContext.Provider value={{
            products, addProduct, updateProduct, deleteProduct,
            orders, updateOrderStatus,
            coupons, addCoupon, deleteCoupon,
            categories, deleteCategory, updateCategory,
            collections, deleteCollection, updateCollection,
            users, updateUserStatus
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within an AppProvider');
    return context;
};
