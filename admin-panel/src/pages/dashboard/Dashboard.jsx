import React from 'react';
import {
    Box,
    Grid,
    Paper,
    Typography,
    Stack,
    LinearProgress,
    alpha,
    useTheme
} from '@mui/material';
import {
    TrendingUp,
    ShoppingBag,
    Users,
    Percent,
    AlertTriangle,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';

// Mock Data
const salesData = [
    { name: 'Mon', sales: 4000, orders: 240 },
    { name: 'Tue', sales: 3000, orders: 198 },
    { name: 'Wed', sales: 2000, orders: 150 },
    { name: 'Thu', sales: 2780, orders: 190 },
    { name: 'Fri', sales: 1890, orders: 120 },
    { name: 'Sat', sales: 2390, orders: 140 },
    { name: 'Sun', sales: 3490, orders: 210 },
];

const categoryData = [
    { name: 'Men', value: 45, color: '#8B0000' }, // Crimson
    { name: 'Women', value: 35, color: '#D4AF37' }, // Gold
    { name: 'Kids', value: 20, color: '#10b981' },
];

const platformData = [
    { name: 'Web', orders: 2400, revenue: 12000 },
    { name: 'App', orders: 4567, revenue: 25000 },
];

import { useApp } from '../../context/AppContext';

const SummaryCard = ({ title, value, change, icon: Icon, color }) => {
    const isPositive = change > 0;
    return (
        <Paper sx={{ p: 3, borderRadius: 4, height: '100%' }}>
            <Stack spacing={2}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{
                        p: 1.5,
                        borderRadius: 3,
                        bgcolor: alpha(color, 0.1),
                        color: color
                    }}>
                        <Icon size={24} />
                    </Box>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5,
                        color: isPositive ? 'success.main' : 'error.main',
                        bgcolor: alpha(isPositive ? '#10b981' : '#ef4444', 0.1),
                        px: 1,
                        py: 0.5,
                        borderRadius: 2
                    }}>
                        {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        <Typography variant="caption" sx={{ fontWeight: 700 }}>
                            {Math.abs(change)}%
                        </Typography>
                    </Box>
                </Box>
                <Box>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                        {title}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>
                        {value}
                    </Typography>
                </Box>
            </Stack>
        </Paper>
    );
};

const Dashboard = () => {
    const theme = useTheme();
    const { products, orders, coupons } = useApp();

    return (
        <Box>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                    Store Overview
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    Welcome back! Here's what's happening with Unique-t Fabric today.
                </Typography>
            </Box>

            {/* Summary Row */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <SummaryCard
                        title="Total Sales"
                        value="₹4,25,890"
                        change={12.5}
                        icon={TrendingUp}
                        color="#8B0000"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <SummaryCard
                        title="Active Orders"
                        value={orders.length.toLocaleString()}
                        change={8.2}
                        icon={ShoppingBag}
                        color="#D4AF37"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <SummaryCard
                        title="Live Products"
                        value={products.length.toLocaleString()}
                        change={4.8}
                        icon={Percent}
                        color="#10b981"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <SummaryCard
                        title="Active Coupons"
                        value={coupons.length.toLocaleString()}
                        change={5.1}
                        icon={Users}
                        color="#f59e0b"
                    />
                </Grid>
            </Grid>

            <Grid container spacing={3}>
                {/* Main Sales Chart */}
                <Grid item xs={12} lg={8}>
                    <Paper sx={{ p: 3, borderRadius: 4, height: 450 }}>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Sales Analysis</Typography>
                        <ResponsiveContainer width="100%" height="90%">
                            <AreaChart data={salesData}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8B0000" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#8B0000" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: theme.palette.background.paper,
                                        border: '1px solid rgba(148, 163, 184, 0.1)',
                                        borderRadius: 8
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="sales"
                                    stroke="#8B0000"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorSales)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                {/* Category Distribution */}
                <Grid item xs={12} lg={4}>
                    <Paper sx={{ p: 3, borderRadius: 4, height: 450 }}>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Category Share</Typography>
                        <ResponsiveContainer width="100%" height="70%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                        <Box sx={{ mt: 2 }}>
                            <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>Recent Top Category</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                                <Typography variant="body2" fontWeight={600}>Men's Fashion</Typography>
                                <Typography variant="body2" color="primary">45%</Typography>
                            </Box>
                            <LinearProgress variant="determinate" value={45} sx={{ height: 6, borderRadius: 3 }} />
                        </Box>
                    </Paper>
                </Grid>

                {/* Platform Comparison */}
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, borderRadius: 4, height: 400 }}>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>App vs Web Performance</Typography>
                        <ResponsiveContainer width="100%" height="80%">
                            <BarChart data={platformData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip />
                                <Bar dataKey="revenue" fill="#8B0000" radius={[4, 4, 0, 0]} barSize={40} />
                                <Bar dataKey="orders" fill="#D4AF37" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                {/* Low Stock Alerts */}
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, borderRadius: 4, height: 400, overflow: 'hidden' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>Low Stock Alerts</Typography>
                            <Box sx={{ p: 1, borderRadius: 2, bgcolor: alpha('#f59e0b', 0.1), color: '#f59e0b' }}>
                                <AlertTriangle size={18} />
                            </Box>
                        </Box>
                        <Stack spacing={2.5}>
                            {[
                                { name: 'Pure Cotton Polo T-Shirt', sku: 'UT-PL-001', stock: 4, color: 'error' },
                                { name: 'Slim Fit Denim Jeans', sku: 'UT-DJ-042', stock: 8, color: 'warning' },
                                { name: 'Graphic Print Tee', sku: 'UT-GT-012', stock: 2, color: 'error' },
                                { name: 'Casual Linen Shirt', sku: 'UT-LS-089', stock: 12, color: 'info' },
                            ].map((item) => (
                                <Box key={item.sku} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{item.name}</Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>SKU: {item.sku}</Typography>
                                    </Box>
                                    <Box sx={{ textAlign: 'right' }}>
                                        <Typography variant="body2" color={`${item.color}.main`} sx={{ fontWeight: 800 }}>
                                            {item.stock} Left
                                        </Typography>
                                        <LinearProgress
                                            variant="determinate"
                                            value={item.stock * 5}
                                            color={item.color}
                                            sx={{ width: 60, height: 4, borderRadius: 2, mt: 0.5 }}
                                        />
                                    </Box>
                                </Box>
                            ))}
                        </Stack>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Dashboard;
